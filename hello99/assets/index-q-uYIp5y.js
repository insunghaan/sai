(function(){const j=document.createElement("link").relList;if(j&&j.supports&&j.supports("modulepreload"))return;for(const q of document.querySelectorAll('link[rel="modulepreload"]'))d(q);new MutationObserver(q=>{for(const C of q)if(C.type==="childList")for(const Z of C.addedNodes)Z.tagName==="LINK"&&Z.rel==="modulepreload"&&d(Z)}).observe(document,{childList:!0,subtree:!0});function O(q){const C={};return q.integrity&&(C.integrity=q.integrity),q.referrerPolicy&&(C.referrerPolicy=q.referrerPolicy),q.crossOrigin==="use-credentials"?C.credentials="include":q.crossOrigin==="anonymous"?C.credentials="omit":C.credentials="same-origin",C}function d(q){if(q.ep)return;q.ep=!0;const C=O(q);fetch(q.href,C)}})();function R6(y){return y&&y.__esModule&&Object.prototype.hasOwnProperty.call(y,"default")?y.default:y}var S0={exports:{}},Tn={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var C2;function V6(){if(C2)return Tn;C2=1;var y=Symbol.for("react.transitional.element"),j=Symbol.for("react.fragment");function O(d,q,C){var Z=null;if(C!==void 0&&(Z=""+C),q.key!==void 0&&(Z=""+q.key),"key"in q){C={};for(var G in q)G!=="key"&&(C[G]=q[G])}else C=q;return q=C.ref,{$$typeof:y,type:d,key:Z,ref:q!==void 0?q:null,props:C}}return Tn.Fragment=j,Tn.jsx=O,Tn.jsxs=O,Tn}var D2;function q6(){return D2||(D2=1,S0.exports=V6()),S0.exports}var i=q6(),b0={exports:{}},w={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var U2;function L6(){if(U2)return w;U2=1;var y=Symbol.for("react.transitional.element"),j=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),q=Symbol.for("react.profiler"),C=Symbol.for("react.consumer"),Z=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),b=Symbol.for("react.memo"),R=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),ll=Symbol.iterator;function jl(h){return h===null||typeof h!="object"?null:(h=ll&&h[ll]||h["@@iterator"],typeof h=="function"?h:null)}var Nl={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ol=Object.assign,B={};function il(h,M,U){this.props=h,this.context=M,this.refs=B,this.updater=U||Nl}il.prototype.isReactComponent={},il.prototype.setState=function(h,M){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,M,"setState")},il.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function Fl(){}Fl.prototype=il.prototype;function Zl(h,M,U){this.props=h,this.context=M,this.refs=B,this.updater=U||Nl}var Al=Zl.prototype=new Fl;Al.constructor=Zl,Ol(Al,il.prototype),Al.isPureReactComponent=!0;var pt=Array.isArray;function Vl(){}var Q={H:null,A:null,T:null,S:null},ol=Object.prototype.hasOwnProperty;function Yl(h,M,U){var L=U.ref;return{$$typeof:y,type:h,key:M,ref:L!==void 0?L:null,props:U}}function gt(h,M){return Yl(h.type,M,h.props)}function Il(h){return typeof h=="object"&&h!==null&&h.$$typeof===y}function Jl(h){var M={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(U){return M[U]})}var Te=/\/+/g;function Vt(h,M){return typeof h=="object"&&h!==null&&h.key!=null?Jl(""+h.key):M.toString(36)}function Nt(h){switch(h.status){case"fulfilled":return h.value;case"rejected":throw h.reason;default:switch(typeof h.status=="string"?h.then(Vl,Vl):(h.status="pending",h.then(function(M){h.status==="pending"&&(h.status="fulfilled",h.value=M)},function(M){h.status==="pending"&&(h.status="rejected",h.reason=M)})),h.status){case"fulfilled":return h.value;case"rejected":throw h.reason}}throw h}function x(h,M,U,L,F){var W=typeof h;(W==="undefined"||W==="boolean")&&(h=null);var fl=!1;if(h===null)fl=!0;else switch(W){case"bigint":case"string":case"number":fl=!0;break;case"object":switch(h.$$typeof){case y:case j:fl=!0;break;case R:return fl=h._init,x(fl(h._payload),M,U,L,F)}}if(fl)return F=F(h),fl=L===""?"."+Vt(h,0):L,pt(F)?(U="",fl!=null&&(U=fl.replace(Te,"$&/")+"/"),x(F,M,U,"",function(Ua){return Ua})):F!=null&&(Il(F)&&(F=gt(F,U+(F.key==null||h&&h.key===F.key?"":(""+F.key).replace(Te,"$&/")+"/")+fl)),M.push(F)),1;fl=0;var kl=L===""?".":L+":";if(pt(h))for(var zl=0;zl<h.length;zl++)L=h[zl],W=kl+Vt(L,zl),fl+=x(L,M,U,W,F);else if(zl=jl(h),typeof zl=="function")for(h=zl.call(h),zl=0;!(L=h.next()).done;)L=L.value,W=kl+Vt(L,zl++),fl+=x(L,M,U,W,F);else if(W==="object"){if(typeof h.then=="function")return x(Nt(h),M,U,L,F);throw M=String(h),Error("Objects are not valid as a React child (found: "+(M==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":M)+"). If you meant to render a collection of children, use an array instead.")}return fl}function D(h,M,U){if(h==null)return h;var L=[],F=0;return x(h,L,"","",function(W){return M.call(U,W,F++)}),L}function J(h){if(h._status===-1){var M=h._result;M=M(),M.then(function(U){(h._status===0||h._status===-1)&&(h._status=1,h._result=U)},function(U){(h._status===0||h._status===-1)&&(h._status=2,h._result=U)}),h._status===-1&&(h._status=0,h._result=M)}if(h._status===1)return h._result.default;throw h._result}var hl=typeof reportError=="function"?reportError:function(h){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var M=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof h=="object"&&h!==null&&typeof h.message=="string"?String(h.message):String(h),error:h});if(!window.dispatchEvent(M))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",h);return}console.error(h)},pl={map:D,forEach:function(h,M,U){D(h,function(){M.apply(this,arguments)},U)},count:function(h){var M=0;return D(h,function(){M++}),M},toArray:function(h){return D(h,function(M){return M})||[]},only:function(h){if(!Il(h))throw Error("React.Children.only expected to receive a single React element child.");return h}};return w.Activity=N,w.Children=pl,w.Component=il,w.Fragment=O,w.Profiler=q,w.PureComponent=Zl,w.StrictMode=d,w.Suspense=_,w.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Q,w.__COMPILER_RUNTIME={__proto__:null,c:function(h){return Q.H.useMemoCache(h)}},w.cache=function(h){return function(){return h.apply(null,arguments)}},w.cacheSignal=function(){return null},w.cloneElement=function(h,M,U){if(h==null)throw Error("The argument must be a React element, but you passed "+h+".");var L=Ol({},h.props),F=h.key;if(M!=null)for(W in M.key!==void 0&&(F=""+M.key),M)!ol.call(M,W)||W==="key"||W==="__self"||W==="__source"||W==="ref"&&M.ref===void 0||(L[W]=M[W]);var W=arguments.length-2;if(W===1)L.children=U;else if(1<W){for(var fl=Array(W),kl=0;kl<W;kl++)fl[kl]=arguments[kl+2];L.children=fl}return Yl(h.type,F,L)},w.createContext=function(h){return h={$$typeof:Z,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null},h.Provider=h,h.Consumer={$$typeof:C,_context:h},h},w.createElement=function(h,M,U){var L,F={},W=null;if(M!=null)for(L in M.key!==void 0&&(W=""+M.key),M)ol.call(M,L)&&L!=="key"&&L!=="__self"&&L!=="__source"&&(F[L]=M[L]);var fl=arguments.length-2;if(fl===1)F.children=U;else if(1<fl){for(var kl=Array(fl),zl=0;zl<fl;zl++)kl[zl]=arguments[zl+2];F.children=kl}if(h&&h.defaultProps)for(L in fl=h.defaultProps,fl)F[L]===void 0&&(F[L]=fl[L]);return Yl(h,W,F)},w.createRef=function(){return{current:null}},w.forwardRef=function(h){return{$$typeof:G,render:h}},w.isValidElement=Il,w.lazy=function(h){return{$$typeof:R,_payload:{_status:-1,_result:h},_init:J}},w.memo=function(h,M){return{$$typeof:b,type:h,compare:M===void 0?null:M}},w.startTransition=function(h){var M=Q.T,U={};Q.T=U;try{var L=h(),F=Q.S;F!==null&&F(U,L),typeof L=="object"&&L!==null&&typeof L.then=="function"&&L.then(Vl,hl)}catch(W){hl(W)}finally{M!==null&&U.types!==null&&(M.types=U.types),Q.T=M}},w.unstable_useCacheRefresh=function(){return Q.H.useCacheRefresh()},w.use=function(h){return Q.H.use(h)},w.useActionState=function(h,M,U){return Q.H.useActionState(h,M,U)},w.useCallback=function(h,M){return Q.H.useCallback(h,M)},w.useContext=function(h){return Q.H.useContext(h)},w.useDebugValue=function(){},w.useDeferredValue=function(h,M){return Q.H.useDeferredValue(h,M)},w.useEffect=function(h,M){return Q.H.useEffect(h,M)},w.useEffectEvent=function(h){return Q.H.useEffectEvent(h)},w.useId=function(){return Q.H.useId()},w.useImperativeHandle=function(h,M,U){return Q.H.useImperativeHandle(h,M,U)},w.useInsertionEffect=function(h,M){return Q.H.useInsertionEffect(h,M)},w.useLayoutEffect=function(h,M){return Q.H.useLayoutEffect(h,M)},w.useMemo=function(h,M){return Q.H.useMemo(h,M)},w.useOptimistic=function(h,M){return Q.H.useOptimistic(h,M)},w.useReducer=function(h,M,U){return Q.H.useReducer(h,M,U)},w.useRef=function(h){return Q.H.useRef(h)},w.useState=function(h){return Q.H.useState(h)},w.useSyncExternalStore=function(h,M,U){return Q.H.useSyncExternalStore(h,M,U)},w.useTransition=function(){return Q.H.useTransition()},w.version="19.2.0",w}var Z2;function M0(){return Z2||(Z2=1,b0.exports=L6()),b0.exports}var s=M0();const Y6=R6(s);var A0={exports:{}},Nn={},x0={exports:{}},E0={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R2;function B6(){return R2||(R2=1,(function(y){function j(x,D){var J=x.length;x.push(D);l:for(;0<J;){var hl=J-1>>>1,pl=x[hl];if(0<q(pl,D))x[hl]=D,x[J]=pl,J=hl;else break l}}function O(x){return x.length===0?null:x[0]}function d(x){if(x.length===0)return null;var D=x[0],J=x.pop();if(J!==D){x[0]=J;l:for(var hl=0,pl=x.length,h=pl>>>1;hl<h;){var M=2*(hl+1)-1,U=x[M],L=M+1,F=x[L];if(0>q(U,J))L<pl&&0>q(F,U)?(x[hl]=F,x[L]=J,hl=L):(x[hl]=U,x[M]=J,hl=M);else if(L<pl&&0>q(F,J))x[hl]=F,x[L]=J,hl=L;else break l}}return D}function q(x,D){var J=x.sortIndex-D.sortIndex;return J!==0?J:x.id-D.id}if(y.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var C=performance;y.unstable_now=function(){return C.now()}}else{var Z=Date,G=Z.now();y.unstable_now=function(){return Z.now()-G}}var _=[],b=[],R=1,N=null,ll=3,jl=!1,Nl=!1,Ol=!1,B=!1,il=typeof setTimeout=="function"?setTimeout:null,Fl=typeof clearTimeout=="function"?clearTimeout:null,Zl=typeof setImmediate<"u"?setImmediate:null;function Al(x){for(var D=O(b);D!==null;){if(D.callback===null)d(b);else if(D.startTime<=x)d(b),D.sortIndex=D.expirationTime,j(_,D);else break;D=O(b)}}function pt(x){if(Ol=!1,Al(x),!Nl)if(O(_)!==null)Nl=!0,Vl||(Vl=!0,Jl());else{var D=O(b);D!==null&&Nt(pt,D.startTime-x)}}var Vl=!1,Q=-1,ol=5,Yl=-1;function gt(){return B?!0:!(y.unstable_now()-Yl<ol)}function Il(){if(B=!1,Vl){var x=y.unstable_now();Yl=x;var D=!0;try{l:{Nl=!1,Ol&&(Ol=!1,Fl(Q),Q=-1),jl=!0;var J=ll;try{t:{for(Al(x),N=O(_);N!==null&&!(N.expirationTime>x&&gt());){var hl=N.callback;if(typeof hl=="function"){N.callback=null,ll=N.priorityLevel;var pl=hl(N.expirationTime<=x);if(x=y.unstable_now(),typeof pl=="function"){N.callback=pl,Al(x),D=!0;break t}N===O(_)&&d(_),Al(x)}else d(_);N=O(_)}if(N!==null)D=!0;else{var h=O(b);h!==null&&Nt(pt,h.startTime-x),D=!1}}break l}finally{N=null,ll=J,jl=!1}D=void 0}}finally{D?Jl():Vl=!1}}}var Jl;if(typeof Zl=="function")Jl=function(){Zl(Il)};else if(typeof MessageChannel<"u"){var Te=new MessageChannel,Vt=Te.port2;Te.port1.onmessage=Il,Jl=function(){Vt.postMessage(null)}}else Jl=function(){il(Il,0)};function Nt(x,D){Q=il(function(){x(y.unstable_now())},D)}y.unstable_IdlePriority=5,y.unstable_ImmediatePriority=1,y.unstable_LowPriority=4,y.unstable_NormalPriority=3,y.unstable_Profiling=null,y.unstable_UserBlockingPriority=2,y.unstable_cancelCallback=function(x){x.callback=null},y.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ol=0<x?Math.floor(1e3/x):5},y.unstable_getCurrentPriorityLevel=function(){return ll},y.unstable_next=function(x){switch(ll){case 1:case 2:case 3:var D=3;break;default:D=ll}var J=ll;ll=D;try{return x()}finally{ll=J}},y.unstable_requestPaint=function(){B=!0},y.unstable_runWithPriority=function(x,D){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var J=ll;ll=x;try{return D()}finally{ll=J}},y.unstable_scheduleCallback=function(x,D,J){var hl=y.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?hl+J:hl):J=hl,x){case 1:var pl=-1;break;case 2:pl=250;break;case 5:pl=1073741823;break;case 4:pl=1e4;break;default:pl=5e3}return pl=J+pl,x={id:R++,callback:D,priorityLevel:x,startTime:J,expirationTime:pl,sortIndex:-1},J>hl?(x.sortIndex=J,j(b,x),O(_)===null&&x===O(b)&&(Ol?(Fl(Q),Q=-1):Ol=!0,Nt(pt,J-hl))):(x.sortIndex=pl,j(_,x),Nl||jl||(Nl=!0,Vl||(Vl=!0,Jl()))),x},y.unstable_shouldYield=gt,y.unstable_wrapCallback=function(x){var D=ll;return function(){var J=ll;ll=D;try{return x.apply(this,arguments)}finally{ll=J}}}})(E0)),E0}var V2;function G6(){return V2||(V2=1,x0.exports=B6()),x0.exports}var j0={exports:{}},wl={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q2;function Q6(){if(q2)return wl;q2=1;var y=M0();function j(_){var b="https://react.dev/errors/"+_;if(1<arguments.length){b+="?args[]="+encodeURIComponent(arguments[1]);for(var R=2;R<arguments.length;R++)b+="&args[]="+encodeURIComponent(arguments[R])}return"Minified React error #"+_+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function O(){}var d={d:{f:O,r:function(){throw Error(j(522))},D:O,C:O,L:O,m:O,X:O,S:O,M:O},p:0,findDOMNode:null},q=Symbol.for("react.portal");function C(_,b,R){var N=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:q,key:N==null?null:""+N,children:_,containerInfo:b,implementation:R}}var Z=y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function G(_,b){if(_==="font")return"";if(typeof b=="string")return b==="use-credentials"?b:""}return wl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,wl.createPortal=function(_,b){var R=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!b||b.nodeType!==1&&b.nodeType!==9&&b.nodeType!==11)throw Error(j(299));return C(_,b,null,R)},wl.flushSync=function(_){var b=Z.T,R=d.p;try{if(Z.T=null,d.p=2,_)return _()}finally{Z.T=b,d.p=R,d.d.f()}},wl.preconnect=function(_,b){typeof _=="string"&&(b?(b=b.crossOrigin,b=typeof b=="string"?b==="use-credentials"?b:"":void 0):b=null,d.d.C(_,b))},wl.prefetchDNS=function(_){typeof _=="string"&&d.d.D(_)},wl.preinit=function(_,b){if(typeof _=="string"&&b&&typeof b.as=="string"){var R=b.as,N=G(R,b.crossOrigin),ll=typeof b.integrity=="string"?b.integrity:void 0,jl=typeof b.fetchPriority=="string"?b.fetchPriority:void 0;R==="style"?d.d.S(_,typeof b.precedence=="string"?b.precedence:void 0,{crossOrigin:N,integrity:ll,fetchPriority:jl}):R==="script"&&d.d.X(_,{crossOrigin:N,integrity:ll,fetchPriority:jl,nonce:typeof b.nonce=="string"?b.nonce:void 0})}},wl.preinitModule=function(_,b){if(typeof _=="string")if(typeof b=="object"&&b!==null){if(b.as==null||b.as==="script"){var R=G(b.as,b.crossOrigin);d.d.M(_,{crossOrigin:R,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0})}}else b==null&&d.d.M(_)},wl.preload=function(_,b){if(typeof _=="string"&&typeof b=="object"&&b!==null&&typeof b.as=="string"){var R=b.as,N=G(R,b.crossOrigin);d.d.L(_,R,{crossOrigin:N,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,type:typeof b.type=="string"?b.type:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0,referrerPolicy:typeof b.referrerPolicy=="string"?b.referrerPolicy:void 0,imageSrcSet:typeof b.imageSrcSet=="string"?b.imageSrcSet:void 0,imageSizes:typeof b.imageSizes=="string"?b.imageSizes:void 0,media:typeof b.media=="string"?b.media:void 0})}},wl.preloadModule=function(_,b){if(typeof _=="string")if(b){var R=G(b.as,b.crossOrigin);d.d.m(_,{as:typeof b.as=="string"&&b.as!=="script"?b.as:void 0,crossOrigin:R,integrity:typeof b.integrity=="string"?b.integrity:void 0})}else d.d.m(_)},wl.requestFormReset=function(_){d.d.r(_)},wl.unstable_batchedUpdates=function(_,b){return _(b)},wl.useFormState=function(_,b,R){return Z.H.useFormState(_,b,R)},wl.useFormStatus=function(){return Z.H.useHostTransitionStatus()},wl.version="19.2.0",wl}var L2;function X6(){if(L2)return j0.exports;L2=1;function y(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y)}catch(j){console.error(j)}}return y(),j0.exports=Q6(),j0.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y2;function K6(){if(Y2)return Nn;Y2=1;var y=G6(),j=M0(),O=X6();function d(l){var t="https://react.dev/errors/"+l;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)t+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+l+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function q(l){return!(!l||l.nodeType!==1&&l.nodeType!==9&&l.nodeType!==11)}function C(l){var t=l,e=l;if(l.alternate)for(;t.return;)t=t.return;else{l=t;do t=l,(t.flags&4098)!==0&&(e=t.return),l=t.return;while(l)}return t.tag===3?e:null}function Z(l){if(l.tag===13){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function G(l){if(l.tag===31){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function _(l){if(C(l)!==l)throw Error(d(188))}function b(l){var t=l.alternate;if(!t){if(t=C(l),t===null)throw Error(d(188));return t!==l?null:l}for(var e=l,a=t;;){var n=e.return;if(n===null)break;var u=n.alternate;if(u===null){if(a=n.return,a!==null){e=a;continue}break}if(n.child===u.child){for(u=n.child;u;){if(u===e)return _(n),l;if(u===a)return _(n),t;u=u.sibling}throw Error(d(188))}if(e.return!==a.return)e=n,a=u;else{for(var c=!1,f=n.child;f;){if(f===e){c=!0,e=n,a=u;break}if(f===a){c=!0,a=n,e=u;break}f=f.sibling}if(!c){for(f=u.child;f;){if(f===e){c=!0,e=u,a=n;break}if(f===a){c=!0,a=u,e=n;break}f=f.sibling}if(!c)throw Error(d(189))}}if(e.alternate!==a)throw Error(d(190))}if(e.tag!==3)throw Error(d(188));return e.stateNode.current===e?l:t}function R(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l;for(l=l.child;l!==null;){if(t=R(l),t!==null)return t;l=l.sibling}return null}var N=Object.assign,ll=Symbol.for("react.element"),jl=Symbol.for("react.transitional.element"),Nl=Symbol.for("react.portal"),Ol=Symbol.for("react.fragment"),B=Symbol.for("react.strict_mode"),il=Symbol.for("react.profiler"),Fl=Symbol.for("react.consumer"),Zl=Symbol.for("react.context"),Al=Symbol.for("react.forward_ref"),pt=Symbol.for("react.suspense"),Vl=Symbol.for("react.suspense_list"),Q=Symbol.for("react.memo"),ol=Symbol.for("react.lazy"),Yl=Symbol.for("react.activity"),gt=Symbol.for("react.memo_cache_sentinel"),Il=Symbol.iterator;function Jl(l){return l===null||typeof l!="object"?null:(l=Il&&l[Il]||l["@@iterator"],typeof l=="function"?l:null)}var Te=Symbol.for("react.client.reference");function Vt(l){if(l==null)return null;if(typeof l=="function")return l.$$typeof===Te?null:l.displayName||l.name||null;if(typeof l=="string")return l;switch(l){case Ol:return"Fragment";case il:return"Profiler";case B:return"StrictMode";case pt:return"Suspense";case Vl:return"SuspenseList";case Yl:return"Activity"}if(typeof l=="object")switch(l.$$typeof){case Nl:return"Portal";case Zl:return l.displayName||"Context";case Fl:return(l._context.displayName||"Context")+".Consumer";case Al:var t=l.render;return l=l.displayName,l||(l=t.displayName||t.name||"",l=l!==""?"ForwardRef("+l+")":"ForwardRef"),l;case Q:return t=l.displayName||null,t!==null?t:Vt(l.type)||"Memo";case ol:t=l._payload,l=l._init;try{return Vt(l(t))}catch{}}return null}var Nt=Array.isArray,x=j.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=O.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J={pending:!1,data:null,method:null,action:null},hl=[],pl=-1;function h(l){return{current:l}}function M(l){0>pl||(l.current=hl[pl],hl[pl]=null,pl--)}function U(l,t){pl++,hl[pl]=l.current,l.current=t}var L=h(null),F=h(null),W=h(null),fl=h(null);function kl(l,t){switch(U(W,t),U(F,l),U(L,null),t.nodeType){case 9:case 11:l=(l=t.documentElement)&&(l=l.namespaceURI)?t2(l):0;break;default:if(l=t.tagName,t=t.namespaceURI)t=t2(t),l=e2(t,l);else switch(l){case"svg":l=1;break;case"math":l=2;break;default:l=0}}M(L),U(L,l)}function zl(){M(L),M(F),M(W)}function Ua(l){l.memoizedState!==null&&U(fl,l);var t=L.current,e=e2(t,l.type);t!==e&&(U(F,l),U(L,e))}function _n(l){F.current===l&&(M(L),M(F)),fl.current===l&&(M(fl),jn._currentValue=J)}var tc,O0;function Ne(l){if(tc===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);tc=t&&t[1]||"",O0=-1<e.stack.indexOf(`
    at`)?" (<anonymous>)":-1<e.stack.indexOf("@")?"@unknown:0:0":""}return`
`+tc+l+O0}var ec=!1;function ac(l,t){if(!l||ec)return"";ec=!0;var e=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(S){var v=S}Reflect.construct(l,[],z)}else{try{z.call()}catch(S){v=S}l.call(z.prototype)}}else{try{throw Error()}catch(S){v=S}(z=l())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(S){if(S&&v&&typeof S.stack=="string")return[S.stack,v.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=a.DetermineComponentFrameRoot(),c=u[0],f=u[1];if(c&&f){var r=c.split(`
`),g=f.split(`
`);for(n=a=0;a<r.length&&!r[a].includes("DetermineComponentFrameRoot");)a++;for(;n<g.length&&!g[n].includes("DetermineComponentFrameRoot");)n++;if(a===r.length||n===g.length)for(a=r.length-1,n=g.length-1;1<=a&&0<=n&&r[a]!==g[n];)n--;for(;1<=a&&0<=n;a--,n--)if(r[a]!==g[n]){if(a!==1||n!==1)do if(a--,n--,0>n||r[a]!==g[n]){var A=`
`+r[a].replace(" at new "," at ");return l.displayName&&A.includes("<anonymous>")&&(A=A.replace("<anonymous>",l.displayName)),A}while(1<=a&&0<=n);break}}}finally{ec=!1,Error.prepareStackTrace=e}return(e=l?l.displayName||l.name:"")?Ne(e):""}function hr(l,t){switch(l.tag){case 26:case 27:case 5:return Ne(l.type);case 16:return Ne("Lazy");case 13:return l.child!==t&&t!==null?Ne("Suspense Fallback"):Ne("Suspense");case 19:return Ne("SuspenseList");case 0:case 15:return ac(l.type,!1);case 11:return ac(l.type.render,!1);case 1:return ac(l.type,!0);case 31:return Ne("Activity");default:return""}}function _0(l){try{var t="",e=null;do t+=hr(l,e),e=l,l=l.return;while(l);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var nc=Object.prototype.hasOwnProperty,uc=y.unstable_scheduleCallback,cc=y.unstable_cancelCallback,dr=y.unstable_shouldYield,mr=y.unstable_requestPaint,ct=y.unstable_now,yr=y.unstable_getCurrentPriorityLevel,C0=y.unstable_ImmediatePriority,D0=y.unstable_UserBlockingPriority,Cn=y.unstable_NormalPriority,pr=y.unstable_LowPriority,U0=y.unstable_IdlePriority,gr=y.log,vr=y.unstable_setDisableYieldValue,Za=null,it=null;function ae(l){if(typeof gr=="function"&&vr(l),it&&typeof it.setStrictMode=="function")try{it.setStrictMode(Za,l)}catch{}}var ft=Math.clz32?Math.clz32:Ar,Sr=Math.log,br=Math.LN2;function Ar(l){return l>>>=0,l===0?32:31-(Sr(l)/br|0)|0}var Dn=256,Un=262144,Zn=4194304;function Oe(l){var t=l&42;if(t!==0)return t;switch(l&-l){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return l&261888;case 262144:case 524288:case 1048576:case 2097152:return l&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return l&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return l}}function Rn(l,t,e){var a=l.pendingLanes;if(a===0)return 0;var n=0,u=l.suspendedLanes,c=l.pingedLanes;l=l.warmLanes;var f=a&134217727;return f!==0?(a=f&~u,a!==0?n=Oe(a):(c&=f,c!==0?n=Oe(c):e||(e=f&~l,e!==0&&(n=Oe(e))))):(f=a&~u,f!==0?n=Oe(f):c!==0?n=Oe(c):e||(e=a&~l,e!==0&&(n=Oe(e)))),n===0?0:t!==0&&t!==n&&(t&u)===0&&(u=n&-n,e=t&-t,u>=e||u===32&&(e&4194048)!==0)?t:n}function Ra(l,t){return(l.pendingLanes&~(l.suspendedLanes&~l.pingedLanes)&t)===0}function xr(l,t){switch(l){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Z0(){var l=Zn;return Zn<<=1,(Zn&62914560)===0&&(Zn=4194304),l}function ic(l){for(var t=[],e=0;31>e;e++)t.push(l);return t}function Va(l,t){l.pendingLanes|=t,t!==268435456&&(l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0)}function Er(l,t,e,a,n,u){var c=l.pendingLanes;l.pendingLanes=e,l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0,l.expiredLanes&=e,l.entangledLanes&=e,l.errorRecoveryDisabledLanes&=e,l.shellSuspendCounter=0;var f=l.entanglements,r=l.expirationTimes,g=l.hiddenUpdates;for(e=c&~e;0<e;){var A=31-ft(e),z=1<<A;f[A]=0,r[A]=-1;var v=g[A];if(v!==null)for(g[A]=null,A=0;A<v.length;A++){var S=v[A];S!==null&&(S.lane&=-536870913)}e&=~z}a!==0&&R0(l,a,0),u!==0&&n===0&&l.tag!==0&&(l.suspendedLanes|=u&~(c&~t))}function R0(l,t,e){l.pendingLanes|=t,l.suspendedLanes&=~t;var a=31-ft(t);l.entangledLanes|=t,l.entanglements[a]=l.entanglements[a]|1073741824|e&261930}function V0(l,t){var e=l.entangledLanes|=t;for(l=l.entanglements;e;){var a=31-ft(e),n=1<<a;n&t|l[a]&t&&(l[a]|=t),e&=~n}}function q0(l,t){var e=t&-t;return e=(e&42)!==0?1:fc(e),(e&(l.suspendedLanes|t))!==0?0:e}function fc(l){switch(l){case 2:l=1;break;case 8:l=4;break;case 32:l=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:l=128;break;case 268435456:l=134217728;break;default:l=0}return l}function sc(l){return l&=-l,2<l?8<l?(l&134217727)!==0?32:268435456:8:2}function L0(){var l=D.p;return l!==0?l:(l=window.event,l===void 0?32:z2(l.type))}function Y0(l,t){var e=D.p;try{return D.p=l,t()}finally{D.p=e}}var ne=Math.random().toString(36).slice(2),Bl="__reactFiber$"+ne,Pl="__reactProps$"+ne,$e="__reactContainer$"+ne,rc="__reactEvents$"+ne,jr="__reactListeners$"+ne,zr="__reactHandles$"+ne,B0="__reactResources$"+ne,qa="__reactMarker$"+ne;function oc(l){delete l[Bl],delete l[Pl],delete l[rc],delete l[jr],delete l[zr]}function We(l){var t=l[Bl];if(t)return t;for(var e=l.parentNode;e;){if(t=e[$e]||e[Bl]){if(e=t.alternate,t.child!==null||e!==null&&e.child!==null)for(l=s2(l);l!==null;){if(e=l[Bl])return e;l=s2(l)}return t}l=e,e=l.parentNode}return null}function Ie(l){if(l=l[Bl]||l[$e]){var t=l.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return l}return null}function La(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l.stateNode;throw Error(d(33))}function Pe(l){var t=l[B0];return t||(t=l[B0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ql(l){l[qa]=!0}var G0=new Set,Q0={};function _e(l,t){la(l,t),la(l+"Capture",t)}function la(l,t){for(Q0[l]=t,l=0;l<t.length;l++)G0.add(t[l])}var Mr=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),X0={},K0={};function Hr(l){return nc.call(K0,l)?!0:nc.call(X0,l)?!1:Mr.test(l)?K0[l]=!0:(X0[l]=!0,!1)}function Vn(l,t,e){if(Hr(t))if(e===null)l.removeAttribute(t);else{switch(typeof e){case"undefined":case"function":case"symbol":l.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){l.removeAttribute(t);return}}l.setAttribute(t,""+e)}}function qn(l,t,e){if(e===null)l.removeAttribute(t);else{switch(typeof e){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(t);return}l.setAttribute(t,""+e)}}function qt(l,t,e,a){if(a===null)l.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(e);return}l.setAttributeNS(t,e,""+a)}}function vt(l){switch(typeof l){case"bigint":case"boolean":case"number":case"string":case"undefined":return l;case"object":return l;default:return""}}function J0(l){var t=l.type;return(l=l.nodeName)&&l.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Tr(l,t,e){var a=Object.getOwnPropertyDescriptor(l.constructor.prototype,t);if(!l.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,u=a.set;return Object.defineProperty(l,t,{configurable:!0,get:function(){return n.call(this)},set:function(c){e=""+c,u.call(this,c)}}),Object.defineProperty(l,t,{enumerable:a.enumerable}),{getValue:function(){return e},setValue:function(c){e=""+c},stopTracking:function(){l._valueTracker=null,delete l[t]}}}}function hc(l){if(!l._valueTracker){var t=J0(l)?"checked":"value";l._valueTracker=Tr(l,t,""+l[t])}}function w0(l){if(!l)return!1;var t=l._valueTracker;if(!t)return!0;var e=t.getValue(),a="";return l&&(a=J0(l)?l.checked?"true":"false":l.value),l=a,l!==e?(t.setValue(l),!0):!1}function Ln(l){if(l=l||(typeof document<"u"?document:void 0),typeof l>"u")return null;try{return l.activeElement||l.body}catch{return l.body}}var Nr=/[\n"\\]/g;function St(l){return l.replace(Nr,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function dc(l,t,e,a,n,u,c,f){l.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?l.type=c:l.removeAttribute("type"),t!=null?c==="number"?(t===0&&l.value===""||l.value!=t)&&(l.value=""+vt(t)):l.value!==""+vt(t)&&(l.value=""+vt(t)):c!=="submit"&&c!=="reset"||l.removeAttribute("value"),t!=null?mc(l,c,vt(t)):e!=null?mc(l,c,vt(e)):a!=null&&l.removeAttribute("value"),n==null&&u!=null&&(l.defaultChecked=!!u),n!=null&&(l.checked=n&&typeof n!="function"&&typeof n!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?l.name=""+vt(f):l.removeAttribute("name")}function F0(l,t,e,a,n,u,c,f){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(l.type=u),t!=null||e!=null){if(!(u!=="submit"&&u!=="reset"||t!=null)){hc(l);return}e=e!=null?""+vt(e):"",t=t!=null?""+vt(t):e,f||t===l.value||(l.value=t),l.defaultValue=t}a=a??n,a=typeof a!="function"&&typeof a!="symbol"&&!!a,l.checked=f?l.checked:!!a,l.defaultChecked=!!a,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(l.name=c),hc(l)}function mc(l,t,e){t==="number"&&Ln(l.ownerDocument)===l||l.defaultValue===""+e||(l.defaultValue=""+e)}function ta(l,t,e,a){if(l=l.options,t){t={};for(var n=0;n<e.length;n++)t["$"+e[n]]=!0;for(e=0;e<l.length;e++)n=t.hasOwnProperty("$"+l[e].value),l[e].selected!==n&&(l[e].selected=n),n&&a&&(l[e].defaultSelected=!0)}else{for(e=""+vt(e),t=null,n=0;n<l.length;n++){if(l[n].value===e){l[n].selected=!0,a&&(l[n].defaultSelected=!0);return}t!==null||l[n].disabled||(t=l[n])}t!==null&&(t.selected=!0)}}function k0(l,t,e){if(t!=null&&(t=""+vt(t),t!==l.value&&(l.value=t),e==null)){l.defaultValue!==t&&(l.defaultValue=t);return}l.defaultValue=e!=null?""+vt(e):""}function $0(l,t,e,a){if(t==null){if(a!=null){if(e!=null)throw Error(d(92));if(Nt(a)){if(1<a.length)throw Error(d(93));a=a[0]}e=a}e==null&&(e=""),t=e}e=vt(t),l.defaultValue=e,a=l.textContent,a===e&&a!==""&&a!==null&&(l.value=a),hc(l)}function ea(l,t){if(t){var e=l.firstChild;if(e&&e===l.lastChild&&e.nodeType===3){e.nodeValue=t;return}}l.textContent=t}var Or=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function W0(l,t,e){var a=t.indexOf("--")===0;e==null||typeof e=="boolean"||e===""?a?l.setProperty(t,""):t==="float"?l.cssFloat="":l[t]="":a?l.setProperty(t,e):typeof e!="number"||e===0||Or.has(t)?t==="float"?l.cssFloat=e:l[t]=(""+e).trim():l[t]=e+"px"}function I0(l,t,e){if(t!=null&&typeof t!="object")throw Error(d(62));if(l=l.style,e!=null){for(var a in e)!e.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?l.setProperty(a,""):a==="float"?l.cssFloat="":l[a]="");for(var n in t)a=t[n],t.hasOwnProperty(n)&&e[n]!==a&&W0(l,n,a)}else for(var u in t)t.hasOwnProperty(u)&&W0(l,u,t[u])}function yc(l){if(l.indexOf("-")===-1)return!1;switch(l){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _r=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Cr=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Yn(l){return Cr.test(""+l)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":l}function Lt(){}var pc=null;function gc(l){return l=l.target||l.srcElement||window,l.correspondingUseElement&&(l=l.correspondingUseElement),l.nodeType===3?l.parentNode:l}var aa=null,na=null;function P0(l){var t=Ie(l);if(t&&(l=t.stateNode)){var e=l[Pl]||null;l:switch(l=t.stateNode,t.type){case"input":if(dc(l,e.value,e.defaultValue,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name),t=e.name,e.type==="radio"&&t!=null){for(e=l;e.parentNode;)e=e.parentNode;for(e=e.querySelectorAll('input[name="'+St(""+t)+'"][type="radio"]'),t=0;t<e.length;t++){var a=e[t];if(a!==l&&a.form===l.form){var n=a[Pl]||null;if(!n)throw Error(d(90));dc(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<e.length;t++)a=e[t],a.form===l.form&&w0(a)}break l;case"textarea":k0(l,e.value,e.defaultValue);break l;case"select":t=e.value,t!=null&&ta(l,!!e.multiple,t,!1)}}}var vc=!1;function l1(l,t,e){if(vc)return l(t,e);vc=!0;try{var a=l(t);return a}finally{if(vc=!1,(aa!==null||na!==null)&&(Hu(),aa&&(t=aa,l=na,na=aa=null,P0(t),l)))for(t=0;t<l.length;t++)P0(l[t])}}function Ya(l,t){var e=l.stateNode;if(e===null)return null;var a=e[Pl]||null;if(a===null)return null;e=a[t];l:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(l=l.type,a=!(l==="button"||l==="input"||l==="select"||l==="textarea")),l=!a;break l;default:l=!1}if(l)return null;if(e&&typeof e!="function")throw Error(d(231,t,typeof e));return e}var Yt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Sc=!1;if(Yt)try{var Ba={};Object.defineProperty(Ba,"passive",{get:function(){Sc=!0}}),window.addEventListener("test",Ba,Ba),window.removeEventListener("test",Ba,Ba)}catch{Sc=!1}var ue=null,bc=null,Bn=null;function t1(){if(Bn)return Bn;var l,t=bc,e=t.length,a,n="value"in ue?ue.value:ue.textContent,u=n.length;for(l=0;l<e&&t[l]===n[l];l++);var c=e-l;for(a=1;a<=c&&t[e-a]===n[u-a];a++);return Bn=n.slice(l,1<a?1-a:void 0)}function Gn(l){var t=l.keyCode;return"charCode"in l?(l=l.charCode,l===0&&t===13&&(l=13)):l=t,l===10&&(l=13),32<=l||l===13?l:0}function Qn(){return!0}function e1(){return!1}function lt(l){function t(e,a,n,u,c){this._reactName=e,this._targetInst=n,this.type=a,this.nativeEvent=u,this.target=c,this.currentTarget=null;for(var f in l)l.hasOwnProperty(f)&&(e=l[f],this[f]=e?e(u):u[f]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Qn:e1,this.isPropagationStopped=e1,this}return N(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!="unknown"&&(e.returnValue=!1),this.isDefaultPrevented=Qn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!="unknown"&&(e.cancelBubble=!0),this.isPropagationStopped=Qn)},persist:function(){},isPersistent:Qn}),t}var Ce={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(l){return l.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xn=lt(Ce),Ga=N({},Ce,{view:0,detail:0}),Dr=lt(Ga),Ac,xc,Qa,Kn=N({},Ga,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jc,button:0,buttons:0,relatedTarget:function(l){return l.relatedTarget===void 0?l.fromElement===l.srcElement?l.toElement:l.fromElement:l.relatedTarget},movementX:function(l){return"movementX"in l?l.movementX:(l!==Qa&&(Qa&&l.type==="mousemove"?(Ac=l.screenX-Qa.screenX,xc=l.screenY-Qa.screenY):xc=Ac=0,Qa=l),Ac)},movementY:function(l){return"movementY"in l?l.movementY:xc}}),a1=lt(Kn),Ur=N({},Kn,{dataTransfer:0}),Zr=lt(Ur),Rr=N({},Ga,{relatedTarget:0}),Ec=lt(Rr),Vr=N({},Ce,{animationName:0,elapsedTime:0,pseudoElement:0}),qr=lt(Vr),Lr=N({},Ce,{clipboardData:function(l){return"clipboardData"in l?l.clipboardData:window.clipboardData}}),Yr=lt(Lr),Br=N({},Ce,{data:0}),n1=lt(Br),Gr={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qr={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Xr={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kr(l){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(l):(l=Xr[l])?!!t[l]:!1}function jc(){return Kr}var Jr=N({},Ga,{key:function(l){if(l.key){var t=Gr[l.key]||l.key;if(t!=="Unidentified")return t}return l.type==="keypress"?(l=Gn(l),l===13?"Enter":String.fromCharCode(l)):l.type==="keydown"||l.type==="keyup"?Qr[l.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jc,charCode:function(l){return l.type==="keypress"?Gn(l):0},keyCode:function(l){return l.type==="keydown"||l.type==="keyup"?l.keyCode:0},which:function(l){return l.type==="keypress"?Gn(l):l.type==="keydown"||l.type==="keyup"?l.keyCode:0}}),wr=lt(Jr),Fr=N({},Kn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),u1=lt(Fr),kr=N({},Ga,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jc}),$r=lt(kr),Wr=N({},Ce,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ir=lt(Wr),Pr=N({},Kn,{deltaX:function(l){return"deltaX"in l?l.deltaX:"wheelDeltaX"in l?-l.wheelDeltaX:0},deltaY:function(l){return"deltaY"in l?l.deltaY:"wheelDeltaY"in l?-l.wheelDeltaY:"wheelDelta"in l?-l.wheelDelta:0},deltaZ:0,deltaMode:0}),lo=lt(Pr),to=N({},Ce,{newState:0,oldState:0}),eo=lt(to),ao=[9,13,27,32],zc=Yt&&"CompositionEvent"in window,Xa=null;Yt&&"documentMode"in document&&(Xa=document.documentMode);var no=Yt&&"TextEvent"in window&&!Xa,c1=Yt&&(!zc||Xa&&8<Xa&&11>=Xa),i1=" ",f1=!1;function s1(l,t){switch(l){case"keyup":return ao.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function r1(l){return l=l.detail,typeof l=="object"&&"data"in l?l.data:null}var ua=!1;function uo(l,t){switch(l){case"compositionend":return r1(t);case"keypress":return t.which!==32?null:(f1=!0,i1);case"textInput":return l=t.data,l===i1&&f1?null:l;default:return null}}function co(l,t){if(ua)return l==="compositionend"||!zc&&s1(l,t)?(l=t1(),Bn=bc=ue=null,ua=!1,l):null;switch(l){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return c1&&t.locale!=="ko"?null:t.data;default:return null}}var io={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function o1(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t==="input"?!!io[l.type]:t==="textarea"}function h1(l,t,e,a){aa?na?na.push(a):na=[a]:aa=a,t=Uu(t,"onChange"),0<t.length&&(e=new Xn("onChange","change",null,e,a),l.push({event:e,listeners:t}))}var Ka=null,Ja=null;function fo(l){ks(l,0)}function Jn(l){var t=La(l);if(w0(t))return l}function d1(l,t){if(l==="change")return t}var m1=!1;if(Yt){var Mc;if(Yt){var Hc="oninput"in document;if(!Hc){var y1=document.createElement("div");y1.setAttribute("oninput","return;"),Hc=typeof y1.oninput=="function"}Mc=Hc}else Mc=!1;m1=Mc&&(!document.documentMode||9<document.documentMode)}function p1(){Ka&&(Ka.detachEvent("onpropertychange",g1),Ja=Ka=null)}function g1(l){if(l.propertyName==="value"&&Jn(Ja)){var t=[];h1(t,Ja,l,gc(l)),l1(fo,t)}}function so(l,t,e){l==="focusin"?(p1(),Ka=t,Ja=e,Ka.attachEvent("onpropertychange",g1)):l==="focusout"&&p1()}function ro(l){if(l==="selectionchange"||l==="keyup"||l==="keydown")return Jn(Ja)}function oo(l,t){if(l==="click")return Jn(t)}function ho(l,t){if(l==="input"||l==="change")return Jn(t)}function mo(l,t){return l===t&&(l!==0||1/l===1/t)||l!==l&&t!==t}var st=typeof Object.is=="function"?Object.is:mo;function wa(l,t){if(st(l,t))return!0;if(typeof l!="object"||l===null||typeof t!="object"||t===null)return!1;var e=Object.keys(l),a=Object.keys(t);if(e.length!==a.length)return!1;for(a=0;a<e.length;a++){var n=e[a];if(!nc.call(t,n)||!st(l[n],t[n]))return!1}return!0}function v1(l){for(;l&&l.firstChild;)l=l.firstChild;return l}function S1(l,t){var e=v1(l);l=0;for(var a;e;){if(e.nodeType===3){if(a=l+e.textContent.length,l<=t&&a>=t)return{node:e,offset:t-l};l=a}l:{for(;e;){if(e.nextSibling){e=e.nextSibling;break l}e=e.parentNode}e=void 0}e=v1(e)}}function b1(l,t){return l&&t?l===t?!0:l&&l.nodeType===3?!1:t&&t.nodeType===3?b1(l,t.parentNode):"contains"in l?l.contains(t):l.compareDocumentPosition?!!(l.compareDocumentPosition(t)&16):!1:!1}function A1(l){l=l!=null&&l.ownerDocument!=null&&l.ownerDocument.defaultView!=null?l.ownerDocument.defaultView:window;for(var t=Ln(l.document);t instanceof l.HTMLIFrameElement;){try{var e=typeof t.contentWindow.location.href=="string"}catch{e=!1}if(e)l=t.contentWindow;else break;t=Ln(l.document)}return t}function Tc(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t&&(t==="input"&&(l.type==="text"||l.type==="search"||l.type==="tel"||l.type==="url"||l.type==="password")||t==="textarea"||l.contentEditable==="true")}var yo=Yt&&"documentMode"in document&&11>=document.documentMode,ca=null,Nc=null,Fa=null,Oc=!1;function x1(l,t,e){var a=e.window===e?e.document:e.nodeType===9?e:e.ownerDocument;Oc||ca==null||ca!==Ln(a)||(a=ca,"selectionStart"in a&&Tc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Fa&&wa(Fa,a)||(Fa=a,a=Uu(Nc,"onSelect"),0<a.length&&(t=new Xn("onSelect","select",null,t,e),l.push({event:t,listeners:a}),t.target=ca)))}function De(l,t){var e={};return e[l.toLowerCase()]=t.toLowerCase(),e["Webkit"+l]="webkit"+t,e["Moz"+l]="moz"+t,e}var ia={animationend:De("Animation","AnimationEnd"),animationiteration:De("Animation","AnimationIteration"),animationstart:De("Animation","AnimationStart"),transitionrun:De("Transition","TransitionRun"),transitionstart:De("Transition","TransitionStart"),transitioncancel:De("Transition","TransitionCancel"),transitionend:De("Transition","TransitionEnd")},_c={},E1={};Yt&&(E1=document.createElement("div").style,"AnimationEvent"in window||(delete ia.animationend.animation,delete ia.animationiteration.animation,delete ia.animationstart.animation),"TransitionEvent"in window||delete ia.transitionend.transition);function Ue(l){if(_c[l])return _c[l];if(!ia[l])return l;var t=ia[l],e;for(e in t)if(t.hasOwnProperty(e)&&e in E1)return _c[l]=t[e];return l}var j1=Ue("animationend"),z1=Ue("animationiteration"),M1=Ue("animationstart"),po=Ue("transitionrun"),go=Ue("transitionstart"),vo=Ue("transitioncancel"),H1=Ue("transitionend"),T1=new Map,Cc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Cc.push("scrollEnd");function Ot(l,t){T1.set(l,t),_e(t,[l])}var wn=typeof reportError=="function"?reportError:function(l){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof l=="object"&&l!==null&&typeof l.message=="string"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",l);return}console.error(l)},bt=[],fa=0,Dc=0;function Fn(){for(var l=fa,t=Dc=fa=0;t<l;){var e=bt[t];bt[t++]=null;var a=bt[t];bt[t++]=null;var n=bt[t];bt[t++]=null;var u=bt[t];if(bt[t++]=null,a!==null&&n!==null){var c=a.pending;c===null?n.next=n:(n.next=c.next,c.next=n),a.pending=n}u!==0&&N1(e,n,u)}}function kn(l,t,e,a){bt[fa++]=l,bt[fa++]=t,bt[fa++]=e,bt[fa++]=a,Dc|=a,l.lanes|=a,l=l.alternate,l!==null&&(l.lanes|=a)}function Uc(l,t,e,a){return kn(l,t,e,a),$n(l)}function Ze(l,t){return kn(l,null,null,t),$n(l)}function N1(l,t,e){l.lanes|=e;var a=l.alternate;a!==null&&(a.lanes|=e);for(var n=!1,u=l.return;u!==null;)u.childLanes|=e,a=u.alternate,a!==null&&(a.childLanes|=e),u.tag===22&&(l=u.stateNode,l===null||l._visibility&1||(n=!0)),l=u,u=u.return;return l.tag===3?(u=l.stateNode,n&&t!==null&&(n=31-ft(e),l=u.hiddenUpdates,a=l[n],a===null?l[n]=[t]:a.push(t),t.lane=e|536870912),u):null}function $n(l){if(50<gn)throw gn=0,Qi=null,Error(d(185));for(var t=l.return;t!==null;)l=t,t=l.return;return l.tag===3?l.stateNode:null}var sa={};function So(l,t,e,a){this.tag=l,this.key=e,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function rt(l,t,e,a){return new So(l,t,e,a)}function Zc(l){return l=l.prototype,!(!l||!l.isReactComponent)}function Bt(l,t){var e=l.alternate;return e===null?(e=rt(l.tag,t,l.key,l.mode),e.elementType=l.elementType,e.type=l.type,e.stateNode=l.stateNode,e.alternate=l,l.alternate=e):(e.pendingProps=t,e.type=l.type,e.flags=0,e.subtreeFlags=0,e.deletions=null),e.flags=l.flags&65011712,e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,t=l.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},e.sibling=l.sibling,e.index=l.index,e.ref=l.ref,e.refCleanup=l.refCleanup,e}function O1(l,t){l.flags&=65011714;var e=l.alternate;return e===null?(l.childLanes=0,l.lanes=t,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,l.type=e.type,t=e.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),l}function Wn(l,t,e,a,n,u){var c=0;if(a=l,typeof l=="function")Zc(l)&&(c=1);else if(typeof l=="string")c=j6(l,e,L.current)?26:l==="html"||l==="head"||l==="body"?27:5;else l:switch(l){case Yl:return l=rt(31,e,t,n),l.elementType=Yl,l.lanes=u,l;case Ol:return Re(e.children,n,u,t);case B:c=8,n|=24;break;case il:return l=rt(12,e,t,n|2),l.elementType=il,l.lanes=u,l;case pt:return l=rt(13,e,t,n),l.elementType=pt,l.lanes=u,l;case Vl:return l=rt(19,e,t,n),l.elementType=Vl,l.lanes=u,l;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Zl:c=10;break l;case Fl:c=9;break l;case Al:c=11;break l;case Q:c=14;break l;case ol:c=16,a=null;break l}c=29,e=Error(d(130,l===null?"null":typeof l,"")),a=null}return t=rt(c,e,t,n),t.elementType=l,t.type=a,t.lanes=u,t}function Re(l,t,e,a){return l=rt(7,l,a,t),l.lanes=e,l}function Rc(l,t,e){return l=rt(6,l,null,t),l.lanes=e,l}function _1(l){var t=rt(18,null,null,0);return t.stateNode=l,t}function Vc(l,t,e){return t=rt(4,l.children!==null?l.children:[],l.key,t),t.lanes=e,t.stateNode={containerInfo:l.containerInfo,pendingChildren:null,implementation:l.implementation},t}var C1=new WeakMap;function At(l,t){if(typeof l=="object"&&l!==null){var e=C1.get(l);return e!==void 0?e:(t={value:l,source:t,stack:_0(t)},C1.set(l,t),t)}return{value:l,source:t,stack:_0(t)}}var ra=[],oa=0,In=null,ka=0,xt=[],Et=0,ce=null,Dt=1,Ut="";function Gt(l,t){ra[oa++]=ka,ra[oa++]=In,In=l,ka=t}function D1(l,t,e){xt[Et++]=Dt,xt[Et++]=Ut,xt[Et++]=ce,ce=l;var a=Dt;l=Ut;var n=32-ft(a)-1;a&=~(1<<n),e+=1;var u=32-ft(t)+n;if(30<u){var c=n-n%5;u=(a&(1<<c)-1).toString(32),a>>=c,n-=c,Dt=1<<32-ft(t)+n|e<<n|a,Ut=u+l}else Dt=1<<u|e<<n|a,Ut=l}function qc(l){l.return!==null&&(Gt(l,1),D1(l,1,0))}function Lc(l){for(;l===In;)In=ra[--oa],ra[oa]=null,ka=ra[--oa],ra[oa]=null;for(;l===ce;)ce=xt[--Et],xt[Et]=null,Ut=xt[--Et],xt[Et]=null,Dt=xt[--Et],xt[Et]=null}function U1(l,t){xt[Et++]=Dt,xt[Et++]=Ut,xt[Et++]=ce,Dt=t.id,Ut=t.overflow,ce=l}var Gl=null,vl=null,al=!1,ie=null,jt=!1,Yc=Error(d(519));function fe(l){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw $a(At(t,l)),Yc}function Z1(l){var t=l.stateNode,e=l.type,a=l.memoizedProps;switch(t[Bl]=l,t[Pl]=a,e){case"dialog":P("cancel",t),P("close",t);break;case"iframe":case"object":case"embed":P("load",t);break;case"video":case"audio":for(e=0;e<Sn.length;e++)P(Sn[e],t);break;case"source":P("error",t);break;case"img":case"image":case"link":P("error",t),P("load",t);break;case"details":P("toggle",t);break;case"input":P("invalid",t),F0(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":P("invalid",t);break;case"textarea":P("invalid",t),$0(t,a.value,a.defaultValue,a.children)}e=a.children,typeof e!="string"&&typeof e!="number"&&typeof e!="bigint"||t.textContent===""+e||a.suppressHydrationWarning===!0||Ps(t.textContent,e)?(a.popover!=null&&(P("beforetoggle",t),P("toggle",t)),a.onScroll!=null&&P("scroll",t),a.onScrollEnd!=null&&P("scrollend",t),a.onClick!=null&&(t.onclick=Lt),t=!0):t=!1,t||fe(l,!0)}function R1(l){for(Gl=l.return;Gl;)switch(Gl.tag){case 5:case 31:case 13:jt=!1;return;case 27:case 3:jt=!0;return;default:Gl=Gl.return}}function ha(l){if(l!==Gl)return!1;if(!al)return R1(l),al=!0,!1;var t=l.tag,e;if((e=t!==3&&t!==27)&&((e=t===5)&&(e=l.type,e=!(e!=="form"&&e!=="button")||n0(l.type,l.memoizedProps)),e=!e),e&&vl&&fe(l),R1(l),t===13){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(d(317));vl=f2(l)}else if(t===31){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(d(317));vl=f2(l)}else t===27?(t=vl,xe(l.type)?(l=s0,s0=null,vl=l):vl=t):vl=Gl?Mt(l.stateNode.nextSibling):null;return!0}function Ve(){vl=Gl=null,al=!1}function Bc(){var l=ie;return l!==null&&(nt===null?nt=l:nt.push.apply(nt,l),ie=null),l}function $a(l){ie===null?ie=[l]:ie.push(l)}var Gc=h(null),qe=null,Qt=null;function se(l,t,e){U(Gc,t._currentValue),t._currentValue=e}function Xt(l){l._currentValue=Gc.current,M(Gc)}function Qc(l,t,e){for(;l!==null;){var a=l.alternate;if((l.childLanes&t)!==t?(l.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),l===e)break;l=l.return}}function Xc(l,t,e,a){var n=l.child;for(n!==null&&(n.return=l);n!==null;){var u=n.dependencies;if(u!==null){var c=n.child;u=u.firstContext;l:for(;u!==null;){var f=u;u=n;for(var r=0;r<t.length;r++)if(f.context===t[r]){u.lanes|=e,f=u.alternate,f!==null&&(f.lanes|=e),Qc(u.return,e,l),a||(c=null);break l}u=f.next}}else if(n.tag===18){if(c=n.return,c===null)throw Error(d(341));c.lanes|=e,u=c.alternate,u!==null&&(u.lanes|=e),Qc(c,e,l),c=null}else c=n.child;if(c!==null)c.return=n;else for(c=n;c!==null;){if(c===l){c=null;break}if(n=c.sibling,n!==null){n.return=c.return,c=n;break}c=c.return}n=c}}function da(l,t,e,a){l=null;for(var n=t,u=!1;n!==null;){if(!u){if((n.flags&524288)!==0)u=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var c=n.alternate;if(c===null)throw Error(d(387));if(c=c.memoizedProps,c!==null){var f=n.type;st(n.pendingProps.value,c.value)||(l!==null?l.push(f):l=[f])}}else if(n===fl.current){if(c=n.alternate,c===null)throw Error(d(387));c.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(l!==null?l.push(jn):l=[jn])}n=n.return}l!==null&&Xc(t,l,e,a),t.flags|=262144}function Pn(l){for(l=l.firstContext;l!==null;){if(!st(l.context._currentValue,l.memoizedValue))return!0;l=l.next}return!1}function Le(l){qe=l,Qt=null,l=l.dependencies,l!==null&&(l.firstContext=null)}function Ql(l){return V1(qe,l)}function lu(l,t){return qe===null&&Le(l),V1(l,t)}function V1(l,t){var e=t._currentValue;if(t={context:t,memoizedValue:e,next:null},Qt===null){if(l===null)throw Error(d(308));Qt=t,l.dependencies={lanes:0,firstContext:t},l.flags|=524288}else Qt=Qt.next=t;return e}var bo=typeof AbortController<"u"?AbortController:function(){var l=[],t=this.signal={aborted:!1,addEventListener:function(e,a){l.push(a)}};this.abort=function(){t.aborted=!0,l.forEach(function(e){return e()})}},Ao=y.unstable_scheduleCallback,xo=y.unstable_NormalPriority,_l={$$typeof:Zl,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Kc(){return{controller:new bo,data:new Map,refCount:0}}function Wa(l){l.refCount--,l.refCount===0&&Ao(xo,function(){l.controller.abort()})}var Ia=null,Jc=0,ma=0,ya=null;function Eo(l,t){if(Ia===null){var e=Ia=[];Jc=0,ma=ki(),ya={status:"pending",value:void 0,then:function(a){e.push(a)}}}return Jc++,t.then(q1,q1),t}function q1(){if(--Jc===0&&Ia!==null){ya!==null&&(ya.status="fulfilled");var l=Ia;Ia=null,ma=0,ya=null;for(var t=0;t<l.length;t++)(0,l[t])()}}function jo(l,t){var e=[],a={status:"pending",value:null,reason:null,then:function(n){e.push(n)}};return l.then(function(){a.status="fulfilled",a.value=t;for(var n=0;n<e.length;n++)(0,e[n])(t)},function(n){for(a.status="rejected",a.reason=n,n=0;n<e.length;n++)(0,e[n])(void 0)}),a}var L1=x.S;x.S=function(l,t){Es=ct(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Eo(l,t),L1!==null&&L1(l,t)};var Ye=h(null);function wc(){var l=Ye.current;return l!==null?l:gl.pooledCache}function tu(l,t){t===null?U(Ye,Ye.current):U(Ye,t.pool)}function Y1(){var l=wc();return l===null?null:{parent:_l._currentValue,pool:l}}var pa=Error(d(460)),Fc=Error(d(474)),eu=Error(d(542)),au={then:function(){}};function B1(l){return l=l.status,l==="fulfilled"||l==="rejected"}function G1(l,t,e){switch(e=l[e],e===void 0?l.push(t):e!==t&&(t.then(Lt,Lt),t=e),t.status){case"fulfilled":return t.value;case"rejected":throw l=t.reason,X1(l),l;default:if(typeof t.status=="string")t.then(Lt,Lt);else{if(l=gl,l!==null&&100<l.shellSuspendCounter)throw Error(d(482));l=t,l.status="pending",l.then(function(a){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=a}},function(a){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw l=t.reason,X1(l),l}throw Ge=t,pa}}function Be(l){try{var t=l._init;return t(l._payload)}catch(e){throw e!==null&&typeof e=="object"&&typeof e.then=="function"?(Ge=e,pa):e}}var Ge=null;function Q1(){if(Ge===null)throw Error(d(459));var l=Ge;return Ge=null,l}function X1(l){if(l===pa||l===eu)throw Error(d(483))}var ga=null,Pa=0;function nu(l){var t=Pa;return Pa+=1,ga===null&&(ga=[]),G1(ga,l,t)}function ln(l,t){t=t.props.ref,l.ref=t!==void 0?t:null}function uu(l,t){throw t.$$typeof===ll?Error(d(525)):(l=Object.prototype.toString.call(t),Error(d(31,l==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":l)))}function K1(l){function t(m,o){if(l){var p=m.deletions;p===null?(m.deletions=[o],m.flags|=16):p.push(o)}}function e(m,o){if(!l)return null;for(;o!==null;)t(m,o),o=o.sibling;return null}function a(m){for(var o=new Map;m!==null;)m.key!==null?o.set(m.key,m):o.set(m.index,m),m=m.sibling;return o}function n(m,o){return m=Bt(m,o),m.index=0,m.sibling=null,m}function u(m,o,p){return m.index=p,l?(p=m.alternate,p!==null?(p=p.index,p<o?(m.flags|=67108866,o):p):(m.flags|=67108866,o)):(m.flags|=1048576,o)}function c(m){return l&&m.alternate===null&&(m.flags|=67108866),m}function f(m,o,p,E){return o===null||o.tag!==6?(o=Rc(p,m.mode,E),o.return=m,o):(o=n(o,p),o.return=m,o)}function r(m,o,p,E){var X=p.type;return X===Ol?A(m,o,p.props.children,E,p.key):o!==null&&(o.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===ol&&Be(X)===o.type)?(o=n(o,p.props),ln(o,p),o.return=m,o):(o=Wn(p.type,p.key,p.props,null,m.mode,E),ln(o,p),o.return=m,o)}function g(m,o,p,E){return o===null||o.tag!==4||o.stateNode.containerInfo!==p.containerInfo||o.stateNode.implementation!==p.implementation?(o=Vc(p,m.mode,E),o.return=m,o):(o=n(o,p.children||[]),o.return=m,o)}function A(m,o,p,E,X){return o===null||o.tag!==7?(o=Re(p,m.mode,E,X),o.return=m,o):(o=n(o,p),o.return=m,o)}function z(m,o,p){if(typeof o=="string"&&o!==""||typeof o=="number"||typeof o=="bigint")return o=Rc(""+o,m.mode,p),o.return=m,o;if(typeof o=="object"&&o!==null){switch(o.$$typeof){case jl:return p=Wn(o.type,o.key,o.props,null,m.mode,p),ln(p,o),p.return=m,p;case Nl:return o=Vc(o,m.mode,p),o.return=m,o;case ol:return o=Be(o),z(m,o,p)}if(Nt(o)||Jl(o))return o=Re(o,m.mode,p,null),o.return=m,o;if(typeof o.then=="function")return z(m,nu(o),p);if(o.$$typeof===Zl)return z(m,lu(m,o),p);uu(m,o)}return null}function v(m,o,p,E){var X=o!==null?o.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return X!==null?null:f(m,o,""+p,E);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case jl:return p.key===X?r(m,o,p,E):null;case Nl:return p.key===X?g(m,o,p,E):null;case ol:return p=Be(p),v(m,o,p,E)}if(Nt(p)||Jl(p))return X!==null?null:A(m,o,p,E,null);if(typeof p.then=="function")return v(m,o,nu(p),E);if(p.$$typeof===Zl)return v(m,o,lu(m,p),E);uu(m,p)}return null}function S(m,o,p,E,X){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return m=m.get(p)||null,f(o,m,""+E,X);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case jl:return m=m.get(E.key===null?p:E.key)||null,r(o,m,E,X);case Nl:return m=m.get(E.key===null?p:E.key)||null,g(o,m,E,X);case ol:return E=Be(E),S(m,o,p,E,X)}if(Nt(E)||Jl(E))return m=m.get(p)||null,A(o,m,E,X,null);if(typeof E.then=="function")return S(m,o,p,nu(E),X);if(E.$$typeof===Zl)return S(m,o,p,lu(o,E),X);uu(o,E)}return null}function V(m,o,p,E){for(var X=null,nl=null,Y=o,$=o=0,el=null;Y!==null&&$<p.length;$++){Y.index>$?(el=Y,Y=null):el=Y.sibling;var ul=v(m,Y,p[$],E);if(ul===null){Y===null&&(Y=el);break}l&&Y&&ul.alternate===null&&t(m,Y),o=u(ul,o,$),nl===null?X=ul:nl.sibling=ul,nl=ul,Y=el}if($===p.length)return e(m,Y),al&&Gt(m,$),X;if(Y===null){for(;$<p.length;$++)Y=z(m,p[$],E),Y!==null&&(o=u(Y,o,$),nl===null?X=Y:nl.sibling=Y,nl=Y);return al&&Gt(m,$),X}for(Y=a(Y);$<p.length;$++)el=S(Y,m,$,p[$],E),el!==null&&(l&&el.alternate!==null&&Y.delete(el.key===null?$:el.key),o=u(el,o,$),nl===null?X=el:nl.sibling=el,nl=el);return l&&Y.forEach(function(He){return t(m,He)}),al&&Gt(m,$),X}function K(m,o,p,E){if(p==null)throw Error(d(151));for(var X=null,nl=null,Y=o,$=o=0,el=null,ul=p.next();Y!==null&&!ul.done;$++,ul=p.next()){Y.index>$?(el=Y,Y=null):el=Y.sibling;var He=v(m,Y,ul.value,E);if(He===null){Y===null&&(Y=el);break}l&&Y&&He.alternate===null&&t(m,Y),o=u(He,o,$),nl===null?X=He:nl.sibling=He,nl=He,Y=el}if(ul.done)return e(m,Y),al&&Gt(m,$),X;if(Y===null){for(;!ul.done;$++,ul=p.next())ul=z(m,ul.value,E),ul!==null&&(o=u(ul,o,$),nl===null?X=ul:nl.sibling=ul,nl=ul);return al&&Gt(m,$),X}for(Y=a(Y);!ul.done;$++,ul=p.next())ul=S(Y,m,$,ul.value,E),ul!==null&&(l&&ul.alternate!==null&&Y.delete(ul.key===null?$:ul.key),o=u(ul,o,$),nl===null?X=ul:nl.sibling=ul,nl=ul);return l&&Y.forEach(function(Z6){return t(m,Z6)}),al&&Gt(m,$),X}function yl(m,o,p,E){if(typeof p=="object"&&p!==null&&p.type===Ol&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case jl:l:{for(var X=p.key;o!==null;){if(o.key===X){if(X=p.type,X===Ol){if(o.tag===7){e(m,o.sibling),E=n(o,p.props.children),E.return=m,m=E;break l}}else if(o.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===ol&&Be(X)===o.type){e(m,o.sibling),E=n(o,p.props),ln(E,p),E.return=m,m=E;break l}e(m,o);break}else t(m,o);o=o.sibling}p.type===Ol?(E=Re(p.props.children,m.mode,E,p.key),E.return=m,m=E):(E=Wn(p.type,p.key,p.props,null,m.mode,E),ln(E,p),E.return=m,m=E)}return c(m);case Nl:l:{for(X=p.key;o!==null;){if(o.key===X)if(o.tag===4&&o.stateNode.containerInfo===p.containerInfo&&o.stateNode.implementation===p.implementation){e(m,o.sibling),E=n(o,p.children||[]),E.return=m,m=E;break l}else{e(m,o);break}else t(m,o);o=o.sibling}E=Vc(p,m.mode,E),E.return=m,m=E}return c(m);case ol:return p=Be(p),yl(m,o,p,E)}if(Nt(p))return V(m,o,p,E);if(Jl(p)){if(X=Jl(p),typeof X!="function")throw Error(d(150));return p=X.call(p),K(m,o,p,E)}if(typeof p.then=="function")return yl(m,o,nu(p),E);if(p.$$typeof===Zl)return yl(m,o,lu(m,p),E);uu(m,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,o!==null&&o.tag===6?(e(m,o.sibling),E=n(o,p),E.return=m,m=E):(e(m,o),E=Rc(p,m.mode,E),E.return=m,m=E),c(m)):e(m,o)}return function(m,o,p,E){try{Pa=0;var X=yl(m,o,p,E);return ga=null,X}catch(Y){if(Y===pa||Y===eu)throw Y;var nl=rt(29,Y,null,m.mode);return nl.lanes=E,nl.return=m,nl}finally{}}}var Qe=K1(!0),J1=K1(!1),re=!1;function kc(l){l.updateQueue={baseState:l.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $c(l,t){l=l.updateQueue,t.updateQueue===l&&(t.updateQueue={baseState:l.baseState,firstBaseUpdate:l.firstBaseUpdate,lastBaseUpdate:l.lastBaseUpdate,shared:l.shared,callbacks:null})}function oe(l){return{lane:l,tag:0,payload:null,callback:null,next:null}}function he(l,t,e){var a=l.updateQueue;if(a===null)return null;if(a=a.shared,(cl&2)!==0){var n=a.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),a.pending=t,t=$n(l),N1(l,null,e),t}return kn(l,a,t,e),$n(l)}function tn(l,t,e){if(t=t.updateQueue,t!==null&&(t=t.shared,(e&4194048)!==0)){var a=t.lanes;a&=l.pendingLanes,e|=a,t.lanes=e,V0(l,e)}}function Wc(l,t){var e=l.updateQueue,a=l.alternate;if(a!==null&&(a=a.updateQueue,e===a)){var n=null,u=null;if(e=e.firstBaseUpdate,e!==null){do{var c={lane:e.lane,tag:e.tag,payload:e.payload,callback:null,next:null};u===null?n=u=c:u=u.next=c,e=e.next}while(e!==null);u===null?n=u=t:u=u.next=t}else n=u=t;e={baseState:a.baseState,firstBaseUpdate:n,lastBaseUpdate:u,shared:a.shared,callbacks:a.callbacks},l.updateQueue=e;return}l=e.lastBaseUpdate,l===null?e.firstBaseUpdate=t:l.next=t,e.lastBaseUpdate=t}var Ic=!1;function en(){if(Ic){var l=ya;if(l!==null)throw l}}function an(l,t,e,a){Ic=!1;var n=l.updateQueue;re=!1;var u=n.firstBaseUpdate,c=n.lastBaseUpdate,f=n.shared.pending;if(f!==null){n.shared.pending=null;var r=f,g=r.next;r.next=null,c===null?u=g:c.next=g,c=r;var A=l.alternate;A!==null&&(A=A.updateQueue,f=A.lastBaseUpdate,f!==c&&(f===null?A.firstBaseUpdate=g:f.next=g,A.lastBaseUpdate=r))}if(u!==null){var z=n.baseState;c=0,A=g=r=null,f=u;do{var v=f.lane&-536870913,S=v!==f.lane;if(S?(tl&v)===v:(a&v)===v){v!==0&&v===ma&&(Ic=!0),A!==null&&(A=A.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});l:{var V=l,K=f;v=t;var yl=e;switch(K.tag){case 1:if(V=K.payload,typeof V=="function"){z=V.call(yl,z,v);break l}z=V;break l;case 3:V.flags=V.flags&-65537|128;case 0:if(V=K.payload,v=typeof V=="function"?V.call(yl,z,v):V,v==null)break l;z=N({},z,v);break l;case 2:re=!0}}v=f.callback,v!==null&&(l.flags|=64,S&&(l.flags|=8192),S=n.callbacks,S===null?n.callbacks=[v]:S.push(v))}else S={lane:v,tag:f.tag,payload:f.payload,callback:f.callback,next:null},A===null?(g=A=S,r=z):A=A.next=S,c|=v;if(f=f.next,f===null){if(f=n.shared.pending,f===null)break;S=f,f=S.next,S.next=null,n.lastBaseUpdate=S,n.shared.pending=null}}while(!0);A===null&&(r=z),n.baseState=r,n.firstBaseUpdate=g,n.lastBaseUpdate=A,u===null&&(n.shared.lanes=0),ge|=c,l.lanes=c,l.memoizedState=z}}function w1(l,t){if(typeof l!="function")throw Error(d(191,l));l.call(t)}function F1(l,t){var e=l.callbacks;if(e!==null)for(l.callbacks=null,l=0;l<e.length;l++)w1(e[l],t)}var va=h(null),cu=h(0);function k1(l,t){l=Pt,U(cu,l),U(va,t),Pt=l|t.baseLanes}function Pc(){U(cu,Pt),U(va,va.current)}function li(){Pt=cu.current,M(va),M(cu)}var ot=h(null),zt=null;function de(l){var t=l.alternate;U(Ml,Ml.current&1),U(ot,l),zt===null&&(t===null||va.current!==null||t.memoizedState!==null)&&(zt=l)}function ti(l){U(Ml,Ml.current),U(ot,l),zt===null&&(zt=l)}function $1(l){l.tag===22?(U(Ml,Ml.current),U(ot,l),zt===null&&(zt=l)):me()}function me(){U(Ml,Ml.current),U(ot,ot.current)}function ht(l){M(ot),zt===l&&(zt=null),M(Ml)}var Ml=h(0);function iu(l){for(var t=l;t!==null;){if(t.tag===13){var e=t.memoizedState;if(e!==null&&(e=e.dehydrated,e===null||i0(e)||f0(e)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Kt=0,k=null,dl=null,Cl=null,fu=!1,Sa=!1,Xe=!1,su=0,nn=0,ba=null,zo=0;function xl(){throw Error(d(321))}function ei(l,t){if(t===null)return!1;for(var e=0;e<t.length&&e<l.length;e++)if(!st(l[e],t[e]))return!1;return!0}function ai(l,t,e,a,n,u){return Kt=u,k=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,x.H=l===null||l.memoizedState===null?Uf:vi,Xe=!1,u=e(a,n),Xe=!1,Sa&&(u=I1(t,e,a,n)),W1(l),u}function W1(l){x.H=fn;var t=dl!==null&&dl.next!==null;if(Kt=0,Cl=dl=k=null,fu=!1,nn=0,ba=null,t)throw Error(d(300));l===null||Dl||(l=l.dependencies,l!==null&&Pn(l)&&(Dl=!0))}function I1(l,t,e,a){k=l;var n=0;do{if(Sa&&(ba=null),nn=0,Sa=!1,25<=n)throw Error(d(301));if(n+=1,Cl=dl=null,l.updateQueue!=null){var u=l.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}x.H=Zf,u=t(e,a)}while(Sa);return u}function Mo(){var l=x.H,t=l.useState()[0];return t=typeof t.then=="function"?un(t):t,l=l.useState()[0],(dl!==null?dl.memoizedState:null)!==l&&(k.flags|=1024),t}function ni(){var l=su!==0;return su=0,l}function ui(l,t,e){t.updateQueue=l.updateQueue,t.flags&=-2053,l.lanes&=~e}function ci(l){if(fu){for(l=l.memoizedState;l!==null;){var t=l.queue;t!==null&&(t.pending=null),l=l.next}fu=!1}Kt=0,Cl=dl=k=null,Sa=!1,nn=su=0,ba=null}function $l(){var l={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cl===null?k.memoizedState=Cl=l:Cl=Cl.next=l,Cl}function Hl(){if(dl===null){var l=k.alternate;l=l!==null?l.memoizedState:null}else l=dl.next;var t=Cl===null?k.memoizedState:Cl.next;if(t!==null)Cl=t,dl=l;else{if(l===null)throw k.alternate===null?Error(d(467)):Error(d(310));dl=l,l={memoizedState:dl.memoizedState,baseState:dl.baseState,baseQueue:dl.baseQueue,queue:dl.queue,next:null},Cl===null?k.memoizedState=Cl=l:Cl=Cl.next=l}return Cl}function ru(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function un(l){var t=nn;return nn+=1,ba===null&&(ba=[]),l=G1(ba,l,t),t=k,(Cl===null?t.memoizedState:Cl.next)===null&&(t=t.alternate,x.H=t===null||t.memoizedState===null?Uf:vi),l}function ou(l){if(l!==null&&typeof l=="object"){if(typeof l.then=="function")return un(l);if(l.$$typeof===Zl)return Ql(l)}throw Error(d(438,String(l)))}function ii(l){var t=null,e=k.updateQueue;if(e!==null&&(t=e.memoCache),t==null){var a=k.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),e===null&&(e=ru(),k.updateQueue=e),e.memoCache=t,e=t.data[t.index],e===void 0)for(e=t.data[t.index]=Array(l),a=0;a<l;a++)e[a]=gt;return t.index++,e}function Jt(l,t){return typeof t=="function"?t(l):t}function hu(l){var t=Hl();return fi(t,dl,l)}function fi(l,t,e){var a=l.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=e;var n=l.baseQueue,u=a.pending;if(u!==null){if(n!==null){var c=n.next;n.next=u.next,u.next=c}t.baseQueue=n=u,a.pending=null}if(u=l.baseState,n===null)l.memoizedState=u;else{t=n.next;var f=c=null,r=null,g=t,A=!1;do{var z=g.lane&-536870913;if(z!==g.lane?(tl&z)===z:(Kt&z)===z){var v=g.revertLane;if(v===0)r!==null&&(r=r.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),z===ma&&(A=!0);else if((Kt&v)===v){g=g.next,v===ma&&(A=!0);continue}else z={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},r===null?(f=r=z,c=u):r=r.next=z,k.lanes|=v,ge|=v;z=g.action,Xe&&e(u,z),u=g.hasEagerState?g.eagerState:e(u,z)}else v={lane:z,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},r===null?(f=r=v,c=u):r=r.next=v,k.lanes|=z,ge|=z;g=g.next}while(g!==null&&g!==t);if(r===null?c=u:r.next=f,!st(u,l.memoizedState)&&(Dl=!0,A&&(e=ya,e!==null)))throw e;l.memoizedState=u,l.baseState=c,l.baseQueue=r,a.lastRenderedState=u}return n===null&&(a.lanes=0),[l.memoizedState,a.dispatch]}function si(l){var t=Hl(),e=t.queue;if(e===null)throw Error(d(311));e.lastRenderedReducer=l;var a=e.dispatch,n=e.pending,u=t.memoizedState;if(n!==null){e.pending=null;var c=n=n.next;do u=l(u,c.action),c=c.next;while(c!==n);st(u,t.memoizedState)||(Dl=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),e.lastRenderedState=u}return[u,a]}function P1(l,t,e){var a=k,n=Hl(),u=al;if(u){if(e===void 0)throw Error(d(407));e=e()}else e=t();var c=!st((dl||n).memoizedState,e);if(c&&(n.memoizedState=e,Dl=!0),n=n.queue,hi(ef.bind(null,a,n,l),[l]),n.getSnapshot!==t||c||Cl!==null&&Cl.memoizedState.tag&1){if(a.flags|=2048,Aa(9,{destroy:void 0},tf.bind(null,a,n,e,t),null),gl===null)throw Error(d(349));u||(Kt&127)!==0||lf(a,t,e)}return e}function lf(l,t,e){l.flags|=16384,l={getSnapshot:t,value:e},t=k.updateQueue,t===null?(t=ru(),k.updateQueue=t,t.stores=[l]):(e=t.stores,e===null?t.stores=[l]:e.push(l))}function tf(l,t,e,a){t.value=e,t.getSnapshot=a,af(t)&&nf(l)}function ef(l,t,e){return e(function(){af(t)&&nf(l)})}function af(l){var t=l.getSnapshot;l=l.value;try{var e=t();return!st(l,e)}catch{return!0}}function nf(l){var t=Ze(l,2);t!==null&&ut(t,l,2)}function ri(l){var t=$l();if(typeof l=="function"){var e=l;if(l=e(),Xe){ae(!0);try{e()}finally{ae(!1)}}}return t.memoizedState=t.baseState=l,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jt,lastRenderedState:l},t}function uf(l,t,e,a){return l.baseState=e,fi(l,dl,typeof a=="function"?a:Jt)}function Ho(l,t,e,a,n){if(yu(l))throw Error(d(485));if(l=t.action,l!==null){var u={payload:n,action:l,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){u.listeners.push(c)}};x.T!==null?e(!0):u.isTransition=!1,a(u),e=t.pending,e===null?(u.next=t.pending=u,cf(t,u)):(u.next=e.next,t.pending=e.next=u)}}function cf(l,t){var e=t.action,a=t.payload,n=l.state;if(t.isTransition){var u=x.T,c={};x.T=c;try{var f=e(n,a),r=x.S;r!==null&&r(c,f),ff(l,t,f)}catch(g){oi(l,t,g)}finally{u!==null&&c.types!==null&&(u.types=c.types),x.T=u}}else try{u=e(n,a),ff(l,t,u)}catch(g){oi(l,t,g)}}function ff(l,t,e){e!==null&&typeof e=="object"&&typeof e.then=="function"?e.then(function(a){sf(l,t,a)},function(a){return oi(l,t,a)}):sf(l,t,e)}function sf(l,t,e){t.status="fulfilled",t.value=e,rf(t),l.state=e,t=l.pending,t!==null&&(e=t.next,e===t?l.pending=null:(e=e.next,t.next=e,cf(l,e)))}function oi(l,t,e){var a=l.pending;if(l.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=e,rf(t),t=t.next;while(t!==a)}l.action=null}function rf(l){l=l.listeners;for(var t=0;t<l.length;t++)(0,l[t])()}function of(l,t){return t}function hf(l,t){if(al){var e=gl.formState;if(e!==null){l:{var a=k;if(al){if(vl){t:{for(var n=vl,u=jt;n.nodeType!==8;){if(!u){n=null;break t}if(n=Mt(n.nextSibling),n===null){n=null;break t}}u=n.data,n=u==="F!"||u==="F"?n:null}if(n){vl=Mt(n.nextSibling),a=n.data==="F!";break l}}fe(a)}a=!1}a&&(t=e[0])}}return e=$l(),e.memoizedState=e.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:of,lastRenderedState:t},e.queue=a,e=_f.bind(null,k,a),a.dispatch=e,a=ri(!1),u=gi.bind(null,k,!1,a.queue),a=$l(),n={state:t,dispatch:null,action:l,pending:null},a.queue=n,e=Ho.bind(null,k,n,u,e),n.dispatch=e,a.memoizedState=l,[t,e,!1]}function df(l){var t=Hl();return mf(t,dl,l)}function mf(l,t,e){if(t=fi(l,t,of)[0],l=hu(Jt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=un(t)}catch(c){throw c===pa?eu:c}else a=t;t=Hl();var n=t.queue,u=n.dispatch;return e!==t.memoizedState&&(k.flags|=2048,Aa(9,{destroy:void 0},To.bind(null,n,e),null)),[a,u,l]}function To(l,t){l.action=t}function yf(l){var t=Hl(),e=dl;if(e!==null)return mf(t,e,l);Hl(),t=t.memoizedState,e=Hl();var a=e.queue.dispatch;return e.memoizedState=l,[t,a,!1]}function Aa(l,t,e,a){return l={tag:l,create:e,deps:a,inst:t,next:null},t=k.updateQueue,t===null&&(t=ru(),k.updateQueue=t),e=t.lastEffect,e===null?t.lastEffect=l.next=l:(a=e.next,e.next=l,l.next=a,t.lastEffect=l),l}function pf(){return Hl().memoizedState}function du(l,t,e,a){var n=$l();k.flags|=l,n.memoizedState=Aa(1|t,{destroy:void 0},e,a===void 0?null:a)}function mu(l,t,e,a){var n=Hl();a=a===void 0?null:a;var u=n.memoizedState.inst;dl!==null&&a!==null&&ei(a,dl.memoizedState.deps)?n.memoizedState=Aa(t,u,e,a):(k.flags|=l,n.memoizedState=Aa(1|t,u,e,a))}function gf(l,t){du(8390656,8,l,t)}function hi(l,t){mu(2048,8,l,t)}function No(l){k.flags|=4;var t=k.updateQueue;if(t===null)t=ru(),k.updateQueue=t,t.events=[l];else{var e=t.events;e===null?t.events=[l]:e.push(l)}}function vf(l){var t=Hl().memoizedState;return No({ref:t,nextImpl:l}),function(){if((cl&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function Sf(l,t){return mu(4,2,l,t)}function bf(l,t){return mu(4,4,l,t)}function Af(l,t){if(typeof t=="function"){l=l();var e=t(l);return function(){typeof e=="function"?e():t(null)}}if(t!=null)return l=l(),t.current=l,function(){t.current=null}}function xf(l,t,e){e=e!=null?e.concat([l]):null,mu(4,4,Af.bind(null,t,l),e)}function di(){}function Ef(l,t){var e=Hl();t=t===void 0?null:t;var a=e.memoizedState;return t!==null&&ei(t,a[1])?a[0]:(e.memoizedState=[l,t],l)}function jf(l,t){var e=Hl();t=t===void 0?null:t;var a=e.memoizedState;if(t!==null&&ei(t,a[1]))return a[0];if(a=l(),Xe){ae(!0);try{l()}finally{ae(!1)}}return e.memoizedState=[a,t],a}function mi(l,t,e){return e===void 0||(Kt&1073741824)!==0&&(tl&261930)===0?l.memoizedState=t:(l.memoizedState=e,l=zs(),k.lanes|=l,ge|=l,e)}function zf(l,t,e,a){return st(e,t)?e:va.current!==null?(l=mi(l,e,a),st(l,t)||(Dl=!0),l):(Kt&42)===0||(Kt&1073741824)!==0&&(tl&261930)===0?(Dl=!0,l.memoizedState=e):(l=zs(),k.lanes|=l,ge|=l,t)}function Mf(l,t,e,a,n){var u=D.p;D.p=u!==0&&8>u?u:8;var c=x.T,f={};x.T=f,gi(l,!1,t,e);try{var r=n(),g=x.S;if(g!==null&&g(f,r),r!==null&&typeof r=="object"&&typeof r.then=="function"){var A=jo(r,a);cn(l,t,A,yt(l))}else cn(l,t,a,yt(l))}catch(z){cn(l,t,{then:function(){},status:"rejected",reason:z},yt())}finally{D.p=u,c!==null&&f.types!==null&&(c.types=f.types),x.T=c}}function Oo(){}function yi(l,t,e,a){if(l.tag!==5)throw Error(d(476));var n=Hf(l).queue;Mf(l,n,t,J,e===null?Oo:function(){return Tf(l),e(a)})}function Hf(l){var t=l.memoizedState;if(t!==null)return t;t={memoizedState:J,baseState:J,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jt,lastRenderedState:J},next:null};var e={};return t.next={memoizedState:e,baseState:e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jt,lastRenderedState:e},next:null},l.memoizedState=t,l=l.alternate,l!==null&&(l.memoizedState=t),t}function Tf(l){var t=Hf(l);t.next===null&&(t=l.alternate.memoizedState),cn(l,t.next.queue,{},yt())}function pi(){return Ql(jn)}function Nf(){return Hl().memoizedState}function Of(){return Hl().memoizedState}function _o(l){for(var t=l.return;t!==null;){switch(t.tag){case 24:case 3:var e=yt();l=oe(e);var a=he(t,l,e);a!==null&&(ut(a,t,e),tn(a,t,e)),t={cache:Kc()},l.payload=t;return}t=t.return}}function Co(l,t,e){var a=yt();e={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},yu(l)?Cf(t,e):(e=Uc(l,t,e,a),e!==null&&(ut(e,l,a),Df(e,t,a)))}function _f(l,t,e){var a=yt();cn(l,t,e,a)}function cn(l,t,e,a){var n={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null};if(yu(l))Cf(t,n);else{var u=l.alternate;if(l.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var c=t.lastRenderedState,f=u(c,e);if(n.hasEagerState=!0,n.eagerState=f,st(f,c))return kn(l,t,n,0),gl===null&&Fn(),!1}catch{}finally{}if(e=Uc(l,t,n,a),e!==null)return ut(e,l,a),Df(e,t,a),!0}return!1}function gi(l,t,e,a){if(a={lane:2,revertLane:ki(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},yu(l)){if(t)throw Error(d(479))}else t=Uc(l,e,a,2),t!==null&&ut(t,l,2)}function yu(l){var t=l.alternate;return l===k||t!==null&&t===k}function Cf(l,t){Sa=fu=!0;var e=l.pending;e===null?t.next=t:(t.next=e.next,e.next=t),l.pending=t}function Df(l,t,e){if((e&4194048)!==0){var a=t.lanes;a&=l.pendingLanes,e|=a,t.lanes=e,V0(l,e)}}var fn={readContext:Ql,use:ou,useCallback:xl,useContext:xl,useEffect:xl,useImperativeHandle:xl,useLayoutEffect:xl,useInsertionEffect:xl,useMemo:xl,useReducer:xl,useRef:xl,useState:xl,useDebugValue:xl,useDeferredValue:xl,useTransition:xl,useSyncExternalStore:xl,useId:xl,useHostTransitionStatus:xl,useFormState:xl,useActionState:xl,useOptimistic:xl,useMemoCache:xl,useCacheRefresh:xl};fn.useEffectEvent=xl;var Uf={readContext:Ql,use:ou,useCallback:function(l,t){return $l().memoizedState=[l,t===void 0?null:t],l},useContext:Ql,useEffect:gf,useImperativeHandle:function(l,t,e){e=e!=null?e.concat([l]):null,du(4194308,4,Af.bind(null,t,l),e)},useLayoutEffect:function(l,t){return du(4194308,4,l,t)},useInsertionEffect:function(l,t){du(4,2,l,t)},useMemo:function(l,t){var e=$l();t=t===void 0?null:t;var a=l();if(Xe){ae(!0);try{l()}finally{ae(!1)}}return e.memoizedState=[a,t],a},useReducer:function(l,t,e){var a=$l();if(e!==void 0){var n=e(t);if(Xe){ae(!0);try{e(t)}finally{ae(!1)}}}else n=t;return a.memoizedState=a.baseState=n,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:l,lastRenderedState:n},a.queue=l,l=l.dispatch=Co.bind(null,k,l),[a.memoizedState,l]},useRef:function(l){var t=$l();return l={current:l},t.memoizedState=l},useState:function(l){l=ri(l);var t=l.queue,e=_f.bind(null,k,t);return t.dispatch=e,[l.memoizedState,e]},useDebugValue:di,useDeferredValue:function(l,t){var e=$l();return mi(e,l,t)},useTransition:function(){var l=ri(!1);return l=Mf.bind(null,k,l.queue,!0,!1),$l().memoizedState=l,[!1,l]},useSyncExternalStore:function(l,t,e){var a=k,n=$l();if(al){if(e===void 0)throw Error(d(407));e=e()}else{if(e=t(),gl===null)throw Error(d(349));(tl&127)!==0||lf(a,t,e)}n.memoizedState=e;var u={value:e,getSnapshot:t};return n.queue=u,gf(ef.bind(null,a,u,l),[l]),a.flags|=2048,Aa(9,{destroy:void 0},tf.bind(null,a,u,e,t),null),e},useId:function(){var l=$l(),t=gl.identifierPrefix;if(al){var e=Ut,a=Dt;e=(a&~(1<<32-ft(a)-1)).toString(32)+e,t="_"+t+"R_"+e,e=su++,0<e&&(t+="H"+e.toString(32)),t+="_"}else e=zo++,t="_"+t+"r_"+e.toString(32)+"_";return l.memoizedState=t},useHostTransitionStatus:pi,useFormState:hf,useActionState:hf,useOptimistic:function(l){var t=$l();t.memoizedState=t.baseState=l;var e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=e,t=gi.bind(null,k,!0,e),e.dispatch=t,[l,t]},useMemoCache:ii,useCacheRefresh:function(){return $l().memoizedState=_o.bind(null,k)},useEffectEvent:function(l){var t=$l(),e={impl:l};return t.memoizedState=e,function(){if((cl&2)!==0)throw Error(d(440));return e.impl.apply(void 0,arguments)}}},vi={readContext:Ql,use:ou,useCallback:Ef,useContext:Ql,useEffect:hi,useImperativeHandle:xf,useInsertionEffect:Sf,useLayoutEffect:bf,useMemo:jf,useReducer:hu,useRef:pf,useState:function(){return hu(Jt)},useDebugValue:di,useDeferredValue:function(l,t){var e=Hl();return zf(e,dl.memoizedState,l,t)},useTransition:function(){var l=hu(Jt)[0],t=Hl().memoizedState;return[typeof l=="boolean"?l:un(l),t]},useSyncExternalStore:P1,useId:Nf,useHostTransitionStatus:pi,useFormState:df,useActionState:df,useOptimistic:function(l,t){var e=Hl();return uf(e,dl,l,t)},useMemoCache:ii,useCacheRefresh:Of};vi.useEffectEvent=vf;var Zf={readContext:Ql,use:ou,useCallback:Ef,useContext:Ql,useEffect:hi,useImperativeHandle:xf,useInsertionEffect:Sf,useLayoutEffect:bf,useMemo:jf,useReducer:si,useRef:pf,useState:function(){return si(Jt)},useDebugValue:di,useDeferredValue:function(l,t){var e=Hl();return dl===null?mi(e,l,t):zf(e,dl.memoizedState,l,t)},useTransition:function(){var l=si(Jt)[0],t=Hl().memoizedState;return[typeof l=="boolean"?l:un(l),t]},useSyncExternalStore:P1,useId:Nf,useHostTransitionStatus:pi,useFormState:yf,useActionState:yf,useOptimistic:function(l,t){var e=Hl();return dl!==null?uf(e,dl,l,t):(e.baseState=l,[l,e.queue.dispatch])},useMemoCache:ii,useCacheRefresh:Of};Zf.useEffectEvent=vf;function Si(l,t,e,a){t=l.memoizedState,e=e(a,t),e=e==null?t:N({},t,e),l.memoizedState=e,l.lanes===0&&(l.updateQueue.baseState=e)}var bi={enqueueSetState:function(l,t,e){l=l._reactInternals;var a=yt(),n=oe(a);n.payload=t,e!=null&&(n.callback=e),t=he(l,n,a),t!==null&&(ut(t,l,a),tn(t,l,a))},enqueueReplaceState:function(l,t,e){l=l._reactInternals;var a=yt(),n=oe(a);n.tag=1,n.payload=t,e!=null&&(n.callback=e),t=he(l,n,a),t!==null&&(ut(t,l,a),tn(t,l,a))},enqueueForceUpdate:function(l,t){l=l._reactInternals;var e=yt(),a=oe(e);a.tag=2,t!=null&&(a.callback=t),t=he(l,a,e),t!==null&&(ut(t,l,e),tn(t,l,e))}};function Rf(l,t,e,a,n,u,c){return l=l.stateNode,typeof l.shouldComponentUpdate=="function"?l.shouldComponentUpdate(a,u,c):t.prototype&&t.prototype.isPureReactComponent?!wa(e,a)||!wa(n,u):!0}function Vf(l,t,e,a){l=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(e,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(e,a),t.state!==l&&bi.enqueueReplaceState(t,t.state,null)}function Ke(l,t){var e=t;if("ref"in t){e={};for(var a in t)a!=="ref"&&(e[a]=t[a])}if(l=l.defaultProps){e===t&&(e=N({},e));for(var n in l)e[n]===void 0&&(e[n]=l[n])}return e}function qf(l){wn(l)}function Lf(l){console.error(l)}function Yf(l){wn(l)}function pu(l,t){try{var e=l.onUncaughtError;e(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Bf(l,t,e){try{var a=l.onCaughtError;a(e.value,{componentStack:e.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Ai(l,t,e){return e=oe(e),e.tag=3,e.payload={element:null},e.callback=function(){pu(l,t)},e}function Gf(l){return l=oe(l),l.tag=3,l}function Qf(l,t,e,a){var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var u=a.value;l.payload=function(){return n(u)},l.callback=function(){Bf(t,e,a)}}var c=e.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(l.callback=function(){Bf(t,e,a),typeof n!="function"&&(ve===null?ve=new Set([this]):ve.add(this));var f=a.stack;this.componentDidCatch(a.value,{componentStack:f!==null?f:""})})}function Do(l,t,e,a,n){if(e.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=e.alternate,t!==null&&da(t,e,n,!0),e=ot.current,e!==null){switch(e.tag){case 31:case 13:return zt===null?Tu():e.alternate===null&&El===0&&(El=3),e.flags&=-257,e.flags|=65536,e.lanes=n,a===au?e.flags|=16384:(t=e.updateQueue,t===null?e.updateQueue=new Set([a]):t.add(a),Ji(l,a,n)),!1;case 22:return e.flags|=65536,a===au?e.flags|=16384:(t=e.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},e.updateQueue=t):(e=t.retryQueue,e===null?t.retryQueue=new Set([a]):e.add(a)),Ji(l,a,n)),!1}throw Error(d(435,e.tag))}return Ji(l,a,n),Tu(),!1}if(al)return t=ot.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,a!==Yc&&(l=Error(d(422),{cause:a}),$a(At(l,e)))):(a!==Yc&&(t=Error(d(423),{cause:a}),$a(At(t,e))),l=l.current.alternate,l.flags|=65536,n&=-n,l.lanes|=n,a=At(a,e),n=Ai(l.stateNode,a,n),Wc(l,n),El!==4&&(El=2)),!1;var u=Error(d(520),{cause:a});if(u=At(u,e),pn===null?pn=[u]:pn.push(u),El!==4&&(El=2),t===null)return!0;a=At(a,e),e=t;do{switch(e.tag){case 3:return e.flags|=65536,l=n&-n,e.lanes|=l,l=Ai(e.stateNode,a,l),Wc(e,l),!1;case 1:if(t=e.type,u=e.stateNode,(e.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ve===null||!ve.has(u))))return e.flags|=65536,n&=-n,e.lanes|=n,n=Gf(n),Qf(n,l,e,a),Wc(e,n),!1}e=e.return}while(e!==null);return!1}var xi=Error(d(461)),Dl=!1;function Xl(l,t,e,a){t.child=l===null?J1(t,null,e,a):Qe(t,l.child,e,a)}function Xf(l,t,e,a,n){e=e.render;var u=t.ref;if("ref"in a){var c={};for(var f in a)f!=="ref"&&(c[f]=a[f])}else c=a;return Le(t),a=ai(l,t,e,c,u,n),f=ni(),l!==null&&!Dl?(ui(l,t,n),wt(l,t,n)):(al&&f&&qc(t),t.flags|=1,Xl(l,t,a,n),t.child)}function Kf(l,t,e,a,n){if(l===null){var u=e.type;return typeof u=="function"&&!Zc(u)&&u.defaultProps===void 0&&e.compare===null?(t.tag=15,t.type=u,Jf(l,t,u,a,n)):(l=Wn(e.type,null,a,t,t.mode,n),l.ref=t.ref,l.return=t,t.child=l)}if(u=l.child,!Oi(l,n)){var c=u.memoizedProps;if(e=e.compare,e=e!==null?e:wa,e(c,a)&&l.ref===t.ref)return wt(l,t,n)}return t.flags|=1,l=Bt(u,a),l.ref=t.ref,l.return=t,t.child=l}function Jf(l,t,e,a,n){if(l!==null){var u=l.memoizedProps;if(wa(u,a)&&l.ref===t.ref)if(Dl=!1,t.pendingProps=a=u,Oi(l,n))(l.flags&131072)!==0&&(Dl=!0);else return t.lanes=l.lanes,wt(l,t,n)}return Ei(l,t,e,a,n)}function wf(l,t,e,a){var n=a.children,u=l!==null?l.memoizedState:null;if(l===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|e:e,l!==null){for(a=t.child=l.child,n=0;a!==null;)n=n|a.lanes|a.childLanes,a=a.sibling;a=n&~u}else a=0,t.child=null;return Ff(l,t,u,e,a)}if((e&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},l!==null&&tu(t,u!==null?u.cachePool:null),u!==null?k1(t,u):Pc(),$1(t);else return a=t.lanes=536870912,Ff(l,t,u!==null?u.baseLanes|e:e,e,a)}else u!==null?(tu(t,u.cachePool),k1(t,u),me(),t.memoizedState=null):(l!==null&&tu(t,null),Pc(),me());return Xl(l,t,n,e),t.child}function sn(l,t){return l!==null&&l.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Ff(l,t,e,a,n){var u=wc();return u=u===null?null:{parent:_l._currentValue,pool:u},t.memoizedState={baseLanes:e,cachePool:u},l!==null&&tu(t,null),Pc(),$1(t),l!==null&&da(l,t,a,!0),t.childLanes=n,null}function gu(l,t){return t=Su({mode:t.mode,children:t.children},l.mode),t.ref=l.ref,l.child=t,t.return=l,t}function kf(l,t,e){return Qe(t,l.child,null,e),l=gu(t,t.pendingProps),l.flags|=2,ht(t),t.memoizedState=null,l}function Uo(l,t,e){var a=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,l===null){if(al){if(a.mode==="hidden")return l=gu(t,a),t.lanes=536870912,sn(null,l);if(ti(t),(l=vl)?(l=i2(l,jt),l=l!==null&&l.data==="&"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:ce!==null?{id:Dt,overflow:Ut}:null,retryLane:536870912,hydrationErrors:null},e=_1(l),e.return=t,t.child=e,Gl=t,vl=null)):l=null,l===null)throw fe(t);return t.lanes=536870912,null}return gu(t,a)}var u=l.memoizedState;if(u!==null){var c=u.dehydrated;if(ti(t),n)if(t.flags&256)t.flags&=-257,t=kf(l,t,e);else if(t.memoizedState!==null)t.child=l.child,t.flags|=128,t=null;else throw Error(d(558));else if(Dl||da(l,t,e,!1),n=(e&l.childLanes)!==0,Dl||n){if(a=gl,a!==null&&(c=q0(a,e),c!==0&&c!==u.retryLane))throw u.retryLane=c,Ze(l,c),ut(a,l,c),xi;Tu(),t=kf(l,t,e)}else l=u.treeContext,vl=Mt(c.nextSibling),Gl=t,al=!0,ie=null,jt=!1,l!==null&&U1(t,l),t=gu(t,a),t.flags|=4096;return t}return l=Bt(l.child,{mode:a.mode,children:a.children}),l.ref=t.ref,t.child=l,l.return=t,l}function vu(l,t){var e=t.ref;if(e===null)l!==null&&l.ref!==null&&(t.flags|=4194816);else{if(typeof e!="function"&&typeof e!="object")throw Error(d(284));(l===null||l.ref!==e)&&(t.flags|=4194816)}}function Ei(l,t,e,a,n){return Le(t),e=ai(l,t,e,a,void 0,n),a=ni(),l!==null&&!Dl?(ui(l,t,n),wt(l,t,n)):(al&&a&&qc(t),t.flags|=1,Xl(l,t,e,n),t.child)}function $f(l,t,e,a,n,u){return Le(t),t.updateQueue=null,e=I1(t,a,e,n),W1(l),a=ni(),l!==null&&!Dl?(ui(l,t,u),wt(l,t,u)):(al&&a&&qc(t),t.flags|=1,Xl(l,t,e,u),t.child)}function Wf(l,t,e,a,n){if(Le(t),t.stateNode===null){var u=sa,c=e.contextType;typeof c=="object"&&c!==null&&(u=Ql(c)),u=new e(a,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=bi,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=a,u.state=t.memoizedState,u.refs={},kc(t),c=e.contextType,u.context=typeof c=="object"&&c!==null?Ql(c):sa,u.state=t.memoizedState,c=e.getDerivedStateFromProps,typeof c=="function"&&(Si(t,e,c,a),u.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(c=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),c!==u.state&&bi.enqueueReplaceState(u,u.state,null),an(t,a,u,n),en(),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(l===null){u=t.stateNode;var f=t.memoizedProps,r=Ke(e,f);u.props=r;var g=u.context,A=e.contextType;c=sa,typeof A=="object"&&A!==null&&(c=Ql(A));var z=e.getDerivedStateFromProps;A=typeof z=="function"||typeof u.getSnapshotBeforeUpdate=="function",f=t.pendingProps!==f,A||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(f||g!==c)&&Vf(t,u,a,c),re=!1;var v=t.memoizedState;u.state=v,an(t,a,u,n),en(),g=t.memoizedState,f||v!==g||re?(typeof z=="function"&&(Si(t,e,z,a),g=t.memoizedState),(r=re||Rf(t,e,r,a,v,g,c))?(A||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=g),u.props=a,u.state=g,u.context=c,a=r):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{u=t.stateNode,$c(l,t),c=t.memoizedProps,A=Ke(e,c),u.props=A,z=t.pendingProps,v=u.context,g=e.contextType,r=sa,typeof g=="object"&&g!==null&&(r=Ql(g)),f=e.getDerivedStateFromProps,(g=typeof f=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(c!==z||v!==r)&&Vf(t,u,a,r),re=!1,v=t.memoizedState,u.state=v,an(t,a,u,n),en();var S=t.memoizedState;c!==z||v!==S||re||l!==null&&l.dependencies!==null&&Pn(l.dependencies)?(typeof f=="function"&&(Si(t,e,f,a),S=t.memoizedState),(A=re||Rf(t,e,A,a,v,S,r)||l!==null&&l.dependencies!==null&&Pn(l.dependencies))?(g||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(a,S,r),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(a,S,r)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||c===l.memoizedProps&&v===l.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||c===l.memoizedProps&&v===l.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=S),u.props=a,u.state=S,u.context=r,a=A):(typeof u.componentDidUpdate!="function"||c===l.memoizedProps&&v===l.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||c===l.memoizedProps&&v===l.memoizedState||(t.flags|=1024),a=!1)}return u=a,vu(l,t),a=(t.flags&128)!==0,u||a?(u=t.stateNode,e=a&&typeof e.getDerivedStateFromError!="function"?null:u.render(),t.flags|=1,l!==null&&a?(t.child=Qe(t,l.child,null,n),t.child=Qe(t,null,e,n)):Xl(l,t,e,n),t.memoizedState=u.state,l=t.child):l=wt(l,t,n),l}function If(l,t,e,a){return Ve(),t.flags|=256,Xl(l,t,e,a),t.child}var ji={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function zi(l){return{baseLanes:l,cachePool:Y1()}}function Mi(l,t,e){return l=l!==null?l.childLanes&~e:0,t&&(l|=mt),l}function Pf(l,t,e){var a=t.pendingProps,n=!1,u=(t.flags&128)!==0,c;if((c=u)||(c=l!==null&&l.memoizedState===null?!1:(Ml.current&2)!==0),c&&(n=!0,t.flags&=-129),c=(t.flags&32)!==0,t.flags&=-33,l===null){if(al){if(n?de(t):me(),(l=vl)?(l=i2(l,jt),l=l!==null&&l.data!=="&"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:ce!==null?{id:Dt,overflow:Ut}:null,retryLane:536870912,hydrationErrors:null},e=_1(l),e.return=t,t.child=e,Gl=t,vl=null)):l=null,l===null)throw fe(t);return f0(l)?t.lanes=32:t.lanes=536870912,null}var f=a.children;return a=a.fallback,n?(me(),n=t.mode,f=Su({mode:"hidden",children:f},n),a=Re(a,n,e,null),f.return=t,a.return=t,f.sibling=a,t.child=f,a=t.child,a.memoizedState=zi(e),a.childLanes=Mi(l,c,e),t.memoizedState=ji,sn(null,a)):(de(t),Hi(t,f))}var r=l.memoizedState;if(r!==null&&(f=r.dehydrated,f!==null)){if(u)t.flags&256?(de(t),t.flags&=-257,t=Ti(l,t,e)):t.memoizedState!==null?(me(),t.child=l.child,t.flags|=128,t=null):(me(),f=a.fallback,n=t.mode,a=Su({mode:"visible",children:a.children},n),f=Re(f,n,e,null),f.flags|=2,a.return=t,f.return=t,a.sibling=f,t.child=a,Qe(t,l.child,null,e),a=t.child,a.memoizedState=zi(e),a.childLanes=Mi(l,c,e),t.memoizedState=ji,t=sn(null,a));else if(de(t),f0(f)){if(c=f.nextSibling&&f.nextSibling.dataset,c)var g=c.dgst;c=g,a=Error(d(419)),a.stack="",a.digest=c,$a({value:a,source:null,stack:null}),t=Ti(l,t,e)}else if(Dl||da(l,t,e,!1),c=(e&l.childLanes)!==0,Dl||c){if(c=gl,c!==null&&(a=q0(c,e),a!==0&&a!==r.retryLane))throw r.retryLane=a,Ze(l,a),ut(c,l,a),xi;i0(f)||Tu(),t=Ti(l,t,e)}else i0(f)?(t.flags|=192,t.child=l.child,t=null):(l=r.treeContext,vl=Mt(f.nextSibling),Gl=t,al=!0,ie=null,jt=!1,l!==null&&U1(t,l),t=Hi(t,a.children),t.flags|=4096);return t}return n?(me(),f=a.fallback,n=t.mode,r=l.child,g=r.sibling,a=Bt(r,{mode:"hidden",children:a.children}),a.subtreeFlags=r.subtreeFlags&65011712,g!==null?f=Bt(g,f):(f=Re(f,n,e,null),f.flags|=2),f.return=t,a.return=t,a.sibling=f,t.child=a,sn(null,a),a=t.child,f=l.child.memoizedState,f===null?f=zi(e):(n=f.cachePool,n!==null?(r=_l._currentValue,n=n.parent!==r?{parent:r,pool:r}:n):n=Y1(),f={baseLanes:f.baseLanes|e,cachePool:n}),a.memoizedState=f,a.childLanes=Mi(l,c,e),t.memoizedState=ji,sn(l.child,a)):(de(t),e=l.child,l=e.sibling,e=Bt(e,{mode:"visible",children:a.children}),e.return=t,e.sibling=null,l!==null&&(c=t.deletions,c===null?(t.deletions=[l],t.flags|=16):c.push(l)),t.child=e,t.memoizedState=null,e)}function Hi(l,t){return t=Su({mode:"visible",children:t},l.mode),t.return=l,l.child=t}function Su(l,t){return l=rt(22,l,null,t),l.lanes=0,l}function Ti(l,t,e){return Qe(t,l.child,null,e),l=Hi(t,t.pendingProps.children),l.flags|=2,t.memoizedState=null,l}function ls(l,t,e){l.lanes|=t;var a=l.alternate;a!==null&&(a.lanes|=t),Qc(l.return,t,e)}function Ni(l,t,e,a,n,u){var c=l.memoizedState;c===null?l.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:e,tailMode:n,treeForkCount:u}:(c.isBackwards=t,c.rendering=null,c.renderingStartTime=0,c.last=a,c.tail=e,c.tailMode=n,c.treeForkCount=u)}function ts(l,t,e){var a=t.pendingProps,n=a.revealOrder,u=a.tail;a=a.children;var c=Ml.current,f=(c&2)!==0;if(f?(c=c&1|2,t.flags|=128):c&=1,U(Ml,c),Xl(l,t,a,e),a=al?ka:0,!f&&l!==null&&(l.flags&128)!==0)l:for(l=t.child;l!==null;){if(l.tag===13)l.memoizedState!==null&&ls(l,e,t);else if(l.tag===19)ls(l,e,t);else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break l;for(;l.sibling===null;){if(l.return===null||l.return===t)break l;l=l.return}l.sibling.return=l.return,l=l.sibling}switch(n){case"forwards":for(e=t.child,n=null;e!==null;)l=e.alternate,l!==null&&iu(l)===null&&(n=e),e=e.sibling;e=n,e===null?(n=t.child,t.child=null):(n=e.sibling,e.sibling=null),Ni(t,!1,n,e,u,a);break;case"backwards":case"unstable_legacy-backwards":for(e=null,n=t.child,t.child=null;n!==null;){if(l=n.alternate,l!==null&&iu(l)===null){t.child=n;break}l=n.sibling,n.sibling=e,e=n,n=l}Ni(t,!0,e,null,u,a);break;case"together":Ni(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function wt(l,t,e){if(l!==null&&(t.dependencies=l.dependencies),ge|=t.lanes,(e&t.childLanes)===0)if(l!==null){if(da(l,t,e,!1),(e&t.childLanes)===0)return null}else return null;if(l!==null&&t.child!==l.child)throw Error(d(153));if(t.child!==null){for(l=t.child,e=Bt(l,l.pendingProps),t.child=e,e.return=t;l.sibling!==null;)l=l.sibling,e=e.sibling=Bt(l,l.pendingProps),e.return=t;e.sibling=null}return t.child}function Oi(l,t){return(l.lanes&t)!==0?!0:(l=l.dependencies,!!(l!==null&&Pn(l)))}function Zo(l,t,e){switch(t.tag){case 3:kl(t,t.stateNode.containerInfo),se(t,_l,l.memoizedState.cache),Ve();break;case 27:case 5:Ua(t);break;case 4:kl(t,t.stateNode.containerInfo);break;case 10:se(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ti(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(de(t),t.flags|=128,null):(e&t.child.childLanes)!==0?Pf(l,t,e):(de(t),l=wt(l,t,e),l!==null?l.sibling:null);de(t);break;case 19:var n=(l.flags&128)!==0;if(a=(e&t.childLanes)!==0,a||(da(l,t,e,!1),a=(e&t.childLanes)!==0),n){if(a)return ts(l,t,e);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),U(Ml,Ml.current),a)break;return null;case 22:return t.lanes=0,wf(l,t,e,t.pendingProps);case 24:se(t,_l,l.memoizedState.cache)}return wt(l,t,e)}function es(l,t,e){if(l!==null)if(l.memoizedProps!==t.pendingProps)Dl=!0;else{if(!Oi(l,e)&&(t.flags&128)===0)return Dl=!1,Zo(l,t,e);Dl=(l.flags&131072)!==0}else Dl=!1,al&&(t.flags&1048576)!==0&&D1(t,ka,t.index);switch(t.lanes=0,t.tag){case 16:l:{var a=t.pendingProps;if(l=Be(t.elementType),t.type=l,typeof l=="function")Zc(l)?(a=Ke(l,a),t.tag=1,t=Wf(null,t,l,a,e)):(t.tag=0,t=Ei(null,t,l,a,e));else{if(l!=null){var n=l.$$typeof;if(n===Al){t.tag=11,t=Xf(null,t,l,a,e);break l}else if(n===Q){t.tag=14,t=Kf(null,t,l,a,e);break l}}throw t=Vt(l)||l,Error(d(306,t,""))}}return t;case 0:return Ei(l,t,t.type,t.pendingProps,e);case 1:return a=t.type,n=Ke(a,t.pendingProps),Wf(l,t,a,n,e);case 3:l:{if(kl(t,t.stateNode.containerInfo),l===null)throw Error(d(387));a=t.pendingProps;var u=t.memoizedState;n=u.element,$c(l,t),an(t,a,null,e);var c=t.memoizedState;if(a=c.cache,se(t,_l,a),a!==u.cache&&Xc(t,[_l],e,!0),en(),a=c.element,u.isDehydrated)if(u={element:a,isDehydrated:!1,cache:c.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=If(l,t,a,e);break l}else if(a!==n){n=At(Error(d(424)),t),$a(n),t=If(l,t,a,e);break l}else{switch(l=t.stateNode.containerInfo,l.nodeType){case 9:l=l.body;break;default:l=l.nodeName==="HTML"?l.ownerDocument.body:l}for(vl=Mt(l.firstChild),Gl=t,al=!0,ie=null,jt=!0,e=J1(t,null,a,e),t.child=e;e;)e.flags=e.flags&-3|4096,e=e.sibling}else{if(Ve(),a===n){t=wt(l,t,e);break l}Xl(l,t,a,e)}t=t.child}return t;case 26:return vu(l,t),l===null?(e=d2(t.type,null,t.pendingProps,null))?t.memoizedState=e:al||(e=t.type,l=t.pendingProps,a=Zu(W.current).createElement(e),a[Bl]=t,a[Pl]=l,Kl(a,e,l),ql(a),t.stateNode=a):t.memoizedState=d2(t.type,l.memoizedProps,t.pendingProps,l.memoizedState),null;case 27:return Ua(t),l===null&&al&&(a=t.stateNode=r2(t.type,t.pendingProps,W.current),Gl=t,jt=!0,n=vl,xe(t.type)?(s0=n,vl=Mt(a.firstChild)):vl=n),Xl(l,t,t.pendingProps.children,e),vu(l,t),l===null&&(t.flags|=4194304),t.child;case 5:return l===null&&al&&((n=a=vl)&&(a=o6(a,t.type,t.pendingProps,jt),a!==null?(t.stateNode=a,Gl=t,vl=Mt(a.firstChild),jt=!1,n=!0):n=!1),n||fe(t)),Ua(t),n=t.type,u=t.pendingProps,c=l!==null?l.memoizedProps:null,a=u.children,n0(n,u)?a=null:c!==null&&n0(n,c)&&(t.flags|=32),t.memoizedState!==null&&(n=ai(l,t,Mo,null,null,e),jn._currentValue=n),vu(l,t),Xl(l,t,a,e),t.child;case 6:return l===null&&al&&((l=e=vl)&&(e=h6(e,t.pendingProps,jt),e!==null?(t.stateNode=e,Gl=t,vl=null,l=!0):l=!1),l||fe(t)),null;case 13:return Pf(l,t,e);case 4:return kl(t,t.stateNode.containerInfo),a=t.pendingProps,l===null?t.child=Qe(t,null,a,e):Xl(l,t,a,e),t.child;case 11:return Xf(l,t,t.type,t.pendingProps,e);case 7:return Xl(l,t,t.pendingProps,e),t.child;case 8:return Xl(l,t,t.pendingProps.children,e),t.child;case 12:return Xl(l,t,t.pendingProps.children,e),t.child;case 10:return a=t.pendingProps,se(t,t.type,a.value),Xl(l,t,a.children,e),t.child;case 9:return n=t.type._context,a=t.pendingProps.children,Le(t),n=Ql(n),a=a(n),t.flags|=1,Xl(l,t,a,e),t.child;case 14:return Kf(l,t,t.type,t.pendingProps,e);case 15:return Jf(l,t,t.type,t.pendingProps,e);case 19:return ts(l,t,e);case 31:return Uo(l,t,e);case 22:return wf(l,t,e,t.pendingProps);case 24:return Le(t),a=Ql(_l),l===null?(n=wc(),n===null&&(n=gl,u=Kc(),n.pooledCache=u,u.refCount++,u!==null&&(n.pooledCacheLanes|=e),n=u),t.memoizedState={parent:a,cache:n},kc(t),se(t,_l,n)):((l.lanes&e)!==0&&($c(l,t),an(t,null,null,e),en()),n=l.memoizedState,u=t.memoizedState,n.parent!==a?(n={parent:a,cache:a},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),se(t,_l,a)):(a=u.cache,se(t,_l,a),a!==n.cache&&Xc(t,[_l],e,!0))),Xl(l,t,t.pendingProps.children,e),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function Ft(l){l.flags|=4}function _i(l,t,e,a,n){if((t=(l.mode&32)!==0)&&(t=!1),t){if(l.flags|=16777216,(n&335544128)===n)if(l.stateNode.complete)l.flags|=8192;else if(Ns())l.flags|=8192;else throw Ge=au,Fc}else l.flags&=-16777217}function as(l,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)l.flags&=-16777217;else if(l.flags|=16777216,!v2(t))if(Ns())l.flags|=8192;else throw Ge=au,Fc}function bu(l,t){t!==null&&(l.flags|=4),l.flags&16384&&(t=l.tag!==22?Z0():536870912,l.lanes|=t,za|=t)}function rn(l,t){if(!al)switch(l.tailMode){case"hidden":t=l.tail;for(var e=null;t!==null;)t.alternate!==null&&(e=t),t=t.sibling;e===null?l.tail=null:e.sibling=null;break;case"collapsed":e=l.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t||l.tail===null?l.tail=null:l.tail.sibling=null:a.sibling=null}}function Sl(l){var t=l.alternate!==null&&l.alternate.child===l.child,e=0,a=0;if(t)for(var n=l.child;n!==null;)e|=n.lanes|n.childLanes,a|=n.subtreeFlags&65011712,a|=n.flags&65011712,n.return=l,n=n.sibling;else for(n=l.child;n!==null;)e|=n.lanes|n.childLanes,a|=n.subtreeFlags,a|=n.flags,n.return=l,n=n.sibling;return l.subtreeFlags|=a,l.childLanes=e,t}function Ro(l,t,e){var a=t.pendingProps;switch(Lc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sl(t),null;case 1:return Sl(t),null;case 3:return e=t.stateNode,a=null,l!==null&&(a=l.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Xt(_l),zl(),e.pendingContext&&(e.context=e.pendingContext,e.pendingContext=null),(l===null||l.child===null)&&(ha(t)?Ft(t):l===null||l.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Bc())),Sl(t),null;case 26:var n=t.type,u=t.memoizedState;return l===null?(Ft(t),u!==null?(Sl(t),as(t,u)):(Sl(t),_i(t,n,null,a,e))):u?u!==l.memoizedState?(Ft(t),Sl(t),as(t,u)):(Sl(t),t.flags&=-16777217):(l=l.memoizedProps,l!==a&&Ft(t),Sl(t),_i(t,n,l,a,e)),null;case 27:if(_n(t),e=W.current,n=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==a&&Ft(t);else{if(!a){if(t.stateNode===null)throw Error(d(166));return Sl(t),null}l=L.current,ha(t)?Z1(t):(l=r2(n,a,e),t.stateNode=l,Ft(t))}return Sl(t),null;case 5:if(_n(t),n=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==a&&Ft(t);else{if(!a){if(t.stateNode===null)throw Error(d(166));return Sl(t),null}if(u=L.current,ha(t))Z1(t);else{var c=Zu(W.current);switch(u){case 1:u=c.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:u=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":u=c.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":u=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":u=c.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof a.is=="string"?c.createElement("select",{is:a.is}):c.createElement("select"),a.multiple?u.multiple=!0:a.size&&(u.size=a.size);break;default:u=typeof a.is=="string"?c.createElement(n,{is:a.is}):c.createElement(n)}}u[Bl]=t,u[Pl]=a;l:for(c=t.child;c!==null;){if(c.tag===5||c.tag===6)u.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break l;for(;c.sibling===null;){if(c.return===null||c.return===t)break l;c=c.return}c.sibling.return=c.return,c=c.sibling}t.stateNode=u;l:switch(Kl(u,n,a),n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break l;case"img":a=!0;break l;default:a=!1}a&&Ft(t)}}return Sl(t),_i(t,t.type,l===null?null:l.memoizedProps,t.pendingProps,e),null;case 6:if(l&&t.stateNode!=null)l.memoizedProps!==a&&Ft(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(d(166));if(l=W.current,ha(t)){if(l=t.stateNode,e=t.memoizedProps,a=null,n=Gl,n!==null)switch(n.tag){case 27:case 5:a=n.memoizedProps}l[Bl]=t,l=!!(l.nodeValue===e||a!==null&&a.suppressHydrationWarning===!0||Ps(l.nodeValue,e)),l||fe(t,!0)}else l=Zu(l).createTextNode(a),l[Bl]=t,t.stateNode=l}return Sl(t),null;case 31:if(e=t.memoizedState,l===null||l.memoizedState!==null){if(a=ha(t),e!==null){if(l===null){if(!a)throw Error(d(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(d(557));l[Bl]=t}else Ve(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Sl(t),l=!1}else e=Bc(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=e),l=!0;if(!l)return t.flags&256?(ht(t),t):(ht(t),null);if((t.flags&128)!==0)throw Error(d(558))}return Sl(t),null;case 13:if(a=t.memoizedState,l===null||l.memoizedState!==null&&l.memoizedState.dehydrated!==null){if(n=ha(t),a!==null&&a.dehydrated!==null){if(l===null){if(!n)throw Error(d(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(d(317));n[Bl]=t}else Ve(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Sl(t),n=!1}else n=Bc(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(ht(t),t):(ht(t),null)}return ht(t),(t.flags&128)!==0?(t.lanes=e,t):(e=a!==null,l=l!==null&&l.memoizedState!==null,e&&(a=t.child,n=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(n=a.alternate.memoizedState.cachePool.pool),u=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(u=a.memoizedState.cachePool.pool),u!==n&&(a.flags|=2048)),e!==l&&e&&(t.child.flags|=8192),bu(t,t.updateQueue),Sl(t),null);case 4:return zl(),l===null&&Pi(t.stateNode.containerInfo),Sl(t),null;case 10:return Xt(t.type),Sl(t),null;case 19:if(M(Ml),a=t.memoizedState,a===null)return Sl(t),null;if(n=(t.flags&128)!==0,u=a.rendering,u===null)if(n)rn(a,!1);else{if(El!==0||l!==null&&(l.flags&128)!==0)for(l=t.child;l!==null;){if(u=iu(l),u!==null){for(t.flags|=128,rn(a,!1),l=u.updateQueue,t.updateQueue=l,bu(t,l),t.subtreeFlags=0,l=e,e=t.child;e!==null;)O1(e,l),e=e.sibling;return U(Ml,Ml.current&1|2),al&&Gt(t,a.treeForkCount),t.child}l=l.sibling}a.tail!==null&&ct()>zu&&(t.flags|=128,n=!0,rn(a,!1),t.lanes=4194304)}else{if(!n)if(l=iu(u),l!==null){if(t.flags|=128,n=!0,l=l.updateQueue,t.updateQueue=l,bu(t,l),rn(a,!0),a.tail===null&&a.tailMode==="hidden"&&!u.alternate&&!al)return Sl(t),null}else 2*ct()-a.renderingStartTime>zu&&e!==536870912&&(t.flags|=128,n=!0,rn(a,!1),t.lanes=4194304);a.isBackwards?(u.sibling=t.child,t.child=u):(l=a.last,l!==null?l.sibling=u:t.child=u,a.last=u)}return a.tail!==null?(l=a.tail,a.rendering=l,a.tail=l.sibling,a.renderingStartTime=ct(),l.sibling=null,e=Ml.current,U(Ml,n?e&1|2:e&1),al&&Gt(t,a.treeForkCount),l):(Sl(t),null);case 22:case 23:return ht(t),li(),a=t.memoizedState!==null,l!==null?l.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(e&536870912)!==0&&(t.flags&128)===0&&(Sl(t),t.subtreeFlags&6&&(t.flags|=8192)):Sl(t),e=t.updateQueue,e!==null&&bu(t,e.retryQueue),e=null,l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(e=l.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==e&&(t.flags|=2048),l!==null&&M(Ye),null;case 24:return e=null,l!==null&&(e=l.memoizedState.cache),t.memoizedState.cache!==e&&(t.flags|=2048),Xt(_l),Sl(t),null;case 25:return null;case 30:return null}throw Error(d(156,t.tag))}function Vo(l,t){switch(Lc(t),t.tag){case 1:return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 3:return Xt(_l),zl(),l=t.flags,(l&65536)!==0&&(l&128)===0?(t.flags=l&-65537|128,t):null;case 26:case 27:case 5:return _n(t),null;case 31:if(t.memoizedState!==null){if(ht(t),t.alternate===null)throw Error(d(340));Ve()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 13:if(ht(t),l=t.memoizedState,l!==null&&l.dehydrated!==null){if(t.alternate===null)throw Error(d(340));Ve()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 19:return M(Ml),null;case 4:return zl(),null;case 10:return Xt(t.type),null;case 22:case 23:return ht(t),li(),l!==null&&M(Ye),l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 24:return Xt(_l),null;case 25:return null;default:return null}}function ns(l,t){switch(Lc(t),t.tag){case 3:Xt(_l),zl();break;case 26:case 27:case 5:_n(t);break;case 4:zl();break;case 31:t.memoizedState!==null&&ht(t);break;case 13:ht(t);break;case 19:M(Ml);break;case 10:Xt(t.type);break;case 22:case 23:ht(t),li(),l!==null&&M(Ye);break;case 24:Xt(_l)}}function on(l,t){try{var e=t.updateQueue,a=e!==null?e.lastEffect:null;if(a!==null){var n=a.next;e=n;do{if((e.tag&l)===l){a=void 0;var u=e.create,c=e.inst;a=u(),c.destroy=a}e=e.next}while(e!==n)}}catch(f){rl(t,t.return,f)}}function ye(l,t,e){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var u=n.next;a=u;do{if((a.tag&l)===l){var c=a.inst,f=c.destroy;if(f!==void 0){c.destroy=void 0,n=t;var r=e,g=f;try{g()}catch(A){rl(n,r,A)}}}a=a.next}while(a!==u)}}catch(A){rl(t,t.return,A)}}function us(l){var t=l.updateQueue;if(t!==null){var e=l.stateNode;try{F1(t,e)}catch(a){rl(l,l.return,a)}}}function cs(l,t,e){e.props=Ke(l.type,l.memoizedProps),e.state=l.memoizedState;try{e.componentWillUnmount()}catch(a){rl(l,t,a)}}function hn(l,t){try{var e=l.ref;if(e!==null){switch(l.tag){case 26:case 27:case 5:var a=l.stateNode;break;case 30:a=l.stateNode;break;default:a=l.stateNode}typeof e=="function"?l.refCleanup=e(a):e.current=a}}catch(n){rl(l,t,n)}}function Zt(l,t){var e=l.ref,a=l.refCleanup;if(e!==null)if(typeof a=="function")try{a()}catch(n){rl(l,t,n)}finally{l.refCleanup=null,l=l.alternate,l!=null&&(l.refCleanup=null)}else if(typeof e=="function")try{e(null)}catch(n){rl(l,t,n)}else e.current=null}function is(l){var t=l.type,e=l.memoizedProps,a=l.stateNode;try{l:switch(t){case"button":case"input":case"select":case"textarea":e.autoFocus&&a.focus();break l;case"img":e.src?a.src=e.src:e.srcSet&&(a.srcset=e.srcSet)}}catch(n){rl(l,l.return,n)}}function Ci(l,t,e){try{var a=l.stateNode;u6(a,l.type,e,t),a[Pl]=t}catch(n){rl(l,l.return,n)}}function fs(l){return l.tag===5||l.tag===3||l.tag===26||l.tag===27&&xe(l.type)||l.tag===4}function Di(l){l:for(;;){for(;l.sibling===null;){if(l.return===null||fs(l.return))return null;l=l.return}for(l.sibling.return=l.return,l=l.sibling;l.tag!==5&&l.tag!==6&&l.tag!==18;){if(l.tag===27&&xe(l.type)||l.flags&2||l.child===null||l.tag===4)continue l;l.child.return=l,l=l.child}if(!(l.flags&2))return l.stateNode}}function Ui(l,t,e){var a=l.tag;if(a===5||a===6)l=l.stateNode,t?(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e).insertBefore(l,t):(t=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.appendChild(l),e=e._reactRootContainer,e!=null||t.onclick!==null||(t.onclick=Lt));else if(a!==4&&(a===27&&xe(l.type)&&(e=l.stateNode,t=null),l=l.child,l!==null))for(Ui(l,t,e),l=l.sibling;l!==null;)Ui(l,t,e),l=l.sibling}function Au(l,t,e){var a=l.tag;if(a===5||a===6)l=l.stateNode,t?e.insertBefore(l,t):e.appendChild(l);else if(a!==4&&(a===27&&xe(l.type)&&(e=l.stateNode),l=l.child,l!==null))for(Au(l,t,e),l=l.sibling;l!==null;)Au(l,t,e),l=l.sibling}function ss(l){var t=l.stateNode,e=l.memoizedProps;try{for(var a=l.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Kl(t,a,e),t[Bl]=l,t[Pl]=e}catch(u){rl(l,l.return,u)}}var kt=!1,Ul=!1,Zi=!1,rs=typeof WeakSet=="function"?WeakSet:Set,Ll=null;function qo(l,t){if(l=l.containerInfo,e0=Gu,l=A1(l),Tc(l)){if("selectionStart"in l)var e={start:l.selectionStart,end:l.selectionEnd};else l:{e=(e=l.ownerDocument)&&e.defaultView||window;var a=e.getSelection&&e.getSelection();if(a&&a.rangeCount!==0){e=a.anchorNode;var n=a.anchorOffset,u=a.focusNode;a=a.focusOffset;try{e.nodeType,u.nodeType}catch{e=null;break l}var c=0,f=-1,r=-1,g=0,A=0,z=l,v=null;t:for(;;){for(var S;z!==e||n!==0&&z.nodeType!==3||(f=c+n),z!==u||a!==0&&z.nodeType!==3||(r=c+a),z.nodeType===3&&(c+=z.nodeValue.length),(S=z.firstChild)!==null;)v=z,z=S;for(;;){if(z===l)break t;if(v===e&&++g===n&&(f=c),v===u&&++A===a&&(r=c),(S=z.nextSibling)!==null)break;z=v,v=z.parentNode}z=S}e=f===-1||r===-1?null:{start:f,end:r}}else e=null}e=e||{start:0,end:0}}else e=null;for(a0={focusedElem:l,selectionRange:e},Gu=!1,Ll=t;Ll!==null;)if(t=Ll,l=t.child,(t.subtreeFlags&1028)!==0&&l!==null)l.return=t,Ll=l;else for(;Ll!==null;){switch(t=Ll,u=t.alternate,l=t.flags,t.tag){case 0:if((l&4)!==0&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(e=0;e<l.length;e++)n=l[e],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((l&1024)!==0&&u!==null){l=void 0,e=t,n=u.memoizedProps,u=u.memoizedState,a=e.stateNode;try{var V=Ke(e.type,n);l=a.getSnapshotBeforeUpdate(V,u),a.__reactInternalSnapshotBeforeUpdate=l}catch(K){rl(e,e.return,K)}}break;case 3:if((l&1024)!==0){if(l=t.stateNode.containerInfo,e=l.nodeType,e===9)c0(l);else if(e===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":c0(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((l&1024)!==0)throw Error(d(163))}if(l=t.sibling,l!==null){l.return=t.return,Ll=l;break}Ll=t.return}}function os(l,t,e){var a=e.flags;switch(e.tag){case 0:case 11:case 15:Wt(l,e),a&4&&on(5,e);break;case 1:if(Wt(l,e),a&4)if(l=e.stateNode,t===null)try{l.componentDidMount()}catch(c){rl(e,e.return,c)}else{var n=Ke(e.type,t.memoizedProps);t=t.memoizedState;try{l.componentDidUpdate(n,t,l.__reactInternalSnapshotBeforeUpdate)}catch(c){rl(e,e.return,c)}}a&64&&us(e),a&512&&hn(e,e.return);break;case 3:if(Wt(l,e),a&64&&(l=e.updateQueue,l!==null)){if(t=null,e.child!==null)switch(e.child.tag){case 27:case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}try{F1(l,t)}catch(c){rl(e,e.return,c)}}break;case 27:t===null&&a&4&&ss(e);case 26:case 5:Wt(l,e),t===null&&a&4&&is(e),a&512&&hn(e,e.return);break;case 12:Wt(l,e);break;case 31:Wt(l,e),a&4&&ms(l,e);break;case 13:Wt(l,e),a&4&&ys(l,e),a&64&&(l=e.memoizedState,l!==null&&(l=l.dehydrated,l!==null&&(e=wo.bind(null,e),d6(l,e))));break;case 22:if(a=e.memoizedState!==null||kt,!a){t=t!==null&&t.memoizedState!==null||Ul,n=kt;var u=Ul;kt=a,(Ul=t)&&!u?It(l,e,(e.subtreeFlags&8772)!==0):Wt(l,e),kt=n,Ul=u}break;case 30:break;default:Wt(l,e)}}function hs(l){var t=l.alternate;t!==null&&(l.alternate=null,hs(t)),l.child=null,l.deletions=null,l.sibling=null,l.tag===5&&(t=l.stateNode,t!==null&&oc(t)),l.stateNode=null,l.return=null,l.dependencies=null,l.memoizedProps=null,l.memoizedState=null,l.pendingProps=null,l.stateNode=null,l.updateQueue=null}var bl=null,tt=!1;function $t(l,t,e){for(e=e.child;e!==null;)ds(l,t,e),e=e.sibling}function ds(l,t,e){if(it&&typeof it.onCommitFiberUnmount=="function")try{it.onCommitFiberUnmount(Za,e)}catch{}switch(e.tag){case 26:Ul||Zt(e,t),$t(l,t,e),e.memoizedState?e.memoizedState.count--:e.stateNode&&(e=e.stateNode,e.parentNode.removeChild(e));break;case 27:Ul||Zt(e,t);var a=bl,n=tt;xe(e.type)&&(bl=e.stateNode,tt=!1),$t(l,t,e),An(e.stateNode),bl=a,tt=n;break;case 5:Ul||Zt(e,t);case 6:if(a=bl,n=tt,bl=null,$t(l,t,e),bl=a,tt=n,bl!==null)if(tt)try{(bl.nodeType===9?bl.body:bl.nodeName==="HTML"?bl.ownerDocument.body:bl).removeChild(e.stateNode)}catch(u){rl(e,t,u)}else try{bl.removeChild(e.stateNode)}catch(u){rl(e,t,u)}break;case 18:bl!==null&&(tt?(l=bl,u2(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,e.stateNode),Da(l)):u2(bl,e.stateNode));break;case 4:a=bl,n=tt,bl=e.stateNode.containerInfo,tt=!0,$t(l,t,e),bl=a,tt=n;break;case 0:case 11:case 14:case 15:ye(2,e,t),Ul||ye(4,e,t),$t(l,t,e);break;case 1:Ul||(Zt(e,t),a=e.stateNode,typeof a.componentWillUnmount=="function"&&cs(e,t,a)),$t(l,t,e);break;case 21:$t(l,t,e);break;case 22:Ul=(a=Ul)||e.memoizedState!==null,$t(l,t,e),Ul=a;break;default:$t(l,t,e)}}function ms(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null))){l=l.dehydrated;try{Da(l)}catch(e){rl(t,t.return,e)}}}function ys(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null&&(l=l.dehydrated,l!==null))))try{Da(l)}catch(e){rl(t,t.return,e)}}function Lo(l){switch(l.tag){case 31:case 13:case 19:var t=l.stateNode;return t===null&&(t=l.stateNode=new rs),t;case 22:return l=l.stateNode,t=l._retryCache,t===null&&(t=l._retryCache=new rs),t;default:throw Error(d(435,l.tag))}}function xu(l,t){var e=Lo(l);t.forEach(function(a){if(!e.has(a)){e.add(a);var n=Fo.bind(null,l,a);a.then(n,n)}})}function et(l,t){var e=t.deletions;if(e!==null)for(var a=0;a<e.length;a++){var n=e[a],u=l,c=t,f=c;l:for(;f!==null;){switch(f.tag){case 27:if(xe(f.type)){bl=f.stateNode,tt=!1;break l}break;case 5:bl=f.stateNode,tt=!1;break l;case 3:case 4:bl=f.stateNode.containerInfo,tt=!0;break l}f=f.return}if(bl===null)throw Error(d(160));ds(u,c,n),bl=null,tt=!1,u=n.alternate,u!==null&&(u.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ps(t,l),t=t.sibling}var _t=null;function ps(l,t){var e=l.alternate,a=l.flags;switch(l.tag){case 0:case 11:case 14:case 15:et(t,l),at(l),a&4&&(ye(3,l,l.return),on(3,l),ye(5,l,l.return));break;case 1:et(t,l),at(l),a&512&&(Ul||e===null||Zt(e,e.return)),a&64&&kt&&(l=l.updateQueue,l!==null&&(a=l.callbacks,a!==null&&(e=l.shared.hiddenCallbacks,l.shared.hiddenCallbacks=e===null?a:e.concat(a))));break;case 26:var n=_t;if(et(t,l),at(l),a&512&&(Ul||e===null||Zt(e,e.return)),a&4){var u=e!==null?e.memoizedState:null;if(a=l.memoizedState,e===null)if(a===null)if(l.stateNode===null){l:{a=l.type,e=l.memoizedProps,n=n.ownerDocument||n;t:switch(a){case"title":u=n.getElementsByTagName("title")[0],(!u||u[qa]||u[Bl]||u.namespaceURI==="http://www.w3.org/2000/svg"||u.hasAttribute("itemprop"))&&(u=n.createElement(a),n.head.insertBefore(u,n.querySelector("head > title"))),Kl(u,a,e),u[Bl]=l,ql(u),a=u;break l;case"link":var c=p2("link","href",n).get(a+(e.href||""));if(c){for(var f=0;f<c.length;f++)if(u=c[f],u.getAttribute("href")===(e.href==null||e.href===""?null:e.href)&&u.getAttribute("rel")===(e.rel==null?null:e.rel)&&u.getAttribute("title")===(e.title==null?null:e.title)&&u.getAttribute("crossorigin")===(e.crossOrigin==null?null:e.crossOrigin)){c.splice(f,1);break t}}u=n.createElement(a),Kl(u,a,e),n.head.appendChild(u);break;case"meta":if(c=p2("meta","content",n).get(a+(e.content||""))){for(f=0;f<c.length;f++)if(u=c[f],u.getAttribute("content")===(e.content==null?null:""+e.content)&&u.getAttribute("name")===(e.name==null?null:e.name)&&u.getAttribute("property")===(e.property==null?null:e.property)&&u.getAttribute("http-equiv")===(e.httpEquiv==null?null:e.httpEquiv)&&u.getAttribute("charset")===(e.charSet==null?null:e.charSet)){c.splice(f,1);break t}}u=n.createElement(a),Kl(u,a,e),n.head.appendChild(u);break;default:throw Error(d(468,a))}u[Bl]=l,ql(u),a=u}l.stateNode=a}else g2(n,l.type,l.stateNode);else l.stateNode=y2(n,a,l.memoizedProps);else u!==a?(u===null?e.stateNode!==null&&(e=e.stateNode,e.parentNode.removeChild(e)):u.count--,a===null?g2(n,l.type,l.stateNode):y2(n,a,l.memoizedProps)):a===null&&l.stateNode!==null&&Ci(l,l.memoizedProps,e.memoizedProps)}break;case 27:et(t,l),at(l),a&512&&(Ul||e===null||Zt(e,e.return)),e!==null&&a&4&&Ci(l,l.memoizedProps,e.memoizedProps);break;case 5:if(et(t,l),at(l),a&512&&(Ul||e===null||Zt(e,e.return)),l.flags&32){n=l.stateNode;try{ea(n,"")}catch(V){rl(l,l.return,V)}}a&4&&l.stateNode!=null&&(n=l.memoizedProps,Ci(l,n,e!==null?e.memoizedProps:n)),a&1024&&(Zi=!0);break;case 6:if(et(t,l),at(l),a&4){if(l.stateNode===null)throw Error(d(162));a=l.memoizedProps,e=l.stateNode;try{e.nodeValue=a}catch(V){rl(l,l.return,V)}}break;case 3:if(qu=null,n=_t,_t=Ru(t.containerInfo),et(t,l),_t=n,at(l),a&4&&e!==null&&e.memoizedState.isDehydrated)try{Da(t.containerInfo)}catch(V){rl(l,l.return,V)}Zi&&(Zi=!1,gs(l));break;case 4:a=_t,_t=Ru(l.stateNode.containerInfo),et(t,l),at(l),_t=a;break;case 12:et(t,l),at(l);break;case 31:et(t,l),at(l),a&4&&(a=l.updateQueue,a!==null&&(l.updateQueue=null,xu(l,a)));break;case 13:et(t,l),at(l),l.child.flags&8192&&l.memoizedState!==null!=(e!==null&&e.memoizedState!==null)&&(ju=ct()),a&4&&(a=l.updateQueue,a!==null&&(l.updateQueue=null,xu(l,a)));break;case 22:n=l.memoizedState!==null;var r=e!==null&&e.memoizedState!==null,g=kt,A=Ul;if(kt=g||n,Ul=A||r,et(t,l),Ul=A,kt=g,at(l),a&8192)l:for(t=l.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(e===null||r||kt||Ul||Je(l)),e=null,t=l;;){if(t.tag===5||t.tag===26){if(e===null){r=e=t;try{if(u=r.stateNode,n)c=u.style,typeof c.setProperty=="function"?c.setProperty("display","none","important"):c.display="none";else{f=r.stateNode;var z=r.memoizedProps.style,v=z!=null&&z.hasOwnProperty("display")?z.display:null;f.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(V){rl(r,r.return,V)}}}else if(t.tag===6){if(e===null){r=t;try{r.stateNode.nodeValue=n?"":r.memoizedProps}catch(V){rl(r,r.return,V)}}}else if(t.tag===18){if(e===null){r=t;try{var S=r.stateNode;n?c2(S,!0):c2(r.stateNode,!1)}catch(V){rl(r,r.return,V)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===l)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break l;for(;t.sibling===null;){if(t.return===null||t.return===l)break l;e===t&&(e=null),t=t.return}e===t&&(e=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=l.updateQueue,a!==null&&(e=a.retryQueue,e!==null&&(a.retryQueue=null,xu(l,e))));break;case 19:et(t,l),at(l),a&4&&(a=l.updateQueue,a!==null&&(l.updateQueue=null,xu(l,a)));break;case 30:break;case 21:break;default:et(t,l),at(l)}}function at(l){var t=l.flags;if(t&2){try{for(var e,a=l.return;a!==null;){if(fs(a)){e=a;break}a=a.return}if(e==null)throw Error(d(160));switch(e.tag){case 27:var n=e.stateNode,u=Di(l);Au(l,u,n);break;case 5:var c=e.stateNode;e.flags&32&&(ea(c,""),e.flags&=-33);var f=Di(l);Au(l,f,c);break;case 3:case 4:var r=e.stateNode.containerInfo,g=Di(l);Ui(l,g,r);break;default:throw Error(d(161))}}catch(A){rl(l,l.return,A)}l.flags&=-3}t&4096&&(l.flags&=-4097)}function gs(l){if(l.subtreeFlags&1024)for(l=l.child;l!==null;){var t=l;gs(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),l=l.sibling}}function Wt(l,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)os(l,t.alternate,t),t=t.sibling}function Je(l){for(l=l.child;l!==null;){var t=l;switch(t.tag){case 0:case 11:case 14:case 15:ye(4,t,t.return),Je(t);break;case 1:Zt(t,t.return);var e=t.stateNode;typeof e.componentWillUnmount=="function"&&cs(t,t.return,e),Je(t);break;case 27:An(t.stateNode);case 26:case 5:Zt(t,t.return),Je(t);break;case 22:t.memoizedState===null&&Je(t);break;case 30:Je(t);break;default:Je(t)}l=l.sibling}}function It(l,t,e){for(e=e&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,n=l,u=t,c=u.flags;switch(u.tag){case 0:case 11:case 15:It(n,u,e),on(4,u);break;case 1:if(It(n,u,e),a=u,n=a.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(g){rl(a,a.return,g)}if(a=u,n=a.updateQueue,n!==null){var f=a.stateNode;try{var r=n.shared.hiddenCallbacks;if(r!==null)for(n.shared.hiddenCallbacks=null,n=0;n<r.length;n++)w1(r[n],f)}catch(g){rl(a,a.return,g)}}e&&c&64&&us(u),hn(u,u.return);break;case 27:ss(u);case 26:case 5:It(n,u,e),e&&a===null&&c&4&&is(u),hn(u,u.return);break;case 12:It(n,u,e);break;case 31:It(n,u,e),e&&c&4&&ms(n,u);break;case 13:It(n,u,e),e&&c&4&&ys(n,u);break;case 22:u.memoizedState===null&&It(n,u,e),hn(u,u.return);break;case 30:break;default:It(n,u,e)}t=t.sibling}}function Ri(l,t){var e=null;l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(e=l.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==e&&(l!=null&&l.refCount++,e!=null&&Wa(e))}function Vi(l,t){l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&Wa(l))}function Ct(l,t,e,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)vs(l,t,e,a),t=t.sibling}function vs(l,t,e,a){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Ct(l,t,e,a),n&2048&&on(9,t);break;case 1:Ct(l,t,e,a);break;case 3:Ct(l,t,e,a),n&2048&&(l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&Wa(l)));break;case 12:if(n&2048){Ct(l,t,e,a),l=t.stateNode;try{var u=t.memoizedProps,c=u.id,f=u.onPostCommit;typeof f=="function"&&f(c,t.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(r){rl(t,t.return,r)}}else Ct(l,t,e,a);break;case 31:Ct(l,t,e,a);break;case 13:Ct(l,t,e,a);break;case 23:break;case 22:u=t.stateNode,c=t.alternate,t.memoizedState!==null?u._visibility&2?Ct(l,t,e,a):dn(l,t):u._visibility&2?Ct(l,t,e,a):(u._visibility|=2,xa(l,t,e,a,(t.subtreeFlags&10256)!==0||!1)),n&2048&&Ri(c,t);break;case 24:Ct(l,t,e,a),n&2048&&Vi(t.alternate,t);break;default:Ct(l,t,e,a)}}function xa(l,t,e,a,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=l,c=t,f=e,r=a,g=c.flags;switch(c.tag){case 0:case 11:case 15:xa(u,c,f,r,n),on(8,c);break;case 23:break;case 22:var A=c.stateNode;c.memoizedState!==null?A._visibility&2?xa(u,c,f,r,n):dn(u,c):(A._visibility|=2,xa(u,c,f,r,n)),n&&g&2048&&Ri(c.alternate,c);break;case 24:xa(u,c,f,r,n),n&&g&2048&&Vi(c.alternate,c);break;default:xa(u,c,f,r,n)}t=t.sibling}}function dn(l,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var e=l,a=t,n=a.flags;switch(a.tag){case 22:dn(e,a),n&2048&&Ri(a.alternate,a);break;case 24:dn(e,a),n&2048&&Vi(a.alternate,a);break;default:dn(e,a)}t=t.sibling}}var mn=8192;function Ea(l,t,e){if(l.subtreeFlags&mn)for(l=l.child;l!==null;)Ss(l,t,e),l=l.sibling}function Ss(l,t,e){switch(l.tag){case 26:Ea(l,t,e),l.flags&mn&&l.memoizedState!==null&&z6(e,_t,l.memoizedState,l.memoizedProps);break;case 5:Ea(l,t,e);break;case 3:case 4:var a=_t;_t=Ru(l.stateNode.containerInfo),Ea(l,t,e),_t=a;break;case 22:l.memoizedState===null&&(a=l.alternate,a!==null&&a.memoizedState!==null?(a=mn,mn=16777216,Ea(l,t,e),mn=a):Ea(l,t,e));break;default:Ea(l,t,e)}}function bs(l){var t=l.alternate;if(t!==null&&(l=t.child,l!==null)){t.child=null;do t=l.sibling,l.sibling=null,l=t;while(l!==null)}}function yn(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var e=0;e<t.length;e++){var a=t[e];Ll=a,xs(a,l)}bs(l)}if(l.subtreeFlags&10256)for(l=l.child;l!==null;)As(l),l=l.sibling}function As(l){switch(l.tag){case 0:case 11:case 15:yn(l),l.flags&2048&&ye(9,l,l.return);break;case 3:yn(l);break;case 12:yn(l);break;case 22:var t=l.stateNode;l.memoizedState!==null&&t._visibility&2&&(l.return===null||l.return.tag!==13)?(t._visibility&=-3,Eu(l)):yn(l);break;default:yn(l)}}function Eu(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var e=0;e<t.length;e++){var a=t[e];Ll=a,xs(a,l)}bs(l)}for(l=l.child;l!==null;){switch(t=l,t.tag){case 0:case 11:case 15:ye(8,t,t.return),Eu(t);break;case 22:e=t.stateNode,e._visibility&2&&(e._visibility&=-3,Eu(t));break;default:Eu(t)}l=l.sibling}}function xs(l,t){for(;Ll!==null;){var e=Ll;switch(e.tag){case 0:case 11:case 15:ye(8,e,t);break;case 23:case 22:if(e.memoizedState!==null&&e.memoizedState.cachePool!==null){var a=e.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Wa(e.memoizedState.cache)}if(a=e.child,a!==null)a.return=e,Ll=a;else l:for(e=l;Ll!==null;){a=Ll;var n=a.sibling,u=a.return;if(hs(a),a===e){Ll=null;break l}if(n!==null){n.return=u,Ll=n;break l}Ll=u}}}var Yo={getCacheForType:function(l){var t=Ql(_l),e=t.data.get(l);return e===void 0&&(e=l(),t.data.set(l,e)),e},cacheSignal:function(){return Ql(_l).controller.signal}},Bo=typeof WeakMap=="function"?WeakMap:Map,cl=0,gl=null,I=null,tl=0,sl=0,dt=null,pe=!1,ja=!1,qi=!1,Pt=0,El=0,ge=0,we=0,Li=0,mt=0,za=0,pn=null,nt=null,Yi=!1,ju=0,Es=0,zu=1/0,Mu=null,ve=null,Rl=0,Se=null,Ma=null,le=0,Bi=0,Gi=null,js=null,gn=0,Qi=null;function yt(){return(cl&2)!==0&&tl!==0?tl&-tl:x.T!==null?ki():L0()}function zs(){if(mt===0)if((tl&536870912)===0||al){var l=Un;Un<<=1,(Un&3932160)===0&&(Un=262144),mt=l}else mt=536870912;return l=ot.current,l!==null&&(l.flags|=32),mt}function ut(l,t,e){(l===gl&&(sl===2||sl===9)||l.cancelPendingCommit!==null)&&(Ha(l,0),be(l,tl,mt,!1)),Va(l,e),((cl&2)===0||l!==gl)&&(l===gl&&((cl&2)===0&&(we|=e),El===4&&be(l,tl,mt,!1)),Rt(l))}function Ms(l,t,e){if((cl&6)!==0)throw Error(d(327));var a=!e&&(t&127)===0&&(t&l.expiredLanes)===0||Ra(l,t),n=a?Xo(l,t):Ki(l,t,!0),u=a;do{if(n===0){ja&&!a&&be(l,t,0,!1);break}else{if(e=l.current.alternate,u&&!Go(e)){n=Ki(l,t,!1),u=!1;continue}if(n===2){if(u=t,l.errorRecoveryDisabledLanes&u)var c=0;else c=l.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){t=c;l:{var f=l;n=pn;var r=f.current.memoizedState.isDehydrated;if(r&&(Ha(f,c).flags|=256),c=Ki(f,c,!1),c!==2){if(qi&&!r){f.errorRecoveryDisabledLanes|=u,we|=u,n=4;break l}u=nt,nt=n,u!==null&&(nt===null?nt=u:nt.push.apply(nt,u))}n=c}if(u=!1,n!==2)continue}}if(n===1){Ha(l,0),be(l,t,0,!0);break}l:{switch(a=l,u=n,u){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t)break;case 6:be(a,t,mt,!pe);break l;case 2:nt=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(n=ju+300-ct(),10<n)){if(be(a,t,mt,!pe),Rn(a,0,!0)!==0)break l;le=t,a.timeoutHandle=a2(Hs.bind(null,a,e,nt,Mu,Yi,t,mt,we,za,pe,u,"Throttled",-0,0),n);break l}Hs(a,e,nt,Mu,Yi,t,mt,we,za,pe,u,null,-0,0)}}break}while(!0);Rt(l)}function Hs(l,t,e,a,n,u,c,f,r,g,A,z,v,S){if(l.timeoutHandle=-1,z=t.subtreeFlags,z&8192||(z&16785408)===16785408){z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Lt},Ss(t,u,z);var V=(u&62914560)===u?ju-ct():(u&4194048)===u?Es-ct():0;if(V=M6(z,V),V!==null){le=u,l.cancelPendingCommit=V(Zs.bind(null,l,t,u,e,a,n,c,f,r,A,z,null,v,S)),be(l,u,c,!g);return}}Zs(l,t,u,e,a,n,c,f,r)}function Go(l){for(var t=l;;){var e=t.tag;if((e===0||e===11||e===15)&&t.flags&16384&&(e=t.updateQueue,e!==null&&(e=e.stores,e!==null)))for(var a=0;a<e.length;a++){var n=e[a],u=n.getSnapshot;n=n.value;try{if(!st(u(),n))return!1}catch{return!1}}if(e=t.child,t.subtreeFlags&16384&&e!==null)e.return=t,t=e;else{if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function be(l,t,e,a){t&=~Li,t&=~we,l.suspendedLanes|=t,l.pingedLanes&=~t,a&&(l.warmLanes|=t),a=l.expirationTimes;for(var n=t;0<n;){var u=31-ft(n),c=1<<u;a[u]=-1,n&=~c}e!==0&&R0(l,e,t)}function Hu(){return(cl&6)===0?(vn(0),!1):!0}function Xi(){if(I!==null){if(sl===0)var l=I.return;else l=I,Qt=qe=null,ci(l),ga=null,Pa=0,l=I;for(;l!==null;)ns(l.alternate,l),l=l.return;I=null}}function Ha(l,t){var e=l.timeoutHandle;e!==-1&&(l.timeoutHandle=-1,f6(e)),e=l.cancelPendingCommit,e!==null&&(l.cancelPendingCommit=null,e()),le=0,Xi(),gl=l,I=e=Bt(l.current,null),tl=t,sl=0,dt=null,pe=!1,ja=Ra(l,t),qi=!1,za=mt=Li=we=ge=El=0,nt=pn=null,Yi=!1,(t&8)!==0&&(t|=t&32);var a=l.entangledLanes;if(a!==0)for(l=l.entanglements,a&=t;0<a;){var n=31-ft(a),u=1<<n;t|=l[n],a&=~u}return Pt=t,Fn(),e}function Ts(l,t){k=null,x.H=fn,t===pa||t===eu?(t=Q1(),sl=3):t===Fc?(t=Q1(),sl=4):sl=t===xi?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,dt=t,I===null&&(El=1,pu(l,At(t,l.current)))}function Ns(){var l=ot.current;return l===null?!0:(tl&4194048)===tl?zt===null:(tl&62914560)===tl||(tl&536870912)!==0?l===zt:!1}function Os(){var l=x.H;return x.H=fn,l===null?fn:l}function _s(){var l=x.A;return x.A=Yo,l}function Tu(){El=4,pe||(tl&4194048)!==tl&&ot.current!==null||(ja=!0),(ge&134217727)===0&&(we&134217727)===0||gl===null||be(gl,tl,mt,!1)}function Ki(l,t,e){var a=cl;cl|=2;var n=Os(),u=_s();(gl!==l||tl!==t)&&(Mu=null,Ha(l,t)),t=!1;var c=El;l:do try{if(sl!==0&&I!==null){var f=I,r=dt;switch(sl){case 8:Xi(),c=6;break l;case 3:case 2:case 9:case 6:ot.current===null&&(t=!0);var g=sl;if(sl=0,dt=null,Ta(l,f,r,g),e&&ja){c=0;break l}break;default:g=sl,sl=0,dt=null,Ta(l,f,r,g)}}Qo(),c=El;break}catch(A){Ts(l,A)}while(!0);return t&&l.shellSuspendCounter++,Qt=qe=null,cl=a,x.H=n,x.A=u,I===null&&(gl=null,tl=0,Fn()),c}function Qo(){for(;I!==null;)Cs(I)}function Xo(l,t){var e=cl;cl|=2;var a=Os(),n=_s();gl!==l||tl!==t?(Mu=null,zu=ct()+500,Ha(l,t)):ja=Ra(l,t);l:do try{if(sl!==0&&I!==null){t=I;var u=dt;t:switch(sl){case 1:sl=0,dt=null,Ta(l,t,u,1);break;case 2:case 9:if(B1(u)){sl=0,dt=null,Ds(t);break}t=function(){sl!==2&&sl!==9||gl!==l||(sl=7),Rt(l)},u.then(t,t);break l;case 3:sl=7;break l;case 4:sl=5;break l;case 7:B1(u)?(sl=0,dt=null,Ds(t)):(sl=0,dt=null,Ta(l,t,u,7));break;case 5:var c=null;switch(I.tag){case 26:c=I.memoizedState;case 5:case 27:var f=I;if(c?v2(c):f.stateNode.complete){sl=0,dt=null;var r=f.sibling;if(r!==null)I=r;else{var g=f.return;g!==null?(I=g,Nu(g)):I=null}break t}}sl=0,dt=null,Ta(l,t,u,5);break;case 6:sl=0,dt=null,Ta(l,t,u,6);break;case 8:Xi(),El=6;break l;default:throw Error(d(462))}}Ko();break}catch(A){Ts(l,A)}while(!0);return Qt=qe=null,x.H=a,x.A=n,cl=e,I!==null?0:(gl=null,tl=0,Fn(),El)}function Ko(){for(;I!==null&&!dr();)Cs(I)}function Cs(l){var t=es(l.alternate,l,Pt);l.memoizedProps=l.pendingProps,t===null?Nu(l):I=t}function Ds(l){var t=l,e=t.alternate;switch(t.tag){case 15:case 0:t=$f(e,t,t.pendingProps,t.type,void 0,tl);break;case 11:t=$f(e,t,t.pendingProps,t.type.render,t.ref,tl);break;case 5:ci(t);default:ns(e,t),t=I=O1(t,Pt),t=es(e,t,Pt)}l.memoizedProps=l.pendingProps,t===null?Nu(l):I=t}function Ta(l,t,e,a){Qt=qe=null,ci(t),ga=null,Pa=0;var n=t.return;try{if(Do(l,n,t,e,tl)){El=1,pu(l,At(e,l.current)),I=null;return}}catch(u){if(n!==null)throw I=n,u;El=1,pu(l,At(e,l.current)),I=null;return}t.flags&32768?(al||a===1?l=!0:ja||(tl&536870912)!==0?l=!1:(pe=l=!0,(a===2||a===9||a===3||a===6)&&(a=ot.current,a!==null&&a.tag===13&&(a.flags|=16384))),Us(t,l)):Nu(t)}function Nu(l){var t=l;do{if((t.flags&32768)!==0){Us(t,pe);return}l=t.return;var e=Ro(t.alternate,t,Pt);if(e!==null){I=e;return}if(t=t.sibling,t!==null){I=t;return}I=t=l}while(t!==null);El===0&&(El=5)}function Us(l,t){do{var e=Vo(l.alternate,l);if(e!==null){e.flags&=32767,I=e;return}if(e=l.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),!t&&(l=l.sibling,l!==null)){I=l;return}I=l=e}while(l!==null);El=6,I=null}function Zs(l,t,e,a,n,u,c,f,r){l.cancelPendingCommit=null;do Ou();while(Rl!==0);if((cl&6)!==0)throw Error(d(327));if(t!==null){if(t===l.current)throw Error(d(177));if(u=t.lanes|t.childLanes,u|=Dc,Er(l,e,u,c,f,r),l===gl&&(I=gl=null,tl=0),Ma=t,Se=l,le=e,Bi=u,Gi=n,js=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(l.callbackNode=null,l.callbackPriority=0,ko(Cn,function(){return Ys(),null})):(l.callbackNode=null,l.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=x.T,x.T=null,n=D.p,D.p=2,c=cl,cl|=4;try{qo(l,t,e)}finally{cl=c,D.p=n,x.T=a}}Rl=1,Rs(),Vs(),qs()}}function Rs(){if(Rl===1){Rl=0;var l=Se,t=Ma,e=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||e){e=x.T,x.T=null;var a=D.p;D.p=2;var n=cl;cl|=4;try{ps(t,l);var u=a0,c=A1(l.containerInfo),f=u.focusedElem,r=u.selectionRange;if(c!==f&&f&&f.ownerDocument&&b1(f.ownerDocument.documentElement,f)){if(r!==null&&Tc(f)){var g=r.start,A=r.end;if(A===void 0&&(A=g),"selectionStart"in f)f.selectionStart=g,f.selectionEnd=Math.min(A,f.value.length);else{var z=f.ownerDocument||document,v=z&&z.defaultView||window;if(v.getSelection){var S=v.getSelection(),V=f.textContent.length,K=Math.min(r.start,V),yl=r.end===void 0?K:Math.min(r.end,V);!S.extend&&K>yl&&(c=yl,yl=K,K=c);var m=S1(f,K),o=S1(f,yl);if(m&&o&&(S.rangeCount!==1||S.anchorNode!==m.node||S.anchorOffset!==m.offset||S.focusNode!==o.node||S.focusOffset!==o.offset)){var p=z.createRange();p.setStart(m.node,m.offset),S.removeAllRanges(),K>yl?(S.addRange(p),S.extend(o.node,o.offset)):(p.setEnd(o.node,o.offset),S.addRange(p))}}}}for(z=[],S=f;S=S.parentNode;)S.nodeType===1&&z.push({element:S,left:S.scrollLeft,top:S.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<z.length;f++){var E=z[f];E.element.scrollLeft=E.left,E.element.scrollTop=E.top}}Gu=!!e0,a0=e0=null}finally{cl=n,D.p=a,x.T=e}}l.current=t,Rl=2}}function Vs(){if(Rl===2){Rl=0;var l=Se,t=Ma,e=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||e){e=x.T,x.T=null;var a=D.p;D.p=2;var n=cl;cl|=4;try{os(l,t.alternate,t)}finally{cl=n,D.p=a,x.T=e}}Rl=3}}function qs(){if(Rl===4||Rl===3){Rl=0,mr();var l=Se,t=Ma,e=le,a=js;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Rl=5:(Rl=0,Ma=Se=null,Ls(l,l.pendingLanes));var n=l.pendingLanes;if(n===0&&(ve=null),sc(e),t=t.stateNode,it&&typeof it.onCommitFiberRoot=="function")try{it.onCommitFiberRoot(Za,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=x.T,n=D.p,D.p=2,x.T=null;try{for(var u=l.onRecoverableError,c=0;c<a.length;c++){var f=a[c];u(f.value,{componentStack:f.stack})}}finally{x.T=t,D.p=n}}(le&3)!==0&&Ou(),Rt(l),n=l.pendingLanes,(e&261930)!==0&&(n&42)!==0?l===Qi?gn++:(gn=0,Qi=l):gn=0,vn(0)}}function Ls(l,t){(l.pooledCacheLanes&=t)===0&&(t=l.pooledCache,t!=null&&(l.pooledCache=null,Wa(t)))}function Ou(){return Rs(),Vs(),qs(),Ys()}function Ys(){if(Rl!==5)return!1;var l=Se,t=Bi;Bi=0;var e=sc(le),a=x.T,n=D.p;try{D.p=32>e?32:e,x.T=null,e=Gi,Gi=null;var u=Se,c=le;if(Rl=0,Ma=Se=null,le=0,(cl&6)!==0)throw Error(d(331));var f=cl;if(cl|=4,As(u.current),vs(u,u.current,c,e),cl=f,vn(0,!1),it&&typeof it.onPostCommitFiberRoot=="function")try{it.onPostCommitFiberRoot(Za,u)}catch{}return!0}finally{D.p=n,x.T=a,Ls(l,t)}}function Bs(l,t,e){t=At(e,t),t=Ai(l.stateNode,t,2),l=he(l,t,2),l!==null&&(Va(l,2),Rt(l))}function rl(l,t,e){if(l.tag===3)Bs(l,l,e);else for(;t!==null;){if(t.tag===3){Bs(t,l,e);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ve===null||!ve.has(a))){l=At(e,l),e=Gf(2),a=he(t,e,2),a!==null&&(Qf(e,a,t,l),Va(a,2),Rt(a));break}}t=t.return}}function Ji(l,t,e){var a=l.pingCache;if(a===null){a=l.pingCache=new Bo;var n=new Set;a.set(t,n)}else n=a.get(t),n===void 0&&(n=new Set,a.set(t,n));n.has(e)||(qi=!0,n.add(e),l=Jo.bind(null,l,t,e),t.then(l,l))}function Jo(l,t,e){var a=l.pingCache;a!==null&&a.delete(t),l.pingedLanes|=l.suspendedLanes&e,l.warmLanes&=~e,gl===l&&(tl&e)===e&&(El===4||El===3&&(tl&62914560)===tl&&300>ct()-ju?(cl&2)===0&&Ha(l,0):Li|=e,za===tl&&(za=0)),Rt(l)}function Gs(l,t){t===0&&(t=Z0()),l=Ze(l,t),l!==null&&(Va(l,t),Rt(l))}function wo(l){var t=l.memoizedState,e=0;t!==null&&(e=t.retryLane),Gs(l,e)}function Fo(l,t){var e=0;switch(l.tag){case 31:case 13:var a=l.stateNode,n=l.memoizedState;n!==null&&(e=n.retryLane);break;case 19:a=l.stateNode;break;case 22:a=l.stateNode._retryCache;break;default:throw Error(d(314))}a!==null&&a.delete(t),Gs(l,e)}function ko(l,t){return uc(l,t)}var _u=null,Na=null,wi=!1,Cu=!1,Fi=!1,Ae=0;function Rt(l){l!==Na&&l.next===null&&(Na===null?_u=Na=l:Na=Na.next=l),Cu=!0,wi||(wi=!0,Wo())}function vn(l,t){if(!Fi&&Cu){Fi=!0;do for(var e=!1,a=_u;a!==null;){if(l!==0){var n=a.pendingLanes;if(n===0)var u=0;else{var c=a.suspendedLanes,f=a.pingedLanes;u=(1<<31-ft(42|l)+1)-1,u&=n&~(c&~f),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(e=!0,Js(a,u))}else u=tl,u=Rn(a,a===gl?u:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(u&3)===0||Ra(a,u)||(e=!0,Js(a,u));a=a.next}while(e);Fi=!1}}function $o(){Qs()}function Qs(){Cu=wi=!1;var l=0;Ae!==0&&i6()&&(l=Ae);for(var t=ct(),e=null,a=_u;a!==null;){var n=a.next,u=Xs(a,t);u===0?(a.next=null,e===null?_u=n:e.next=n,n===null&&(Na=e)):(e=a,(l!==0||(u&3)!==0)&&(Cu=!0)),a=n}Rl!==0&&Rl!==5||vn(l),Ae!==0&&(Ae=0)}function Xs(l,t){for(var e=l.suspendedLanes,a=l.pingedLanes,n=l.expirationTimes,u=l.pendingLanes&-62914561;0<u;){var c=31-ft(u),f=1<<c,r=n[c];r===-1?((f&e)===0||(f&a)!==0)&&(n[c]=xr(f,t)):r<=t&&(l.expiredLanes|=f),u&=~f}if(t=gl,e=tl,e=Rn(l,l===t?e:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a=l.callbackNode,e===0||l===t&&(sl===2||sl===9)||l.cancelPendingCommit!==null)return a!==null&&a!==null&&cc(a),l.callbackNode=null,l.callbackPriority=0;if((e&3)===0||Ra(l,e)){if(t=e&-e,t===l.callbackPriority)return t;switch(a!==null&&cc(a),sc(e)){case 2:case 8:e=D0;break;case 32:e=Cn;break;case 268435456:e=U0;break;default:e=Cn}return a=Ks.bind(null,l),e=uc(e,a),l.callbackPriority=t,l.callbackNode=e,t}return a!==null&&a!==null&&cc(a),l.callbackPriority=2,l.callbackNode=null,2}function Ks(l,t){if(Rl!==0&&Rl!==5)return l.callbackNode=null,l.callbackPriority=0,null;var e=l.callbackNode;if(Ou()&&l.callbackNode!==e)return null;var a=tl;return a=Rn(l,l===gl?a:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a===0?null:(Ms(l,a,t),Xs(l,ct()),l.callbackNode!=null&&l.callbackNode===e?Ks.bind(null,l):null)}function Js(l,t){if(Ou())return null;Ms(l,t,!0)}function Wo(){s6(function(){(cl&6)!==0?uc(C0,$o):Qs()})}function ki(){if(Ae===0){var l=ma;l===0&&(l=Dn,Dn<<=1,(Dn&261888)===0&&(Dn=256)),Ae=l}return Ae}function ws(l){return l==null||typeof l=="symbol"||typeof l=="boolean"?null:typeof l=="function"?l:Yn(""+l)}function Fs(l,t){var e=t.ownerDocument.createElement("input");return e.name=t.name,e.value=t.value,l.id&&e.setAttribute("form",l.id),t.parentNode.insertBefore(e,t),l=new FormData(l),e.parentNode.removeChild(e),l}function Io(l,t,e,a,n){if(t==="submit"&&e&&e.stateNode===n){var u=ws((n[Pl]||null).action),c=a.submitter;c&&(t=(t=c[Pl]||null)?ws(t.formAction):c.getAttribute("formAction"),t!==null&&(u=t,c=null));var f=new Xn("action","action",null,a,n);l.push({event:f,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ae!==0){var r=c?Fs(n,c):new FormData(n);yi(e,{pending:!0,data:r,method:n.method,action:u},null,r)}}else typeof u=="function"&&(f.preventDefault(),r=c?Fs(n,c):new FormData(n),yi(e,{pending:!0,data:r,method:n.method,action:u},u,r))},currentTarget:n}]})}}for(var $i=0;$i<Cc.length;$i++){var Wi=Cc[$i],Po=Wi.toLowerCase(),l6=Wi[0].toUpperCase()+Wi.slice(1);Ot(Po,"on"+l6)}Ot(j1,"onAnimationEnd"),Ot(z1,"onAnimationIteration"),Ot(M1,"onAnimationStart"),Ot("dblclick","onDoubleClick"),Ot("focusin","onFocus"),Ot("focusout","onBlur"),Ot(po,"onTransitionRun"),Ot(go,"onTransitionStart"),Ot(vo,"onTransitionCancel"),Ot(H1,"onTransitionEnd"),la("onMouseEnter",["mouseout","mouseover"]),la("onMouseLeave",["mouseout","mouseover"]),la("onPointerEnter",["pointerout","pointerover"]),la("onPointerLeave",["pointerout","pointerover"]),_e("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),_e("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),_e("onBeforeInput",["compositionend","keypress","textInput","paste"]),_e("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),_e("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),_e("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),t6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Sn));function ks(l,t){t=(t&4)!==0;for(var e=0;e<l.length;e++){var a=l[e],n=a.event;a=a.listeners;l:{var u=void 0;if(t)for(var c=a.length-1;0<=c;c--){var f=a[c],r=f.instance,g=f.currentTarget;if(f=f.listener,r!==u&&n.isPropagationStopped())break l;u=f,n.currentTarget=g;try{u(n)}catch(A){wn(A)}n.currentTarget=null,u=r}else for(c=0;c<a.length;c++){if(f=a[c],r=f.instance,g=f.currentTarget,f=f.listener,r!==u&&n.isPropagationStopped())break l;u=f,n.currentTarget=g;try{u(n)}catch(A){wn(A)}n.currentTarget=null,u=r}}}}function P(l,t){var e=t[rc];e===void 0&&(e=t[rc]=new Set);var a=l+"__bubble";e.has(a)||($s(t,l,2,!1),e.add(a))}function Ii(l,t,e){var a=0;t&&(a|=4),$s(e,l,a,t)}var Du="_reactListening"+Math.random().toString(36).slice(2);function Pi(l){if(!l[Du]){l[Du]=!0,G0.forEach(function(e){e!=="selectionchange"&&(t6.has(e)||Ii(e,!1,l),Ii(e,!0,l))});var t=l.nodeType===9?l:l.ownerDocument;t===null||t[Du]||(t[Du]=!0,Ii("selectionchange",!1,t))}}function $s(l,t,e,a){switch(z2(t)){case 2:var n=N6;break;case 8:n=O6;break;default:n=m0}e=n.bind(null,t,e,l),n=void 0,!Sc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),a?n!==void 0?l.addEventListener(t,e,{capture:!0,passive:n}):l.addEventListener(t,e,!0):n!==void 0?l.addEventListener(t,e,{passive:n}):l.addEventListener(t,e,!1)}function l0(l,t,e,a,n){var u=a;if((t&1)===0&&(t&2)===0&&a!==null)l:for(;;){if(a===null)return;var c=a.tag;if(c===3||c===4){var f=a.stateNode.containerInfo;if(f===n)break;if(c===4)for(c=a.return;c!==null;){var r=c.tag;if((r===3||r===4)&&c.stateNode.containerInfo===n)return;c=c.return}for(;f!==null;){if(c=We(f),c===null)return;if(r=c.tag,r===5||r===6||r===26||r===27){a=u=c;continue l}f=f.parentNode}}a=a.return}l1(function(){var g=u,A=gc(e),z=[];l:{var v=T1.get(l);if(v!==void 0){var S=Xn,V=l;switch(l){case"keypress":if(Gn(e)===0)break l;case"keydown":case"keyup":S=wr;break;case"focusin":V="focus",S=Ec;break;case"focusout":V="blur",S=Ec;break;case"beforeblur":case"afterblur":S=Ec;break;case"click":if(e.button===2)break l;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=a1;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=Zr;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=$r;break;case j1:case z1:case M1:S=qr;break;case H1:S=Ir;break;case"scroll":case"scrollend":S=Dr;break;case"wheel":S=lo;break;case"copy":case"cut":case"paste":S=Yr;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=u1;break;case"toggle":case"beforetoggle":S=eo}var K=(t&4)!==0,yl=!K&&(l==="scroll"||l==="scrollend"),m=K?v!==null?v+"Capture":null:v;K=[];for(var o=g,p;o!==null;){var E=o;if(p=E.stateNode,E=E.tag,E!==5&&E!==26&&E!==27||p===null||m===null||(E=Ya(o,m),E!=null&&K.push(bn(o,E,p))),yl)break;o=o.return}0<K.length&&(v=new S(v,V,null,e,A),z.push({event:v,listeners:K}))}}if((t&7)===0){l:{if(v=l==="mouseover"||l==="pointerover",S=l==="mouseout"||l==="pointerout",v&&e!==pc&&(V=e.relatedTarget||e.fromElement)&&(We(V)||V[$e]))break l;if((S||v)&&(v=A.window===A?A:(v=A.ownerDocument)?v.defaultView||v.parentWindow:window,S?(V=e.relatedTarget||e.toElement,S=g,V=V?We(V):null,V!==null&&(yl=C(V),K=V.tag,V!==yl||K!==5&&K!==27&&K!==6)&&(V=null)):(S=null,V=g),S!==V)){if(K=a1,E="onMouseLeave",m="onMouseEnter",o="mouse",(l==="pointerout"||l==="pointerover")&&(K=u1,E="onPointerLeave",m="onPointerEnter",o="pointer"),yl=S==null?v:La(S),p=V==null?v:La(V),v=new K(E,o+"leave",S,e,A),v.target=yl,v.relatedTarget=p,E=null,We(A)===g&&(K=new K(m,o+"enter",V,e,A),K.target=p,K.relatedTarget=yl,E=K),yl=E,S&&V)t:{for(K=e6,m=S,o=V,p=0,E=m;E;E=K(E))p++;E=0;for(var X=o;X;X=K(X))E++;for(;0<p-E;)m=K(m),p--;for(;0<E-p;)o=K(o),E--;for(;p--;){if(m===o||o!==null&&m===o.alternate){K=m;break t}m=K(m),o=K(o)}K=null}else K=null;S!==null&&Ws(z,v,S,K,!1),V!==null&&yl!==null&&Ws(z,yl,V,K,!0)}}l:{if(v=g?La(g):window,S=v.nodeName&&v.nodeName.toLowerCase(),S==="select"||S==="input"&&v.type==="file")var nl=d1;else if(o1(v))if(m1)nl=ho;else{nl=ro;var Y=so}else S=v.nodeName,!S||S.toLowerCase()!=="input"||v.type!=="checkbox"&&v.type!=="radio"?g&&yc(g.elementType)&&(nl=d1):nl=oo;if(nl&&(nl=nl(l,g))){h1(z,nl,e,A);break l}Y&&Y(l,v,g),l==="focusout"&&g&&v.type==="number"&&g.memoizedProps.value!=null&&mc(v,"number",v.value)}switch(Y=g?La(g):window,l){case"focusin":(o1(Y)||Y.contentEditable==="true")&&(ca=Y,Nc=g,Fa=null);break;case"focusout":Fa=Nc=ca=null;break;case"mousedown":Oc=!0;break;case"contextmenu":case"mouseup":case"dragend":Oc=!1,x1(z,e,A);break;case"selectionchange":if(yo)break;case"keydown":case"keyup":x1(z,e,A)}var $;if(zc)l:{switch(l){case"compositionstart":var el="onCompositionStart";break l;case"compositionend":el="onCompositionEnd";break l;case"compositionupdate":el="onCompositionUpdate";break l}el=void 0}else ua?s1(l,e)&&(el="onCompositionEnd"):l==="keydown"&&e.keyCode===229&&(el="onCompositionStart");el&&(c1&&e.locale!=="ko"&&(ua||el!=="onCompositionStart"?el==="onCompositionEnd"&&ua&&($=t1()):(ue=A,bc="value"in ue?ue.value:ue.textContent,ua=!0)),Y=Uu(g,el),0<Y.length&&(el=new n1(el,l,null,e,A),z.push({event:el,listeners:Y}),$?el.data=$:($=r1(e),$!==null&&(el.data=$)))),($=no?uo(l,e):co(l,e))&&(el=Uu(g,"onBeforeInput"),0<el.length&&(Y=new n1("onBeforeInput","beforeinput",null,e,A),z.push({event:Y,listeners:el}),Y.data=$)),Io(z,l,g,e,A)}ks(z,t)})}function bn(l,t,e){return{instance:l,listener:t,currentTarget:e}}function Uu(l,t){for(var e=t+"Capture",a=[];l!==null;){var n=l,u=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||u===null||(n=Ya(l,e),n!=null&&a.unshift(bn(l,n,u)),n=Ya(l,t),n!=null&&a.push(bn(l,n,u))),l.tag===3)return a;l=l.return}return[]}function e6(l){if(l===null)return null;do l=l.return;while(l&&l.tag!==5&&l.tag!==27);return l||null}function Ws(l,t,e,a,n){for(var u=t._reactName,c=[];e!==null&&e!==a;){var f=e,r=f.alternate,g=f.stateNode;if(f=f.tag,r!==null&&r===a)break;f!==5&&f!==26&&f!==27||g===null||(r=g,n?(g=Ya(e,u),g!=null&&c.unshift(bn(e,g,r))):n||(g=Ya(e,u),g!=null&&c.push(bn(e,g,r)))),e=e.return}c.length!==0&&l.push({event:t,listeners:c})}var a6=/\r\n?/g,n6=/\u0000|\uFFFD/g;function Is(l){return(typeof l=="string"?l:""+l).replace(a6,`
`).replace(n6,"")}function Ps(l,t){return t=Is(t),Is(l)===t}function ml(l,t,e,a,n,u){switch(e){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||ea(l,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&ea(l,""+a);break;case"className":qn(l,"class",a);break;case"tabIndex":qn(l,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":qn(l,e,a);break;case"style":I0(l,a,u);break;case"data":if(t!=="object"){qn(l,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||e!=="href")){l.removeAttribute(e);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(e);break}a=Yn(""+a),l.setAttribute(e,a);break;case"action":case"formAction":if(typeof a=="function"){l.setAttribute(e,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(e==="formAction"?(t!=="input"&&ml(l,t,"name",n.name,n,null),ml(l,t,"formEncType",n.formEncType,n,null),ml(l,t,"formMethod",n.formMethod,n,null),ml(l,t,"formTarget",n.formTarget,n,null)):(ml(l,t,"encType",n.encType,n,null),ml(l,t,"method",n.method,n,null),ml(l,t,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(e);break}a=Yn(""+a),l.setAttribute(e,a);break;case"onClick":a!=null&&(l.onclick=Lt);break;case"onScroll":a!=null&&P("scroll",l);break;case"onScrollEnd":a!=null&&P("scrollend",l);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(e=a.__html,e!=null){if(n.children!=null)throw Error(d(60));l.innerHTML=e}}break;case"multiple":l.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":l.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){l.removeAttribute("xlink:href");break}e=Yn(""+a),l.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",e);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(e,""+a):l.removeAttribute(e);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(e,""):l.removeAttribute(e);break;case"capture":case"download":a===!0?l.setAttribute(e,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(e,a):l.removeAttribute(e);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?l.setAttribute(e,a):l.removeAttribute(e);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?l.removeAttribute(e):l.setAttribute(e,a);break;case"popover":P("beforetoggle",l),P("toggle",l),Vn(l,"popover",a);break;case"xlinkActuate":qt(l,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":qt(l,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":qt(l,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":qt(l,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":qt(l,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":qt(l,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":qt(l,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":qt(l,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":qt(l,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Vn(l,"is",a);break;case"innerText":case"textContent":break;default:(!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(e=_r.get(e)||e,Vn(l,e,a))}}function t0(l,t,e,a,n,u){switch(e){case"style":I0(l,a,u);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(e=a.__html,e!=null){if(n.children!=null)throw Error(d(60));l.innerHTML=e}}break;case"children":typeof a=="string"?ea(l,a):(typeof a=="number"||typeof a=="bigint")&&ea(l,""+a);break;case"onScroll":a!=null&&P("scroll",l);break;case"onScrollEnd":a!=null&&P("scrollend",l);break;case"onClick":a!=null&&(l.onclick=Lt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Q0.hasOwnProperty(e))l:{if(e[0]==="o"&&e[1]==="n"&&(n=e.endsWith("Capture"),t=e.slice(2,n?e.length-7:void 0),u=l[Pl]||null,u=u!=null?u[e]:null,typeof u=="function"&&l.removeEventListener(t,u,n),typeof a=="function")){typeof u!="function"&&u!==null&&(e in l?l[e]=null:l.hasAttribute(e)&&l.removeAttribute(e)),l.addEventListener(t,a,n);break l}e in l?l[e]=a:a===!0?l.setAttribute(e,""):Vn(l,e,a)}}}function Kl(l,t,e){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":P("error",l),P("load",l);var a=!1,n=!1,u;for(u in e)if(e.hasOwnProperty(u)){var c=e[u];if(c!=null)switch(u){case"src":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:ml(l,t,u,c,e,null)}}n&&ml(l,t,"srcSet",e.srcSet,e,null),a&&ml(l,t,"src",e.src,e,null);return;case"input":P("invalid",l);var f=u=c=n=null,r=null,g=null;for(a in e)if(e.hasOwnProperty(a)){var A=e[a];if(A!=null)switch(a){case"name":n=A;break;case"type":c=A;break;case"checked":r=A;break;case"defaultChecked":g=A;break;case"value":u=A;break;case"defaultValue":f=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(d(137,t));break;default:ml(l,t,a,A,e,null)}}F0(l,u,f,r,g,c,n,!1);return;case"select":P("invalid",l),a=c=u=null;for(n in e)if(e.hasOwnProperty(n)&&(f=e[n],f!=null))switch(n){case"value":u=f;break;case"defaultValue":c=f;break;case"multiple":a=f;default:ml(l,t,n,f,e,null)}t=u,e=c,l.multiple=!!a,t!=null?ta(l,!!a,t,!1):e!=null&&ta(l,!!a,e,!0);return;case"textarea":P("invalid",l),u=n=a=null;for(c in e)if(e.hasOwnProperty(c)&&(f=e[c],f!=null))switch(c){case"value":a=f;break;case"defaultValue":n=f;break;case"children":u=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(d(91));break;default:ml(l,t,c,f,e,null)}$0(l,a,n,u);return;case"option":for(r in e)if(e.hasOwnProperty(r)&&(a=e[r],a!=null))switch(r){case"selected":l.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:ml(l,t,r,a,e,null)}return;case"dialog":P("beforetoggle",l),P("toggle",l),P("cancel",l),P("close",l);break;case"iframe":case"object":P("load",l);break;case"video":case"audio":for(a=0;a<Sn.length;a++)P(Sn[a],l);break;case"image":P("error",l),P("load",l);break;case"details":P("toggle",l);break;case"embed":case"source":case"link":P("error",l),P("load",l);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in e)if(e.hasOwnProperty(g)&&(a=e[g],a!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:ml(l,t,g,a,e,null)}return;default:if(yc(t)){for(A in e)e.hasOwnProperty(A)&&(a=e[A],a!==void 0&&t0(l,t,A,a,e,void 0));return}}for(f in e)e.hasOwnProperty(f)&&(a=e[f],a!=null&&ml(l,t,f,a,e,null))}function u6(l,t,e,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,u=null,c=null,f=null,r=null,g=null,A=null;for(S in e){var z=e[S];if(e.hasOwnProperty(S)&&z!=null)switch(S){case"checked":break;case"value":break;case"defaultValue":r=z;default:a.hasOwnProperty(S)||ml(l,t,S,null,a,z)}}for(var v in a){var S=a[v];if(z=e[v],a.hasOwnProperty(v)&&(S!=null||z!=null))switch(v){case"type":u=S;break;case"name":n=S;break;case"checked":g=S;break;case"defaultChecked":A=S;break;case"value":c=S;break;case"defaultValue":f=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(d(137,t));break;default:S!==z&&ml(l,t,v,S,a,z)}}dc(l,c,f,r,g,A,u,n);return;case"select":S=c=f=v=null;for(u in e)if(r=e[u],e.hasOwnProperty(u)&&r!=null)switch(u){case"value":break;case"multiple":S=r;default:a.hasOwnProperty(u)||ml(l,t,u,null,a,r)}for(n in a)if(u=a[n],r=e[n],a.hasOwnProperty(n)&&(u!=null||r!=null))switch(n){case"value":v=u;break;case"defaultValue":f=u;break;case"multiple":c=u;default:u!==r&&ml(l,t,n,u,a,r)}t=f,e=c,a=S,v!=null?ta(l,!!e,v,!1):!!a!=!!e&&(t!=null?ta(l,!!e,t,!0):ta(l,!!e,e?[]:"",!1));return;case"textarea":S=v=null;for(f in e)if(n=e[f],e.hasOwnProperty(f)&&n!=null&&!a.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:ml(l,t,f,null,a,n)}for(c in a)if(n=a[c],u=e[c],a.hasOwnProperty(c)&&(n!=null||u!=null))switch(c){case"value":v=n;break;case"defaultValue":S=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(d(91));break;default:n!==u&&ml(l,t,c,n,a,u)}k0(l,v,S);return;case"option":for(var V in e)if(v=e[V],e.hasOwnProperty(V)&&v!=null&&!a.hasOwnProperty(V))switch(V){case"selected":l.selected=!1;break;default:ml(l,t,V,null,a,v)}for(r in a)if(v=a[r],S=e[r],a.hasOwnProperty(r)&&v!==S&&(v!=null||S!=null))switch(r){case"selected":l.selected=v&&typeof v!="function"&&typeof v!="symbol";break;default:ml(l,t,r,v,a,S)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var K in e)v=e[K],e.hasOwnProperty(K)&&v!=null&&!a.hasOwnProperty(K)&&ml(l,t,K,null,a,v);for(g in a)if(v=a[g],S=e[g],a.hasOwnProperty(g)&&v!==S&&(v!=null||S!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(d(137,t));break;default:ml(l,t,g,v,a,S)}return;default:if(yc(t)){for(var yl in e)v=e[yl],e.hasOwnProperty(yl)&&v!==void 0&&!a.hasOwnProperty(yl)&&t0(l,t,yl,void 0,a,v);for(A in a)v=a[A],S=e[A],!a.hasOwnProperty(A)||v===S||v===void 0&&S===void 0||t0(l,t,A,v,a,S);return}}for(var m in e)v=e[m],e.hasOwnProperty(m)&&v!=null&&!a.hasOwnProperty(m)&&ml(l,t,m,null,a,v);for(z in a)v=a[z],S=e[z],!a.hasOwnProperty(z)||v===S||v==null&&S==null||ml(l,t,z,v,a,S)}function l2(l){switch(l){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function c6(){if(typeof performance.getEntriesByType=="function"){for(var l=0,t=0,e=performance.getEntriesByType("resource"),a=0;a<e.length;a++){var n=e[a],u=n.transferSize,c=n.initiatorType,f=n.duration;if(u&&f&&l2(c)){for(c=0,f=n.responseEnd,a+=1;a<e.length;a++){var r=e[a],g=r.startTime;if(g>f)break;var A=r.transferSize,z=r.initiatorType;A&&l2(z)&&(r=r.responseEnd,c+=A*(r<f?1:(f-g)/(r-g)))}if(--a,t+=8*(u+c)/(n.duration/1e3),l++,10<l)break}}if(0<l)return t/l/1e6}return navigator.connection&&(l=navigator.connection.downlink,typeof l=="number")?l:5}var e0=null,a0=null;function Zu(l){return l.nodeType===9?l:l.ownerDocument}function t2(l){switch(l){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function e2(l,t){if(l===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return l===1&&t==="foreignObject"?0:l}function n0(l,t){return l==="textarea"||l==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var u0=null;function i6(){var l=window.event;return l&&l.type==="popstate"?l===u0?!1:(u0=l,!0):(u0=null,!1)}var a2=typeof setTimeout=="function"?setTimeout:void 0,f6=typeof clearTimeout=="function"?clearTimeout:void 0,n2=typeof Promise=="function"?Promise:void 0,s6=typeof queueMicrotask=="function"?queueMicrotask:typeof n2<"u"?function(l){return n2.resolve(null).then(l).catch(r6)}:a2;function r6(l){setTimeout(function(){throw l})}function xe(l){return l==="head"}function u2(l,t){var e=t,a=0;do{var n=e.nextSibling;if(l.removeChild(e),n&&n.nodeType===8)if(e=n.data,e==="/$"||e==="/&"){if(a===0){l.removeChild(n),Da(t);return}a--}else if(e==="$"||e==="$?"||e==="$~"||e==="$!"||e==="&")a++;else if(e==="html")An(l.ownerDocument.documentElement);else if(e==="head"){e=l.ownerDocument.head,An(e);for(var u=e.firstChild;u;){var c=u.nextSibling,f=u.nodeName;u[qa]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&u.rel.toLowerCase()==="stylesheet"||e.removeChild(u),u=c}}else e==="body"&&An(l.ownerDocument.body);e=n}while(e);Da(t)}function c2(l,t){var e=l;l=0;do{var a=e.nextSibling;if(e.nodeType===1?t?(e._stashedDisplay=e.style.display,e.style.display="none"):(e.style.display=e._stashedDisplay||"",e.getAttribute("style")===""&&e.removeAttribute("style")):e.nodeType===3&&(t?(e._stashedText=e.nodeValue,e.nodeValue=""):e.nodeValue=e._stashedText||""),a&&a.nodeType===8)if(e=a.data,e==="/$"){if(l===0)break;l--}else e!=="$"&&e!=="$?"&&e!=="$~"&&e!=="$!"||l++;e=a}while(e)}function c0(l){var t=l.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var e=t;switch(t=t.nextSibling,e.nodeName){case"HTML":case"HEAD":case"BODY":c0(e),oc(e);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(e.rel.toLowerCase()==="stylesheet")continue}l.removeChild(e)}}function o6(l,t,e,a){for(;l.nodeType===1;){var n=e;if(l.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(l.nodeName!=="INPUT"||l.type!=="hidden"))break}else if(a){if(!l[qa])switch(t){case"meta":if(!l.hasAttribute("itemprop"))break;return l;case"link":if(u=l.getAttribute("rel"),u==="stylesheet"&&l.hasAttribute("data-precedence"))break;if(u!==n.rel||l.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||l.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||l.getAttribute("title")!==(n.title==null?null:n.title))break;return l;case"style":if(l.hasAttribute("data-precedence"))break;return l;case"script":if(u=l.getAttribute("src"),(u!==(n.src==null?null:n.src)||l.getAttribute("type")!==(n.type==null?null:n.type)||l.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&u&&l.hasAttribute("async")&&!l.hasAttribute("itemprop"))break;return l;default:return l}}else if(t==="input"&&l.type==="hidden"){var u=n.name==null?null:""+n.name;if(n.type==="hidden"&&l.getAttribute("name")===u)return l}else return l;if(l=Mt(l.nextSibling),l===null)break}return null}function h6(l,t,e){if(t==="")return null;for(;l.nodeType!==3;)if((l.nodeType!==1||l.nodeName!=="INPUT"||l.type!=="hidden")&&!e||(l=Mt(l.nextSibling),l===null))return null;return l}function i2(l,t){for(;l.nodeType!==8;)if((l.nodeType!==1||l.nodeName!=="INPUT"||l.type!=="hidden")&&!t||(l=Mt(l.nextSibling),l===null))return null;return l}function i0(l){return l.data==="$?"||l.data==="$~"}function f0(l){return l.data==="$!"||l.data==="$?"&&l.ownerDocument.readyState!=="loading"}function d6(l,t){var e=l.ownerDocument;if(l.data==="$~")l._reactRetry=t;else if(l.data!=="$?"||e.readyState!=="loading")t();else{var a=function(){t(),e.removeEventListener("DOMContentLoaded",a)};e.addEventListener("DOMContentLoaded",a),l._reactRetry=a}}function Mt(l){for(;l!=null;l=l.nextSibling){var t=l.nodeType;if(t===1||t===3)break;if(t===8){if(t=l.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return l}var s0=null;function f2(l){l=l.nextSibling;for(var t=0;l;){if(l.nodeType===8){var e=l.data;if(e==="/$"||e==="/&"){if(t===0)return Mt(l.nextSibling);t--}else e!=="$"&&e!=="$!"&&e!=="$?"&&e!=="$~"&&e!=="&"||t++}l=l.nextSibling}return null}function s2(l){l=l.previousSibling;for(var t=0;l;){if(l.nodeType===8){var e=l.data;if(e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"){if(t===0)return l;t--}else e!=="/$"&&e!=="/&"||t++}l=l.previousSibling}return null}function r2(l,t,e){switch(t=Zu(e),l){case"html":if(l=t.documentElement,!l)throw Error(d(452));return l;case"head":if(l=t.head,!l)throw Error(d(453));return l;case"body":if(l=t.body,!l)throw Error(d(454));return l;default:throw Error(d(451))}}function An(l){for(var t=l.attributes;t.length;)l.removeAttributeNode(t[0]);oc(l)}var Ht=new Map,o2=new Set;function Ru(l){return typeof l.getRootNode=="function"?l.getRootNode():l.nodeType===9?l:l.ownerDocument}var te=D.d;D.d={f:m6,r:y6,D:p6,C:g6,L:v6,m:S6,X:A6,S:b6,M:x6};function m6(){var l=te.f(),t=Hu();return l||t}function y6(l){var t=Ie(l);t!==null&&t.tag===5&&t.type==="form"?Tf(t):te.r(l)}var Oa=typeof document>"u"?null:document;function h2(l,t,e){var a=Oa;if(a&&typeof t=="string"&&t){var n=St(t);n='link[rel="'+l+'"][href="'+n+'"]',typeof e=="string"&&(n+='[crossorigin="'+e+'"]'),o2.has(n)||(o2.add(n),l={rel:l,crossOrigin:e,href:t},a.querySelector(n)===null&&(t=a.createElement("link"),Kl(t,"link",l),ql(t),a.head.appendChild(t)))}}function p6(l){te.D(l),h2("dns-prefetch",l,null)}function g6(l,t){te.C(l,t),h2("preconnect",l,t)}function v6(l,t,e){te.L(l,t,e);var a=Oa;if(a&&l&&t){var n='link[rel="preload"][as="'+St(t)+'"]';t==="image"&&e&&e.imageSrcSet?(n+='[imagesrcset="'+St(e.imageSrcSet)+'"]',typeof e.imageSizes=="string"&&(n+='[imagesizes="'+St(e.imageSizes)+'"]')):n+='[href="'+St(l)+'"]';var u=n;switch(t){case"style":u=_a(l);break;case"script":u=Ca(l)}Ht.has(u)||(l=N({rel:"preload",href:t==="image"&&e&&e.imageSrcSet?void 0:l,as:t},e),Ht.set(u,l),a.querySelector(n)!==null||t==="style"&&a.querySelector(xn(u))||t==="script"&&a.querySelector(En(u))||(t=a.createElement("link"),Kl(t,"link",l),ql(t),a.head.appendChild(t)))}}function S6(l,t){te.m(l,t);var e=Oa;if(e&&l){var a=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+St(a)+'"][href="'+St(l)+'"]',u=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ca(l)}if(!Ht.has(u)&&(l=N({rel:"modulepreload",href:l},t),Ht.set(u,l),e.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(e.querySelector(En(u)))return}a=e.createElement("link"),Kl(a,"link",l),ql(a),e.head.appendChild(a)}}}function b6(l,t,e){te.S(l,t,e);var a=Oa;if(a&&l){var n=Pe(a).hoistableStyles,u=_a(l);t=t||"default";var c=n.get(u);if(!c){var f={loading:0,preload:null};if(c=a.querySelector(xn(u)))f.loading=5;else{l=N({rel:"stylesheet",href:l,"data-precedence":t},e),(e=Ht.get(u))&&r0(l,e);var r=c=a.createElement("link");ql(r),Kl(r,"link",l),r._p=new Promise(function(g,A){r.onload=g,r.onerror=A}),r.addEventListener("load",function(){f.loading|=1}),r.addEventListener("error",function(){f.loading|=2}),f.loading|=4,Vu(c,t,a)}c={type:"stylesheet",instance:c,count:1,state:f},n.set(u,c)}}}function A6(l,t){te.X(l,t);var e=Oa;if(e&&l){var a=Pe(e).hoistableScripts,n=Ca(l),u=a.get(n);u||(u=e.querySelector(En(n)),u||(l=N({src:l,async:!0},t),(t=Ht.get(n))&&o0(l,t),u=e.createElement("script"),ql(u),Kl(u,"link",l),e.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(n,u))}}function x6(l,t){te.M(l,t);var e=Oa;if(e&&l){var a=Pe(e).hoistableScripts,n=Ca(l),u=a.get(n);u||(u=e.querySelector(En(n)),u||(l=N({src:l,async:!0,type:"module"},t),(t=Ht.get(n))&&o0(l,t),u=e.createElement("script"),ql(u),Kl(u,"link",l),e.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},a.set(n,u))}}function d2(l,t,e,a){var n=(n=W.current)?Ru(n):null;if(!n)throw Error(d(446));switch(l){case"meta":case"title":return null;case"style":return typeof e.precedence=="string"&&typeof e.href=="string"?(t=_a(e.href),e=Pe(n).hoistableStyles,a=e.get(t),a||(a={type:"style",instance:null,count:0,state:null},e.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(e.rel==="stylesheet"&&typeof e.href=="string"&&typeof e.precedence=="string"){l=_a(e.href);var u=Pe(n).hoistableStyles,c=u.get(l);if(c||(n=n.ownerDocument||n,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(l,c),(u=n.querySelector(xn(l)))&&!u._p&&(c.instance=u,c.state.loading=5),Ht.has(l)||(e={rel:"preload",as:"style",href:e.href,crossOrigin:e.crossOrigin,integrity:e.integrity,media:e.media,hrefLang:e.hrefLang,referrerPolicy:e.referrerPolicy},Ht.set(l,e),u||E6(n,l,e,c.state))),t&&a===null)throw Error(d(528,""));return c}if(t&&a!==null)throw Error(d(529,""));return null;case"script":return t=e.async,e=e.src,typeof e=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Ca(e),e=Pe(n).hoistableScripts,a=e.get(t),a||(a={type:"script",instance:null,count:0,state:null},e.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,l))}}function _a(l){return'href="'+St(l)+'"'}function xn(l){return'link[rel="stylesheet"]['+l+"]"}function m2(l){return N({},l,{"data-precedence":l.precedence,precedence:null})}function E6(l,t,e,a){l.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=l.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),Kl(t,"link",e),ql(t),l.head.appendChild(t))}function Ca(l){return'[src="'+St(l)+'"]'}function En(l){return"script[async]"+l}function y2(l,t,e){if(t.count++,t.instance===null)switch(t.type){case"style":var a=l.querySelector('style[data-href~="'+St(e.href)+'"]');if(a)return t.instance=a,ql(a),a;var n=N({},e,{"data-href":e.href,"data-precedence":e.precedence,href:null,precedence:null});return a=(l.ownerDocument||l).createElement("style"),ql(a),Kl(a,"style",n),Vu(a,e.precedence,l),t.instance=a;case"stylesheet":n=_a(e.href);var u=l.querySelector(xn(n));if(u)return t.state.loading|=4,t.instance=u,ql(u),u;a=m2(e),(n=Ht.get(n))&&r0(a,n),u=(l.ownerDocument||l).createElement("link"),ql(u);var c=u;return c._p=new Promise(function(f,r){c.onload=f,c.onerror=r}),Kl(u,"link",a),t.state.loading|=4,Vu(u,e.precedence,l),t.instance=u;case"script":return u=Ca(e.src),(n=l.querySelector(En(u)))?(t.instance=n,ql(n),n):(a=e,(n=Ht.get(u))&&(a=N({},e),o0(a,n)),l=l.ownerDocument||l,n=l.createElement("script"),ql(n),Kl(n,"link",a),l.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Vu(a,e.precedence,l));return t.instance}function Vu(l,t,e){for(var a=e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.length-1]:null,u=n,c=0;c<a.length;c++){var f=a[c];if(f.dataset.precedence===t)u=f;else if(u!==n)break}u?u.parentNode.insertBefore(l,u.nextSibling):(t=e.nodeType===9?e.head:e,t.insertBefore(l,t.firstChild))}function r0(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.title==null&&(l.title=t.title)}function o0(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.integrity==null&&(l.integrity=t.integrity)}var qu=null;function p2(l,t,e){if(qu===null){var a=new Map,n=qu=new Map;n.set(e,a)}else n=qu,a=n.get(e),a||(a=new Map,n.set(e,a));if(a.has(l))return a;for(a.set(l,null),e=e.getElementsByTagName(l),n=0;n<e.length;n++){var u=e[n];if(!(u[qa]||u[Bl]||l==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var c=u.getAttribute(t)||"";c=l+c;var f=a.get(c);f?f.push(u):a.set(c,[u])}}return a}function g2(l,t,e){l=l.ownerDocument||l,l.head.insertBefore(e,t==="title"?l.querySelector("head > title"):null)}function j6(l,t,e){if(e===1||t.itemProp!=null)return!1;switch(l){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return l=t.disabled,typeof t.precedence=="string"&&l==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function v2(l){return!(l.type==="stylesheet"&&(l.state.loading&3)===0)}function z6(l,t,e,a){if(e.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(e.state.loading&4)===0){if(e.instance===null){var n=_a(a.href),u=t.querySelector(xn(n));if(u){t=u._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(l.count++,l=Lu.bind(l),t.then(l,l)),e.state.loading|=4,e.instance=u,ql(u);return}u=t.ownerDocument||t,a=m2(a),(n=Ht.get(n))&&r0(a,n),u=u.createElement("link"),ql(u);var c=u;c._p=new Promise(function(f,r){c.onload=f,c.onerror=r}),Kl(u,"link",a),e.instance=u}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(e,t),(t=e.state.preload)&&(e.state.loading&3)===0&&(l.count++,e=Lu.bind(l),t.addEventListener("load",e),t.addEventListener("error",e))}}var h0=0;function M6(l,t){return l.stylesheets&&l.count===0&&Bu(l,l.stylesheets),0<l.count||0<l.imgCount?function(e){var a=setTimeout(function(){if(l.stylesheets&&Bu(l,l.stylesheets),l.unsuspend){var u=l.unsuspend;l.unsuspend=null,u()}},6e4+t);0<l.imgBytes&&h0===0&&(h0=62500*c6());var n=setTimeout(function(){if(l.waitingForImages=!1,l.count===0&&(l.stylesheets&&Bu(l,l.stylesheets),l.unsuspend)){var u=l.unsuspend;l.unsuspend=null,u()}},(l.imgBytes>h0?50:800)+t);return l.unsuspend=e,function(){l.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function Lu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Bu(this,this.stylesheets);else if(this.unsuspend){var l=this.unsuspend;this.unsuspend=null,l()}}}var Yu=null;function Bu(l,t){l.stylesheets=null,l.unsuspend!==null&&(l.count++,Yu=new Map,t.forEach(H6,l),Yu=null,Lu.call(l))}function H6(l,t){if(!(t.state.loading&4)){var e=Yu.get(l);if(e)var a=e.get(null);else{e=new Map,Yu.set(l,e);for(var n=l.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<n.length;u++){var c=n[u];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(e.set(c.dataset.precedence,c),a=c)}a&&e.set(null,a)}n=t.instance,c=n.getAttribute("data-precedence"),u=e.get(c)||a,u===a&&e.set(null,n),e.set(c,n),this.count++,a=Lu.bind(this),n.addEventListener("load",a),n.addEventListener("error",a),u?u.parentNode.insertBefore(n,u.nextSibling):(l=l.nodeType===9?l.head:l,l.insertBefore(n,l.firstChild)),t.state.loading|=4}}var jn={$$typeof:Zl,Provider:null,Consumer:null,_currentValue:J,_currentValue2:J,_threadCount:0};function T6(l,t,e,a,n,u,c,f,r){this.tag=1,this.containerInfo=l,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ic(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ic(0),this.hiddenUpdates=ic(null),this.identifierPrefix=a,this.onUncaughtError=n,this.onCaughtError=u,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=r,this.incompleteTransitions=new Map}function S2(l,t,e,a,n,u,c,f,r,g,A,z){return l=new T6(l,t,e,c,r,g,A,z,f),t=1,u===!0&&(t|=24),u=rt(3,null,null,t),l.current=u,u.stateNode=l,t=Kc(),t.refCount++,l.pooledCache=t,t.refCount++,u.memoizedState={element:a,isDehydrated:e,cache:t},kc(u),l}function b2(l){return l?(l=sa,l):sa}function A2(l,t,e,a,n,u){n=b2(n),a.context===null?a.context=n:a.pendingContext=n,a=oe(t),a.payload={element:e},u=u===void 0?null:u,u!==null&&(a.callback=u),e=he(l,a,t),e!==null&&(ut(e,l,t),tn(e,l,t))}function x2(l,t){if(l=l.memoizedState,l!==null&&l.dehydrated!==null){var e=l.retryLane;l.retryLane=e!==0&&e<t?e:t}}function d0(l,t){x2(l,t),(l=l.alternate)&&x2(l,t)}function E2(l){if(l.tag===13||l.tag===31){var t=Ze(l,67108864);t!==null&&ut(t,l,67108864),d0(l,67108864)}}function j2(l){if(l.tag===13||l.tag===31){var t=yt();t=fc(t);var e=Ze(l,t);e!==null&&ut(e,l,t),d0(l,t)}}var Gu=!0;function N6(l,t,e,a){var n=x.T;x.T=null;var u=D.p;try{D.p=2,m0(l,t,e,a)}finally{D.p=u,x.T=n}}function O6(l,t,e,a){var n=x.T;x.T=null;var u=D.p;try{D.p=8,m0(l,t,e,a)}finally{D.p=u,x.T=n}}function m0(l,t,e,a){if(Gu){var n=y0(a);if(n===null)l0(l,t,a,Qu,e),M2(l,a);else if(C6(n,l,t,e,a))a.stopPropagation();else if(M2(l,a),t&4&&-1<_6.indexOf(l)){for(;n!==null;){var u=Ie(n);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var c=Oe(u.pendingLanes);if(c!==0){var f=u;for(f.pendingLanes|=2,f.entangledLanes|=2;c;){var r=1<<31-ft(c);f.entanglements[1]|=r,c&=~r}Rt(u),(cl&6)===0&&(zu=ct()+500,vn(0))}}break;case 31:case 13:f=Ze(u,2),f!==null&&ut(f,u,2),Hu(),d0(u,2)}if(u=y0(a),u===null&&l0(l,t,a,Qu,e),u===n)break;n=u}n!==null&&a.stopPropagation()}else l0(l,t,a,null,e)}}function y0(l){return l=gc(l),p0(l)}var Qu=null;function p0(l){if(Qu=null,l=We(l),l!==null){var t=C(l);if(t===null)l=null;else{var e=t.tag;if(e===13){if(l=Z(t),l!==null)return l;l=null}else if(e===31){if(l=G(t),l!==null)return l;l=null}else if(e===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;l=null}else t!==l&&(l=null)}}return Qu=l,null}function z2(l){switch(l){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(yr()){case C0:return 2;case D0:return 8;case Cn:case pr:return 32;case U0:return 268435456;default:return 32}default:return 32}}var g0=!1,Ee=null,je=null,ze=null,zn=new Map,Mn=new Map,Me=[],_6="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function M2(l,t){switch(l){case"focusin":case"focusout":Ee=null;break;case"dragenter":case"dragleave":je=null;break;case"mouseover":case"mouseout":ze=null;break;case"pointerover":case"pointerout":zn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mn.delete(t.pointerId)}}function Hn(l,t,e,a,n,u){return l===null||l.nativeEvent!==u?(l={blockedOn:t,domEventName:e,eventSystemFlags:a,nativeEvent:u,targetContainers:[n]},t!==null&&(t=Ie(t),t!==null&&E2(t)),l):(l.eventSystemFlags|=a,t=l.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),l)}function C6(l,t,e,a,n){switch(t){case"focusin":return Ee=Hn(Ee,l,t,e,a,n),!0;case"dragenter":return je=Hn(je,l,t,e,a,n),!0;case"mouseover":return ze=Hn(ze,l,t,e,a,n),!0;case"pointerover":var u=n.pointerId;return zn.set(u,Hn(zn.get(u)||null,l,t,e,a,n)),!0;case"gotpointercapture":return u=n.pointerId,Mn.set(u,Hn(Mn.get(u)||null,l,t,e,a,n)),!0}return!1}function H2(l){var t=We(l.target);if(t!==null){var e=C(t);if(e!==null){if(t=e.tag,t===13){if(t=Z(e),t!==null){l.blockedOn=t,Y0(l.priority,function(){j2(e)});return}}else if(t===31){if(t=G(e),t!==null){l.blockedOn=t,Y0(l.priority,function(){j2(e)});return}}else if(t===3&&e.stateNode.current.memoizedState.isDehydrated){l.blockedOn=e.tag===3?e.stateNode.containerInfo:null;return}}}l.blockedOn=null}function Xu(l){if(l.blockedOn!==null)return!1;for(var t=l.targetContainers;0<t.length;){var e=y0(l.nativeEvent);if(e===null){e=l.nativeEvent;var a=new e.constructor(e.type,e);pc=a,e.target.dispatchEvent(a),pc=null}else return t=Ie(e),t!==null&&E2(t),l.blockedOn=e,!1;t.shift()}return!0}function T2(l,t,e){Xu(l)&&e.delete(t)}function D6(){g0=!1,Ee!==null&&Xu(Ee)&&(Ee=null),je!==null&&Xu(je)&&(je=null),ze!==null&&Xu(ze)&&(ze=null),zn.forEach(T2),Mn.forEach(T2)}function Ku(l,t){l.blockedOn===t&&(l.blockedOn=null,g0||(g0=!0,y.unstable_scheduleCallback(y.unstable_NormalPriority,D6)))}var Ju=null;function N2(l){Ju!==l&&(Ju=l,y.unstable_scheduleCallback(y.unstable_NormalPriority,function(){Ju===l&&(Ju=null);for(var t=0;t<l.length;t+=3){var e=l[t],a=l[t+1],n=l[t+2];if(typeof a!="function"){if(p0(a||e)===null)continue;break}var u=Ie(e);u!==null&&(l.splice(t,3),t-=3,yi(u,{pending:!0,data:n,method:e.method,action:a},a,n))}}))}function Da(l){function t(r){return Ku(r,l)}Ee!==null&&Ku(Ee,l),je!==null&&Ku(je,l),ze!==null&&Ku(ze,l),zn.forEach(t),Mn.forEach(t);for(var e=0;e<Me.length;e++){var a=Me[e];a.blockedOn===l&&(a.blockedOn=null)}for(;0<Me.length&&(e=Me[0],e.blockedOn===null);)H2(e),e.blockedOn===null&&Me.shift();if(e=(l.ownerDocument||l).$$reactFormReplay,e!=null)for(a=0;a<e.length;a+=3){var n=e[a],u=e[a+1],c=n[Pl]||null;if(typeof u=="function")c||N2(e);else if(c){var f=null;if(u&&u.hasAttribute("formAction")){if(n=u,c=u[Pl]||null)f=c.formAction;else if(p0(n)!==null)continue}else f=c.action;typeof f=="function"?e[a+1]=f:(e.splice(a,3),a-=3),N2(e)}}}function O2(){function l(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(c){return n=c})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),a||setTimeout(e,20)}function e(){if(!a&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",l),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(e,100),function(){a=!0,navigation.removeEventListener("navigate",l),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function v0(l){this._internalRoot=l}wu.prototype.render=v0.prototype.render=function(l){var t=this._internalRoot;if(t===null)throw Error(d(409));var e=t.current,a=yt();A2(e,a,l,t,null,null)},wu.prototype.unmount=v0.prototype.unmount=function(){var l=this._internalRoot;if(l!==null){this._internalRoot=null;var t=l.containerInfo;A2(l.current,2,null,l,null,null),Hu(),t[$e]=null}};function wu(l){this._internalRoot=l}wu.prototype.unstable_scheduleHydration=function(l){if(l){var t=L0();l={blockedOn:null,target:l,priority:t};for(var e=0;e<Me.length&&t!==0&&t<Me[e].priority;e++);Me.splice(e,0,l),e===0&&H2(l)}};var _2=j.version;if(_2!=="19.2.0")throw Error(d(527,_2,"19.2.0"));D.findDOMNode=function(l){var t=l._reactInternals;if(t===void 0)throw typeof l.render=="function"?Error(d(188)):(l=Object.keys(l).join(","),Error(d(268,l)));return l=b(t),l=l!==null?R(l):null,l=l===null?null:l.stateNode,l};var U6={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:x,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Fu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Fu.isDisabled&&Fu.supportsFiber)try{Za=Fu.inject(U6),it=Fu}catch{}}return Nn.createRoot=function(l,t){if(!q(l))throw Error(d(299));var e=!1,a="",n=qf,u=Lf,c=Yf;return t!=null&&(t.unstable_strictMode===!0&&(e=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=S2(l,1,!1,null,null,e,a,null,n,u,c,O2),l[$e]=t.current,Pi(l),new v0(t)},Nn.hydrateRoot=function(l,t,e){if(!q(l))throw Error(d(299));var a=!1,n="",u=qf,c=Lf,f=Yf,r=null;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(u=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(f=e.onRecoverableError),e.formState!==void 0&&(r=e.formState)),t=S2(l,1,!0,t,e??null,a,n,r,u,c,f,O2),t.context=b2(null),e=t.current,a=yt(),a=fc(a),n=oe(a),n.callback=null,he(e,n,a),e=a,t.current.lanes=e,Va(t,e),Rt(t),l[$e]=t.current,Pi(l),new wu(t)},Nn.version="19.2.0",Nn}var B2;function J6(){if(B2)return A0.exports;B2=1;function y(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y)}catch(j){console.error(j)}}return y(),A0.exports=K6(),A0.exports}var w6=J6();const F6=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M112,56V200L40,128Z",opacity:"0.2"}),s.createElement("path",{d:"M216,120H120V56a8,8,0,0,0-13.66-5.66l-72,72a8,8,0,0,0,0,11.32l72,72A8,8,0,0,0,120,200V136h96a8,8,0,0,0,0-16ZM104,180.69,51.31,128,104,75.31Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M222,128a6,6,0,0,1-6,6H54.49l61.75,61.76a6,6,0,1,1-8.48,8.48l-72-72a6,6,0,0,1,0-8.48l72-72a6,6,0,0,1,8.48,8.48L54.49,122H216A6,6,0,0,1,222,128Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M220,128a4,4,0,0,1-4,4H49.66l65.17,65.17a4,4,0,0,1-5.66,5.66l-72-72a4,4,0,0,1,0-5.66l72-72a4,4,0,0,1,5.66,5.66L49.66,124H216A4,4,0,0,1,220,128Z"}))]]),k6=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M216,128l-72,72V56Z",opacity:"0.2"}),s.createElement("path",{d:"M221.66,122.34l-72-72A8,8,0,0,0,136,56v64H40a8,8,0,0,0,0,16h96v64a8,8,0,0,0,13.66,5.66l72-72A8,8,0,0,0,221.66,122.34ZM152,180.69V75.31L204.69,128Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M218.83,130.83l-72,72a4,4,0,0,1-5.66-5.66L206.34,132H40a4,4,0,0,1,0-8H206.34L141.17,58.83a4,4,0,0,1,5.66-5.66l72,72A4,4,0,0,1,218.83,130.83Z"}))]]),$6=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M192,64V168L88,64Z",opacity:"0.2"}),s.createElement("path",{d:"M192,56H88a8,8,0,0,0-5.66,13.66L128.69,116,58.34,186.34a8,8,0,0,0,11.32,11.32L140,127.31l46.34,46.35A8,8,0,0,0,200,168V64A8,8,0,0,0,192,56Zm-8,92.69-38.34-38.34h0L107.31,72H184Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M200,64V168a8,8,0,0,1-13.66,5.66L140,127.31,69.66,197.66a8,8,0,0,1-11.32-11.32L128.69,116,82.34,69.66A8,8,0,0,1,88,56H192A8,8,0,0,1,200,64Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M198,64V168a6,6,0,0,1-12,0V78.48L68.24,196.24a6,6,0,0,1-8.48-8.48L177.52,70H88a6,6,0,0,1,0-12H192A6,6,0,0,1,198,64Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M196,64V168a4,4,0,0,1-8,0V73.66L66.83,194.83a4,4,0,0,1-5.66-5.66L182.34,68H88a4,4,0,0,1,0-8H192A4,4,0,0,1,196,64Z"}))]]),W6=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M232,44H160a43.86,43.86,0,0,0-32,13.85A43.86,43.86,0,0,0,96,44H24A12,12,0,0,0,12,56V200a12,12,0,0,0,12,12H96a20,20,0,0,1,20,20,12,12,0,0,0,24,0,20,20,0,0,1,20-20h72a12,12,0,0,0,12-12V56A12,12,0,0,0,232,44ZM96,188H36V68H96a20,20,0,0,1,20,20V192.81A43.79,43.79,0,0,0,96,188Zm124,0H160a43.71,43.71,0,0,0-20,4.83V88a20,20,0,0,1,20-20h60Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M232,56V200H160a32,32,0,0,0-32,32,32,32,0,0,0-32-32H24V56H96a32,32,0,0,1,32,32,32,32,0,0,1,32-32Z",opacity:"0.2"}),s.createElement("path",{d:"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M232,50H160a38,38,0,0,0-32,17.55A38,38,0,0,0,96,50H24a6,6,0,0,0-6,6V200a6,6,0,0,0,6,6H96a26,26,0,0,1,26,26,6,6,0,0,0,12,0,26,26,0,0,1,26-26h72a6,6,0,0,0,6-6V56A6,6,0,0,0,232,50ZM96,194H30V62H96a26,26,0,0,1,26,26V204.31A37.86,37.86,0,0,0,96,194Zm130,0H160a37.87,37.87,0,0,0-26,10.32V88a26,26,0,0,1,26-26h66Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M232,52H160a36,36,0,0,0-32,19.54A36,36,0,0,0,96,52H24a4,4,0,0,0-4,4V200a4,4,0,0,0,4,4H96a28,28,0,0,1,28,28,4,4,0,0,0,8,0,28,28,0,0,1,28-28h72a4,4,0,0,0,4-4V56A4,4,0,0,0,232,52ZM96,196H28V60H96a28,28,0,0,1,28,28V209.4A35.93,35.93,0,0,0,96,196Zm132,0H160a35.94,35.94,0,0,0-28,13.41V88a28,28,0,0,1,28-28h68Z"}))]]),I6=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M208,96l-80,80L48,96Z",opacity:"0.2"}),s.createElement("path",{d:"M215.39,92.94A8,8,0,0,0,208,88H48a8,8,0,0,0-5.66,13.66l80,80a8,8,0,0,0,11.32,0l80-80A8,8,0,0,0,215.39,92.94ZM128,164.69,67.31,104H188.69Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M212.24,100.24l-80,80a6,6,0,0,1-8.48,0l-80-80a6,6,0,0,1,8.48-8.48L128,167.51l75.76-75.75a6,6,0,0,1,8.48,8.48Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M210.83,98.83l-80,80a4,4,0,0,1-5.66,0l-80-80a4,4,0,0,1,5.66-5.66L128,170.34l77.17-77.17a4,4,0,1,1,5.66,5.66Z"}))]]),P6=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Z",opacity:"0.2"}),s.createElement("path",{d:"M205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M228.24,76.24l-128,128a6,6,0,0,1-8.48,0l-56-56a6,6,0,0,1,8.48-8.48L96,191.51,219.76,67.76a6,6,0,0,1,8.48,8.48Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M226.83,74.83l-128,128a4,4,0,0,1-5.66,0l-56-56a4,4,0,0,1,5.66-5.66L96,194.34,221.17,69.17a4,4,0,1,1,5.66,5.66Z"}))]]),lh=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M228,144v64a12,12,0,0,1-12,12H40a12,12,0,0,1-12-12V144a12,12,0,0,1,24,0v52H204V144a12,12,0,0,1,24,0Zm-108.49,8.49a12,12,0,0,0,17,0l40-40a12,12,0,0,0-17-17L140,115V32a12,12,0,0,0-24,0v83L96.49,95.51a12,12,0,0,0-17,17Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M216,48V208H40V48A16,16,0,0,1,56,32H200A16,16,0,0,1,216,48Z",opacity:"0.2"}),s.createElement("path",{d:"M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M222,144v64a6,6,0,0,1-6,6H40a6,6,0,0,1-6-6V144a6,6,0,0,1,12,0v58H210V144a6,6,0,0,1,12,0Zm-98.24,4.24a6,6,0,0,0,8.48,0l40-40a6,6,0,0,0-8.48-8.48L134,129.51V32a6,6,0,0,0-12,0v97.51L92.24,99.76a6,6,0,0,0-8.48,8.48Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M220,144v64a4,4,0,0,1-4,4H40a4,4,0,0,1-4-4V144a4,4,0,0,1,8,0v60H212V144a4,4,0,0,1,8,0Zm-94.83,2.83a4,4,0,0,0,5.66,0l40-40a4,4,0,1,0-5.66-5.66L132,134.34V32a4,4,0,0,0-8,0V134.34L90.83,101.17a4,4,0,0,0-5.66,5.66Z"}))]]),th=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M178,36c-20.09,0-37.92,7.93-50,21.56C115.92,43.93,98.09,36,78,36a66.08,66.08,0,0,0-66,66c0,72.34,105.81,130.14,110.31,132.57a12,12,0,0,0,11.38,0C138.19,232.14,244,174.34,244,102A66.08,66.08,0,0,0,178,36Zm-5.49,142.36A328.69,328.69,0,0,1,128,210.16a328.69,328.69,0,0,1-44.51-31.8C61.82,159.77,36,131.42,36,102A42,42,0,0,1,78,60c17.8,0,32.7,9.4,38.89,24.54a12,12,0,0,0,22.22,0C145.3,69.4,160.2,60,178,60a42,42,0,0,1,42,42C220,131.42,194.18,159.77,172.51,178.36Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M232,102c0,66-104,122-104,122S24,168,24,102A54,54,0,0,1,78,48c22.59,0,41.94,12.31,50,32,8.06-19.69,27.41-32,50-32A54,54,0,0,1,232,102Z",opacity:"0.2"}),s.createElement("path",{d:"M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M178,42c-21,0-39.26,9.47-50,25.34C117.26,51.47,99,42,78,42a60.07,60.07,0,0,0-60,60c0,29.2,18.2,59.59,54.1,90.31a334.68,334.68,0,0,0,53.06,37,6,6,0,0,0,5.68,0,334.68,334.68,0,0,0,53.06-37C219.8,161.59,238,131.2,238,102A60.07,60.07,0,0,0,178,42ZM128,217.11C111.59,207.64,30,157.72,30,102A48.05,48.05,0,0,1,78,54c20.28,0,37.31,10.83,44.45,28.27a6,6,0,0,0,11.1,0C140.69,64.83,157.72,54,178,54a48.05,48.05,0,0,1,48,48C226,157.72,144.41,207.64,128,217.11Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M178,44c-21.44,0-39.92,10.19-50,27.07C117.92,54.19,99.44,44,78,44a58.07,58.07,0,0,0-58,58c0,28.59,18,58.47,53.4,88.79a333.81,333.81,0,0,0,52.7,36.73,4,4,0,0,0,3.8,0,333.81,333.81,0,0,0,52.7-36.73C218,160.47,236,130.59,236,102A58.07,58.07,0,0,0,178,44ZM128,219.42c-14-8-100-59.35-100-117.42A50.06,50.06,0,0,1,78,52c21.11,0,38.85,11.31,46.3,29.51a4,4,0,0,0,7.4,0C139.15,63.31,156.89,52,178,52a50.06,50.06,0,0,1,50,50C228,160,142,211.46,128,219.42Z"}))]]),eh=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128ZM40,76H216a12,12,0,0,0,0-24H40a12,12,0,0,0,0,24ZM216,180H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M216,64V192H40V64Z",opacity:"0.2"}),s.createElement("path",{d:"M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM192,184H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M222,128a6,6,0,0,1-6,6H40a6,6,0,0,1,0-12H216A6,6,0,0,1,222,128ZM40,70H216a6,6,0,0,0,0-12H40a6,6,0,0,0,0,12ZM216,186H40a6,6,0,0,0,0,12H216a6,6,0,0,0,0-12Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M220,128a4,4,0,0,1-4,4H40a4,4,0,0,1,0-8H216A4,4,0,0,1,220,128ZM40,68H216a4,4,0,0,0,0-8H40a4,4,0,0,0,0,8ZM216,188H40a4,4,0,0,0,0,8H216a4,4,0,0,0,0-8Z"}))]]),ah=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",opacity:"0.2"}),s.createElement("path",{d:"M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H72a8,8,0,0,1,0-16H184a8,8,0,0,1,0,16Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M222,128a6,6,0,0,1-6,6H40a6,6,0,0,1,0-12H216A6,6,0,0,1,222,128Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M220,128a4,4,0,0,1-4,4H40a4,4,0,0,1,0-8H216A4,4,0,0,1,220,128Z"}))]]),nh=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",opacity:"0.2"}),s.createElement("path",{d:"M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M222,128a6,6,0,0,1-6,6H134v82a6,6,0,0,1-12,0V134H40a6,6,0,0,1,0-12h82V40a6,6,0,0,1,12,0v82h82A6,6,0,0,1,222,128Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M220,128a4,4,0,0,1-4,4H132v84a4,4,0,0,1-8,0V132H40a4,4,0,0,1,0-8h84V40a4,4,0,0,1,8,0v84h84A4,4,0,0,1,220,128Z"}))]]),uh=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M241.55,64.74A12,12,0,0,0,232,60H60.23L51.56,28.79A12,12,0,0,0,40,20H20a12,12,0,0,0,0,24H30.88l34.3,123.49a28.09,28.09,0,0,0,27,20.51H191a28.09,28.09,0,0,0,27-20.51l25.63-92.28A12,12,0,0,0,241.55,64.74ZM194.8,161.07A4,4,0,0,1,191,164H92.16a4,4,0,0,1-3.85-2.93L66.9,84H216.21ZM108,220a20,20,0,1,1-20-20A20,20,0,0,1,108,220Zm104,0a20,20,0,1,1-20-20A20,20,0,0,1,212,220Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M232,72l-25.63,92.28A16,16,0,0,1,191,176H92.16a16,16,0,0,1-15.41-11.72L51.11,72Z",opacity:"0.2"}),s.createElement("path",{d:"M104,216a16,16,0,1,1-16-16A16,16,0,0,1,104,216Zm88-16a16,16,0,1,0,16,16A16,16,0,0,0,192,200ZM239.71,74.14l-25.64,92.28A24.06,24.06,0,0,1,191,184H92.16A24.06,24.06,0,0,1,69,166.42L33.92,40H16a8,8,0,0,1,0-16H40a8,8,0,0,1,7.71,5.86L57.19,64H232a8,8,0,0,1,7.71,10.14ZM221.47,80H61.64l22.81,82.14A8,8,0,0,0,92.16,168H191a8,8,0,0,0,7.71-5.86Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M239.71,74.14l-25.64,92.28A24.06,24.06,0,0,1,191,184H92.16A24.06,24.06,0,0,1,69,166.42L33.92,40H16a8,8,0,0,1,0-16H40a8,8,0,0,1,7.71,5.86L57.19,64H232a8,8,0,0,1,7.71,10.14ZM88,200a16,16,0,1,0,16,16A16,16,0,0,0,88,200Zm104,0a16,16,0,1,0,16,16A16,16,0,0,0,192,200Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M236.78,68.37A6,6,0,0,0,232,66H55.67L45.78,30.39A6,6,0,0,0,40,26H16a6,6,0,0,0,0,12H35.44L71,165.89A22.08,22.08,0,0,0,92.16,182H191a22.08,22.08,0,0,0,21.2-16.11l25.63-92.28A6,6,0,0,0,236.78,68.37Zm-36.2,94.31A10,10,0,0,1,191,170H92.16a10,10,0,0,1-9.63-7.32L59,78H224.11ZM102,216a14,14,0,1,1-14-14A14,14,0,0,1,102,216Zm104,0a14,14,0,1,1-14-14A14,14,0,0,1,206,216Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M104,216a16,16,0,1,1-16-16A16,16,0,0,1,104,216Zm88-16a16,16,0,1,0,16,16A16,16,0,0,0,192,200ZM239.71,74.14l-25.64,92.28A24.06,24.06,0,0,1,191,184H92.16A24.06,24.06,0,0,1,69,166.42L33.92,40H16a8,8,0,0,1,0-16H40a8,8,0,0,1,7.71,5.86L57.19,64H232a8,8,0,0,1,7.71,10.14ZM221.47,80H61.64l22.81,82.14A8,8,0,0,0,92.16,168H191a8,8,0,0,0,7.71-5.86Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M235.18,69.58A4,4,0,0,0,232,68H54.15L43.85,30.93A4,4,0,0,0,40,28H16a4,4,0,0,0,0,8H37L72.89,165.35A20.06,20.06,0,0,0,92.16,180H191a20.06,20.06,0,0,0,19.27-14.65l25.63-92.28A4,4,0,0,0,235.18,69.58Zm-32.67,93.63A12,12,0,0,1,191,172H92.16a12,12,0,0,1-11.56-8.79L56.37,76H226.74ZM100,216a12,12,0,1,1-12-12A12,12,0,0,1,100,216Zm104,0a12,12,0,1,1-12-12A12,12,0,0,1,204,216Z"}))]]),ch=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M199,125.31l-49.88-18.39L130.69,57a19.92,19.92,0,0,0-37.38,0L74.92,106.92,25,125.31a19.92,19.92,0,0,0,0,37.38l49.88,18.39L93.31,231a19.92,19.92,0,0,0,37.38,0l18.39-49.88L199,162.69a19.92,19.92,0,0,0,0-37.38Zm-63.38,35.16a12,12,0,0,0-7.11,7.11L112,212.28l-16.47-44.7a12,12,0,0,0-7.11-7.11L43.72,144l44.7-16.47a12,12,0,0,0,7.11-7.11L112,75.72l16.47,44.7a12,12,0,0,0,7.11,7.11L180.28,144ZM140,40a12,12,0,0,1,12-12h12V16a12,12,0,0,1,24,0V28h12a12,12,0,0,1,0,24H188V64a12,12,0,0,1-24,0V52H152A12,12,0,0,1,140,40ZM252,88a12,12,0,0,1-12,12h-4v4a12,12,0,0,1-24,0v-4h-4a12,12,0,0,1,0-24h4V72a12,12,0,0,1,24,0v4h4A12,12,0,0,1,252,88Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M194.82,151.43l-55.09,20.3-20.3,55.09a7.92,7.92,0,0,1-14.86,0l-20.3-55.09-55.09-20.3a7.92,7.92,0,0,1,0-14.86l55.09-20.3,20.3-55.09a7.92,7.92,0,0,1,14.86,0l20.3,55.09,55.09,20.3A7.92,7.92,0,0,1,194.82,151.43Z",opacity:"0.2"}),s.createElement("path",{d:"M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M196.89,130.94,144.4,111.6,125.06,59.11a13.92,13.92,0,0,0-26.12,0L79.6,111.6,27.11,130.94a13.92,13.92,0,0,0,0,26.12L79.6,176.4l19.34,52.49a13.92,13.92,0,0,0,26.12,0L144.4,176.4l52.49-19.34a13.92,13.92,0,0,0,0-26.12Zm-4.15,14.86-55.08,20.3a6,6,0,0,0-3.56,3.56l-20.3,55.08a1.92,1.92,0,0,1-3.6,0L89.9,169.66a6,6,0,0,0-3.56-3.56L31.26,145.8a1.92,1.92,0,0,1,0-3.6l55.08-20.3a6,6,0,0,0,3.56-3.56l20.3-55.08a1.92,1.92,0,0,1,3.6,0l20.3,55.08a6,6,0,0,0,3.56,3.56l55.08,20.3a1.92,1.92,0,0,1,0,3.6ZM146,40a6,6,0,0,1,6-6h18V16a6,6,0,0,1,12,0V34h18a6,6,0,0,1,0,12H182V64a6,6,0,0,1-12,0V46H152A6,6,0,0,1,146,40ZM246,88a6,6,0,0,1-6,6H230v10a6,6,0,0,1-12,0V94H208a6,6,0,0,1,0-12h10V72a6,6,0,0,1,12,0V82h10A6,6,0,0,1,246,88Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M196.2,132.81l-53.36-19.65L123.19,59.8a11.93,11.93,0,0,0-22.38,0L81.16,113.16,27.8,132.81a11.93,11.93,0,0,0,0,22.38l53.36,19.65,19.65,53.36a11.93,11.93,0,0,0,22.38,0l19.65-53.36,53.36-19.65a11.93,11.93,0,0,0,0-22.38Zm-2.77,14.87L138.35,168a4,4,0,0,0-2.37,2.37l-20.3,55.08a3.92,3.92,0,0,1-7.36,0L88,170.35A4,4,0,0,0,85.65,168l-55.08-20.3a3.92,3.92,0,0,1,0-7.36L85.65,120A4,4,0,0,0,88,117.65l20.3-55.08a3.92,3.92,0,0,1,7.36,0L136,117.65a4,4,0,0,0,2.37,2.37l55.08,20.3a3.92,3.92,0,0,1,0,7.36ZM148,40a4,4,0,0,1,4-4h20V16a4,4,0,0,1,8,0V36h20a4,4,0,0,1,0,8H180V64a4,4,0,0,1-8,0V44H152A4,4,0,0,1,148,40Zm96,48a4,4,0,0,1-4,4H228v12a4,4,0,0,1-8,0V92H208a4,4,0,0,1,0-8h12V72a4,4,0,0,1,8,0V84h12A4,4,0,0,1,244,88Z"}))]]),ih=new Map([["bold",s.createElement(s.Fragment,null,s.createElement("path",{d:"M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"}))],["duotone",s.createElement(s.Fragment,null,s.createElement("path",{d:"M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",opacity:"0.2"}),s.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["fill",s.createElement(s.Fragment,null,s.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["light",s.createElement(s.Fragment,null,s.createElement("path",{d:"M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z"}))],["regular",s.createElement(s.Fragment,null,s.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["thin",s.createElement(s.Fragment,null,s.createElement("path",{d:"M202.83,197.17a4,4,0,0,1-5.66,5.66L128,133.66,58.83,202.83a4,4,0,0,1-5.66-5.66L122.34,128,53.17,58.83a4,4,0,0,1,5.66-5.66L128,122.34l69.17-69.17a4,4,0,1,1,5.66,5.66L133.66,128Z"}))]]),fh=s.createContext({color:"currentColor",size:"1em",weight:"regular",mirrored:!1}),Wl=s.forwardRef((y,j)=>{const{alt:O,color:d,size:q,weight:C,mirrored:Z,children:G,weights:_,...b}=y,{color:R="currentColor",size:N,weight:ll="regular",mirrored:jl=!1,...Nl}=s.useContext(fh);return s.createElement("svg",{ref:j,xmlns:"http://www.w3.org/2000/svg",width:q??N,height:q??N,fill:d??R,viewBox:"0 0 256 256",transform:Z||jl?"scale(-1, 1)":void 0,...Nl,...b},!!O&&s.createElement("title",null,O),G,_.get(C??ll))});Wl.displayName="IconBase";const K2=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:F6}));K2.displayName="ArrowLeftIcon";const On=K2,J2=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:k6}));J2.displayName="ArrowRightIcon";const Tl=J2,w2=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:$6}));w2.displayName="ArrowUpRightIcon";const sh=w2,F2=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:W6}));F2.displayName="BookOpenIcon";const rh=F2,k2=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:I6}));k2.displayName="CaretDownIcon";const oh=k2,$2=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:P6}));$2.displayName="CheckIcon";const G2=$2,W2=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:lh}));W2.displayName="DownloadSimpleIcon";const hh=W2,I2=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:th}));I2.displayName="HeartIcon";const dh=I2,P2=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:eh}));P2.displayName="ListIcon";const mh=P2,lr=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:ah}));lr.displayName="MinusIcon";const tr=lr,er=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:nh}));er.displayName="PlusIcon";const Pu=er,ar=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:uh}));ar.displayName="ShoppingCartSimpleIcon";const nr=ar,ur=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:ch}));ur.displayName="SparkleIcon";const yh=ur,cr=s.forwardRef((y,j)=>s.createElement(Wl,{ref:j,...y,weights:ih}));cr.displayName="XIcon";const H0=cr;
const xh=JSON.parse('[{"type":"paragraph","text":"SAI 서비스 이용약관"},{"type":"heading","text":"제1조 목적"},{"type":"paragraph","text":"이 약관은 주식회사 유비스랩(이하 “회사”)이 제공하는 SAI 하드웨어의 컴패니언 애플리케이션 및 관련 연동 서비스의 이용에 관하여 회사와 회원의 권리, 의무 및 책임, 기록의 공유와 이용 절차를 정합니다."},{"type":"heading","text":"제2조 용어의 뜻"},{"type":"paragraph","text":"1. “서비스”는 별도 쇼핑몰에서 판매되는 SAI 링의 컴패니언 앱 및 연동 기능을 말합니다. 링 연결·관리, 기록의 동기화·조회, 개인 기록 작성과 선택적 공유 등을 포함하며, 기기의 주문·결제·배송은 이 약관의 판매 업무에 포함하지 않습니다."},{"type":"paragraph","text":"2. “회원”은 이 약관에 동의하고 이용계약을 체결한 사람입니다. “파트너”는 서로의 연결 요청을 수락하여 서비스 안에서 연결된 다른 회원 1명을 말합니다."},{"type":"paragraph","text":"3. “개인 기록”은 건강·활동 데이터, 기분, 주기 기록, 일기, 메모, 사진 등 회원에 관한 기록입니다. “공유 기록”은 회원이 상대방 또는 공개 대상에게 보여주기로 선택한 기록입니다."},{"type":"paragraph","text":"4. “공동 기록”은 애플리케이션 서비스 중 두 회원의 데이터를 함께 표시한 기록입니다. 각 회원의 데이터에 관한 권리는 공동 기록에 포함되어도 각 회원에게 있습니다."},{"type":"heading","text":"제3조 회사 정보와 약관의 게시"},{"type":"paragraph","text":"회사는 앱 및 웹사이트에서 이 약관을 확인하고 저장할 수 있도록 제공합니다. 중요한 내용은 이용계약 체결 전에 알기 쉽게 안내합니다."},{"type":"paragraph","text":"상호 주식회사 유비스랩 / 대표자 황건우 / 사업자등록번호 540-81-00701\\n주소 서울 성동구 아차산로17길 48 성수 SK V1센터1 815호\\n고객지원 support@ubeeslab.com · 070-4786-1360"},{"type":"heading","text":"제4조 이용계약과 계정 관리"},{"type":"paragraph","text":"1. 서비스 이용은 만 14세 이상부터 가능하며, 만 14세 미만 아동의 회원가입은 받지 않습니다. 회사는 이용자가 직접 입력한 생년월일을 기준으로 가입 가능 연령을 확인하며, 이용자는 정확한 정보를 입력해야 합니다. 이용자가 소셜 로그인 등 회사가 제공하는 방식으로 인증하고, 필수 약관 및 동의 항목에 동의한 후 회원가입을 완료하면 이용계약이 성립합니다."},{"type":"paragraph","text":"2. 허위 정보, 타인의 이메일 무단 사용, 서비스 침해 목적 등 합리적인 사유가 있으면 가입을 보류하거나 거절할 수 있으며, 가능한 범위에서 사유를 안내합니다."},{"type":"paragraph","text":"3. 회원은 인증수단을 안전하게 관리하고 도용이 의심되면 회사에 알려야 합니다. 계정 도용 등의 책임은 각 당사자의 귀책사유에 따라 판단하며, 회원에게 모든 책임을 일률적으로 전가하지 않습니다."},{"type":"paragraph","text":"하드웨어와 컴패니언 앱의 관계"},{"type":"heading","text":"제5조 기기 구매와 앱 이용계약"},{"type":"paragraph","text":"1. SAI 링 및 부속 기기는 별도 쇼핑몰에서 판매합니다. 주문·결제·배송·청약철회·교환·환불은 구매 시 표시된 판매자와의 판매계약 및 관계 법령에 따릅니다. 앱 운영자와 쇼핑몰 판매자가 같은 법인인지 여부는 별도로 표시하며, 판매 채널이 다르다는 이유만으로 별도 법인이라고 간주하지 않습니다."},{"type":"paragraph","text":"2. 이 약관은 링을 연결하여 관리하고 기록을 확인·활용하는 컴패니언 앱에 적용합니다. 앱 가입·탈퇴는 기기 주문·취소와 별개의 절차입니다. 앱 탈퇴만으로 기기 구매가 취소되거나 환불이 접수되지 않으며, 기기 반품만으로 앱 계정과 기존 기록이 자동 삭제되지 않습니다."},{"type":"paragraph","text":"3. 구매자와 실제 착용자는 다를 수 있습니다. 선물이나 커플링 세트 구매 시 각 착용자는 자신의 계정으로 이용하고, 자신에 관한 건강정보 처리와 공유를 직접 선택합니다. 구매자·결제자라는 이유로 다른 착용자의 계정이나 건강 기록에 접근할 수 없습니다."},{"type":"paragraph","text":"4. 기기 소유권과 앱 소프트웨어의 권리는 구분됩니다. 회사는 회원에게 서비스 이용에 필요한 범위의 비독점적 앱 사용 권한을 부여합니다. 이 조항은 회원 자신의 기록에 대한 권리나 법령이 허용하는 이용을 제한하지 않습니다."},{"type":"heading","text":"제6조 호환성 및 지원 범위"},{"type":"paragraph","text":"1. 자동 측정·동기화 기능에는 지원되는 SAI 링과 호환 스마트폰, 운영체제, 필요한 통신 연결 및 권한이 필요합니다. 회사는 지원 기종·OS·앱 및 펌웨어 버전과 링 없이 이용 가능한 기능을 사전에 안내합니다. 지원 범위와 기간은 앱의 기기 지원 안내에서 확인할 수 있습니다."},{"type":"paragraph","text":"2. 링이 연결되지 않거나 반품·교체된 경우 새 측정값의 수집은 제한될 수 있습니다. 기존 기록의 조회·삭제와 회원의 권리행사는 기기 연결 여부와 구분하여 제공합니다. 새 링 연결 시 이전 착용자의 기록을 승계하지 않습니다."},{"type":"paragraph","text":"3. 회사는 보안 업데이트와 주요 호환성 변경의 영향, 지원 종료 일정 및 기록 확인·내보내기 방법을 사전에 안내합니다. 법령상 소비자 권리와 제조자·판매자·앱 운영자 각자의 책임은 유지됩니다."},{"type":"paragraph","text":"서비스 제공과 건강 기록"},{"type":"heading","text":"제7조 서비스의 범위"},{"type":"paragraph","text":"1. 회사는 수면, 심박수, 심박변이도, 혈중 산소포화도, 체온 관련 지표, 활동 및 주기 기록과 에너지·스트레스 점수 등을 제공합니다. 지원 항목은 실제 링 사양, 앱 버전 및 회원이 허용한 권한에 따릅니다."},{"type":"paragraph","text":"2. 애플리케이션 기능은 출시 화면에 안내된 범위에서 제공합니다. 파트너 연결은 선택이며 개인 기능 이용의 전제조건이 아닙니다."},{"type":"paragraph","text":"3. 회사는 각 기능의 지원 범위와 이용 조건을 앱에서 안내합니다. 제공 기능은 사용하는 링과 앱 버전에 따라 다를 수 있습니다."},{"type":"heading","text":"제8조 건강정보와 점수의 의미"},{"type":"paragraph","text":"1. 건강정보와 점수는 자신의 일상 변화를 살펴보기 위한 웰니스 참고 정보입니다. 질병의 진단·치료·예방, 응급상황 감시, 피임이나 임신 판단을 위한 용도로 제공하지 않습니다."},{"type":"paragraph","text":"2. 심박 변화, 스트레스 점수 및 상대방의 공유 기록은 감정, 호감, 거짓말, 관계 상태 또는 건강 이상을 확정하지 않습니다. 회사는 이러한 해석을 보장하지 않습니다."},{"type":"paragraph","text":"3. 측정과 계산은 착용 상태, 움직임, 기기 연결, 배터리, 측정 누락 등에 영향을 받을 수 있습니다. 누락되거나 동기화되지 않은 데이터가 있으면 비교값이나 순위가 달라질 수 있습니다."},{"type":"paragraph","text":"4. 공유된 파트너의 생체 활동 비교는 일정 기간의 평균·순위 및 사전에 정한 기준에 따른 표시입니다. 생성형 인공지능의 진단이나 상대방 감정 추정 기능으로 제공하지 않습니다. 적용 기준과 비교 기간은 해당 화면에서 안내합니다."},{"type":"heading","text":"제9조 링과 앱의 연결"},{"type":"paragraph","text":"1. 링 연결, 동기화, 배터리 확인, 펌웨어 업데이트 및 초기화는 지원 기기와 운영체제에서 제공됩니다. 회사는 업데이트와 초기화의 주요 영향 및 필요한 조건을 실행 전에 안내합니다."},{"type":"paragraph","text":"2. 링 연결 해제는 새 데이터 동기화를 중단하는 조치이며, 기존 앱 기록 삭제나 회원 탈퇴와 다릅니다. 기기 초기화의 삭제 범위는 실행 화면에서 안내하며, 서버에 저장된 기록은 별도의 삭제 절차에 따릅니다."},{"type":"paragraph","text":"3. 필요한 기기 권한을 거부하거나 철회하면 해당 권한을 사용하는 기능이 제한될 수 있습니다. 회사는 그 사유만으로 관련 없는 기능을 부당하게 제한하지 않습니다."},{"type":"heading","text":"제9조의2 외부 건강 서비스와의 연동"},{"type":"paragraph","text":"1. 회사는 지원되는 기기와 앱에서 애플 건강(Apple Health·HealthKit), 안드로이드 Health Connect 및 삼성 헬스 등 외부 건강 서비스와의 연동 기능을 제공할 수 있습니다. 실제 지원 서비스, 연동 방식, 데이터 항목, 읽기·쓰기 가능 여부와 지원 기종은 연동 화면에서 안내합니다. 삼성 헬스는 직접 연동 또는 Health Connect를 통한 연동 등 실제 지원 방식에 따르며, 모든 플랫폼 간 전송이나 모든 항목의 호환을 보장하지 않습니다."},{"type":"paragraph","text":"2. 연동은 회원이 선택하는 기능입니다. 회사는 외부 기록을 SAI로 가져오는 읽기와 SAI 기록을 외부 건강 서비스에 저장하는 쓰기를 구분하여 목적과 항목을 설명하고 필요한 권한을 요청합니다. 과거 기록이나 백그라운드 접근이 필요한 경우 그 범위와 목적도 안내합니다. 일반 약관 동의, 소셜 로그인 또는 링 연결만으로 건강 서비스 접근 권한이 부여되지 않습니다. 민감정보 처리 및 제3자 제공 등에 필요한 동의는 별도로 받으며, 운영체제의 권한 허용이 이러한 동의를 대신하지 않습니다."},{"type":"paragraph","text":"3. 회사는 허용된 기록을 회원의 건강·활동 기록 조회, 추이 확인 및 해당 화면에 안내된 건강관리 기능에 필요한 범위에서 이용합니다. 외부 기록의 출처와 측정 시점, 단위 및 중복 여부를 고려하여 처리하며, 동기화 지연·누락이나 제공자별 계산 방식에 따라 원래 서비스와 표시값이 다를 수 있습니다. 연동 데이터에도 제8조의 웰니스 참고 정보에 관한 기준을 적용합니다."},{"type":"paragraph","text":"4. 외부 건강 서비스 연동은 파트너 공유 또는 전체 공개와 별개입니다. 외부에서 가져온 기록을 공유하려면 해당 출처의 이용 조건이 허용하는 범위에서 공유 대상·항목·목적을 안내하고 필요한 별도 동의를 받아야 합니다. 기존 파트너 연결이나 공유 설정을 외부 데이터의 포괄적 공유 동의로 간주하지 않습니다. 회사는 파트너의 기록이나 임의·허위 데이터를 회원 본인의 측정값으로 외부 건강 서비스에 저장하지 않습니다."},{"type":"paragraph","text":"5. 회원은 SAI의 연동 설정이나 해당 건강 서비스·운영체제의 권한 설정에서 항목별 접근을 변경하거나 연동을 해제할 수 있습니다. 해제한 범위의 새로운 읽기·쓰기는 중단되며, 관련 없는 SAI 기능은 계속 이용할 수 있습니다. 권한 철회, 기존 기록 삭제 및 회원 탈퇴는 구분되며, 회사는 이미 가져온 기록의 보유 여부와 삭제 방법을 안내합니다. 민감정보 처리 동의를 철회하거나 삭제·탈퇴를 요청한 경우에는 법령상 보존 의무가 없는 해당 정보를 파기합니다."},{"type":"paragraph","text":"6. SAI에서 기록을 삭제하거나 탈퇴해도 외부 건강 서비스의 원본 또는 이미 내보낸 사본이 모두 자동 삭제되는 것은 아닙니다. 회사는 SAI가 기록한 데이터의 삭제를 지원하는 범위와 외부 서비스에서 직접 삭제하는 방법을 안내합니다. 반대로 외부 서비스의 삭제가 SAI에 보관된 사본에 자동 반영되는지 여부도 안내하며, 회사의 통제 범위에 있는 정보에 대한 삭제 의무를 면제하지 않습니다."},{"type":"paragraph","text":"7. 외부 서비스의 정책·API·권한 또는 지원 환경 변경으로 연동이 제한되거나 중단될 수 있습니다. 회사는 확인된 주요 변경과 회원의 기록에 미치는 영향, 가능한 대체 방법을 안내하며 회사의 귀책사유에 따른 책임을 일률적으로 면제하지 않습니다. 개인정보 처리 항목, 저장 위치, 보유기간 및 권리행사 방법은 개인정보 처리방침의 외부 건강 서비스 연동 항목에 따릅니다."},{"type":"heading","text":"제10조 이용요금, 구독 및 기기 구매"},{"type":"paragraph","text":"1. SAI 기기는 별도 쇼핑몰의 판매계약에 따라 구매하며, 본 약관은 기기의 판매약관을 대신하지 않습니다. 기기 구매와 앱의 유료 구독은 별개의 계약입니다."},{"type":"paragraph","text":"2. 회사는 향후 서비스의 전부 또는 일부에 월 정기구독제를 도입할 수 있습니다. 현재 무료로 제공되는 기능도 유료 구독 대상에 포함될 수 있으며, 구독 대상 기능, 이용요금 및 도입 시점은 서비스 내에서 사전에 안내합니다."},{"type":"paragraph","text":"3. 유료 구독은 이용자가 요금과 이용 조건을 확인하고 별도로 신청한 경우에 시작됩니다. 회원가입이나 기기 구매만으로 유료 구독이 시작되거나 구독료가 자동으로 결제되지는 않습니다. 회사는 구독 신청 전에 결제 주기, 자동 갱신 여부, 해지 방법 및 환불 조건을 안내하고 필요한 동의를 받습니다."},{"type":"paragraph","text":"4. 얼리버드 등 프로모션 대상자에게는 신청 또는 구매 당시 안내한 조건에 따라 할인이나 구독료 면제 혜택을 제공합니다. 해당 혜택의 대상, 기간 및 적용 범위는 당시 안내한 내용에 따르며, 본 약관이나 구독제 도입만을 이유로 기존에 약속한 혜택을 일방적으로 축소하지 않습니다."},{"type":"paragraph","text":"5. 기기의 배송·교환·반품은 구매처에서, 품질보증은 제품 보증 안내에 표시된 담당 접수처에서 처리합니다. 앱의 이용·연결·동기화·계정 및 구독 관련 문의는 앱 내 고객지원 또는 support@ubeeslab.com · 070-4786-1360로 접수할 수 있습니다."},{"type":"paragraph","text":"파트너 연결과 선택적 공유"},{"type":"heading","text":"제11조 연결과 공유의 구분"},{"type":"paragraph","text":"1. 파트너 연결은 상호 수락으로 성립합니다. 연결 자체가 모든 건강정보나 과거 기록의 열람 권한을 부여하지 않습니다. 회사는 필요한 개인정보 제공 안내와 동의를 별도로 받습니다."},{"type":"paragraph","text":"2. 기본 프로필과 요약의 공개 범위는 공유 설정 기능에서 관리합니다. 공유에 동의한 범위에서만 파트너에게 표시하며, 파트너가 바뀌면 이전의 공유 동의를 새 파트너에게 자동 승계하지 않습니다."},{"type":"paragraph","text":"3. 공유하고자 하는 개별 기록은 보낼 때 표시된 대상과 항목을 회원이 확인하여 공유합니다. 기본 요약 공유를 끄는 것만으로 이미 보낸 개별 기록이 자동으로 공유 해제되지는 않으며, 개별 기록에서 별도로 해제할 수 있습니다."},{"type":"heading","text":"제12조 순간과 데이트 및 함께 호흡"},{"type":"paragraph","text":"1. 순간 보내기는 보내기 시점 직전 20초의 심박 기록과 회원이 입력한 메시지를 공유합니다. 수집된 구간이 짧거나 기록이 누락되면 실제 제공 범위를 표시합니다."},{"type":"paragraph","text":"2. 데이트 자동 기록은 두 회원이 함께 있는 상태를 감지하는 기능에 대해 각자 필요한 권한과 동의를 제공한 경우에만 작동합니다. 자동 모드라도 최초 이용 전 설명과 선택을 제공하며, 회원은 감지를 중단하거나 수동 모드로 변경할 수 있습니다. 위치정보 및 근접 정보의 처리에 관한 사항은 제12조의2에 따릅니다."},{"type":"paragraph","text":"3. 데이트 중 최고 심박 구간 알림은 각자의 당일 기록과 관찰 구간에 따라 제공됩니다. 기록 후보 생성과 파트너 공유는 별개이며 회원이 선택한 구간과 메모만 공유 캘린더에 남깁니다."},{"type":"paragraph","text":"4. 함께 호흡은 초대와 수락 후 두 사람의 심박이 함께 표시되고 완료 기록이 공유 캘린더에 저장되는 기능입니다. 회사는 시작 전에 공유 항목과 완료 기록의 저장 여부를 양쪽 회원에게 안내하고 동의를 확인합니다."},{"type":"heading","text":"제12조의2 위치정보 및 근접 정보의 이용"},{"type":"paragraph","text":"1. 회사는 회원이 선택한 활동 경로 기록 및 파트너와 함께 있는 상태의 감지 등 위치정보를 사용하는 기능을 제공하는 경우, 해당 기능에 필요한 최소한의 위치정보 또는 기기 간 근접 정보를 처리합니다. 실제 처리 항목과 수집 방법, 이용 목적, 처리 시점 및 보유기간은 해당 기능 이용 전에 안내합니다."},{"type":"paragraph","text":"2. 개인위치정보의 수집·이용 또는 제공에 필요한 동의는 일반 서비스 이용약관 동의와 구분하여 받습니다. 스마트폰의 위치 또는 블루투스 등 접근 권한을 허용한 사실만으로 법령상 필요한 동의가 이루어진 것으로 보지 않습니다. 앱을 사용하지 않는 동안에도 위치정보를 처리하는 기능은 그 필요성과 처리 범위를 별도로 안내하고 필요한 동의와 권한을 확인합니다."},{"type":"paragraph","text":"3. 파트너와 함께 있는 상태를 감지하는 기능은 양쪽 회원이 각각 필요한 동의와 권한을 제공하고 해당 기능의 이용을 선택한 경우에만 작동합니다. 파트너 연결이나 기기 구매만으로 상대방의 위치정보를 확인할 권한이 부여되지 않습니다."},{"type":"paragraph","text":"4. 회사는 회원의 별도 동의 없이 위치정보를 파트너에게 제공하지 않습니다. 위치, 이동 경로 또는 함께 있는 상태와 시각 등 개인위치정보에 해당하는 정보를 파트너에게 제공하는 경우에는 제공받는 자, 제공 목적 및 제공 항목 등을 사전에 안내하고 동의를 받으며, 제공 사실은 관계 법령에 따라 통보합니다."},{"type":"paragraph","text":"5. 회원은 언제든지 위치정보의 수집·이용·제공에 관한 동의의 전부 또는 일부를 철회하거나 일시적인 중지를 요구할 수 있습니다. 해당 기능의 설정이나 고객지원을 통해 요청할 수 있으며, 스마트폰 설정에서 접근 권한을 변경할 수도 있습니다. 회사는 필요한 조치를 제공하고, 위치정보 처리에 동의하지 않았다는 이유로 관련 없는 개인 기록 기능의 이용을 부당하게 제한하지 않습니다. 데이트 자동 감지를 중단한 회원은 수동 기록 기능을 이용할 수 있습니다."},{"type":"paragraph","text":"6. 회사는 개인위치정보의 처리 목적을 달성하면 관계 법령에 따른 보유 사유가 있는 경우를 제외하고 해당 정보를 즉시 파기합니다. 개인위치정보와 위치정보 수집·이용·제공사실 확인자료는 구분하여 관리하며, 각각의 보유 근거와 기간, 파기 방법은 위치기반서비스 이용약관 및 개인정보 처리방침에서 구체적으로 안내합니다."},{"type":"paragraph","text":"7. 회원은 본인의 위치정보 수집·이용·제공사실 확인자료와 제3자 제공 이유 및 내용에 대한 열람 또는 고지를 요구하고, 오류가 있는 경우 정정을 요구할 수 있습니다. 관련 권리행사 및 문의는 앱 고객지원 또는 support@ubeeslab.com · 070-4786-1360으로 접수할 수 있습니다."},{"type":"paragraph","text":"8. 위치와 근접 상태의 감지 결과는 기기·통신 환경, 접근 권한, 배터리 상태 및 측정 오차 등의 영향을 받을 수 있습니다. 감지 결과만으로 두 회원이 실제로 함께 있었는지 또는 특정 활동을 했는지를 확정하지 않습니다."},{"type":"heading","text":"제13조 공유 해제와 연결 해제"},{"type":"paragraph","text":"1. 회원은 자신의 공유 기록에 대한 공유를 해제하거나 파트너 연결을 끊을 수 있습니다. 회사는 이후 서비스 안에서 상대방이 해당 정보에 접근하지 못하도록 처리합니다. 공유 해제는 본인의 원본 기록 삭제와 구분합니다."},{"type":"paragraph","text":"2. 공동 기록 중 한 사람의 데이터에 대한 공유가 철회되면 상대방 화면에서 해당 데이터를 제외하거나 공동 표시를 중단합니다. 상대방 자신의 원본 기록은 유지할 수 있습니다."},{"type":"paragraph","text":"3. 단말에 이미 표시된 알림, 상대방이 촬영한 화면, 내려받은 스냅샷 및 외부 서비스에 게시된 사본까지 회사가 원격으로 회수할 수는 없습니다. 이러한 한계는 회사의 접근 차단·삭제 의무나 귀책사유에 따른 책임을 면제하지 않습니다."},{"type":"paragraph","text":"4. 받는 회원은 공유된 타인의 건강정보·사진·메모를 별도 허락 없이 외부에 공개하거나 감시·괴롭힘·차별의 목적으로 이용해서는 안 됩니다."},{"type":"paragraph","text":"일기와 콘텐츠의 이용"},{"type":"heading","text":"제14조 일기와 댓글"},{"type":"paragraph","text":"1. 일기는 작성자 개인의 기록입니다. 작성자는 나만 보기, 연결된 파트너에게 공유, 프로필을 숨긴 전체 공개 중 공개 범위를 선택하고 변경할 수 있습니다. 신규 회원의 초기 공개 범위는 나만 보기이며, 이후 회원이 설정한 기본값은 새 일기에만 적용됩니다."},{"type":"paragraph","text":"2. 파트너는 공유받은 일기에 댓글을 남길 수 있으나 본문을 공동 편집하거나 작성자의 권한을 대신 행사할 수 없습니다. 댓글 등록과 기록 공유 시 관련 알림이 전달될 수 있습니다."},{"type":"paragraph","text":"3. 전체 공개 일기는 다른 이용자가 볼 수 있습니다. 프로필을 숨겨도 본문, 사진, 날짜와 장소 등으로 작성자나 다른 사람을 알아볼 수 있으므로 완전한 익명성을 보장하지 않습니다. 건강·주기·사생활 정보가 포함되면 함께 공개될 수 있습니다."},{"type":"paragraph","text":"4. 회원은 공개 범위를 변경하거나 게시물을 삭제할 수 있습니다. 원문 공유가 해제되면 상대방의 해당 기록 및 그에 연결된 댓글 열람도 제한됩니다. 법령상 보존이 필요한 자료는 별도로 보관하며 서비스에 공개하지 않습니다."},{"type":"heading","text":"제15조 콘텐츠의 권리와 스냅샷"},{"type":"paragraph","text":"1. 회원이 작성한 일기, 메모, 사진 등 콘텐츠의 권리는 회원 또는 원래 권리자에게 있습니다. 회사는 서비스 저장·전송·표시·형식 변환·백업에 필요한 범위에서만 이를 이용하며, 선택한 공개 범위를 넘지 않습니다."},{"type":"paragraph","text":"2. 콘텐츠의 광고 활용, 판매 또는 인공지능 학습 등 본래 서비스 제공과 다른 이용은 이 약관의 포괄적 허락에 포함되지 않습니다. 필요한 경우 구체적인 내용을 안내하고 적법한 별도 절차를 거칩니다."},{"type":"paragraph","text":"3. 커플 활동 스냅샷은 공유받은 활동을 선택하여 두 사람의 정보를 이미지로 구성하는 기능입니다. 다른 회원의 기록을 서비스 안에서 받은 사실만으로 외부 공개에 동의한 것으로 간주하지 않습니다. 외부 공유 전 상대방의 허락을 확인해야 합니다."},{"type":"paragraph","text":"4. 외부로 내보내는 사진·활동 경로에는 얼굴, 집이나 직장 위치 등 개인정보가 포함될 수 있습니다. 회원은 내보내기 전에 표시 항목과 공개 범위를 확인할 수 있습니다."},{"type":"heading","text":"제16조 금지 행위와 게시물 조치"},{"type":"paragraph","text":"회원은 타인의 계정·건강정보 무단 수집, 동의 없는 위치 추적, 초대·공유 강요, 불법 촬영물 게시, 개인정보 노출, 저작권 침해, 협박·괴롭힘, 악성코드 유포, 서비스의 정상 운영을 침해하는 행위를 해서는 안 됩니다."},{"type":"paragraph","text":"회사는 신고 또는 위반 사실을 확인한 경우 해당 콘텐츠를 임시 제한하거나 삭제할 수 있습니다. 위반의 정도와 긴급성을 고려하여 필요한 범위에서 조치하며, 법령상 제한이나 긴급한 사유가 없으면 조치 이유와 이의제기 방법을 안내합니다. 권리 침해 신고 및 이의제기는 support@ubeeslab.com · 070-4786-1360에서 접수합니다."},{"type":"paragraph","text":"계약 종료와 책임"},{"type":"heading","text":"제17조 개인정보와 알림"},{"type":"paragraph","text":"회사는 개인정보 보호법, 위치정보의 보호 및 이용 등에 관한 법률 등 관계 법령과 별도의 개인정보 처리방침을 준수합니다. 민감정보 처리, 파트너 제공, 개인위치정보의 수집·이용·제공, 국외 이전 등에 필요한 동의는 일반 서비스 이용약관 동의와 구분합니다. 이 약관에 대한 동의나 단말의 접근 권한 허용이 모든 개인정보 및 개인위치정보 처리에 대한 동의를 대신하지 않습니다."},{"type":"paragraph","text":"연결 요청, 공유·댓글 안내, 보안 및 중요한 서비스 안내는 기능 수행에 필요한 알림으로 제공할 수 있습니다. 광고성 안내는 법령에 따른 동의를 받은 범위에서 보내며, 회원은 관련 설정이나 안내된 방법으로 수신을 거부할 수 있습니다."},{"type":"heading","text":"제18조 서비스 변경과 이용 제한"},{"type":"paragraph","text":"1. 회사는 안정성, 보안, 기술 또는 운영상 합리적인 사유로 서비스를 변경하거나 일시 중단할 수 있습니다. 예정된 중단이나 중요한 변경은 사전에 알리고, 긴급한 경우에는 사유가 해소된 뒤 지체 없이 안내합니다."},{"type":"paragraph","text":"2. 위반 행위에 따른 이용 제한은 사유, 범위, 기간 및 이의제기 방법을 통지하고 필요한 범위에서 시행합니다. 이의가 타당하면 제한을 해제하거나 정정합니다."},{"type":"paragraph","text":"3. 서비스를 종료할 때에는 종료 일정, 기록 확인·내보내기 지원 범위 및 삭제 절차를 충분한 기간을 두고 안내합니다. 유료 계약이나 별도 보장한 혜택은 관계 법령과 계약에 따라 정산합니다."},{"type":"heading","text":"제19조 탈퇴와 데이터 처리"},{"type":"paragraph","text":"회원은 애플리케이션 회원 탈퇴 또는 support@ubeeslab.com · 070-4786-1360로 탈퇴를 신청할 수 있습니다. 탈퇴 시 파트너 연결과 공유 접근을 종료하고 개인정보는 처리방침에 따라 파기합니다. 법령상 보존 자료는 목적을 제한하여 별도 보관합니다."},{"type":"paragraph","text":"탈퇴 전 본인 기록의 보관이 필요하면 회사에 열람 또는 사본 제공을 요청할 수 있습니다. 기술적으로 제공 가능한 범위와 법령상 권리를 안내하며, 내려받기 메뉴가 없는 경우에도 권리행사 접수는 보장합니다."},{"type":"paragraph","text":"책임과 약관 변경"},{"type":"heading","text":"제20조 손해배상과 책임 범위"},{"type":"paragraph","text":"회사 또는 회원이 법령이나 약관을 위반하여 상대방에게 손해를 입힌 경우 관계 법령과 각자의 귀책사유에 따라 책임을 부담합니다."},{"type":"paragraph","text":"천재지변 등 합리적으로 통제할 수 없는 사유, 회원의 귀책사유, 제3자 서비스 장애 등은 원인과 예방·대응 의무의 이행 여부에 따라 책임을 판단합니다. 무료 서비스라는 이유로 회사의 책임을 전부 면제하지 않으며, 회사의 고의·중과실이나 법령상 제한할 수 없는 책임은 면제하지 않습니다."},{"type":"heading","text":"제21조 약관의 변경"},{"type":"paragraph","text":"회사는 변경 사유, 내용과 적용일을 원칙적으로 적용 7일 전까지 공지하고, 회원에게 불리하거나 중요한 변경은 30일 전까지 개별 통지합니다. 관계 법령상 더 엄격한 기준이 있으면 그 기준을 적용합니다."},{"type":"paragraph","text":"법령상 동의가 필요한 변경은 별도로 동의를 받습니다. 회원은 변경에 동의하지 않을 때 이용계약을 해지할 수 있으며, 이의를 제기하지 않았다는 사실만으로 모든 변경에 동의한 것으로 간주하지 않습니다."},{"type":"heading","text":"제22조 분쟁 해결과 시행"},{"type":"paragraph","text":"회사와 회원은 분쟁 해결을 위해 성실히 협의합니다. 대한민국 법령을 적용하며 소송의 관할은 민사소송법 등 관계 법령에 따릅니다. 회원의 법정 권리나 소비자에게 인정되는 강행규정상 보호를 제한하지 않습니다."},{"type":"paragraph","text":"이 약관은 2026년 12월 15일 부터 적용합니다. 앱 이용계약과 판매계약의 구분은 법령상 구매자의 권리를 제한하지 않습니다."}]'),Eh=JSON.parse('[{"type":"paragraph","text":"SAI 개인정보 처리방침"},{"type":"heading","text":"1 개인정보처리자와 적용 범위"},{"type":"paragraph","text":"주식회사 유비스랩 (이하 “회사”)은 SAI 컴패니언 앱 및 링 연동 서비스의 개인정보를 보호하기 위하여 이 방침을 정합니다. 이 방침은 계정 관리, 링 동기화, 건강·활동 기록, 개인 콘텐츠 및 선택한 공유 기능에 적용합니다."},{"type":"paragraph","text":"링의 주문·결제·배송·교환·반품은 구매처의 개인정보 처리방침에 따릅니다. 쇼핑몰 구매자가 실제 착용자와 다를 수 있으며, 두 링을 함께 결제하거나 파트너로 연결된 사실만으로 다른 착용자의 건강 기록에 접근할 수 없습니다."},{"type":"paragraph","text":"회사는 필요한 최소한의 개인정보만 처리하며, 민감정보 처리와 제3자 제공 등 동의가 필요한 사항은 각각 안내하고 동의를 받습니다. 이 방침의 공개가 이용자의 동의를 대신하지 않습니다."},{"type":"heading","text":"2 수집 방법과 필수 및 선택 정보"},{"type":"paragraph","text":"회사는 회원의 직접 입력, 회원이 선택한 소셜 로그인 제공자로부터의 정보 수신, 링과 앱 간 동기화, 회원이 허용한 외부 건강 서비스의 연동 인터페이스를 통한 수신, 요청한 기능의 수행 중 생성되는 기록, 서비스 이용 및 고객지원 접수를 통하여 개인정보를 수집합니다."},{"type":"paragraph","text":"계정과 기기 연결에 필요한 정보가 없으면 해당 서비스 제공이 어려울 수 있습니다. 선택 프로필, 건강 기록, 파트너 공유 및 공개 콘텐츠는 해당 기능의 선택과 적법한 동의 범위에서 처리합니다. 선택 동의를 거부하여도 관련 없는 기능은 이용할 수 있습니다."},{"type":"heading","text":"3 계정과 서비스 운영을 위한 처리"},{"type":"table","rows":[["목적과 처리 근거","처리 항목","보유 및 이용기간"],["가입·인증·계정 관리\\n계약 체결·이행","이메일(선택한 가입 방식에서 제공받거나 직접 입력한 경우), 닉네임, SAI 회원 식별자, 연령 확인 항목, 인증 결과, 가입 일시\\n소셜 로그인 정보는 아래 항목에 따름","계정 탈퇴까지\\n인증 코드는 사용·만료 시, 세션은 로그아웃·만료·폐기 시 삭제"],["동의 및 철회 관리\\n동의 확인·철회 이행 등 법적 의무 이행","동의 항목·버전·일시, 철회 일시","관련 개인정보 처리 종료 및 철회 조치 완료 시까지\\n법정 보존은 제7항에 따름"],["선택 프로필\\n선택 동의","연령, 키, 몸무게\\n건강 계산에 사용하는 키·몸무게 등은 민감정보 동의에도 포함","삭제·동의 철회·탈퇴 중 먼저 도래한 때까지"],["링 등록과 동기화\\n계약 이행","링 식별자·모델, 펌웨어 버전, 연결·배터리 상태, 동기화 시각, 앱·OS 버전, 연결·오류 진단 로그","기기 등록 종료·탈퇴 중 먼저 도래한 때까지\\n진단 로그: 생성일부터 최대 90일"],["문의 및 권리행사\\n계약 이행·법적 의무","회신 연락처, 문의·신고 내용과 처리 내역, 최소 본인 확인 정보","문의 처리 완료 후 1년\\n법정 보존 대상은 제7항에 따름"]]},{"type":"paragraph","text":"주민등록번호는 법률상 근거 없이 수집하지 않습니다. 고객지원에는 문제 확인에 필요한 최소 정보만 제출해 주세요. 파트너의 기록이나 불필요한 건강정보가 포함된 화면 전체를 요구하지 않습니다."},{"type":"paragraph","text":"소셜 로그인으로 수집하는 정보"},{"type":"paragraph","text":"회사는 카카오, 네이버, 구글(Google), 애플(Apple) 계정을 이용한 가입과 로그인을 지원합니다. 회원이 선택한 제공자의 인증 절차를 거쳐 SAI 계정을 생성·식별하고 로그인 상태를 관리합니다. 제공자로부터 정보를 받는 데 필요한 동의는 해당 제공자의 동의 화면에서 확인하며, 회사는 가입·로그인 계약의 체결·이행에 필요한 최소한의 정보만 처리합니다."},{"type":"paragraph","text":"카카오: 카카오가 SAI에 부여한 회원번호(사용자 식별자)와 인증 결과를 처리하며, 이메일은 해당 항목의 제공에 동의하여 전달받은 경우에 처리합니다."},{"type":"paragraph","text":"네이버: 네이버가 SAI에 제공하는 이용자 고유 식별자와 인증 결과를 처리하며, 이메일은 해당 항목의 제공에 동의하여 전달받은 경우에 처리합니다."},{"type":"paragraph","text":"구글: 구글 계정의 고유 식별자(sub)와 인증 결과를 처리하며, 이메일 및 이메일 확인 상태는 로그인 과정에서 제공받은 경우에 처리합니다."},{"type":"paragraph","text":"애플: 애플이 앱 또는 개발자 팀 범위에서 부여한 사용자 식별자와 인증 결과를 처리하며, 이메일 및 이메일 확인 상태는 로그인 과정에서 제공받은 경우에 처리합니다. 회원이 “이메일 가리기”를 선택하면 실제 이메일 대신 애플의 비공개 중계 이메일 주소를 처리합니다."},{"type":"paragraph","text":"공통으로 로그인 제공자 구분, SAI 계정과의 연결 정보 및 연결 일시를 처리합니다. 소셜 계정의 비밀번호는 회사가 수집하거나 저장하지 않습니다. 이름·닉네임·프로필 사진 등 추가 프로필 정보는 가입에 일괄 요구하지 않으며, 수집하는 경우 실제 항목·목적·필수 또는 선택 여부·보유기간을 별도로 안내하고 필요한 동의를 받습니다. 소셜 로그인 성공이나 이메일 확인만으로 회원의 나이가 확인된 것으로 보지 않습니다."},{"type":"paragraph","text":"소셜 로그인 식별자와 계정 연결 정보는 해당 연결의 해제 또는 SAI 회원 탈퇴 중 먼저 도래한 때까지 보유합니다. 이메일을 SAI 계정 연락처로 계속 사용하는 경우에는 계정 탈퇴 또는 해당 연락처의 변경·삭제 시까지 보유합니다. 인증 토큰은 인증·세션 유지·연결 해제에 필요한 범위에서만 처리하며, 만료·폐기 또는 해당 연결 해제 시 삭제합니다. 법령상 별도 보존이 필요한 정보와 파기 절차는 7항에 따릅니다."},{"type":"paragraph","text":"회원은 각 소셜 로그인 제공자의 계정 설정에서 SAI에 대한 정보 제공 동의를 철회하거나 연결을 해제할 수 있습니다. SAI에서의 연결 해제 및 관련 정보 삭제는 개인정보 문의 접수처로 요청할 수 있습니다. 유일한 로그인 수단을 해제하면 해당 방식으로 로그인할 수 없으므로, 계속 이용하려는 경우 먼저 고객지원에 다른 로그인 수단의 이용 가능 여부를 확인해 주세요. 소셜 제공자에서의 연결 해제가 SAI 회원 탈퇴를 항상 대신하는 것은 아니며, SAI 계정과 기록 전체의 삭제는 11항의 회원 탈퇴 절차로 요청할 수 있습니다."},{"type":"paragraph","text":"소셜 로그인 이용만으로 SAI의 건강 기록, 일기 또는 파트너 공유 기록이 소셜 로그인 제공자에게 제공되지는 않습니다. 로그인 제공자가 자신의 계정 인증 과정에서 직접 처리하는 정보에는 해당 제공자의 개인정보 처리방침이 적용됩니다. 회사가 인증 SDK 등을 통해 별도로 전송하는 개인정보가 있는 경우에는 실제 처리 관계에 따라 제3자 제공·처리위탁·국외 이전 내역을 5항·9항·10항에 공개하고 필요한 절차를 이행합니다."},{"type":"paragraph","text":"건강 기록과 개인 콘텐츠"},{"type":"heading","text":"4 민감정보와 기능별 처리"},{"type":"paragraph","text":"건강정보는 일반 개인정보와 구분하여 별도의 동의를 받은 뒤 처리합니다. 주기 기록은 해당 기능을 선택하고 별도 동의한 경우에만 처리하며, 성별 정보 입력만으로 생리 기록의 처리에 동의한 것으로 보지 않습니다."},{"type":"table","rows":[["기능과 목적","처리 항목과 근거","보유 및 이용기간"],["수면 및 건강 기록","수면 시작·종료·단계·시간·효율·점수, 심박수·안정 심박·HRV, 혈중 산소포화도, 체온, 에너지·스트레스 점수, 측정 시각\\n민감정보 별도 동의","기록 삭제·해당 동의 철회·탈퇴 중 먼저 도래한 때까지"],["활동 및 스냅샷","활동 종류·시작·종료·지속 시간·걸음 수·거리·페이스·칼로리·활동 중 심박, 선택 사진\\n건강정보 별도 동의, 사진은 선택 입력","동일\\n경로 정보는 아래 위치 항목"],["주기 및 아침 체크인","생리 시작·종료일, 양·몸의 느낌·메모, 기분·한마디, 선택한 아침 요약\\n민감정보 별도 동의","동일"],["순간·데이트·함께 호흡","심박 시계열·최고값·평균, 세션 시작·종료·참여 상태, 선택 메시지·메모\\n민감정보 별도 동의","원본은 동일\\n상대방 접근은 5항"],["생체 기록 비교","선택한 수면·심박·에너지·스트레스 기록, 최근 7일 평균·순위, 기준 이상·미만 발생 정보\\n민감정보 별도 동의","원본과 동일"],["일기·댓글·사진","작성 날짜, 본문·댓글·첨부 사진, 공개 범위, 작성·수정 시각\\n계약 이행 및 선택 공개, 건강 등 민감정보 별도 동의","삭제·탈퇴까지\\n연결 댓글은 7항"]]},{"type":"paragraph","text":"위치 및 근접 정보"},{"type":"paragraph","text":"회사는 회원이 활동 경로 기록 또는 데이트 자동 기록을 선택하고 필요한 권한과 동의를 허용한 경우에 위치·근접 정보를 처리합니다. 활동 경로 기록에는 단말의 GPS 등 위치 서비스를 통해 얻은 위도·경도, 측정 시각과 위치 정확도를 사용합니다. 함께 있는 상태의 감지에는 블루투스 기반 기기 식별정보, 신호 세기, 감지 시각과 근접 여부를 사용하며, 위치 기반 감지를 제공하는 경우에는 그에 필요한 위치정보의 항목과 범위를 기능 이용 전에 별도로 안내합니다. 파트너 연결만으로 상대방의 위치를 수집하거나 실시간 위치를 공유하지 않습니다."},{"type":"paragraph","text":"근접 여부는 우선 단말에서 판단하며, 서버에는 기록 동기화와 회원이 선택한 공유에 필요한 활동 경로, 함께 있었던 시간과 기록 식별정보만 전송합니다. 감지 과정의 임시 위치·신호 정보는 판단 목적 달성 후 즉시 삭제합니다. 회원이 저장에 동의한 활동 경로와 데이트 기록은 해당 기록 삭제, 관련 동의 철회 또는 회원 탈퇴 중 먼저 도래하는 때까지 보관하고, 더 이상 필요하지 않으면 즉시 파기합니다. 자동 기록을 위해 백그라운드 접근이 필요한 경우에는 그 목적과 범위를 별도로 설명하고 필요한 권한과 동의를 받은 동안에만 처리합니다."},{"type":"paragraph","text":"회원은 데이트 기록 화면의 자동 기록 설정을 끄고 수동 모드로 변경하거나, 휴대전화 설정에서 SAI의 위치·주변 기기·블루투스 접근 권한을 변경하여 감지를 중단할 수 있습니다. 동의의 전부 또는 일부 철회, 일시 중지, 관련 기록의 열람·정정·삭제는 앱의 개인정보·동의 관리 또는 제16항의 문의 접수처에서 요청할 수 있습니다. 권한 중단과 동의 철회·기존 기록 삭제를 구분하여 처리하고, 위치 접근을 거부해도 수동 기록 등 관련 없는 기능은 이용할 수 있습니다."},{"type":"paragraph","text":"회사는 위치정보 처리 목적·항목·보유기간·공유 범위와 동의 거부의 영향을 기능 이용 전에 안내하고 별도 동의를 받습니다. 단말 권한 허용만으로 법령상 필요한 동의를 대신하지 않습니다. 개인위치정보의 이용·제공에 관한 상세 사항은 앱의 약관 및 정책 메뉴에 게시하는 위치기반서비스 이용약관에서 안내합니다."},{"type":"paragraph","text":"위치정보의 수집·이용·제공사실 확인자료는 위치정보법 제16조제2항에 따라 기록하며, 기록일부터 6개월간 보관 후 파기합니다. 동의 철회 시에는 위치정보법 제24조제4항에 따라 철회 범위의 개인위치정보와 관련 확인자료를 지체 없이 파기합니다. 이 확인자료의 보관을 이유로 이동 경로 원본을 일괄 보관하지 않습니다. 개인위치정보를 파트너 등 제3자에게 제공하는 경우에는 별도 동의를 받고 제공받는 자, 제공 일시와 목적을 법령이 정한 방식으로 통보합니다."},{"type":"paragraph","text":"외부 건강 서비스 연동"},{"type":"paragraph","text":"연동 대상과 수집 방법. 회사는 회원이 선택한 애플 건강(Apple Health·HealthKit), 안드로이드 Health Connect 및 삼성 헬스의 지원 인터페이스를 통해 허용된 건강·활동 기록을 읽거나 기록할 수 있습니다. 실제 제공 기능이 있는 경우에만 필요한 항목과 읽기·쓰기 권한을 요청합니다. 삼성 헬스 데이터가 Health Connect를 통해 전달되는 경우와 삼성 헬스에 직접 접근하는 경우를 구분하여 안내합니다. 구글·애플 소셜 로그인은 건강 서비스 연동 동의가 아닙니다."},{"type":"paragraph","text":"처리 목적과 근거. 회원 본인의 건강·활동 기록을 함께 조회하고, 추이를 확인하며, 회원이 선택한 건강 서비스에 기록을 동기화하기 위해 처리합니다. 건강정보의 수집·이용은 별도의 민감정보 처리 동의에 따르며, 외부 제공이 발생하는 경우 필요한 별도 동의를 받습니다. 운영체제의 접근 권한과 법령상 동의는 구분합니다. 연동에 동의하지 않거나 일부 항목의 권한을 거부해도 관련 없는 개인 기록 및 링 기능을 부당하게 제한하지 않습니다."},{"type":"paragraph","text":"가져오는 항목과 범위. Apple Health, Health Connect 및 삼성 헬스에서 회원이 읽기를 허용한 수면 시간·단계, 심박수·안정 심박수·심박변이도(HRV), 걸음 수·거리·활동 시간·운동 종류·소모 열량, 혈중 산소포화도 및 체온 중 지원되는 항목과 해당 기능에 필요한 항목만 가져옵니다. 기록에 부수되는 측정 시각·단위·출처 앱 또는 기기·기록 식별자를 함께 처리합니다. 서비스별 실제 지원 항목과 과거 기록의 조회 범위는 연동 안내 및 권한 화면에서 선택·확인하도록 합니다. 최초 연결과 회원의 새로고침 시 동기화하며, 자동·백그라운드 동기화는 이를 별도로 허용한 경우에만 수행합니다. 지원되지 않는 점수나 데이터 항목을 임의로 다른 항목에 대응시켜 기록하지 않습니다."},{"type":"paragraph","text":"저장 위치와 보유기간. 가져온 건강 기록은 단말에서 조회·처리하며, 계정 간 기기 변경에 따른 복원, 기록 추이 제공 및 회원이 선택한 파트너 공유를 위해 필요한 기록과 메타데이터는 사전에 안내하고 별도 동의를 받은 범위에서 SAI 서버에 저장합니다. 단말에서만 처리하는 항목은 서버로 전송하지 않습니다. SAI가 보유하는 기록과 연결 메타데이터는 기록 삭제, 해당 민감정보 처리 동의 철회 또는 회원 탈퇴 중 먼저 도래하는 때까지 보유하며, 먼저 불필요해지면 지체 없이 파기합니다. 백업 파기와 법정 보존은 제7항, 서버 처리의 수탁자와 국외 이전 내역은 제9항·제10항에 따릅니다."},{"type":"paragraph","text":"외부로 기록하기. 회원이 쓰기 권한을 허용하면 SAI에서 측정·저장한 본인의 수면·심박·활동 기록 중 대상 플랫폼이 지원하고 회원이 선택한 항목을 Apple Health, Health Connect 또는 삼성 헬스의 건강 기록 저장소에 기록합니다. 항목별 측정 시각·단위·출처를 함께 기록하며, 수동 전송 또는 회원이 켠 자동 동기화 시 전송합니다. 목적은 회원이 선택한 건강 서비스에서 자신의 기록을 조회·관리하는 것입니다. 단말 저장소에 쓰는 행위와 외부 사업자 서버로 전송하는 행위를 구분하고, 제3자 제공 또는 국외 이전에 해당하는 전송은 실제 수신 법인, 항목, 목적, 보유기간 및 거부 방법을 별도로 알리고 필요한 절차를 이행한 후 수행합니다. 외부 저장소에 기록된 사본의 보유·삭제는 해당 서비스의 설정과 정책에 따르며 회원이 해당 서비스에서도 삭제를 요청할 수 있습니다. 쓰기 권한 거부 시 해당 내보내기만 제한됩니다. 회원이 별도로 권한을 부여한 다른 앱이 기록을 읽을 수 있으므로 외부 건강 서비스의 앱별 권한을 확인해 주세요."},{"type":"paragraph","text":"파트너 공유와 이용 제한. 외부에서 가져온 건강정보는 연동만으로 파트너 또는 전체 공개 대상에게 공유되지 않습니다. 공유 기능은 해당 플랫폼이 허용한 건강관리 목적과 범위에 한하며, 출처·대상·항목·목적을 명확히 안내하고 별도 동의를 받은 경우에만 제공합니다. 단순히 동의를 받았다는 이유로 플랫폼이 금지한 활용을 하지 않습니다. 외부 건강 데이터 및 그로부터 도출한 정보는 광고·마케팅·광고 타기팅, 데이터 판매·중개, 신용평가·대출 심사에 사용하거나 제공하지 않습니다. Health Connect에서 받은 정보의 이용과 다른 앱으로의 전송에는 Health Connect 권한 정책의 제한적 이용(Limited Use) 요건을 준수합니다."},{"type":"paragraph","text":"권한 철회와 삭제. 회원은 애플 건강의 앱 접근 설정, Health Connect의 앱 권한 설정 또는 삼성 헬스의 연결 앱 권한 설정에서 SAI의 읽기·쓰기 권한을 변경할 수 있습니다. SAI의 연동 설정 또는 개인정보 문의 접수처에서도 중단·삭제를 요청할 수 있습니다. 접근 권한만 철회한 경우 새 동기화를 중단하며, 기존에 적법하게 가져온 SAI 사본은 별도 처리 동의가 유지되는 범위에서 위 보유기간에 따라 처리합니다. 민감정보 처리 동의 철회·삭제·탈퇴 요청 시에는 법정 보존 의무가 없는 해당 사본을 파기하고, 동의 철회 또는 삭제 요청을 단순 연동 중단으로만 처리하지 않습니다."},{"type":"paragraph","text":"외부 기록과 사본. SAI 기록 삭제나 회원 탈퇴만으로 외부 서비스의 원본과 이미 내보낸 사본이 모두 자동 삭제되지는 않습니다. 외부 기록 삭제도 SAI 사본 삭제를 항상 대신하지 않습니다. 회사는 연동별 삭제 반영 범위와 SAI가 기록한 데이터의 삭제 지원 여부를 안내하며, 지원 범위 밖의 원본·사본은 해당 서비스의 삭제 기능을 이용하도록 안내합니다. SAI가 통제하는 데이터의 파기 책임은 유지됩니다."},{"type":"paragraph","text":"안전한 처리. 회사는 전송 구간 암호화, 저장 정보 보호와 접근 권한 제한 등 14항의 안전조치를 적용하고, 외부 건강정보에 대한 담당자의 접근도 업무상 필요한 최소 범위로 제한합니다. 회사는 SAI가 수집·보관하는 개인 건강정보를 자체 iCloud 저장·백업 대상으로 사용하지 않습니다. 회원이 직접 설정한 애플 건강 자체의 동기화나 외부 서비스의 독립적인 처리는 해당 서비스의 방침과 설정에 따릅니다."},{"type":"paragraph","text":"파트너 공유와 전체 공개"},{"type":"heading","text":"5 개인정보의 제3자 제공"},{"type":"paragraph","text":"회사는 회원이 선택한 공유를 위해 아래 상대방에게 정보를 제공합니다. 제공 전에 받는 자·목적·항목·기간과 동의 거부권 및 영향을 안내하며, 건강정보 제공 동의는 다른 개인정보 처리 동의와 구분하여 받습니다. 법령상 허용되는 경우 외에는 동의 범위를 넘어 제공하지 않습니다."},{"type":"table","rows":[["받는 자와 목적","제공 항목","서비스 내 이용기간"],["연결 요청·수락 상대방\\n상대 확인 및 연결 관리","닉네임, 요청·승인 상태, 연결 시작일","요청 종료 또는 연결 해제까지"],["연결된 파트너\\n선택한 프로필·요약 확인","회원이 켠 프로필 항목과 기분·수면·안정 심박·주기 요약 중 동의한 항목","해당 공유 해제·연결 해제·탈퇴 중 먼저 도래한 때까지"],["연결된 파트너\\n개별 기록과 댓글 확인","회원이 선택한 아침·생체·활동·순간·데이트 기록, 메시지·메모·사진, 파트너 공유 일기·댓글, 기록 시각","해당 기록 공유 해제·삭제·연결 해제·탈퇴 중 먼저 도래한 때까지"],["함께 호흡 상대방\\n실시간 참여 및 완료 기록","참여 상태·시간, 공유에 동의한 양측 심박 시계열·요약, 완료 상태","세션 중 및 동의한 완료 기록의 공유 해제·삭제·연결 해제·탈퇴까지"],["전체 공개 일기의 열람자\\n공개 일기 열람","회원이 공개한 본문·사진·작성 날짜 등\\n프로필은 숨겨 표시","공개 범위 변경·삭제·탈퇴까지\\n외부 사본은 6항"]]},{"type":"paragraph","text":"공유에 동의하지 않아도 개인 건강 기록과 비공개 일기 등 관련 없는 기능은 이용할 수 있습니다. 연결 자체는 전체 건강 기록 제공 동의가 아닙니다. 새 파트너에게 기존 파트너의 동의나 열람 권한을 자동 승계하지 않습니다."},{"type":"heading","text":"6 공개 범위의 변경과 외부 사본"},{"type":"paragraph","text":"나의 공유 설정에서 프로필·요약 공유를 변경하고, 개별 기록에서 공유를 해제하거나 삭제할 수 있습니다. 파트너 관리에서 연결을 해제하면 상대방의 서비스 내 공유 정보 접근을 종료합니다. 앱에서 처리되지 않는 요청은 제16항의 개인정보 문의 접수처로 접수할 수 있습니다. 기본 공유 설정 변경은 이미 보낸 개별 기록의 일괄 회수를 뜻하지 않습니다."},{"type":"paragraph","text":"일기는 나만 보기, 파트너 공유, 프로필을 숨긴 전체 공개 중 선택할 수 있습니다. 전체 공개 시 본문·사진에 건강·생리·사생활 정보가 포함되면 함께 공개될 수 있습니다. 프로필을 숨겨도 내용으로 작성자나 타인을 알아볼 수 있으므로 완전한 익명성을 보장하지 않습니다. 일기 상세에서 비공개로 바꾸거나 삭제할 수 있습니다."},{"type":"paragraph","text":"커플 활동 스냅샷을 내려받거나 외부 앱에 게시한 사본, 상대방의 화면 촬영, 이미 단말에 표시된 알림은 서비스 내 공유 철회만으로 회수되지 않습니다. 다른 회원의 기록을 외부 공개할 때에는 별도 허락을 확인해야 합니다. 이러한 한계는 회사의 서비스 내 접근 차단과 삭제 의무를 면제하지 않습니다."},{"type":"paragraph","text":"보유기간과 삭제 및 기기 구매"},{"type":"heading","text":"7 보유기간과 파기 절차"},{"type":"paragraph","text":"처리 목적 달성, 보유기간 만료, 유효한 삭제 요청이나 동의 철회 등으로 개인정보가 불필요해지면 지체 없이 파기합니다. 탈퇴 후 모든 정보를 일정 기간 일괄 보유하지 않습니다. 법령상 보존이 필요한 경우 해당 항목을 분리 보관하고 그 목적에 한하여 이용합니다."},{"type":"paragraph","text":"전자파일은 복구·재생할 수 없도록 삭제하며 종이 자료는 파쇄 또는 소각합니다. 운영 저장소뿐 아니라 캐시와 임시 저장소에도 삭제를 반영합니다. 삭제 대상이 포함된 백업 사본은 운영 목적의 접근과 이용을 차단하고 정기 교체 과정에서 최대 30일 이내 소거합니다. 백업 복원 시 기존 삭제 요청을 다시 반영하며, 법령이 더 빠른 파기를 요구하는 정보에는 해당 기준을 적용합니다."},{"type":"paragraph","text":"공유가 해제되면 상대방의 해당 기록 및 연결 댓글 접근을 차단합니다. 원문 삭제 시 연결 댓글도 삭제하며, 댓글 작성자의 다른 개인 기록은 유지됩니다. 공동 기록의 한 회원이 공유를 철회하면 상대방 화면에서 그 회원의 데이터를 제외하거나 공동 표시를 중단합니다."},{"type":"table","rows":[["보존하는 기록","법적 근거","기간"],["앱의 유료 거래가 있는 경우 계약·청약철회 기록","전자상거래법 시행령 제6조","5년"],["같은 조건의 대금결제·서비스 공급 기록","동일","5년"],["같은 조건의 소비자 불만·분쟁 처리 기록","동일","3년"],["같은 조건의 표시·광고 기록","동일","6개월"]]},{"type":"paragraph","text":"동의 및 철회 이력은 동의 항목·문서 버전·동의 일시·철회 일시 등 필요한 최소 정보로 관리하며 건강정보 원문을 포함하지 않습니다. 관련 개인정보의 처리 종료 및 철회에 따른 조치 완료 후에는 법령상 보존 의무가 없는 이력을 지체 없이 파기합니다. 기기 연결·오류 진단 로그는 생성일부터 최대 90일, 일반 문의 기록은 처리 완료 후 최대 1년간 보유하되 목적이 먼저 달성되어 불필요해지면 지체 없이 파기합니다. 권리행사를 위한 본인 확인 자료는 확인 목적 달성 후 지체 없이 파기합니다. 법령상 별도 보존 의무가 있는 개인정보처리시스템 접속기록 등 보안 기록에는 진단 로그의 90일 기준을 적용하지 않고 해당 법령의 기준을 적용합니다."},{"type":"paragraph","text":"위 기간은 해당 거래기록에만 적용하며 건강 원본·일기 전체를 보관하는 근거로 사용하지 않습니다. 진행 중인 신고·분쟁 자료를 별도로 보존해야 하는 경우에도 적법한 근거, 필요한 항목과 기간을 정하고 해당 사유가 종료되면 파기합니다."},{"type":"heading","text":"8 쇼핑몰 및 반품과의 관계"},{"type":"paragraph","text":"회사는 링 연결에 필요하다는 이유로 주문서 전체·배송지·결제카드 정보를 앱에 자동 수집하지 않습니다. 건강 기록을 쇼핑몰 주문정보나 광고 자료에 자동 결합하지 않습니다. 구매 확인이나 보증 연동을 도입하는 경우에는 필요한 최소 항목, 목적·근거·기간 및 제공 대상을 별도로 안내합니다."},{"type":"paragraph","text":"기기 반품·쇼핑몰 탈퇴와 앱 탈퇴·기록 삭제는 서로 다른 절차입니다. 반품·양도 전 연결 해제와 기기 초기화 방법을 안내하며, 새 착용자는 자신의 계정으로 이용합니다. 기기 초기화만으로 서버에 있는 앱 기록이 삭제되지는 않습니다. 앱 계정과 기록 삭제는 앱 또는 제16항의 개인정보 문의 접수처로 요청할 수 있습니다."},{"type":"paragraph","text":"건강정보 처리와 제공 동의의 철회"},{"type":"paragraph","text":"회원은 앱의 개인정보·동의 관리 메뉴 또는 제16항의 개인정보 문의 접수처로 동의를 철회할 수 있습니다. 철회한 범위의 새 건강정보 수집·공유를 중단하고 적법한 보존 근거가 없는 기존 자료를 삭제합니다. 일부 기능만 중단하는 경우에는 적용 범위를 안내하며 관련 없는 기능까지 일률적으로 제한하지 않습니다."},{"type":"paragraph","text":"처리위탁과 국외 이전"},{"type":"heading","text":"9 개인정보 처리업무의 위탁"},{"type":"paragraph","text":"회사는 서비스 운영에 필요한 업무를 외부 업체에 위탁하는 경우 수탁자와 위탁 업무를 아래에 공개합니다. 위탁계약에 목적 외 처리 금지, 안전성 확보 조치, 재위탁 관리 및 책임 등을 명시하고 수탁자의 처리 현황을 감독합니다. 건강정보 등은 해당 위탁 업무에 필요한 최소 범위에서만 처리하도록 합니다."},{"type":"table","rows":[["수탁자","위탁 업무","처리하는 정보"],["Google Cloud Platform (GCP)\\n계약자: 주식회사 유비스랩","앱 서버·데이터베이스·파일 및 백업 운영","회원 식별정보, 계정·기기·건강·활동·공유 기록 중 서버에 저장하는 정보"]]},{"type":"heading","text":"10 개인정보의 국외 이전"},{"type":"paragraph","text":"회사는 Google Cloud Platform(GCP)의 국내 인프라를 이용하여 이용자의 개인정보를 대한민국 내에서 보관·처리합니다. 개인정보의 저장 및 백업은 국내에서 이루어지며, 해외에서의 개인정보 접근·조회·처리를 허용하지 않습니다. 회사는 이용자의 개인정보를 국외로 이전하지 않습니다."},{"type":"paragraph","text":"향후 개인정보의 국외 이전이 필요한 경우, 관계 법령에 따라 이전받는 자, 이전 국가, 이전 항목, 목적, 시기 및 방법, 보유·이용기간, 거부 방법과 그에 따른 영향을 사전에 안내하고, 필요한 동의 등 적법한 절차를 이행한 후 이전합니다."},{"type":"paragraph","text":"권리행사와 개인정보 보호"},{"type":"heading","text":"11 이용자와 대리인의 권리"},{"type":"paragraph","text":"이용자는 개인정보 열람, 정정·삭제, 처리정지 및 동의 철회를 요청할 수 있습니다. 법령상 요건에 해당하면 전송요구권과 자동화된 결정에 관한 권리도 행사할 수 있습니다. 적법한 위임을 받은 대리인도 권리를 행사할 수 있습니다."},{"type":"paragraph","text":"프로필과 공유 범위는 나 메뉴에서, 기록은 각 기록 화면에서 관리할 수 있습니다. 앱에서 처리되지 않는 요청은 제16항의 개인정보 문의 접수처로 접수합니다. 회사는 필요한 최소한의 본인·대리권 확인 후 법정 기한 내 조치하고 결과를 안내합니다. 열람은 원칙적으로 요청일부터 10일 이내에 처리하며, 제한 사유가 있으면 근거와 이의제기 방법을 알립니다."},{"type":"paragraph","text":"회원 탈퇴는 나 메뉴의 계정 관리 내 회원 탈퇴 또는 제16항의 개인정보 문의 접수처에서 신청할 수 있습니다. 동의 철회·탈퇴를 가입·동의보다 부당하게 어렵게 하지 않습니다. 법정 보존 자료는 삭제 요청 후에도 정해진 기간 보관할 수 있으나 다른 목적으로 사용하지 않습니다."},{"type":"heading","text":"12 자동 수집 정보와 광고 수신"},{"type":"paragraph","text":"로그인과 서비스 제공을 위해 인증 토큰·세션 식별자, 앱 설정, 앱·운영체제 버전과 접속 시각을 처리하며, 장애 대응과 안전성 확보를 위해 IP 주소, 오류 코드와 접속·오류 로그를 필요한 범위에서 처리합니다. 서비스 제공에 필요한 정보는 계약 이행, 법령상 보안 기록은 해당 의무 이행을 근거로 처리합니다. 인증 코드는 사용 완료 또는 만료 시, 세션·토큰은 로그아웃·만료·폐기 시 삭제합니다. 앱 설정은 변경·삭제 또는 탈퇴 시까지, 일반 접속·오류 로그는 생성일부터 최대 90일간 보유하되 목적이 먼저 달성되면 삭제합니다. 법정 보안 기록은 해당 법령의 기간을 적용합니다. 로그인·설정 유지를 위한 쿠키와 단말 저장소를 사용할 수 있으며, 선택적 분석·광고 SDK를 도입하는 경우에는 실제 도구명·업체·수집 항목·목적·보유기간·거부 방법을 먼저 공개하고 필요한 동의를 받은 후 사용합니다."},{"type":"paragraph","text":"브라우저의 개인정보·사이트 데이터 설정과 단말의 앱 권한·알림 설정에서 관련 기능을 차단할 수 있습니다. 필수 세션 정보를 차단하면 로그인 등이 제한될 수 있습니다. 광고 안내는 별도의 선택 동의 범위에서만 발송하며 앱의 알림 설정 내 광고성 정보 수신 설정 또는 제16항의 개인정보 문의 접수처로 철회할 수 있습니다. 건강정보는 맞춤형 광고에 사용하지 않습니다."},{"type":"heading","text":"13 계산 지표와 자동화된 결정"},{"type":"paragraph","text":"점수와 평균·순위·기준 비교는 생활 기록을 이해하기 위한 계산 결과입니다. 생성형 AI의 진단이나 상대방 감정 추정으로 제공하지 않습니다. 회사는 이러한 지표만으로 회원의 권리·의무에 중대한 영향을 미치는 완전히 자동화된 결정을 하지 않습니다. 향후 해당 결정을 도입하는 경우에는 적용 대상·목적·주요 기준·절차와 설명 요구·거부 등 권리행사 방법을 별도로 안내하고 필요한 절차를 이행합니다."},{"type":"heading","text":"14 안전성 확보 조치"},{"type":"paragraph","text":"회사는 개인정보 보호를 위한 내부 관리계획과 담당자 교육, 접근 권한 관리, 필요한 암호화, 접속기록 관리·점검, 보안 프로그램과 취약점 관리, 물리적 접근 통제 등 안전조치를 시행합니다. 개인정보 유출 등이 발생하면 관계 법령에 따른 통지·신고 및 피해 최소화 조치를 취합니다."},{"type":"heading","text":"15 이용 연령과 아동의 개인정보"},{"type":"paragraph","text":"서비스는 만 14세 이상부터 이용할 수 있으며 만 14세 미만 아동의 회원 가입은 받지 않습니다. 회사는 가입 시 회원이 입력하거나 확인한 생년월일 또는 연령 정보를 기준으로 가입 가능 여부를 확인합니다. 소셜 로그인이나 이메일 인증만으로 연령이 확인되는 것은 아닙니다. 만 14세 미만 아동의 정보가 수집된 사실을 알게 되면 필요한 확인 후 가입 제한과 해당 정보 삭제 등 조치를 취합니다."},{"type":"paragraph","text":"개인정보 문의와 방침 변경"},{"type":"heading","text":"16 개인정보 보호책임자와 접수처"},{"type":"table","rows":[["구분","담당 정보"],["개인정보처리자","주식회사 유비스랩 / 서울 성동구 아차산로17길 48 성수 SK V1센터1 815호"],["개인정보 보호책임자 또는 담당 부서","대표 황건우"],["개인정보 문의 및 권리행사","support@ubeeslab.com / 070-4786-1360"],["개인위치정보 보호책임자","대표 황건우"]]},{"type":"paragraph","text":"개인정보 처리, 동의 철회, 열람·정정·삭제 및 피해 구제에 관한 문의를 위 접수처로 하실 수 있습니다. 회사는 문의를 확인하여 신속히 처리하고 결과를 안내합니다."},{"type":"heading","text":"17 권익 침해 구제"},{"type":"paragraph","text":"개인정보 침해에 관한 상담이나 분쟁조정은 아래 기관에도 신청할 수 있습니다. 회사 내부 절차를 먼저 거쳐야만 외부 기관에 신청할 수 있는 것은 아닙니다."},{"type":"paragraph","text":"개인정보분쟁조정위원회  1833 6972"},{"type":"paragraph","text":"개인정보침해신고센터  국번 없이 118"},{"type":"paragraph","text":"경찰청 사이버범죄 신고  국번 없이 182"},{"type":"heading","text":"18 개인정보 처리방침의 변경"},{"type":"paragraph","text":"이 방침은 2026년 12월 15일부터 적용합니다. 변경 시 시행일과 변경 내용을 앱의 공지사항과 약관 및 정책 메뉴에 안내하고, 이전 방침도 같은 메뉴에서 확인할 수 있도록 제공합니다. 새로운 동의가 필요한 처리는 방침 게시만으로 대신하지 않고 별도로 안내하여 동의를 받습니다."}]'),jh={terms:xh,privacy:Eh};

// ============================================================================
// MAISON SAI (/hello99) — v22 Master
// Real-Time 60fps Native-Grade iOS Prototype Engine (Zero Video Compression!)
// Apple / Linear / Oura Spring Physics · Subpixel Retina DOM + 60fps Canvas
// ============================================================================

let T0 = "ko";
const ph = (lang) => { T0 = lang; };
const T = (ko, en) => (T0 === "en" ? en : ko);

const Fe = "/hello99/assets/";
const ASSET_VER = "20261204v22";

const RING_REGULAR = 349000;
const RING_PROMO = 279000;
const SET_REGULAR = RING_REGULAR * 2; // ₩698,000
const SET_PROMO = RING_PROMO * 2;     // ₩558,000

const ir = ["rosegold", "silver", "gold"];
const fr = [6, 7, 8, 9, 10, 11, 12, 13];
const isValidRing = (r) => !!r && ir.includes(r.color) && (r.kit === true || fr.includes(r.size));
const normRing = (r) => ({ color: r.color, size: r.kit ? null : r.size, kit: !!r.kit });
const pairKey = (r1, r2) => JSON.stringify([normRing(r1), normRing(r2)]);

function calcSetTotals(items, promo = false) {
  const setCount = items.reduce((sum, item) => sum + item.qty, 0);
  const unitSetPrice = promo ? SET_PROMO : SET_REGULAR;
  return {
    setCount,
    ringCount: setCount * 2,
    regular: SET_REGULAR * setCount,
    discount: promo ? (SET_REGULAR - SET_PROMO) * setCount : 0,
    subtotal: unitSetPrice * setCount
  };
}

function parsePairCart(raw) {
  try {
    const parsed = JSON.parse(raw || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((it) => isValidRing(it.ring1) && isValidRing(it.ring2) && Number.isInteger(it.qty) && it.qty > 0 && it.qty <= 99)
      .map((it) => {
        const ring1 = normRing(it.ring1);
        const ring2 = normRing(it.ring2);
        return { ring1, ring2, qty: it.qty, key: pairKey(ring1, ring2) };
      });
  } catch {
    return [];
  }
}

const Tt = (amount) => "₩" + amount.toLocaleString("en-US");
const TtKo = (amount) => "₩" + amount.toLocaleString("en-US");

const ee = (color) => ({
  rosegold: T("브러시드 로즈골드", "Brushed Rose Gold"),
  silver: T("새틴 실버", "Satin Silver"),
  gold: T("샴페인 골드", "Champagne Gold")
})[color];

const eeShort = (color) => ({
  rosegold: T("로즈골드", "Rose Gold"),
  silver: T("실버", "Silver"),
  gold: T("골드", "Gold")
})[color];

const eeFinishNote = (color) => ({
  rosegold: T("온기를 머금은 로즈빛 헤어라인. 웜톤과 뉴트럴 피부 톤에 자연스럽게 스밉니다.", "Warm rose hairline satin that settles softly against warm and neutral skin tones."),
  silver: T("차분하게 정제된 무광 실버 결. 일상의 시계와 주얼리에 단정히 어우러집니다.", "Muted architectural silver with a calm, understated sheen."),
  gold: T("깊이 있는 샴페인 골드 결. 클래식한 웨딩 밴드의 비례와 온기를 담았습니다.", "Quiet champagne luster with timeless warmth on the hand.")
})[color];

const rr = (color) => `${Fe}ring-flat-${color}-1.webp?v=${ASSET_VER}`;
const rrStanding = (color) => `${Fe}ring-flat-${color}-2.webp?v=${ASSET_VER}`;
const rrCutoutAngles = (color) => [
  `${Fe}ring-flat-${color}-1.webp?v=${ASSET_VER}`,
  `${Fe}ring-flat-${color}-2.webp?v=${ASSET_VER}`,
  `${Fe}ring-flat-${color}-3.webp?v=${ASSET_VER}`,
  `${Fe}ring-flat-${color}-4.webp?v=${ASSET_VER}`
];
const cutoutAngleLabels = () => [
  T("스튜디오 3/4 뷰", "3/4 View"),
  T("스탠딩 프로파일", "Standing Profile"),
  T("7.5mm 플랫 밴드", "Flat Band"),
  T("2.5mm 단면 실루엣", "2.5mm Silhouette")
];

const formatRingOpt = (r) =>
  `${eeShort(r.color)} · ${
    r.kit
      ? T("사이징 키트", "Sizing Kit")
      : r.size
        ? T(r.size + "호", "Size " + r.size)
        : T("호수 미정", "Select Size")
  }`;

function z0({ className = "" }) {
  return i.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 44 26",
    fill: "currentColor",
    className: ("sai-wordmark-svg " + className).trim(),
    role: "img",
    "aria-label": "SAI",
    children: [
      i.jsx("path", {
        d: "M7.36034 2.01803C8.45378 1.24437 9.80992 0.857528 11.4287 0.857528C13.6789 0.857528 15.4232 1.59603 16.6601 3.07213H16.888L17.3555 1.07214C16.766 0.762851 15.9032 0.506764 14.7688 0.303878C13.6335 0.101893 12.5596 0 11.5489 0C9.27299 0 7.36212 0.553653 5.8181 1.66096C4.2732 2.76825 3.37563 4.22634 3.12455 6.03607C2.95624 7.25068 3.12722 8.29215 3.63921 9.16141C4.15032 10.0307 4.85466 10.7926 5.74955 11.4472C6.64532 12.1028 7.59452 12.7277 8.59982 13.3219C10.0486 14.1794 11.1705 14.9774 11.9666 15.7151C12.7617 16.4536 13.3058 17.1794 13.5987 17.8936C13.8917 18.6077 13.9798 19.3814 13.865 20.2146C13.6566 21.7142 12.9594 22.9107 11.7733 23.8043C10.5873 24.697 9.1341 25.1434 7.41466 25.1434C6.201 25.1434 5.00513 24.917 3.82886 24.4644C2.65262 24.0126 1.62683 23.3814 0.75331 22.5717H0.525357L0 24.7142C1.18606 25.0956 2.44603 25.4049 3.77812 25.6429C5.11111 25.881 6.28291 26 7.29444 26C8.88743 26 10.3246 25.7142 11.6051 25.1425C12.8855 24.5708 13.9246 23.78 14.7225 22.7674C15.5203 21.7556 16.0118 20.5834 16.197 19.2498C16.3983 17.798 16.2184 16.5888 15.6565 15.6249C15.0947 14.6609 14.3244 13.8332 13.3458 13.1425C12.3664 12.4517 11.3513 11.7971 10.2988 11.1786C9.38519 10.6546 8.53661 10.1136 7.75482 9.55366C6.97212 8.99458 6.3577 8.3634 5.91249 7.66097C5.4655 6.95851 5.31056 6.11992 5.4468 5.14336C5.62844 3.83409 6.26601 2.79261 7.36034 2.01803Z"
      }),
      i.jsx("path", {
        d: "M33.6532 0.58477L33.6043 0.476562H30.4352L15.8232 25.5H18.4758L24.3144 14.4648H33.0495L34.9747 25.5H37.6273L33.2739 1.41164L33.6532 0.58477ZM30.7157 2.33499H30.9339L32.9017 13.6073H24.7659L30.7157 2.33499Z"
      }),
      i.jsx("path", {
        d: "M43.6015 0.476562H41.3531L40.9248 25.5H43.5044V1.19793L43.7468 0.704695L43.6015 0.476562Z"
      })
    ]
  });
}

function getKeyFeatures() {
  return [
    {
      num: "01",
      cardTitle: T("이 순간 보내기", "Send Moment"),
      mobileTab: T("이 순간", "Moment"),
      lead: T(
        "스치는 풍경과 짧은 한 줄에 20초 동안의 실제 심박 파형을 실어 보냅니다.",
        "Pair a passing view and a quiet line of text with 20 live seconds of your pulse."
      ),
      durationSec: 10.2
    },
    {
      num: "02",
      cardTitle: T("함께 호흡하기", "Breathe Together"),
      mobileTab: T("함께 호흡", "Breathe"),
      lead: T(
        "각자의 공간에서 서로의 심박이 고요해지는 흐름을 바라보며 들숨 4초, 날숨 6초로 숨을 고릅니다.",
        "From separate rooms, settle together across a 4-second inhale and 6-second exhale."
      ),
      durationSec: 10.4
    },
    {
      num: "03",
      cardTitle: T("우리 홈", "Us Home"),
      mobileTab: T("우리 홈", "Us Home"),
      lead: T(
        "수면과 걸음, 심박 중 내가 허락한 기록만 조용히 열려 하루의 안부가 됩니다.",
        "Only the rhythms you choose to share open quietly onto your shared home."
      ),
      durationSec: 10.2
    },
    {
      num: "04",
      cardTitle: T("함께 데이트하기", "Together"),
      mobileTab: T("데이트", "Together"),
      lead: T(
        "나란히 걸은 산책길과 발걸음, 두 사람의 맥박이 한 장의 기록으로 달력에 남습니다.",
        "Walks shared side by side remain on your calendar with route, steps, and paired pulse."
      ),
      durationSec: 10.4
    }
  ];
}

function getFaqs() {
  return [
    [
      T("단품 구매가 가능한가요?", "Is a single ring available?"),
      T(
        "사이 링은 두 사람의 시간을 잇는 커플 링으로 기획되어 2인 페어 에디션으로만 선보입니다. 두 링의 마감과 호수(6–13호)는 각각 따로 선택하실 수 있습니다.",
        "Conceived exclusively for two, SAI Ring is offered solely as a 2-Ring Couple Edition with independent finish and size selection."
      )
    ],
    [
      T("호수를 모를 때는 어떻게 주문하나요?", "How do I order if I am unsure of our sizes?"),
      T(
        "주문 시 ‘사이징 키트 수령’을 선택하시면 6–13호 측정 키트가 먼저 발송됩니다. 집에서 하루 동안 착용해 보신 뒤 계정 페이지에서 최종 호수를 확정하시면 본품 세트가 출고됩니다.",
        "Select the Sizing Kit option at order. A 6–13 sizer set ships first so both of you can wear-test at home before confirming final sizes online."
      )
    ],
    [
      T("어느 손가락에 착용하나요?", "Which finger is recommended?"),
      T(
        "검지, 중지, 약지 모두 정확하게 측정됩니다. 마디를 부드럽게 지나가며 손가락 안쪽 면에 들뜸 없이 밀착되는 호수를 권장합니다.",
        "Index, middle, and ring fingers all read accurately. Choose a size that glides over the knuckle and rests flush against the palmar skin."
      )
    ],
    [
      T("모든 기록이 연인에게 상시 공개되나요?", "Are all biometric records automatically shared?"),
      T(
        "수면, 걸음, 심박 각 항목의 공유 여부를 본인이 직접 설정할 수 있으며, 혼자만의 시간이 필요할 때는 연결을 유지한 채 공유만 잠시 멈출 수 있습니다.",
        "Sleep, steps, and pulse each have independent sharing switches, and you may pause sharing at any time."
      )
    ],
    [
      T("iOS와 Android 간에도 연결되나요?", "Can iPhone and Android users pair together?"),
      T(
        "아이폰과 안드로이드처럼 서로 다른 기기를 쓰는 두 사람도 사이 앱의 실시간 심박, 호흡, 달력 기록을 똑같이 함께 사용할 수 있습니다.",
        "Cross-platform pairing between iOS and Android is supported across every SAI App ritual."
      )
    ],
    [
      T("물과 땀에 닿아도 괜찮은가요?", "Can I wear it in water and during exercise?"),
      T(
        "5 ATM 방수 설계와 매끄러운 안쪽 마감으로 세안, 샤워, 수영할 때도 그대로 착용하실 수 있습니다. 뜨거운 사우나나 금속 기구를 강하게 쥐는 운동 시에만 잠시 빼두시는 것을 권장합니다.",
        "Rated to 5 ATM water resistance for handwashing, showers, and swimming."
      )
    ],
    [
      T("배터리 지속 시간과 구성품이 궁금합니다.", "What is the battery life and box configuration?"),
      T(
        "약 1시간 충전으로 최대 7일간 지속됩니다. 패키지에는 사이 링 2개, 호수별 전용 충전 케이스 2개, USB-C 케이블 2개, 안내 북릿이 담겨 전달됩니다.",
        "Up to 7 days of battery on a 1-hour charge. Presented with 2 SAI Rings, 2 size-matched charging cases, 2 USB-C cables, and a welcome dossier."
      )
    ],
    [
      T("보증 및 사후 지원은 어떻게 운영되나요?", "What warranty and care are provided?"),
      T(
        "본품 수령일로부터 1년간 하드웨어 제한 보증이 적용되며, 계정 페이지에서 사이징 상담과 페어링 지원을 받으실 수 있습니다.",
        "Covered by a 1-year limited hardware warranty with dedicated client care through your account."
      )
    ]
  ];
}

// ============================================================================
// Real-Time 60fps Physiological PPG Canvas (Retina DPI Scaled, Systolic + Dicrotic)
// ============================================================================
function ppgSample(phase) {
  const u = phase - Math.floor(phase);
  const sys = Math.exp(-Math.pow((u - 0.22) / 0.082, 2));
  const dic = 0.34 * Math.exp(-Math.pow((u - 0.44) / 0.105, 2));
  const base = -0.20 * Math.sin(u * Math.PI * 2);
  return sys + dic + base - 0.23;
}

function LivePpgCanvas({ mode = "single", progress01 = 1, converge = 0, height = 96 }) {
  const canvasRef = s.useRef(null);
  const propsRef = s.useRef({ mode, progress01, converge });
  propsRef.current = { mode, progress01, converge };

  s.useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    let raf = 0;
    const start = performance.now();

    const draw = (now) => {
      const t = (now - start) / 1000;
      const dpr = Math.min(window.devicePixelRatio || 2, 3);
      const cw = cvs.clientWidth || 280;
      const ch = cvs.clientHeight || height;
      if (cvs.width !== Math.round(cw * dpr) || cvs.height !== Math.round(ch * dpr)) {
        cvs.width = Math.round(cw * dpr);
        cvs.height = Math.round(ch * dpr);
      }
      const ctx = cvs.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      const { mode: m, progress01: p01, converge: cv } = propsRef.current;

      // Subtle center baseline + vertical playhead guide
      const midY = ch * 0.52;
      ctx.strokeStyle = "rgba(246, 244, 239, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(cw, midY);
      ctx.stroke();

      const drawWave = ({ yBase, amp, endRatio, speed, phaseOff, color, glowColor, dashed }) => {
        const maxX = Math.max(24, cw * endRatio);
        ctx.save();
        if (dashed) ctx.setLineDash([4, 3.5]);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.0;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        let lastX = 0;
        let lastY = yBase;
        const steps = 110;
        for (let k = 0; k <= steps; k++) {
          const u = k / steps;
          const x = maxX * u;
          const ph = u * 2.55 - t * speed + phaseOff;
          const y = yBase - ppgSample(ph) * amp;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          lastX = x;
          lastY = y;
        }
        ctx.stroke();
        ctx.restore();

        // Radial halo + crisp lead dot
        const grad = ctx.createRadialGradient(lastX, lastY, 0, lastX, lastY, 10);
        grad.addColorStop(0, glowColor);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(lastX, lastY, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#FAF6EF";
        ctx.beginPath();
        ctx.arc(lastX, lastY, 3.3, 0, Math.PI * 2);
        ctx.fill();
      };

      if (m === "single") {
        const endR = 0.28 + 0.56 * Math.min(1, p01);
        drawWave({
          yBase: midY,
          amp: 20,
          endRatio: endR,
          speed: 1.24,
          phaseOff: 0,
          color: "rgba(238, 214, 186, 0.96)",
          glowColor: "rgba(238, 214, 186, 0.42)",
          dashed: false
        });
      } else {
        const gap = 24 * (1 - 0.55 * cv);
        const phaseDiff = 0.22 * (1 - 0.78 * cv);
        drawWave({
          yBase: midY - gap * 0.5,
          amp: 14,
          endRatio: 0.74,
          speed: 1.05,
          phaseOff: phaseDiff,
          color: "rgba(206, 216, 228, 0.85)",
          glowColor: "rgba(206, 216, 228, 0.32)",
          dashed: true
        });
        drawWave({
          yBase: midY + gap * 0.5,
          amp: 15,
          endRatio: 0.74,
          speed: 1.05,
          phaseOff: 0,
          color: "rgba(238, 214, 186, 0.96)",
          glowColor: "rgba(238, 214, 186, 0.40)",
          dashed: false
        });
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [height]);

  return i.jsx("canvas", {
    ref: canvasRef,
    className: "sp-live-canvas",
    style: { width: "100%", height: `${height}px`, display: "block" }
  });
}

// Minimalist Ring-Aura Partner Avatar (Replaces Uncanny AI Faces with Luxury Hardware Ring Monogram!)
function PartnerRingAvatar({ tone = "rosegold", label = "수" }) {
  return i.jsx("span", {
    className: "sp-ring-avatar " + tone,
    "aria-hidden": "true",
    children: i.jsx("em", { children: label })
  });
}

// Pinned iOS Status Bar + Dynamic Island + Home Indicator
function PhoneChrome({ clock = "9:41", islandActive = false, ringBattery = null }) {
  return i.jsxs("div", {
    className: "sp-status-bar",
    children: [
      i.jsx("span", { className: "sp-clock", children: clock }),
      i.jsxs("div", {
        className: "sp-dynamic-island" + (islandActive ? " is-live" : ""),
        children: [
          i.jsx("span", { className: "sp-di-lens" }),
          islandActive && i.jsx("span", { className: "sp-di-wave" })
        ]
      }),
      ringBattery
        ? i.jsxs("span", {
            className: "sp-ring-pill",
            children: [ringBattery, i.jsx("i", { className: "sp-mini-ring" })]
          })
        : i.jsxs("div", {
            className: "sp-sys-icons",
            children: [
              i.jsxs("svg", {
                width: 14,
                height: 10,
                viewBox: "0 0 14 10",
                fill: "currentColor",
                children: [
                  i.jsx("rect", { x: 0, y: 6, width: 2.2, height: 4, rx: 0.7 }),
                  i.jsx("rect", { x: 3.6, y: 4.2, width: 2.2, height: 5.8, rx: 0.7 }),
                  i.jsx("rect", { x: 7.2, y: 2.2, width: 2.2, height: 7.8, rx: 0.7 }),
                  i.jsx("rect", { x: 10.8, y: 0, width: 2.2, height: 10, rx: 0.7 })
                ]
              }),
              i.jsxs("svg", {
                width: 18,
                height: 10,
                viewBox: "0 0 20 11",
                fill: "none",
                children: [
                  i.jsx("rect", { x: 0.6, y: 0.8, width: 16.5, height: 9.4, rx: 2.6, stroke: "currentColor", strokeOpacity: 0.45, strokeWidth: 1.1 }),
                  i.jsx("rect", { x: 2.2, y: 2.3, width: 12.6, height: 6.4, rx: 1.4, fill: "currentColor" }),
                  i.jsx("path", { d: "M18.4 3.8v3.4", stroke: "currentColor", strokeOpacity: 0.5, strokeWidth: 1.3, strokeLinecap: "round" })
                ]
              })
            ]
          })
    ]
  });
}

function BottomDock({ activeTab = "us" }) {
  return i.jsxs("div", {
    className: "sp-bottom-dock",
    children: [
      i.jsxs("div", {
        className: "sp-dock-tabs",
        children: [
          i.jsxs("span", {
            className: "sp-dtab" + (activeTab === "us" ? " on" : ""),
            children: [i.jsx("i", { className: "sp-ico-pair" }), T("우리", "Us")]
          }),
          i.jsxs("span", {
            className: "sp-dtab" + (activeTab === "moment" ? " on" : ""),
            children: [i.jsx("i", { className: "sp-ico-frame" }), T("순간", "Moments")]
          }),
          i.jsxs("span", {
            className: "sp-dtab" + (activeTab === "me" ? " on" : ""),
            children: [i.jsx("i", { className: "sp-ico-dot" }), T("나", "Me")]
          })
        ]
      }),
      i.jsx("span", { className: "sp-dock-heart", children: "♡" })
    ]
  });
}

// ============================================================================
// CHAPTER 01 · 이 순간 보내기 (Send Moment — 3-Step Native iOS Choreography)
// ============================================================================
function Scene01Moment({ elapsed }) {
  // Step 0: Compose (0..2.25s) -> Step 1: Live Measure & Sunset Camera (2.25..6.95s) -> Step 2: Home Toast (6.95..10.2s)
  const step = elapsed < 2.25 ? 0 : elapsed < 6.95 ? 1 : 2;
  const pressCompose = elapsed > 1.88 && elapsed < 2.22;
  const liveBgOn = elapsed >= 4.25;
  const pressSave = elapsed > 6.55 && elapsed < 6.90;
  const secCount = Math.min(20, 5 + Math.floor(Math.max(0, elapsed - 2.25) * 2.2));
  const liveBpm = elapsed < 4.8 ? 76 : 77;
  const waveProg = Math.min(1, Math.max(0.15, (elapsed - 2.25) / 4.4));
  const toastOn = elapsed >= 7.25;

  return i.jsxs("div", {
    className: "sp-stage warm-dusk",
    children: [
      i.jsx(PhoneChrome, { clock: step === 2 ? "18:42" : "18:40", islandActive: step === 1 }),

      // Layer A: Compose Screen
      i.jsxs("div", {
        className: "sp-screen" + (step === 0 ? " is-active" : " is-pushed-left"),
        children: [
          i.jsxs("div", {
            className: "sp-nav-row",
            children: [
              i.jsx("span", { className: "sp-back-cir", children: "‹" }),
              i.jsx("strong", { className: "sp-nav-title", children: T("이 순간 보내기", "Send Moment") }),
              i.jsx("span", { className: "sp-pill-ghost", children: T("최근 기록", "History") })
            ]
          }),
          i.jsxs("div", {
            className: "sp-glass-card",
            children: [
              i.jsxs("div", {
                className: "sp-card-hd",
                children: [
                  i.jsx("strong", { children: T("지금 어떤 순간인가요?", "What moment is this?") }),
                  i.jsx("span", { children: T("상황 선택", "Context") })
                ]
              }),
              [
                [T("퇴근길 문득 생각나서", "Thinking of you on my way home"), true],
                [T("커피 마시며 잠깐 쉬는 중", "Taking a quiet coffee break"), false],
                [T("오늘 고마운 마음 전하고 싶어서", "Grateful for you today"), false]
              ].map(([txt, sel], idx) =>
                i.jsxs(
                  "div",
                  {
                    className: "sp-choice-row" + (sel ? " selected" : ""),
                    children: [i.jsx("span", { children: txt }), sel && i.jsx("em", { children: "✓" })]
                  },
                  idx
                )
              )
            ]
          }),
          i.jsxs("div", {
            className: "sp-glass-card compact",
            children: [
              i.jsxs("div", {
                className: "sp-card-hd",
                children: [i.jsx("strong", { children: T("간단 메모", "Note") }), i.jsx("span", { children: "23 / 60" })]
              }),
              i.jsx("div", {
                className: "sp-memo-box",
                children: T("집 가는 길에 노을이 예뻐서 지우 생각났어", "The sunset on my walk home reminded me of you")
              })
            ]
          }),
          i.jsxs("div", {
            className: "sp-cta-bottom",
            children: [
              i.jsx("div", {
                className: "sp-primary-pill" + (pressCompose ? " is-pressed" : ""),
                children: T("연인에게 지금 보내기", "Send Moment Now")
              }),
              i.jsx("p", {
                className: "sp-micro-hint",
                children: T("20초 동안 실제 심박을 측정해 함께 보냅니다.", "Records 20 live seconds of your pulse.")
              })
            ]
          })
        ]
      }),

      // Layer B: 20s Live Pulse + Optional Live Sunset Camera Background
      i.jsxs("div", {
        className:
          "sp-screen sp-measure-screen" +
          (step === 1 ? " is-active" : step < 1 ? " is-off-right" : " is-pushed-left"),
        children: [
          i.jsx("div", {
            className: "sp-live-cam-bg" + (liveBgOn ? " on" : ""),
            style: { backgroundImage: `url(${Fe}maison-iso-17.webp?v=${ASSET_VER})` }
          }),
          i.jsxs("div", {
            className: "sp-nav-row z2",
            children: [
              i.jsx("span", { className: "sp-back-cir", children: "‹" }),
              i.jsx("strong", { className: "sp-nav-title", children: T("이 순간 보내기", "Send Moment") }),
              i.jsx("span", { style: { width: 42 } })
            ]
          }),
          i.jsxs("div", {
            className: "sp-live-status-pill z2",
            children: [
              i.jsx("i", { className: "sp-rec-dot" + (liveBgOn ? " live" : "") }),
              liveBgOn
                ? "LIVE · " + String(secCount).padStart(2, "0") + " / 20s"
                : T(`심박 기록 중 · ${String(secCount).padStart(2, "0")} / 20s`, `Recording · ${String(secCount).padStart(2, "0")} / 20s`)
            ]
          }),
          i.jsxs("div", {
            className: "sp-bpm-hero z2",
            children: [
              i.jsx("span", { className: "sp-bpm-kicker", children: T("♥ 이 순간 실시간 심박", "♥ Live Pulse") }),
              i.jsx("strong", { className: "sp-bpm-giant", children: liveBpm }),
              i.jsx("span", { className: "sp-bpm-unit", children: T("bpm · 내 링 78%", "bpm · Ring 78%") })
            ]
          }),
          i.jsx("div", {
            className: "sp-wave-band z2",
            children: step === 1 && i.jsx(LivePpgCanvas, { mode: "single", progress01: waveProg, height: 88 })
          }),
          i.jsxs("div", {
            className: "sp-cta-bottom z2",
            children: [
              i.jsxs("div", {
                className: "sp-cam-toggle" + (liveBgOn ? " on" : ""),
                children: [
                  i.jsx("i", { className: "sp-cam-dot" }),
                  liveBgOn ? T("라이브 배경 켜짐", "Live View On") : T("라이브 배경 끔", "Live View Off")
                ]
              }),
              i.jsx("div", {
                className: "sp-primary-pill" + (pressSave ? " is-pressed" : ""),
                children: T("저장하고 보내기", "Save & Send")
              })
            ]
          })
        ]
      }),

      // Layer C: Evening Us Home + Spring Toast Confirmation
      i.jsxs("div", {
        className: "sp-screen" + (step === 2 ? " is-active" : " is-off-right"),
        children: [
          i.jsxs("div", {
            className: "sp-home-top",
            children: [
              i.jsx("span", { className: "sp-date-chip", children: T("‹  오늘  ›", "‹  Today  ›") }),
              i.jsxs("span", { className: "sp-ring-pill", children: ["78%", i.jsx("i", { className: "sp-mini-ring" })] })
            ]
          }),
          i.jsxs("div", {
            className: "sp-home-greeting",
            children: [
              i.jsx("h4", { children: T("두 사람의 하루를\n돌아봐요", "Looking back on\nyour day together") }),
              i.jsx("p", { children: T("저녁까지 쌓인 기록을 모았어요", "Quiet rhythms gathered through dusk") })
            ]
          }),
          i.jsxs("div", {
            className: "sp-partner-strip",
            children: [
              i.jsxs("div", {
                className: "sp-p-chip",
                children: [i.jsx(PartnerRingAvatar, { tone: "rosegold", label: "수" }), i.jsx("span", { children: T("평온", "Calm") })]
              }),
              i.jsxs("div", {
                className: "sp-days-orb",
                children: [i.jsx("small", { children: T("함께한 날", "Days") }), i.jsx("strong", { children: T("134일", "134") })]
              }),
              i.jsxs("div", {
                className: "sp-p-chip right",
                children: [i.jsx("span", { children: T("휴식 중", "Resting") }), i.jsx(PartnerRingAvatar, { tone: "silver", label: "지" })]
              })
            ]
          }),
          i.jsxs("div", {
            className: "sp-glass-card compact",
            children: [
              i.jsxs("div", {
                className: "sp-card-hd",
                children: [i.jsx("strong", { children: T("두 사람의 심박", "Paired Pulse") }), i.jsx("span", { children: "18:00–18:42 · bpm" })]
              }),
              i.jsxs("div", {
                className: "sp-dual-stat-inline",
                children: [
                  i.jsxs("span", { className: "warm", children: ["● ", T("나 ", "Me "), i.jsx("b", { children: "76" })] }),
                  i.jsxs("span", { className: "cool", children: ["● ", T("지우 ", "Partner "), i.jsx("b", { children: "72" })] })
                ]
              }),
              i.jsxs("svg", {
                viewBox: "0 0 240 46",
                className: "sp-mini-chart-svg",
                children: [
                  i.jsx("path", {
                    d: "M4 32 C28 18, 46 36, 72 24 C98 12, 122 34, 150 22 C178 14, 206 28, 236 20",
                    fill: "none",
                    stroke: "rgba(206,216,228,0.72)",
                    strokeWidth: "1.6",
                    strokeDasharray: "3 2.5"
                  }),
                  i.jsx("path", {
                    d: "M4 36 C30 26, 54 16, 82 28 C110 38, 138 18, 168 24 C196 30, 214 16, 236 22",
                    fill: "none",
                    stroke: "#EED6BA",
                    strokeWidth: "1.9"
                  })
                ]
              })
            ]
          }),
          i.jsxs("div", {
            className: "sp-spring-toast" + (toastOn ? " show" : ""),
            children: [
              i.jsx("span", { className: "sp-toast-check", children: "✓" }),
              i.jsxs("div", {
                children: [
                  i.jsx("strong", { children: T("지우님에게 이 순간을 보냈어요", "Moment sent to Jiwoo") }),
                  i.jsx("span", { children: T("20초 평균 76 bpm · 노을 메모 전달 완료", "20s avg 76 bpm · Sunset note delivered") })
                ]
              })
            ]
          }),
          i.jsx(BottomDock, { activeTab: "us" })
        ]
      }),

      i.jsx("div", { className: "sp-home-indicator" })
    ]
  });
}

// ============================================================================
// CHAPTER 02 · 함께 호흡하기 (Breathe Together — Co-Regulated 4s/6s Sanctuary)
// ============================================================================
function Scene02Breathe({ elapsed }) {
  // Step 0: Select (0..1.95s) -> Step 1: Live 4s Inhale / 6s Exhale (1.95..7.55s) -> Step 2: Complete Keepsake (7.55..10.4s)
  const step = elapsed < 1.95 ? 0 : elapsed < 7.55 ? 1 : 2;
  const pressStart = elapsed > 1.60 && elapsed < 1.92;
  const bTime = Math.max(0, elapsed - 1.95);
  // 0..2.4s = 4s inhale compressed smoothly, 2.4..5.6s = 6s exhale settling
  const isExhale = bTime >= 2.35;
  const breathAmt = !isExhale
    ? Math.sin((Math.min(1, bTime / 2.35) * Math.PI) / 2)
    : Math.cos((Math.min(1, (bTime - 2.35) / 3.2) * Math.PI) / 2);
  const converge = Math.min(1, bTime / 5.2);
  const myBpm = Math.round(65 - 4 * converge);
  const partnerBpm = Math.round(67 - 4 * converge);

  return i.jsxs("div", {
    className: "sp-stage bronze-sanctuary",
    children: [
      i.jsx(PhoneChrome, { clock: "23:10", islandActive: step === 1 }),

      // Layer A: Rhythm Selection
      i.jsxs("div", {
        className: "sp-screen" + (step === 0 ? " is-active" : " is-pushed-left"),
        children: [
          i.jsxs("div", {
            className: "sp-nav-row",
            children: [
              i.jsx("span", { className: "sp-back-cir", children: "‹" }),
              i.jsx("strong", { className: "sp-nav-title", children: T("함께 호흡", "Breathe") }),
              i.jsx("span", { style: { width: 32 } })
            ]
          }),
          i.jsxs("div", {
            className: "sp-breathe-preview-orbs",
            children: [
              i.jsx("span", { className: "sp-orb warm" }),
              i.jsx("span", { className: "sp-orb cool" })
            ]
          }),
          i.jsxs("div", {
            className: "sp-breathe-mode-meta",
            children: [
              i.jsx("h4", { children: T("클래식", "Classic") }),
              i.jsx("strong", { children: T("5분 · 들숨 4초 · 날숨 6초", "5 min · 4s Inhale · 6s Exhale") }),
              i.jsx("p", { children: T("두 빛이 가까워졌다가, 천천히 고요해져요.", "Two lights draw close and gently settle.") }),
              i.jsxs("div", {
                className: "sp-dots-row",
                children: [i.jsx("i", { className: "on" }), i.jsx("i", {}), i.jsx("i", {})]
              })
            ]
          }),
          i.jsx("div", {
            className: "sp-cta-bottom",
            children: i.jsx("div", {
              className: "sp-primary-pill" + (pressStart ? " is-pressed" : ""),
              children: T("이 리듬으로 함께 시작", "Begin Together")
            })
          })
        ]
      }),

      // Layer B: Live Dual Orb + Converging Cardiac Waveforms
      i.jsxs("div", {
        className: "sp-screen" + (step === 1 ? " is-active" : step < 1 ? " is-off-right" : " is-pushed-left"),
        children: [
          i.jsxs("div", {
            className: "sp-nav-row",
            children: [
              i.jsx("span", { className: "sp-back-cir", children: "‹" }),
              i.jsx("strong", { className: "sp-nav-title", children: T("함께 호흡", "Breathe") }),
              i.jsx("span", { className: "sp-timer-txt", children: isExhale ? "04:56" : "04:59" })
            ]
          }),
          i.jsxs("div", {
            className: "sp-dual-bpm-header",
            children: [
              i.jsxs("div", {
                className: "sp-dbh-col",
                children: [
                  i.jsx(PartnerRingAvatar, { tone: "rosegold", label: "수" }),
                  i.jsx("small", { children: T("수현", "Suhyun") }),
                  i.jsx("strong", { children: myBpm }),
                  i.jsx("em", { children: "bpm" })
                ]
              }),
              i.jsx("span", { className: "sp-dbh-sep", children: "·" }),
              i.jsxs("div", {
                className: "sp-dbh-col",
                children: [
                  i.jsx(PartnerRingAvatar, { tone: "silver", label: "지" }),
                  i.jsx("small", { children: T("지우", "Jiwoo") }),
                  i.jsx("strong", { children: partnerBpm }),
                  i.jsx("em", { children: "bpm" })
                ]
              })
            ]
          }),
          i.jsxs("div", {
            className: "sp-live-aura-stage",
            children: [
              i.jsx("div", {
                className: "sp-live-orb left",
                style: {
                  transform: `translate3d(${(1 - breathAmt) * -14}px, 0, 0) scale(${0.82 + 0.34 * breathAmt})`,
                  opacity: 0.42 + 0.32 * breathAmt
                }
              }),
              i.jsx("div", {
                className: "sp-live-orb right",
                style: {
                  transform: `translate3d(${(1 - breathAmt) * 14}px, 0, 0) scale(${0.82 + 0.34 * breathAmt})`,
                  opacity: 0.38 + 0.30 * breathAmt
                }
              }),
              step === 1 && i.jsx(LivePpgCanvas, { mode: "dual", converge, height: 92 })
            ]
          }),
          i.jsxs("div", {
            className: "sp-breath-guide",
            children: [
              i.jsx("p", {
                children: isExhale
                  ? T("길고 천천히 내쉬어요 · 6초", "Exhale slowly · 6s")
                  : T("편안하게 들이쉬어요 · 4초", "Inhale gently · 4s")
              }),
              i.jsx("div", {
                className: "sp-breath-bar",
                children: i.jsx("span", { style: { width: `${20 + breathAmt * 80}%` } })
              })
            ]
          }),
          i.jsx("div", {
            className: "sp-cta-bottom",
            children: i.jsx("div", { className: "sp-dark-pill", children: T("마치기", "End Session") })
          })
        ]
      }),

      // Layer C: Settled Breath Keepsake Card
      i.jsxs("div", {
        className: "sp-screen" + (step === 2 ? " is-active" : " is-off-right"),
        children: [
          i.jsxs("div", {
            className: "sp-nav-row",
            children: [
              i.jsx("span", { className: "sp-back-cir", children: "‹" }),
              i.jsx("strong", { className: "sp-nav-title", children: T("함께한 숨", "Shared Breath") }),
              i.jsx("span", { className: "sp-pill-ghost", children: T("전체 기록", "Archive") })
            ]
          }),
          i.jsxs("div", {
            className: "sp-recap-head",
            children: [
              i.jsx("h4", { children: T("잘 쉬었어요", "Well rested") }),
              i.jsx("p", { children: T("잠깐이지만, 같은 숨으로 하루를 닫았어요.", "Five quiet minutes shared before sleep.") })
            ]
          }),
          i.jsxs("div", {
            className: "sp-keepsake-card warm",
            children: [
              i.jsxs("div", {
                className: "sp-kc-top",
                children: [
                  i.jsx("img", { src: `${Fe}sai-app-icon.svg?v=${ASSET_VER}`, alt: "", width: 20, height: 20 }),
                  i.jsx("span", { children: T("클래식 · 2026. 12", "Classic · 2026. 12") })
                ]
              }),
              i.jsxs("svg", {
                viewBox: "0 0 240 64",
                className: "sp-kc-waves",
                children: [
                  i.jsx("path", { d: "M12 28 C52 18, 92 36, 132 26 C172 16, 204 32, 228 25", fill: "none", stroke: "#CED8E4", strokeWidth: "1.8" }),
                  i.jsx("path", { d: "M12 38 C52 28, 92 46, 132 36 C172 26, 204 40, 228 33", fill: "none", stroke: "#EED6BA", strokeWidth: "2.0" }),
                  i.jsx("circle", { cx: 228, cy: 25, r: 3, fill: "#CED8E4" }),
                  i.jsx("circle", { cx: 228, cy: 33, r: 3, fill: "#EED6BA" })
                ]
              }),
              i.jsxs("div", {
                className: "sp-kc-bottom",
                children: [
                  i.jsxs("div", {
                    children: [i.jsx("small", { children: T("함께한 시간", "Duration") }), i.jsx("strong", { children: T("5분 00초", "5m 00s") })]
                  }),
                  i.jsxs("div", {
                    className: "right",
                    children: [i.jsx("small", { children: T("평균 심박수", "Avg BPM") }), i.jsx("strong", { children: "61 · 63 bpm" })]
                  })
                ]
              })
            ]
          }),
          i.jsx("div", {
            className: "sp-cta-bottom",
            children: i.jsx("div", { className: "sp-primary-pill", children: T("우리 홈으로 돌아가기", "Back to Us Home") })
          })
        ]
      }),

      i.jsx("div", { className: "sp-home-indicator" })
    ]
  });
}

// ============================================================================
// CHAPTER 03 · 우리 홈 (Us Home — Real Spring Toggle Switches + Inertial Scroll)
// ============================================================================
function Scene03UsHome({ elapsed }) {
  const step = elapsed < 3.15 ? 0 : 1;
  const swSteps = elapsed >= 0.85;
  const swPulse = elapsed >= 1.55;
  const countOn = 1 + (swSteps ? 1 : 0) + (swPulse ? 1 : 0);
  const pressSave = elapsed > 2.65 && elapsed < 3.05;

  // Smooth inertial scroll on Us Home between 4.7s and 8.6s
  let scrollY = 0;
  if (elapsed > 4.7 && elapsed < 6.4) {
    const u = Math.min(1, (elapsed - 4.7) / 1.4);
    const ease = 1 - Math.pow(1 - u, 3);
    scrollY = -112 * ease;
  } else if (elapsed >= 6.4 && elapsed < 8.0) {
    scrollY = -112;
  } else if (elapsed >= 8.0) {
    const u = Math.min(1, (elapsed - 8.0) / 1.2);
    const ease = 1 - Math.pow(1 - u, 3);
    scrollY = -112 * (1 - ease);
  }

  return i.jsxs("div", {
    className: "sp-stage slate-dawn",
    children: [
      i.jsx(PhoneChrome, { clock: step === 0 ? "07:20" : "07:22" }),

      // Layer A: Per-Metric Selective Sharing Switches (Real Spring Thumbs!)
      i.jsxs("div", {
        className: "sp-screen" + (step === 0 ? " is-active" : " is-pushed-left"),
        children: [
          i.jsxs("div", {
            className: "sp-home-top",
            children: [
              i.jsx("span", { className: "sp-date-chip", children: T("‹  오늘  ›", "‹  Today  ›") }),
              i.jsx("span", { className: "sp-pill-ghost", children: T("공유 설정", "Privacy") })
            ]
          }),
          i.jsxs("div", {
            className: "sp-home-greeting",
            children: [
              i.jsx("h4", { children: T("공유할 기록을 골라요", "Choose what to share") }),
              i.jsx("p", { children: T("내가 켠 항목만 지우님에게 열려요", "Only active toggles open to your partner") })
            ]
          }),
          i.jsx("div", {
            className: "sp-toggle-stack",
            children: [
              [T("수면", "Sleep"), T("지난밤 수면 깊이와 기상 시각", "Overnight rest & wake time"), true],
              [T("걸음", "Steps"), T("오늘 걸음 수와 활동 리듬", "Daily steps & movement"), swSteps],
              [T("심박", "Pulse"), T("최근 심박 흐름과 평균 bpm", "Live pulse trend & average"), swPulse]
            ].map(([title, desc, isOn], idx) =>
              i.jsxs(
                "div",
                {
                  className: "sp-toggle-card",
                  children: [
                    i.jsxs("div", {
                      children: [i.jsx("strong", { children: title }), i.jsx("span", { children: desc })]
                    }),
                    i.jsx("div", {
                      className: "sp-ios-switch" + (isOn ? " on" : ""),
                      children: i.jsx("i", { className: "sp-switch-thumb" })
                    })
                  ]
                },
                idx
              )
            )
          }),
          i.jsx("div", {
            className: "sp-cta-bottom above-dock",
            children: i.jsx("div", {
              className: "sp-primary-pill" + (pressSave ? " is-pressed" : ""),
              children: T(`선택 저장 (${countOn})`, `Save Choices (${countOn})`)
            })
          }),
          i.jsx(BottomDock, { activeTab: "us" })
        ]
      }),

      // Layer B: Us Home Dashboard with Pinned Header/Dock & Inertial Scroll
      i.jsxs("div", {
        className: "sp-screen sp-scroll-host" + (step === 1 ? " is-active" : " is-off-right"),
        children: [
          i.jsxs("div", {
            className: "sp-home-top pinned",
            children: [
              i.jsx("span", { className: "sp-date-chip", children: T("‹  오늘  ›", "‹  Today  ›") }),
              i.jsxs("span", { className: "sp-ring-pill", children: ["84%", i.jsx("i", { className: "sp-mini-ring" })] })
            ]
          }),
          i.jsx("div", {
            className: "sp-scroll-viewport",
            children: i.jsxs("div", {
              className: "sp-scroll-track",
              style: { transform: `translate3d(0, ${scrollY}px, 0)` },
              children: [
                i.jsxs("div", {
                  className: "sp-home-greeting",
                  children: [
                    i.jsx("h4", { children: T("편안한 아침이에요", "A calm morning") }),
                    i.jsx("p", { children: T("간밤에 두 사람 모두 깊게 쉬었어요", "Both of you rested deeply overnight") })
                  ]
                }),
                i.jsxs("div", {
                  className: "sp-partner-strip",
                  children: [
                    i.jsxs("div", {
                      className: "sp-p-chip",
                      children: [i.jsx(PartnerRingAvatar, { tone: "rosegold", label: "수" }), i.jsx("span", { children: T("개운함", "Rested") })]
                    }),
                    i.jsxs("div", {
                      className: "sp-days-orb",
                      children: [i.jsx("small", { children: T("함께한 날", "Days") }), i.jsx("strong", { children: T("134일", "134") })]
                    }),
                    i.jsxs("div", {
                      className: "sp-p-chip right",
                      children: [i.jsx("span", { children: T("평온", "Calm") }), i.jsx(PartnerRingAvatar, { tone: "silver", label: "지" })]
                    })
                  ]
                }),
                i.jsxs("div", {
                  className: "sp-glass-card compact",
                  children: [
                    i.jsxs("div", {
                      className: "sp-card-hd",
                      children: [i.jsx("strong", { children: T("지난밤 수면 안부", "Overnight Rest") }), i.jsx("span", { children: "SpO2 · HRV" })]
                    }),
                    i.jsxs("div", {
                      className: "sp-sleep-duet",
                      children: [
                        i.jsxs("div", {
                          children: [
                            i.jsx("small", { children: T("● 나 · 07:05 기상", "● Me · 07:05") }),
                            i.jsx("strong", { children: T("7시간 25분", "7h 25m") }),
                            i.jsx("i", { className: "sp-bar warm", style: { width: "86%" } })
                          ]
                        }),
                        i.jsxs("div", {
                          children: [
                            i.jsx("small", { children: T("● 지우 · 07:18 기상", "● Jiwoo · 07:18") }),
                            i.jsx("strong", { children: T("6시간 50분", "6h 50m") }),
                            i.jsx("i", { className: "sp-bar cool", style: { width: "78%" } })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                i.jsxs("div", {
                  className: "sp-glass-card compact",
                  children: [
                    i.jsxs("div", {
                      className: "sp-card-hd",
                      children: [i.jsx("strong", { children: T("아침 안정시 심박", "Morning Resting BPM") }), i.jsx("span", { children: "06:30–07:20" })]
                    }),
                    i.jsxs("div", {
                      className: "sp-dual-stat-inline",
                      children: [
                        i.jsxs("span", { className: "warm", children: ["● ", T("나 ", "Me "), i.jsx("b", { children: "58" }), " bpm"] }),
                        i.jsxs("span", { className: "cool", children: ["● ", T("지우 ", "Jiwoo "), i.jsx("b", { children: "61" }), " bpm"] })
                      ]
                    })
                  ]
                }),
                i.jsxs("div", {
                  className: "sp-glass-card compact",
                  children: [
                    i.jsxs("div", {
                      className: "sp-card-hd",
                      children: [i.jsx("strong", { children: T("오늘 활동", "Daily Stride") }), i.jsx("span", { children: T("실시간 공유 중", "Shared") })]
                    }),
                    i.jsxs("div", {
                      className: "sp-sleep-duet",
                      children: [
                        i.jsxs("div", { children: [i.jsx("small", { children: T("나", "Me") }), i.jsx("strong", { children: T("6,240 걸음", "6,240") })] }),
                        i.jsxs("div", { children: [i.jsx("small", { children: T("지우", "Jiwoo") }), i.jsx("strong", { children: T("8,760 걸음", "8,760") })] })
                      ]
                    })
                  ]
                })
              ]
            })
          }),
          i.jsx(BottomDock, { activeTab: "us" })
        ]
      }),

      i.jsx("div", { className: "sp-home-indicator" })
    ]
  });
}

// ============================================================================
// CHAPTER 04 · 함께 데이트하기 (Together — Magnetic Docking · Live Route · Keepsake)
// ============================================================================
function Scene04Together({ elapsed }) {
  // Step 0: Magnetic Docking + Sheet (0..2.55s) -> Step 1: Live BPM <-> Route Map (2.55..7.55s) -> Step 2: Keepsake Share Card (7.55..10.4s)
  const step = elapsed < 2.55 ? 0 : elapsed < 7.55 ? 1 : 2;
  const docked = elapsed >= 0.65;
  const sheetOpen = elapsed >= 1.15;
  const pressStart = elapsed > 2.18 && elapsed < 2.50;
  const showRoute = elapsed >= 4.85;
  const pressFinish = elapsed > 7.15 && elapsed < 7.50;

  return i.jsxs("div", {
    className: "sp-stage obsidian-night",
    children: [
      i.jsx(PhoneChrome, { clock: "15:20", islandActive: step === 1 }),

      // Layer A: Magnetic Docking + Consent Spring Sheet
      i.jsxs("div", {
        className: "sp-screen" + (step === 0 ? " is-active" : " is-pushed-left"),
        children: [
          i.jsxs("div", {
            className: "sp-home-top",
            children: [
              i.jsx("span", { className: "sp-date-chip", children: T("‹  오늘  ›", "‹  Today  ›") }),
              i.jsxs("span", { className: "sp-ring-pill", children: ["78%", i.jsx("i", { className: "sp-mini-ring" })] })
            ]
          }),
          i.jsxs("div", {
            className: "sp-home-greeting",
            children: [
              i.jsx("h4", {
                children: docked ? T("지금은 함께 있어요", "Together right now") : T("오후의 하루가\n이어지고 있어요", "Afternoon in motion")
              }),
              i.jsx("p", {
                children: docked
                  ? T("나란히 걷는 시간과 맥박을 함께 남길 수 있어요", "Ready to record your walk and paired pulse")
                  : T("두 사람의 거리가 가까워지고 있어요", "Drawing close to each other")
              })
            ]
          }),
          i.jsxs("div", {
            className: "sp-docking-chips" + (docked ? " is-docked" : ""),
            children: [
              i.jsxs("div", {
                className: "sp-p-chip left",
                children: [i.jsx(PartnerRingAvatar, { tone: "rosegold", label: "수" }), i.jsx("span", { children: T("설렘", "Warm") })]
              }),
              i.jsxs("div", {
                className: "sp-days-orb glow",
                children: [i.jsx("small", { children: T("함께", "Pair") }), i.jsx("strong", { children: "♥" })]
              }),
              i.jsxs("div", {
                className: "sp-p-chip right",
                children: [i.jsx("span", { children: T("기분 좋음", "Bright") }), i.jsx(PartnerRingAvatar, { tone: "silver", label: "지" })]
              })
            ]
          }),
          i.jsxs("div", {
            className: "sp-bottom-sheet" + (sheetOpen ? " open" : ""),
            children: [
              i.jsx("span", { className: "sp-sheet-grabber" }),
              i.jsx("strong", { children: T("함께 데이트 기록을 시작할까요?", "Start recording your walk together?") }),
              i.jsx("p", { children: T("이동 경로와 걸음, 두 사람의 실시간 심박이 달력에 남습니다.", "Saves your shared path, steps, and paired pulse.") }),
              i.jsx("div", {
                className: "sp-primary-pill" + (pressStart ? " is-pressed" : ""),
                children: T("함께 기록 시작하기", "Start Together")
              })
            ]
          })
        ]
      }),

      // Layer B: Live Dual BPM <-> Seongsu Route Vector Map
      i.jsxs("div", {
        className: "sp-screen" + (step === 1 ? " is-active" : step < 1 ? " is-off-right" : " is-pushed-left"),
        children: [
          i.jsxs("div", {
            className: "sp-home-top",
            children: [
              i.jsxs("span", { className: "sp-live-status-pill compact", children: [i.jsx("i", { className: "sp-rec-dot" }), "01:20:00"] }),
              i.jsx("span", { className: "sp-pill-ghost", children: T("잠시 멈춤", "Pause") })
            ]
          }),

          !showRoute
            ? i.jsxs("div", {
                className: "sp-together-bpm-view",
                children: [
                  i.jsxs("div", {
                    className: "sp-dual-bpm-header large",
                    children: [
                      i.jsxs("div", {
                        className: "sp-dbh-col",
                        children: [
                          i.jsx(PartnerRingAvatar, { tone: "rosegold", label: "수" }),
                          i.jsx("small", { children: T("♥ 수현 · 나", "♥ Suhyun") }),
                          i.jsx("strong", { children: "74" }),
                          i.jsx("em", { children: T("실시간 bpm", "Live bpm") })
                        ]
                      }),
                      i.jsx("span", { className: "sp-dbh-sep", children: "·" }),
                      i.jsxs("div", {
                        className: "sp-dbh-col",
                        children: [
                          i.jsx(PartnerRingAvatar, { tone: "silver", label: "지" }),
                          i.jsx("small", { children: T("♥ 지우 · 함께", "♥ Jiwoo") }),
                          i.jsx("strong", { children: "78" }),
                          i.jsx("em", { children: T("실시간 bpm", "Live bpm") })
                        ]
                      })
                    ]
                  }),
                  step === 1 && i.jsx(LivePpgCanvas, { mode: "dual", converge: 0.72, height: 84 })
                ]
              })
            : i.jsxs("div", {
                className: "sp-together-map-view",
                children: [
                  i.jsxs("div", {
                    className: "sp-map-hud-pill",
                    children: [
                      i.jsxs("span", { children: [T("수현 ", "Me "), i.jsx("b", { children: "74" }), " bpm"] }),
                      i.jsx("i", { children: "·" }),
                      i.jsxs("span", { children: [T("지우 ", "Jiwoo "), i.jsx("b", { children: "78" }), " bpm"] })
                    ]
                  }),
                  i.jsxs("svg", {
                    viewBox: "0 0 260 175",
                    className: "sp-vector-map",
                    children: [
                      // Minimalist architectural dark block grid
                      i.jsx("path", { d: "M0 36 L260 18 M0 96 L260 76 M0 152 L260 134 M54 0 L32 175 M138 0 L114 175 M218 0 L194 175", stroke: "rgba(255,255,255,0.05)", strokeWidth: "1" }),
                      i.jsx("rect", { x: 46, y: 42, width: 64, height: 34, rx: 6, fill: "rgba(255,255,255,0.03)" }),
                      i.jsx("rect", { x: 136, y: 86, width: 62, height: 36, rx: 6, fill: "rgba(255,255,255,0.03)" }),
                      // Radar heading cone
                      i.jsx("path", { d: "M154 62 L176 26 A34 34 0 0 1 196 48 Z", fill: "rgba(238,214,186,0.14)" }),
                      // Walked golden route line
                      i.jsx("path", {
                        d: "M42 152 C74 132, 92 108, 118 96 C136 88, 144 74, 154 62",
                        fill: "none",
                        stroke: "#EED6BA",
                        strokeWidth: "3.2",
                        strokeLinecap: "round"
                      }),
                      i.jsx("circle", { cx: 42, cy: 152, r: 4, fill: "#121316", stroke: "#EED6BA", strokeWidth: "2" }),
                      i.jsx("circle", { cx: 154, cy: 62, r: 9, fill: "rgba(238,214,186,0.25)" }),
                      i.jsx("circle", { cx: 154, cy: 62, r: 4.8, fill: "#FAF6EF" })
                    ]
                  })
                ]
              }),

          // Sliding Segmented Control (`심박` | `경로`)
          i.jsxs("div", {
            className: "sp-seg-control",
            children: [
              i.jsx("span", { className: "sp-seg-thumb" + (showRoute ? " right" : "") }),
              i.jsx("em", { className: !showRoute ? "on" : "", children: T("심박", "Pulse") }),
              i.jsx("em", { className: showRoute ? "on" : "", children: T("경로", "Route") })
            ]
          }),

          i.jsxs("div", {
            className: "sp-metrics-trio",
            children: [
              i.jsxs("div", { children: [i.jsx("small", { children: T("이동 거리", "Distance") }), i.jsx("strong", { children: "0.90 km" })] }),
              i.jsxs("div", { children: [i.jsx("small", { children: T("함께 걸음", "Steps") }), i.jsx("strong", { children: "3,420" })] }),
              i.jsxs("div", { children: [i.jsx("small", { children: T("평균 심박", "Avg BPM") }), i.jsx("strong", { children: "75 bpm" })] })
            ]
          }),

          i.jsx("div", {
            className: "sp-cta-bottom",
            children: i.jsx("div", {
              className: "sp-dark-pill" + (pressFinish ? " is-pressed" : ""),
              children: T("만남 마치기", "Finish Walk")
            })
          })
        ]
      }),

      // Layer C: Keepsake Route Share Card
      i.jsxs("div", {
        className: "sp-screen" + (step === 2 ? " is-active" : " is-off-right"),
        children: [
          i.jsxs("div", {
            className: "sp-nav-row",
            children: [
              i.jsx("span", { className: "sp-back-cir", children: "‹" }),
              i.jsx("strong", { className: "sp-nav-title", children: T("공유 카드 남기기", "Keepsake Card") }),
              i.jsx("span", { style: { width: 28 } })
            ]
          }),
          i.jsxs("div", {
            className: "sp-keepsake-card dark-slate",
            children: [
              i.jsxs("div", {
                className: "sp-kc-top",
                children: [i.jsx("strong", { className: "sp-kc-brand", children: "SAI" }), i.jsx("span", { children: "2026. 12 · SEONGSU" })]
              }),
              i.jsxs("svg", {
                viewBox: "0 0 240 94",
                className: "sp-kc-route-svg",
                children: [
                  i.jsx("path", {
                    d: "M44 72 C76 38, 102 36, 132 50 C158 62, 180 38, 198 22",
                    fill: "none",
                    stroke: "#F7F3EC",
                    strokeWidth: "2.6",
                    strokeLinecap: "round"
                  }),
                  i.jsx("circle", { cx: 44, cy: 72, r: 4.2, fill: "#14161B", stroke: "#F7F3EC", strokeWidth: "2.2" }),
                  i.jsx("circle", { cx: 198, cy: 22, r: 4.5, fill: "#F7F3EC" })
                ]
              }),
              i.jsxs("div", {
                className: "sp-kc-bottom",
                children: [
                  i.jsxs("div", {
                    children: [
                      i.jsx("small", { children: T("함께한 시간 · 15:00–17:40", "Shared Time") }),
                      i.jsx("strong", { children: T("2시간 40분", "2h 40m") })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "right",
                    children: [
                      i.jsx("small", { children: T("서로의 평균 심박", "Paired Avg") }),
                      i.jsx("strong", { children: "68 · 74 bpm" })
                    ]
                  })
                ]
              })
            ]
          }),
          i.jsxs("div", {
            className: "sp-chip-group",
            children: [
              i.jsx("span", { className: "on", children: T("시간 · 서로의 심박", "Time & Pulse") }),
              i.jsx("span", { children: T("경로 라인 켜짐", "Route Line") }),
              i.jsx("span", { children: T("배경 사진 넣기", "Photo") })
            ]
          }),
          i.jsx("div", {
            className: "sp-cta-bottom",
            children: i.jsx("div", { className: "sp-primary-pill", children: T("달력에 저장하기", "Save to Calendar") })
          })
        ]
      }),

      i.jsx("div", { className: "sp-home-indicator" })
    ]
  });
}

// ============================================================================
// SAI APP Stage — Live 60fps Interactive iOS Engine + Seamless Chapter Handoff
// ============================================================================
function AppFeatureCards() {
  const features = getKeyFeatures();
  const [featIdx, setFeatIdx] = s.useState(0);
  const [userPinnedFeat, setUserPinnedFeat] = s.useState(false);
  const [isTransitioning, setIsTransitioning] = s.useState(false);
  const [elapsed, setElapsed] = s.useState(0);

  const currentFeat = features[featIdx] || features[0];
  const dur = currentFeat.durationSec || 10.2;
  const progress = Math.min(100, (elapsed / dur) * 100);

  const switchChapterCleanly = s.useCallback((nextIdx, pinned = false) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setFeatIdx(nextIdx);
      setElapsed(0);
      if (pinned) setUserPinnedFeat(true);
      setTimeout(() => setIsTransitioning(false), 70);
    }, 180);
  }, []);

  s.useEffect(() => {
    let raf = 0;
    let switched = false;
    const t0 = performance.now();

    const tick = (now) => {
      const sec = (now - t0) / 1000;
      if (sec >= dur) {
        if (!switched) {
          switched = true;
          if (!userPinnedFeat) {
            switchChapterCleanly((featIdx + 1) % features.length, false);
          } else {
            switchChapterCleanly(featIdx, true);
          }
        }
        return;
      }
      setElapsed(sec);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [featIdx, dur, userPinnedFeat, features.length, switchChapterCleanly]);

  return i.jsxs("div", {
    className: "maison-app-theater",
    children: [
      i.jsxs("div", {
        className: "maison-app-copy",
        children: [
          i.jsxs("div", {
            className: "maison-app-head",
            children: [
              i.jsx("img", {
                className: "sai-app-squircle-icon",
                src: `${Fe}sai-app-icon.svg?v=${ASSET_VER}`,
                alt: "SAI App",
                width: 44,
                height: 44
              }),
              i.jsx("span", { className: "maison-eyebrow bronze", children: "SAI APP" }),
              i.jsxs("h2", {
                className: "maison-h2 light-ink",
                children: [
                  T("멀리 있어도", "Even from afar,"),
                  i.jsx("br", {}),
                  T("이어지는 감각", "presence stays close")
                ]
              })
            ]
          }),

          i.jsx("div", {
            className: "maison-mobile-app-tabs",
            role: "tablist",
            "aria-label": T("앱 경험 선택", "Select ritual"),
            children: features.map((feat, idx) =>
              i.jsxs(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": featIdx === idx,
                  className: featIdx === idx ? "active" : "",
                  onClick: () => switchChapterCleanly(idx, true),
                  children: [
                    i.jsx("em", { children: feat.num }),
                    i.jsx("span", { children: feat.mobileTab })
                  ]
                },
                feat.num
              )
            )
          }),

          i.jsx("div", {
            className: "maison-app-index",
            role: "tablist",
            "aria-label": T("앱 기능 흐름", "App rituals"),
            children: features.map((feat, idx) => {
              const isActive = featIdx === idx;
              return i.jsxs(
                "div",
                {
                  className: "mai-row" + (isActive ? " is-active" : ""),
                  children: [
                    i.jsxs("button", {
                      type: "button",
                      role: "tab",
                      "aria-selected": isActive,
                      className: "mai-trigger",
                      onClick: () => switchChapterCleanly(idx, true),
                      children: [
                        i.jsx("span", { className: "mai-roman", children: feat.num }),
                        i.jsx("strong", { className: "mai-title", children: feat.cardTitle })
                      ]
                    }),
                    isActive &&
                      i.jsxs("div", {
                        className: "mai-detail",
                        children: [
                          i.jsx("p", { children: feat.lead }),
                          i.jsx("div", {
                            className: "mai-progress-track",
                            "aria-hidden": "true",
                            children: i.jsx("span", {
                              className: "mai-progress-bar",
                              style: { width: `${progress}%` }
                            })
                          })
                        ]
                      })
                  ]
                },
                feat.num
              );
            })
          })
        ]
      }),

      i.jsx("div", {
        className: "maison-app-device",
        children: i.jsx("div", {
          className: "maison-phone-bezel v22-hardware-bezel",
          children: i.jsxs("div", {
            className: "maison-phone-screen v22-live-viewport" + (isTransitioning ? " is-fading" : ""),
            children: [
              featIdx === 0 && i.jsx(Scene01Moment, { elapsed }),
              featIdx === 1 && i.jsx(Scene02Breathe, { elapsed }),
              featIdx === 2 && i.jsx(Scene03UsHome, { elapsed }),
              featIdx === 3 && i.jsx(Scene04Together, { elapsed })
            ]
          })
        })
      })
    ]
  });
}


const JOURNAL_CATEGORIES = [
  {
    "key": "all",
    "ko": "전체",
    "en": "All"
  },
  {
    "key": "talk",
    "ko": "마음과 대화",
    "en": "Heart & Talk"
  },
  {
    "key": "sleep",
    "ko": "잠과 컨디션",
    "en": "Sleep & Rest"
  },
  {
    "key": "date",
    "ko": "평일과 데이트",
    "en": "Weekdays & Dates"
  },
  {
    "key": "craft",
    "ko": "반지와 디자인",
    "en": "Ring & Craft"
  }
];

const JOURNAL_ARTICLES = [
  {
    "slug": "what-couples-really-want-when-arguing-about-texts",
    "num": "01",
    "category": "talk",
    "readMin": 7,
    "date": "2026. 12",
    "img": "maison-iso-01.webp",
    "heroCaptionKo": "비 내리는 광화문 저녁, 바삐 흐르는 우산 물결 사이로 잠시 걸음을 멈춘 한 사람과 20초의 실시간 심박.",
    "heroCaptionEn": "Rainy weekday dusk in central Seoul — pausing amid blurred umbrellas with twenty live seconds of pulse.",
    "featured": true,
    "titleKo": "연락 문제로 다투는 커플이 진짜 원하는 것",
    "titleEn": "What Couples Who Argue About Texting Really Want",
    "deckKo": "답장이 늦는 몇 시간보다 우리를 불안하게 만드는 건, 바쁜 하루 속에서 내가 잊힌 건 아닐까 하는 작은 마음입니다.",
    "deckEn": "Behind arguments over reply times lies a simpler wish — knowing we still rest in a corner of each other's day.",
    "quoteKo": "우리를 안심시키는 건 쉴 새 없이 울리는 메신저 알림이 아니라, 말없는 시간 속에서도 이어져 있다는 조용한 확신입니다.",
    "quoteEn": "What steadies the heart is rarely constant notifications, but the quiet certainty of staying connected in silence.",
    "sectionsKo": [
      {
        "heading": "사라지지 않는 숫자 ‘1’ 앞에서",
        "paras": [
          "연애 상담에서 빠지지 않고 등장하는 단골 주제가 있습니다. 바로 ‘연락 문제’입니다. 아침에 출근 잘했는지, 점심은 무엇을 먹었는지, 회의는 끝났는지 묻는 짧은 메시지 옆에 숫자 1이 몇 시간째 그대로 남아 있을 때 마음 한구석이 서늘해지는 경험은 누구에게나 익숙합니다. 머리로는 상대가 오늘 유독 바쁜 날이라는 걸 잘 알면서도, 막상 저녁이 되어 짧은 답장 하나가 도착하면 반가움보다 서운함이 먼저 고개를 듭니다.",
          "반대로 하루 종일 숨 가쁘게 일하고 나온 사람에게도 나름의 고충이 있습니다. 눈앞의 급한 일들을 겨우 쳐내고 지하철에 몸을 실었는데, 밀린 연락에 제대로 답하지 못했다는 미안함이 또 하나의 숙제처럼 느껴지기 때문입니다. 성의 없이 한두 글자만 보내자니 상대가 서운해할 것 같고, 길게 다정한 말을 적자니 당장 눈꺼풀이 무거워 휴대폰을 쥔 채 한숨부터 나오곤 합니다.",
          "흥미로운 점은 이렇게 연락 빈도로 다투는 두 사람 모두 서로를 덜 사랑해서가 아니라는 사실입니다. 한 사람은 연결을 확인하고 싶어서 메시지를 보내고, 다른 한 사람은 더 좋은 컨디션으로 다정하게 답하고 싶어서 답장을 미룹니다. 마음의 방향은 같은데, 텍스트라는 도구가 가진 한계 때문에 자꾸만 박자가 어긋나는 셈입니다."
        ],
        "figure": {
          "img": "maison-iso-31.webp",
          "caption": "비 내리는 을지로 석조 아케이드 아래, 흐르는 우산 행렬 옆에서 잠시 걸음을 멈추고 20초의 안부를 건네는 저녁."
        }
      },
      {
        "heading": "답장 속도가 아니라 ‘마음의 기척’이 필요한 이유",
        "paras": [
          "관계를 연구하는 심리학자들은 연인 사이의 안정감을 설명할 때 ‘정서적 응답성’이라는 표현을 씁니다. 조금 어렵게 들리지만 뜻은 아주 단순합니다. 내가 문을 두드렸을 때 저편에 내 사람이 깨어 있고, 나를 기억하고 있다는 느낌을 받을 수 있느냐는 것입니다. 즉 많은 연인이 진짜로 원하는 건 시시콜콜한 일과 보고서가 아니라, ‘바쁜 하루 한가운데서도 네 생각이 잠깐 났어’라는 작은 기척입니다.",
          "문제는 스마트폰 메신저가 원래 업무와 용건을 빠르게 처리하기 위해 만들어진 도구라는 데 있습니다. 질문이 오면 대답을 해야 하고, 말을 걸면 문장으로 마무리를 지어야 대화가 끝납니다. 그러다 보니 퇴근길에 노을이 예뻐서 문득 연인이 떠올랐다가도, ‘지금 카톡 보내면 또 길게 대화 이어가야 하는데 상대도 피곤하지 않을까’ 싶어 조용히 화면을 끄게 됩니다.",
          "사소한 망설임이 쌓이면 평일 닷새 동안 두 사람 사이에는 생각보다 긴 공백이 생깁니다. 주말에 만나 맛있는 저녁을 먹으며 밀린 이야기를 나누려 해도, 평일 내내 차곡차곡 쌓아 두었던 사소한 순간의 감정들은 이미 휘발된 뒤일 때가 많습니다."
        ],
        "figure": {
          "img": "maison-iso-61.webp",
          "caption": "정오 무렵 빌딩 선큰 가든, 위쪽 보행로의 분주한 흐름과 떨어져 햇살 드는 돌턱에서 잠시 숨을 돌리는 시간."
        }
      },
      {
        "heading": "답장 부담 없이 마음만 건네는 20초",
        "paras": [
          "사이가 ‘이 순간 보내기’를 만들며 가장 오래 고민한 지점도 바로 여기였습니다. 읽고 답장을 해야만 하는 메신저의 문법에서 벗어나, 손편지의 추신처럼 가볍고도 진실한 신호를 건넬 수는 없을까 하는 질문이었습니다. 거창한 문장을 지어낼 필요 없이 지금 걷고 있는 눈앞의 풍경과 짧은 한 줄, 그리고 내 손가락에서 실제로 뛰고 있는 20초 동안의 맥박을 그대로 실어 보내는 방식입니다.",
          "받는 사람 역시 즉시 답장을 적어야 한다는 부담을 느끼지 않습니다. 화면 위로 조용히 그려지는 연인의 심박 곡선을 보며 ‘아, 지금 퇴근하면서 내 생각을 했구나’ 하고 미소 지을 수 있으면 그걸로 충분하기 때문입니다. 숫자 1이 사라졌는지 확인하느라 화면을 몇 번이고 켜보는 밤 대신, 꼭 필요한 만큼의 온기만 주고받고 각자의 저녁을 편안히 보내는 것. 그것이 사이가 생각하는 가장 다정한 연락의 모습입니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "When an Unread Message Lingers All Afternoon",
        "paras": [
          "Among couples in their twenties and thirties, few disagreements surface more often than texting pace. A brief morning check-in sits unread through lunch and late afternoon; even when you know your partner is buried in meetings, a quiet pang of distance creeps in before evening arrives.",
          "On the other side of the screen sits someone equally worn out by the workday, staring at the phone on the subway ride home. Replying with two hurried words feels dismissive, yet composing a warm paragraph feels heavier than tired eyes can manage.",
          "Neither person cares any less. Both simply rely on chat apps built for rapid office tasks rather than effortless emotional presence."
        ],
        "figure": {
          "img": "maison-iso-31.webp",
          "caption": "Pausing beneath a rain-washed stone arcade while evening umbrellas blur past."
        }
      },
      {
        "heading": "Presence Matters More Than Punctual Replies",
        "paras": [
          "Relationship psychologists call the true need underneath these moments 'emotional responsiveness.' Put simply, it is the quiet reassurance that even in the middle of a crowded day, you crossed your partner's mind.",
          "Because text messaging demands back-and-forth replies, many fleeting impulses of affection go unsent out of fear of interrupting or starting a long thread.",
          "Across five busy weekdays, those swallowed moments quietly widen the space between two people living apart."
        ],
        "figure": {
          "img": "maison-iso-61.webp",
          "caption": "Sitting quietly in a sunlit sunken travertine garden below rushing midday walkways."
        }
      },
      {
        "heading": "Twenty Seconds Without Pressure to Reply",
        "paras": [
          "SAI's Send Moment was shaped around this exact pause. Instead of demanding a conversation, it lets you pair the view before you with a single line and twenty live seconds of your actual pulse.",
          "Your partner feels your thoughtfulness right away without the obligation to type back immediately — leaving only warmth, never weight."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "why-saying-im-tired-tonight-feels-so-hard",
    "num": "02",
    "category": "talk",
    "readMin": 6,
    "date": "2026. 12",
    "img": "maison-iso-02.webp",
    "heroCaptionKo": "차 불빛이 잔잔히 흐르는 늦은 저녁 골목길, 하루의 무게를 안고 천천히 집으로 걸어가는 발걸음.",
    "heroCaptionEn": "Late evening along a quiet Seoul lane — walking slowly home through warm doorway light after a long day.",
    "titleKo": "‘나 오늘 좀 지쳤어’라는 말을 꺼내기 어려운 이유",
    "titleEn": "Why It Is So Hard to Tell Your Partner ‘I’m Exhausted Tonight’",
    "deckKo": "사랑하는 사람에게 좋은 모습만 보이고 싶어서 삼킨 피로가, 때로는 두 사람 사이에 보이지 않는 벽을 만듭니다.",
    "deckEn": "Swallowing exhaustion to spare the person we love can quietly build an invisible wall between two hearts.",
    "quoteKo": "가장 가까운 사이에서 필요한 건 늘 밝은 얼굴이 아니라, 지친 날에는 지쳤다고 말하지 않아도 먼저 알아주는 눈길입니다.",
    "quoteEn": "True closeness asks not for constant cheer, but for someone who notices we are tired before we have to explain.",
    "sectionsKo": [
      {
        "heading": "연인 앞이라서 더 아끼게 되는 투정",
        "paras": [
          "유난히 일이 꼬이고 사람들에게 치인 날일수록, 연인에게 걸려 온 전화 앞에서 목소리 톤을 한 옥타브 높여 받게 될 때가 있습니다. ‘오늘 어땠어?’라는 다정한 질문에 ‘응, 그냥 비슷했어. 너는?’ 하고 대답하며 하루의 고단함을 조용히 뒤로 숨깁니다. 혹시 내 피곤한 기색이 상대의 기분까지 가라앉히지는 않을까, 만날 때마다 힘든 이야기만 꺼내는 사람처럼 보이지는 않을까 걱정되기 때문입니다.",
          "특히 각자의 직장과 일상을 치열하게 꾸려가는 한국의 젊은 커플들에게 이런 배려는 너무나 흔한 풍경입니다. 둘 다 바쁘고 피곤한 줄 뻔히 아니까, 내 몫의 피로쯤은 혼자 삭이는 편이 어른스러운 연애라고 믿는 것입니다. 하지만 그렇게 삼킨 말들이 며칠씩 쌓이면 이상한 일이 벌어집니다. 별것 아닌 약속 시간 변경이나 사소한 농담 하나에 갑자기 마음이 토라지고, 상대는 영문도 모른 채 당황하게 됩니다.",
          "심리학에서는 가까운 사이일수록 감정이 자연스럽게 옮겨가는 현상을 ‘정서적 전이’라고 부릅니다. 쉽게 말해, 말로 표현하지 않아도 내 몸에 쌓인 긴장과 피로는 목소리의 미세한 떨림이나 짧아진 호흡, 늦어지는 반응 속도를 통해 상대에게 고스란히 전달된다는 뜻입니다. 이유를 설명해 주지 않으면 상대는 그 차가운 공기를 ‘나한테 마음이 식었나’ 하고 오해하기 쉽습니다."
        ],
        "figure": {
          "img": "maison-iso-32.webp",
          "caption": "해 질 무렵 서울역 보행 경사로, 바쁘게 오가는 여행객들 사이로 묵묵히 걸어 올라가는 퇴근길."
        }
      },
      {
        "heading": "몸은 입보다 훨씬 정직하게 피로를 기록합니다",
        "paras": [
          "입으로는 습관처럼 괜찮다고 말해도 우리 몸의 심장 박동은 거짓말을 하지 못합니다. 하루 종일 긴장 상태로 에너지를 끌어다 쓴 날에는 집에 돌아와 소파에 누워 있어도 평소보다 기본 맥박이 조금 빠르게 뛰고, 심장이 박동 사이사이에 쉬어 가는 여유 간격도 눈에 띄게 줄어듭니다.",
          "전문 용어로는 이를 ‘심박변이도’라고 부르는데, 어렵게 생각할 것 없이 우리 몸의 배터리 잔량이나 마음의 여유 공간이라고 이해하면 쉽습니다. 몸에 여유가 있을 때는 숨을 들이쉬고 내쉬는 흐름에 맞춰 심장도 부드럽게 속도를 조절하지만, 스트레스와 피로가 한계에 다다르면 심장이 긴장한 채 일정하고 빡빡한 박자로만 뛰게 됩니다.",
          "만약 연인이 내가 굳이 구구절절 힘든 티를 내지 않아도 ‘오늘 하루 꽤 고단했구나’라는 걸 자연스럽게 알 수 있다면 어떨까요. 징징대는 사람이 될까 봐 눈치 볼 필요도 없고, 상대 역시 내 짧은 대답을 서운하게 오해할 일이 사라집니다."
        ],
        "figure": {
          "img": "maison-iso-62.webp",
          "caption": "노을빛 은행나무 가로수길, 바쁜 귀갓길 인파 사이를 팔짱을 끼고 천천히 걸어가는 두 사람의 온기."
        }
      },
      {
        "heading": "묻기 전에 먼저 건네는 따뜻한 배려",
        "paras": [
          "사이의 ‘우리 홈’이 점수를 매기거나 순위를 나누는 대신 두 사람의 컨디션 흐름을 차분한 문장으로 보여주는 이유가 여기에 있습니다. 오늘 연인의 회복 흐름이 평소보다 낮고 피로가 깊어 보인다면, 저녁 약속에서 무리하게 긴 대화를 이어가기보다 ‘오늘은 일찍 들어가서 푹 쉬자’고 먼저 말을 건넬 수 있습니다.",
          "직접 말로 꺼내야만 아는 위로보다, 말하지 못한 피로까지 조용히 헤아려 주는 배려는 관계를 훨씬 단단하게 만듭니다. 늘 완벽하고 에너지 넘치는 연인이 아니어도 괜찮다는 안도감 속에서 두 사람은 비로소 가장 편안한 내 편이 되어 줍니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Hiding a Heavy Day Behind a Bright Voice",
        "paras": [
          "After a draining day at work, many of us instinctively lift our voice when our partner calls. Answering 'How was today?' with a cheerful 'Pretty normal, how about yours?' feels like an act of consideration — a way to avoid burdening someone who is just as busy.",
          "Yet unspoken fatigue rarely disappears. When we hide exhaustion day after day, minor changes in plans or casual jokes suddenly sting, leaving our partner confused by the chill in the air.",
          "Psychologists note that tension transfers through tone and silence anyway; without context, exhaustion is easily misread as distance."
        ],
        "figure": {
          "img": "maison-iso-32.webp",
          "caption": "Ascending a sunlit station ramp at dusk amid streams of hurrying travelers."
        }
      },
      {
        "heading": "How the Heart Speaks When Words Hold Back",
        "paras": [
          "Even when we say we are fine, our pulse tells an honest story. On days of heavy stress, resting heart rate stays elevated and heart rate variability — the natural, flexible pause between heartbeats that reflects our body's reserve of calm — narrows noticeably.",
          "Think of that beat-to-beat flexibility as breathing room inside the nervous system. When reserves run low, the heart beats in a tighter, stiffer rhythm.",
          "When partners can quietly sense that shift without forcing a confession, misunderstandings melt into care."
        ],
        "figure": {
          "img": "maison-iso-62.webp",
          "caption": "Walking arm in arm down a golden-hour avenue while commuters blur past."
        }
      },
      {
        "heading": "Kindness Offered Before You Have to Ask",
        "paras": [
          "Us Home translates daily rhythms into gentle context rather than competitive scores, making it easy to say 'Let's rest early tonight' before your partner even has to ask.",
          "Being understood on tired days without having to perform brightness is one of the quietest luxuries of love."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "twenty-seconds-on-a-weekday-evening",
    "num": "03",
    "category": "talk",
    "readMin": 7,
    "date": "2026. 12",
    "img": "maison-iso-03.webp",
    "heroCaptionKo": "노을 진 화요일 퇴근길 육교 위, 스쳐 가는 발걸음 사이에서 잠시 난간에 멈춰 건네는 20초의 맥박.",
    "heroCaptionEn": "Tuesday sunset on an elevated Seoul walkway — twenty quiet seconds shared while commuters stream past.",
    "titleKo": "기념일 레스토랑보다 오래 남는 평일 저녁의 20초",
    "titleEn": "Twenty Seconds on a Tuesday Outlasts Any Anniversary Dinner",
    "deckKo": "100일과 1주년의 특별한 이벤트보다 두 사람을 오래 지켜 주는 건, 아무 날도 아닌 평일에 건네는 작은 관심입니다.",
    "deckEn": "Lasting intimacy relies far less on rare milestones than on tiny everyday moments of turning toward one another.",
    "quoteKo": "오래가는 연인들의 비밀은 거창한 날의 완벽함이 아니라, 스쳐 지나가는 평일 저녁에 서로를 떠올리는 다정한 습관에 있습니다.",
    "quoteEn": "Enduring couples are defined not by grand occasions, but by how gently they remember each other on ordinary evenings.",
    "sectionsKo": [
      {
        "heading": "특별한 날의 노력만으로는 채워지지 않는 틈",
        "paras": [
          "기념일을 앞둔 몇 주 전부터 전망 좋은 레스토랑을 예약하고, 상대가 지나가듯 말했던 선물을 준비하는 설렘은 연애의 아름다운 즐거움 중 하나입니다. 하지만 1년 365일 가운데 그런 특별한 날은 손에 꼽을 만큼 적습니다. 나머지 350여 일은 늦잠 자고 허둥지둥 출근하는 아침, 비 오는 수요일의 만원 버스, 혼자 편의점 앞을 지나며 집으로 걸어가는 평범한 저녁들로 채워집니다.",
          "연애가 길어질수록 많은 커플이 ‘예전만큼 설레지 않는다’고 고민하지만, 사실 설렘이 줄어든 진짜 이유는 거창한 이벤트가 부족해서가 아닙니다. 연애 초반에는 길가에 핀 꽃이나 웃긴 간판만 봐도 바로 찍어 보내던 사소한 마음의 주고받음이, 시간이 흐르며 ‘바쁘겠지’, ‘이따 주말에 만나서 얘기하지 뭐’ 하는 생략으로 바뀌었기 때문입니다.",
          "사소한 생략이 반복되면 두 사람은 같은 시간을 살아가면서도 점점 서로의 일상 바깥에 머물게 됩니다. 한 달에 한 번 근사한 저녁 식사를 함께하더라도, 그사이를 메우는 평일의 조각들이 비어 있으면 관계는 쉽게 건조해지곤 합니다."
        ],
        "figure": {
          "img": "maison-iso-33.webp",
          "caption": "어스름이 내려앉은 한남동 화강암 계단, 스쳐 가는 차량 불빛 너머로 나란히 걸어 내려오며 나누는 평일 저녁의 대화."
        }
      },
      {
        "heading": "일상 속 ‘작은 신호’가 만드는 관계의 내구력",
        "paras": [
          "미국의 심리학자 존 가트맨 박사는 수십 년 동안 수많은 커플의 일상 대화를 관찰하며 흥미로운 사실을 발견했습니다. 오랜 세월이 지나도 여전히 다정하고 단단한 커플들은 특별한 화해 기술이나 화려한 취미를 가진 사람들이 아니었습니다. 대신 그들은 일상 속에서 상대가 건네는 아주 사소한 관심 표현, 예컨대 ‘오늘 하늘 진짜 맑다’ 같은 짧은 말에 귀 기울이고 따뜻하게 반응하는 비율이 압도적으로 높았습니다.",
          "연구진은 이런 사소한 손짓을 ‘연결을 향한 작은 신호’라고 불렀습니다. 별뜻 없어 보이는 한마디 같지만, 그 안에는 ‘내가 지금 보는 이 좋은 풍경을 너와 나누고 싶어’라는 마음이 담겨 있기 때문입니다. 이 작은 신호들이 오고 갈 때마다 두 사람의 마음 계좌에는 조금씩 깊은 신뢰가 쌓입니다.",
          "어렵거나 거창할 필요가 전혀 없습니다. 오히려 너무 길고 진지한 표현보다, 일상 중간에 툭 건네는 20초짜리 가벼운 신호가 매일 반복될 때 관계의 근육은 가장 튼튼하게 자라납니다."
        ],
        "figure": {
          "img": "maison-iso-63.webp",
          "caption": "어스름 내린 현무암 포티코 앞, 떠나가는 차 불빛 뒤로 나란히 서서 평범한 저녁을 함께 맞이하는 순간."
        }
      },
      {
        "heading": "아무 날도 아닌 오늘을 기록하는 법",
        "paras": [
          "사이가 기록하고 싶은 시간 역시 달력에 빨간 동그라미가 쳐진 기념일만이 아닙니다. 유독 노을이 붉게 물든 화요일 퇴근길, 문득 연인의 얼굴이 떠올라 걸음을 멈춘 20초의 순간을 그날의 심박 파형과 함께 달력에 남겨 두는 일입니다.",
          "몇 달이 지나 두 사람의 공유 달력을 천천히 넘겨볼 때, 우리의 마음을 가장 뭉클하게 만드는 건 비싼 와인을 마셨던 날보다 ‘집 가는 길에 네 생각 나서’라고 적힌 평범한 수요일 저녁의 심박 기록 한 장일지도 모릅니다.",
          "오늘 퇴근길 지하철 계단을 올라오다 유독 바람이 선선하게 느껴진다면, 주말까지 아껴 두지 말고 지금 바로 짧은 순간 하나를 건네 보면 좋겠습니다. 잘 쓴 편지가 아니어도 괜찮습니다. 아무 날도 아닌 화요일 저녁에 도착한 그 20초의 기척 하나가, 두 사람의 이번 일주일을 가장 따뜻하게 지탱해 줄 테니까요."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "The Three Hundred Ordinary Days Between Milestones",
        "paras": [
          "Booking a quiet table weeks ahead for an anniversary is one of romance's sweetest rituals. Yet celebrations account for only a handful of days a year; the rest of love is lived on rainy Wednesdays and quiet walks home.",
          "When long-term couples feel a subtle drift, the cause is rarely a lack of grand gestures. More often, they have simply stopped sharing small passing sights they once sent without hesitation.",
          "Without those tiny threads across the week, even the finest weekend dinner can feel strangely distant."
        ],
        "figure": {
          "img": "maison-iso-33.webp",
          "caption": "Walking side by side down quiet granite steps at twilight."
        }
      },
      {
        "heading": "How Small Everyday Signals Build Trust",
        "paras": [
          "Decades of observational couple research by John Gottman showed that lasting partners thrive on small everyday 'bids for connection' — brief moments like pointing out a clear sky and receiving a warm response.",
          "Beneath those casual words sits a tender message: 'I saw something lovely and thought of you first.'",
          "Light, twenty-second moments repeated across ordinary weeks build far deeper resilience than rare dramatic displays."
        ],
        "figure": {
          "img": "maison-iso-63.webp",
          "caption": "Standing close together on a calm dark-stone portico at dusk."
        }
      },
      {
        "heading": "Keeping Ordinary Tuesdays on Your Shared Calendar",
        "paras": [
          "SAI preserves not just red-letter dates, but the quiet Tuesday dusk when you paused for twenty seconds to send your live pulse.",
          "Months later, those unremarkable evenings often become the memories you cherish most.",
          "If a cool evening breeze catches your attention on the walk from the station tonight, send that small moment right away rather than saving it for Saturday."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "when-a-tiny-change-in-tone-suddenly-hurts",
    "num": "04",
    "category": "talk",
    "readMin": 7,
    "date": "2026. 12",
    "img": "maison-iso-04.webp",
    "heroCaptionKo": "저녁 8시의 분주한 횡단보도 한가운데, 빠르게 스치는 인파 속에서 마주 서서 숨을 고르는 두 사람.",
    "heroCaptionEn": "An 8 PM Seoul crosswalk — two figures stand calmly facing each other while the evening rush blurs past.",
    "titleKo": "사소한 말투 하나에 서운해지는 날의 비밀",
    "titleEn": "The Secret Behind Days When a Tiny Shift in Tone Hurts",
    "deckKo": "평소라면 웃어넘겼을 농담이나 짧은 대답에 유독 마음이 다치는 날, 문제는 우리의 성격이 아니라 바닥난 마음의 체력일지 모릅니다.",
    "deckEn": "When a harmless remark stings, the culprit is rarely character — it is an exhausted mind running low on margin.",
    "quoteKo": "다정한 말투도 결국 몸과 마음의 체력에서 나옵니다. 서로의 여유가 바닥난 밤에는 결론을 내리기보다 숨을 먼저 골라야 합니다.",
    "quoteEn": "Tenderness runs on physical margin; on depleted nights, pause the verdict and rest first.",
    "sectionsKo": [
      {
        "heading": "어제는 괜찮았던 말이 오늘은 아픈 이유",
        "paras": [
          "연애를 하다 보면 스스로도 이해하기 어려운 순간을 마주합니다. 지난주에는 분명 웃으며 넘겼던 연인의 장난스러운 말투가 오늘은 유독 가시처럼 느껴지고, ‘응, 알겠어’라는 짧은 대답 하나에 온종일 기분이 가라앉는 날이 그렇습니다. 머릿속으로는 ‘내가 왜 이렇게 속이 좁아졌지’ 하고 자책하면서도, 서운한 감정은 쉽게 가라앉지 않아 결국 밤늦게 날 선 말을 꺼내게 됩니다.",
          "우리가 흔히 성격 차이나 애정의 문제로 돌리는 이런 다툼의 상당수는 사실 아주 현실적인 생리 현상에서 비롯됩니다. 우리 뇌에서 감정을 조절하고 상대의 입장을 헤아리는 앞부분(전두엽)은 하루 동안 쓸 수 있는 에너지가 정해져 있기 때문입니다.",
          "아침부터 까다로운 의사결정을 내리고, 상사나 고객의 눈치를 살피고, 시끄러운 출퇴근길을 견디느라 이 에너지를 모두 써버린 저녁에는 누구나 마음의 완충 장치가 얇아집니다. 심리학에서는 이를 ‘자아 고갈’, 쉽게 말해 마음의 근육이 방전된 상태라고 부릅니다."
        ],
        "figure": {
          "img": "maison-iso-34.webp",
          "caption": "아침 햇살이 비스듬히 스미는 서촌 돌골목, 호흡을 차분히 가다듬으며 하루를 시작하는 발걸음."
        }
      },
      {
        "heading": "밤 11시의 진지한 대화가 위험한 까닭",
        "paras": [
          "마음의 배터리가 방전된 상태에서 시작하는 밤 11시의 ‘우리 얘기 좀 해’는 그래서 위험합니다. 서로를 이해하고 배려할 에너지가 남아 있지 않다 보니, 평소라면 부드럽게 걸러냈을 단어들이 날것 그대로 튀어나오고 상대의 표정 역시 실제보다 훨씬 공격적으로 읽히기 때문입니다.",
          "오래 함께하며 지혜를 터득한 커플들에게는 공통된 약속이 하나 있습니다. 둘 중 한 사람이라도 몸이 유독 지쳐 있거나 밤이 너무 깊었을 때는, 관계에 대한 중요한 결론을 다음 날 아침 이후로 미룬다는 원칙입니다. 문제를 회피하는 것이 아니라, 서로를 다치게 하지 않을 최소한의 체력이 돌아올 때까지 대화를 아껴 두는 것입니다.",
          "신기하게도 그날 밤에는 당장 끝장을 보지 않으면 큰일 날 것 같던 서운함도, 푹 자고 일어나 따뜻한 아침 햇살 아래서 다시 돌아보면 절반 이상 부드러워져 있는 경우가 많습니다.",
          "특히 한국처럼 출퇴근 시간이 길고 하루 동안 주고받는 메신저 알림이 많은 환경에서는 저녁 8시만 넘어도 누구나 마음의 여유분이 바닥나기 쉽습니다. 내 의지가 약해서도, 상대를 덜 아껴서도 아닙니다. 그저 오늘 하루를 성실하게 버텨낸 두 사람의 뇌가 이제는 잠시 전원을 낮추어 달라고 조용히 신호를 보내고 있는 것입니다."
        ],
        "figure": {
          "img": "maison-iso-64.webp",
          "caption": "오전 7시 45분 한강 다리 보행로, 상쾌한 아침 햇살 속을 가벼운 발걸음으로 출근하는 평일 아침."
        }
      },
      {
        "heading": "말 대신 숨을 고르며 밤을 건너는 법",
        "paras": [
          "서운한 마음이 올라오는 밤일수록 길게 메시지를 치거나 날 선 질문을 던지기 전에, 잠시 휴대폰 자판에서 손을 떼고 내 호흡과 맥박이 얼마나 가빠져 있는지 들여다보는 여유가 필요합니다.",
          "사이가 밤 시간대의 경험으로 긴 채팅창 대신 ‘함께 호흡하기’를 제안하는 이유도 같습니다. 지친 밤에는 옳고 그름을 가리는 백 마디 말보다, 1분 동안 천천히 숨을 맞추며 서로의 긴장을 내려놓는 일이 두 사람을 훨씬 안전하게 지켜 주기 때문입니다.",
          "혹시 오늘 밤 유독 상대의 짧은 말투가 서운하게 걸린다면, 서운함을 따져 묻는 대신 따뜻한 물로 샤워를 하고 불을 조금 일찍 낮추어 보세요. 내일 아침 맑아진 눈으로 다시 마주했을 때에도 여전히 하고 싶은 말이 남아 있다면, 그때 차분한 목소리로 꺼내도 결코 늦지 않습니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Why Yesterday's Joke Feels Sharp Today",
        "paras": [
          "Every couple knows the bafflement of feeling wounded by a casual 'Got it' or playful tease that would have made them smile a week earlier.",
          "Often what looks like a relationship flaw is simply mental depletion. The part of the brain that regulates emotion and reads generous intent runs on finite daily fuel.",
          "After hours of decisions, commutes, and social friction, our emotional shock absorbers wear thin by late evening."
        ],
        "figure": {
          "img": "maison-iso-34.webp",
          "caption": "Morning light across a quiet stone lane as steady breathing sets the pace."
        }
      },
      {
        "heading": "Why Midnight Debates Rarely Heal",
        "paras": [
          "Starting a heavy relationship talk at 11 p.m. on empty reserves turns small misunderstandings into lasting bruises.",
          "Wise couples share a quiet rule: when either person is depleted late at night, serious conclusions wait until morning.",
          "After genuine sleep, half of what felt urgent at midnight softens in daylight."
        ],
        "figure": {
          "img": "maison-iso-64.webp",
          "caption": "Walking briskly across a sunlit river bridge in clear morning air."
        }
      },
      {
        "heading": "Breathing Across a Fragile Night",
        "paras": [
          "Before typing a sharp paragraph, noticing a racing pulse offers a gentle chance to pause.",
          "Sixty seconds of shared slow breathing protects two tired people far better than a late-night debate.",
          "If a brief reply stings tonight, try a warm shower and dimmed lights first — whatever still matters tomorrow morning can be spoken with a far gentler voice."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "why-the-closest-couples-do-not-share-everything",
    "num": "05",
    "category": "talk",
    "readMin": 7,
    "date": "2026. 11",
    "img": "maison-iso-05.webp",
    "heroCaptionKo": "오후의 햇살이 내려앉은 중정 테라스, 내가 허락한 기록만 열어 둔 채 혼자만의 독서에 잠긴 시간.",
    "heroCaptionEn": "Late afternoon in a sunlit courtyard — peaceful solitude protected by selective sharing.",
    "titleKo": "가까운 사이일수록 모든 것을 공유하지 않아야 하는 이유",
    "titleEn": "Why the Closest Couples Choose Not to Share Everything",
    "deckKo": "투명함이 곧 사랑의 증거라는 오해를 내려놓을 때, 연인 사이에는 감시 대신 자발적인 다정함이 자라납니다.",
    "deckEn": "Letting go of the myth that total exposure equals love makes room for voluntary tenderness.",
    "quoteKo": "내가 원할 때 문을 열 수 있고 원할 때 조용히 닫을 수 있다는 믿음이 있을 때, 우리는 가장 기꺼이 서로에게 다가갑니다.",
    "quoteEn": "We step closest to one another when we know we are always free to close the door and rest alone.",
    "sectionsKo": [
      {
        "heading": "모든 것을 보여줘야만 안심이 될까",
        "paras": [
          "실시간 위치를 공유하는 앱부터 서로의 일정표와 사진첩을 낱낱이 연동하는 서비스까지, 요즘 연인들을 위한 디지털 도구들은 하나같이 ‘더 투명하게, 더 남김없이 보여줄 것’을 권합니다. 처음에는 서로 숨기는 것이 없다는 믿음의 표현처럼 시작하지만, 시간이 지날수록 묘한 피로감을 호소하는 커플들이 적지 않습니다.",
          "친구를 만나거나 혼자 조용히 산책을 할 때도 ‘왜 거기에 멈춰 있었어?’, ‘어제 몇 시에 잤길래 기록이 이래?’ 같은 질문이 뒤따르기 시작하면, 다정한 관심이 어느새 해명해야 하는 숙제로 변질되기 때문입니다. 사랑해서 연결한 도구가 역설적이게도 두 사람 사이의 숨통을 조이는 셈입니다.",
          "아무리 깊이 사랑하는 연인이라 해도 두 사람은 서로 다른 속도와 생활 습관을 가진 독립된 개인입니다. 혼자 멍하니 음악을 듣고 싶은 밤도 있고, 아무에게도 컨디션을 들키지 않고 조용히 지나가고 싶은 날도 있게 마련입니다."
        ],
        "figure": {
          "img": "maison-iso-36.webp",
          "caption": "햇살 가득한 미술관 중정 긴 돌 벤치, 말없이 나란히 앉아 각자의 책을 읽어도 편안한 오후."
        }
      },
      {
        "heading": "자율성과 친밀감은 반대가 아니라 한 쌍입니다",
        "paras": [
          "심리학의 대표적인 연구 중 ‘자기결정이론’이라는 개념이 있습니다. 사람이 어떤 관계 안에서 진짜 행복을 느끼려면 두 가지 욕구가 동시에 채워져야 한다는 설명입니다. 하나는 사랑하는 사람과 깊이 연결되어 있다는 ‘친밀감’이고, 다른 하나는 내 삶과 선택을 내가 스스로 결정하고 있다는 ‘자율성’입니다.",
          "많은 사람이 친밀해지려면 개인의 영역을 포기해야 한다고 생각하지만, 실제 커플들을 조사해 보면 결과는 정반대였습니다. 상대가 내 사적인 공간과 선택권을 존중해 줄 때, 사람들은 오히려 방어심을 내려놓고 자신의 속마음과 일상을 훨씬 더 기꺼이 공유했습니다. 억지로 열려 있는 창문보다 내가 직접 손잡이를 돌려 여는 창문으로 더 따뜻한 바람이 들어오는 것과 같습니다.",
          "그래서 좋은 커플 서비스는 두 사람 사이의 벽을 무작정 허무는 도구가 아니라, 예의 바른 노크와 부드러운 커튼을 함께 마련해 주는 도구여야 합니다.",
          "오래 함께하면서도 늘 서로에게 산뜻한 호기심을 잃지 않는 커플들을 가까이서 살펴보면 이 균형을 참 잘 지킵니다. 함께할 때는 누구보다 다정하게 눈을 맞추지만, 각자 친구를 만나거나 혼자 취미에 몰두하는 시간에는 굳이 시시콜콜 확인하려 들지 않습니다. 역설적이게도 그 믿음직한 여백 덕분에 다시 만났을 때 나눌 새로운 이야기들이 마르지 않고 샘솟습니다."
        ],
        "figure": {
          "img": "maison-iso-75.webp",
          "caption": "오후의 도서관 석조 테라스, 아래쪽 거리의 소음과 떨어져 조용히 노트에 생각을 적는 혼자만의 오후."
        }
      },
      {
        "heading": "내가 건네고 싶은 만큼만 여는 스위치",
        "paras": [
          "사이가 처음 설계될 때부터 가장 중요한 원칙으로 삼은 것도 ‘선택적 공유’였습니다. 수면, 걸음, 심박 세 가지 기록 모두 처음부터 강제로 묶여 있지 않고, 내가 공유하고 싶은 항목만 직접 켜고 끌 수 있도록 분리되어 있습니다.",
          "혼자만의 차분한 휴식이 필요한 날에는 연인과의 연결을 끊지 않고도 잠시 공유만 쉬어 갈 수 있습니다. 모든 것을 24시간 들여다보지 않아도 괜찮다는 성숙한 여유, 그리고 내가 건네고 싶을 때 기쁜 마음으로 내어주는 기록이야말로 오래가는 연인들이 지키는 가장 품위 있는 거리입니다.",
          "사랑은 상대의 모든 시간을 내 손안에 쥐고 확인하는 일이 아니라, 보이지 않는 시간 동안에도 상대가 자기만의 리듬으로 잘 지내고 있을 것이라 기꺼이 믿어 주는 일에 가깝습니다. 문을 잠글 권리가 보장된 방에서만 가장 솔직한 초대가 시작됩니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "When Constant Transparency Turns Into Fatigue",
        "paras": [
          "Many modern couple apps equate closeness with total visibility — live GPS pins, minute-by-minute logs, and uninterrupted exposure. What starts as trust can quietly turn into an obligation to explain every quiet detour.",
          "Even deeply devoted partners remain two distinct individuals who sometimes need an unrecorded walk or an unexamined night alone.",
          "When care begins to feel like inspection, warmth naturally retreats."
        ],
        "figure": {
          "img": "maison-iso-36.webp",
          "caption": "Reading side by side on a sunlit stone bench in effortless quietude."
        }
      },
      {
        "heading": "Autonomy and Closeness Grow Together",
        "paras": [
          "In psychology, Self-Determination Theory shows that thriving relationships require both relatedness and personal autonomy at the same time.",
          "Couples who respect each other's private boundaries end up sharing far more willingly than couples bound by mandatory openness.",
          "A window opened by choice always lets in gentler air than a door taken off its hinges."
        ],
        "figure": {
          "img": "maison-iso-75.webp",
          "caption": "Writing quietly on an elevated stone terrace high above the moving street."
        }
      },
      {
        "heading": "Switches Opened Only by Choice",
        "paras": [
          "Every rhythm in SAI — sleep, steps, and pulse — has its own independent switch, along with a gentle pause whenever quiet space is needed.",
          "Sharing what you wish, out of affection rather than obligation, keeps love dignified and light.",
          "Love is never about holding every hour of your partner's day in plain view; the truest invitation always comes from a room whose door you are free to close."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "someone-whose-breathing-feels-calm-beside-you",
    "num": "06",
    "category": "talk",
    "readMin": 6,
    "date": "2026. 11",
    "img": "maison-iso-06.webp",
    "heroCaptionKo": "물가를 따라 산책객들이 흘러가는 늦은 오후, 돌 벤치에 나란히 앉아 같은 호흡으로 쉬어 가는 두 사람.",
    "heroCaptionEn": "Beside calm water in late afternoon — sitting side by side as two rhythms gently settle.",
    "titleKo": "말을 잘하는 사람보다 옆에서 호흡이 편안한 사람",
    "titleEn": "More Than Clever Words, Someone Whose Breath Feels Calm Beside You",
    "deckKo": "연애 초반의 화려한 대화보다 오래 남는 건, 나란히 앉아 침묵할 때 두 사람의 숨과 맥박이 조용히 닮아가는 감각입니다.",
    "deckEn": "After early sparks settle, love deepens when two people sit in silence and find their breathing quietly aligned.",
    "quoteKo": "내 사람이라는 확신은 심장이 터질 듯 뛰는 순간보다, 그 사람 곁에 가면 유독 내 숨이 깊고 편안해지는 순간에 찾아옵니다.",
    "quoteEn": "Certainty often arrives not when your heart races, but when your breathing grows noticeably deeper beside someone.",
    "sectionsKo": [
      {
        "heading": "침묵이 어색하지 않아지는 계절",
        "paras": [
          "누군가를 처음 알아가는 시기에는 대화의 공백을 메우려 애쓰게 됩니다. 어색한 정적이 흐를까 봐 미리 재미있는 주제를 준비해 가고, 상대의 말에 재치 있게 대답하느라 집으로 돌아오는 길이면 입가와 어깨가 뻐근해지기도 합니다. 그 시절의 설렘은 반짝이고 아름답지만, 동시에 꽤 많은 긴장을 동반합니다.",
          "그러다 계절이 한두 번 바뀌고 관계가 깊어지면 신기한 변화가 찾아옵니다. 카페 창가에 나란히 앉아 각자 창밖을 보거나, 차 안에서 음악만 틀어 둔 채 10여 분 동안 아무 말을 하지 않아도 전혀 불안하지 않은 순간입니다. ‘무슨 말이라도 해야 하나’ 싶던 긴장이 사라지고, 옆 사람의 숨소리가 마치 내 방의 익숙한 시계 소리처럼 편안하게 느껴집니다.",
          "흔히 많은 사람이 ‘이 사람과 있으면 참 편하다’고 표현하는 이 감각은 단순한 기분 탓이 아닙니다. 실제로 두 사람의 몸속에서 일어나는 아주 정교한 생리적 변화의 결과입니다."
        ],
        "figure": {
          "img": "maison-iso-37.webp",
          "caption": "저녁 불빛이 비치는 청계천 징검다리 앞, 흐르는 물결과 산책객들 사이에서 잠시 나란히 멈춰 선 시간."
        }
      },
      {
        "heading": "두 개의 시계추가 같은 속도로 흔들릴 때",
        "paras": [
          "미국 데이비스 캘리포니아 대학교 연구진이 실제 연인 커플들을 조용한 방에 마주 앉히고 아무 대화도 나누지 않게 한 뒤 호흡과 심장 박동을 측정한 실험이 있습니다. 놀랍게도 연인들은 말을 한마디도 섞지 않았는데도, 몇 분이 지나자 숨을 들이쉬고 내쉬는 주기와 심박의 오르내림이 마치 약속이나 한 것처럼 비슷한 물결을 그리기 시작했습니다. 연구진이 임의로 짝지어 앉힌 낯선 남녀 사이에서는 나타나지 않은 현상이었습니다.",
          "벽에 나란히 걸어 둔 두 개의 괘종시계가 미세한 진동을 주고받으며 결국 같은 박자로 움직이게 되는 것처럼, 깊이 신뢰하는 연인의 몸은 서로를 가장 안전한 기준점으로 삼아 리듬을 맞춥니다. 심리생리학에서는 이를 ‘생체 동조’, 풀어서 말하면 두 몸이 서로의 평온함을 닮아가는 현상이라고 부릅니다.",
          "그래서 진짜 좋은 관계는 내 심장을 늘 불안하게 요동치게 만드는 관계가 아니라, 세상의 소음 속에서 가빠졌던 내 호흡이 그 사람 옆에만 가면 스르르 제 속도를 되찾는 관계에 가깝습니다."
        ],
        "figure": {
          "img": "maison-iso-65.webp",
          "caption": "늦은 오후 담장으로 둘러싸인 석조 중정, 두 개의 의자에 나란히 앉아 길어진 빛을 바라보는 고요함."
        }
      },
      {
        "heading": "떨어져 있는 밤에도 서로의 기준점이 되어 주기",
        "paras": [
          "아쉬운 점은 결혼 전 각자의 집에서 지내는 커플들에게는 가장 피로가 깊은 평일 밤마다 이 편안한 공명이 비어 있다는 것입니다. 함께 있을 때처럼 옆 사람의 숨결을 바로 느낄 수 없기 때문입니다.",
          "사이 앱의 ‘함께 호흡하기’는 멀리 떨어져 있는 두 사람의 화면 위에 서로의 실시간 심박 흐름과 부드러운 호흡 빛을 함께 띄웁니다. 각자의 침대 맡에서 들숨 4초, 날숨 6초의 속도에 몸을 맡기다 보면, 비록 방은 떨어져 있어도 나란히 앉아 쉬던 오후의 그 편안한 박자가 다시 두 사람 사이에 조용히 찾아옵니다.",
          "화려한 말주변이나 매주 새로운 이벤트로 긴장을 늦추지 못하게 만드는 설렘은 계절이 바뀌면 조금씩 옅어지기 마련입니다. 하지만 그 사람 옆에 앉기만 해도 어깨에서 힘이 빠지고 숨이 고르게 깊어지는 감각은 해가 갈수록 더 단단한 위안이 되어 줍니다. 오늘 밤에도 각자의 자리에서 고른 숨을 나누며 하루를 편안히 내려놓으시기를 바랍니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "When Silence Stops Feeling Awkward",
        "paras": [
          "On early dates, we work hard to fill every quiet second with clever stories. It is thrilling, yet subtly exhausting.",
          "Months later, a gentler milestone arrives: sitting side by side in a café or car for ten quiet minutes without the slightest urge to force conversation.",
          "That feeling of 'I can finally exhale around this person' is more than a metaphor — it is a measurable shift inside the body."
        ],
        "figure": {
          "img": "maison-iso-37.webp",
          "caption": "Standing side by side at the water's edge while evening strollers drift past."
        }
      },
      {
        "heading": "Two Pendulums Finding One Tempo",
        "paras": [
          "Researchers at UC Davis observed romantic partners sitting together in silence and found their breathing cycles and heart rates naturally converging into a shared wave — something strangers seated together never showed.",
          "Like two wall clocks gradually swinging in unison, trusted partners act as steady anchors for each other's nervous systems.",
          "Lasting love is less about a racing heart and more about finding the person beside whom your breath slows down."
        ],
        "figure": {
          "img": "maison-iso-65.webp",
          "caption": "Sitting side by side in a walled limestone courtyard watching afternoon light."
        }
      },
      {
        "heading": "Sharing That Calm From Separate Rooms",
        "paras": [
          "On weeknights apart, Breathe Together brings that quiet resonance onto one screen — letting two people follow a gentle four-second inhale and six-second exhale as their live pulses settle side by side.",
          "Cleverness fades with passing seasons, while the quiet relief of breathing deeper beside one person only grows steadier with time."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "needing-time-to-cool-down-versus-resolving-right-away",
    "num": "07",
    "category": "talk",
    "readMin": 7,
    "date": "2026. 11",
    "img": "maison-iso-07.webp",
    "heroCaptionKo": "가을빛이 내려앉은 돌담길 위, 두 걸음쯤 간격을 두고 나란히 걸으며 달아오른 마음을 식히는 오후.",
    "heroCaptionEn": "Along a sunlit stone-wall path — walking two paces apart as parallel shadows give heated hearts room to cool.",
    "titleKo": "다툰 뒤 ‘생각할 시간’이 필요한 사람과 바로 풀고 싶은 사람",
    "titleEn": "One Wants Space to Think, the Other Wants to Talk Right Now",
    "deckKo": "싸운 뒤의 태도가 달라서 더 크게 다투는 커플들을 위하여. 침묵하는 사람의 심장 안에서는 어떤 일이 일어나고 있을까요.",
    "deckEn": "Why clashes over how fast to make up hurt more than the original disagreement — and what happens inside a racing heart.",
    "quoteKo": "잠시 멈추자는 말은 대화를 포기하겠다는 뜻이 아니라, 너에게 상처 주는 말을 하지 않기 위해 내 심장을 먼저 식히겠다는 약속일 때가 많습니다.",
    "quoteEn": "Asking for twenty minutes of quiet is often not withdrawal, but a promise to cool a racing heart before speaking carelessly.",
    "sectionsKo": [
      {
        "heading": "원래 다퉜던 이유보다 더 아픈 ‘화해 방식의 차이’",
        "paras": [
          "많은 커플이 처음에는 아주 사소한 약속 문제나 말실수로 다툼을 시작합니다. 그런데 대화가 길어질수록 정작 원래 주제는 사라지고, ‘왜 자꾸 말을 피하고 입을 닫아?’라는 답답함과 ‘지금은 감정이 격해져서 말하기 힘드니까 조금만 이따가 얘기하자’는 호소가 정면으로 부딪히곤 합니다.",
          "바로 풀어야 마음이 놓이는 사람 눈에는 입을 다문 연인이 무책임하거나 나를 외면하는 것처럼 보입니다. 반대로 생각할 시간이 필요한 사람 입장에서는 당장 대답을 재촉받는 상황이 숨 막히는 압박으로 다가옵니다. 흔히 연애 심리에서 불안형과 회피형의 차이라고 부르는 이 장면은 사실 애정의 크기보다 ‘몸이 흥분을 가라앉히는 속도 차이’와 깊은 관련이 있습니다.",
          "다툼이 시작되어 감정이 격해지면 우리 몸은 순식간에 위기 대응 모드로 바뀝니다. 맥박이 평소의 분당 60~70회에서 90~100회 이상으로 빠르게 치솟고 귀가 먹먹해지며 시야가 좁아집니다."
        ],
        "figure": {
          "img": "maison-iso-41.webp",
          "caption": "가을 끝자락 남산 돌산책로, 빠르게 지나가는 러너들 옆에서 주머니에 손을 넣고 천천히 호흡을 맞추는 걸음."
        }
      },
      {
        "heading": "심박수가 100을 넘을 때 귀가 닫히는 이유",
        "paras": [
          "관계 연구자들은 갈등 도중 맥박이 급격히 빨라져 머릿속이 하얘지는 현상을 ‘생리적 홍수 상태’라고 부릅니다. 쉽게 비유하자면 마음속에 갑자기 큰물이 들이닥쳐, 상대의 말을 이해하고 공감하는 다리가 잠시 물에 잠겨버린 상태입니다.",
          "이 상태에서는 아무리 논리적이고 다정한 말을 들어도 뇌가 이를 방어적으로만 해석합니다. ‘생각할 시간이 필요해’라며 잠시 자리를 피하거나 입을 다무는 사람 중 상당수는 상대를 무시해서가 아니라, 내 안의 이 거센 물살이 빠져나가 실수하지 않을 수 있을 때까지 스스로 브레이크를 밟고 있는 것입니다.",
          "중요한 건 잠시 멈출 때 지켜야 할 작은 예의입니다. 무조건 연락을 끊고 사라지면 기다리는 사람은 버려진 듯한 불안을 느낍니다. 대신 ‘내가 지금 마음이 너무 급해져서 그러니, 30분만 숨 좀 고르고 다시 연락할게’처럼 돌아올 시간을 분명히 약속해 주면 두 사람 모두 훨씬 안전하게 열기를 식힐 수 있습니다.",
          "반대로 바로 대화를 풀고 싶어 하는 사람의 마음도 충분히 이해할 만합니다. 침묵이 길어질수록 ‘이러다 우리 사이가 영영 멀어지면 어쩌지’ 하는 두려움이 커지기 때문입니다. 결국 한 사람은 상처 주지 않으려 멈추고, 다른 한 사람은 멀어지지 않으려 다가서다 보니 속도가 어긋나는 것뿐입니다. 두 사람 모두 관계를 지키고 싶다는 마음만큼은 똑같습니다."
        ],
        "figure": {
          "img": "maison-iso-67.webp",
          "caption": "밤 8시 반 서점 통유리창 안, 바깥 보도의 발걸음이 흐르는 동안 나란히 서서 책을 고르는 차분한 저녁."
        }
      },
      {
        "heading": "차분해진 맥박 위에서 다시 시작하는 대화",
        "paras": [
          "실제로 갈등 실험에서 약 20~30분 정도 조용히 깊게 숨을 쉬며 심박수를 원래의 평온한 수준으로 낮춘 뒤 대화를 재개한 커플들은, 그 자리에서 끝까지 말싸움을 이어간 커플들보다 훨씬 부드럽고 건설적으로 화해에 이르렀습니다.",
          "다툼 뒤에 찾아오는 어색한 정적을 두려워하지 않아도 됩니다. 가팔랐던 숨과 맥박을 먼저 잔잔하게 가라앉히고 다시 마주 앉는 그 짧은 기다림이야말로, 서로를 아끼는 사람만이 내어줄 수 있는 가장 어른스러운 배려입니다.",
          "다음번에 작은 다툼이 찾아오면 서로의 성격을 탓하기 전에 우리 둘만의 짧은 규칙 하나를 미리 정해 두면 어떨까요. 감정이 가빠질 때는 30분만 각자 물을 마시고 깊게 숨을 고른 뒤 반드시 먼저 손 내밀기로 약속하는 것입니다. 그 작은 약속 하나가 불필요한 말실수로부터 두 사람을 든든하게 지켜 줍니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "When How You Make Up Hurts More Than Why You Fought",
        "paras": [
          "Countless arguments begin over something trivial, only to escalate when one partner wants to talk it through immediately while the other goes quiet and asks for time.",
          "To the person seeking reassurance, silence looks like abandonment. To the person asking for space, immediate pressure feels overwhelming.",
          "Often this clash reflects how differently two nervous systems handle sudden physiological arousal."
        ],
        "figure": {
          "img": "maison-iso-41.webp",
          "caption": "Walking slowly along a curved autumn stone path at a restful pace."
        }
      },
      {
        "heading": "Why Empathy Shuts Down When the Heart Races",
        "paras": [
          "When conflict pushes heart rate past 95 or 100 beats per minute, psychologists describe the body as 'flooded' — empathy narrows and even gentle words sound defensive.",
          "Stepping back for twenty minutes is often an effort not to say something regrettable while flooded.",
          "The key is naming a clear return: promising 'Give me twenty minutes to catch my breath and I will call you right back' protects both partners."
        ],
        "figure": {
          "img": "maison-iso-67.webp",
          "caption": "Browsing side by side inside a warm-lit evening bookshop while pedestrians blur outside."
        }
      },
      {
        "heading": "Returning to the Table With a Steadier Pulse",
        "paras": [
          "Couples who let their pulse return to baseline before resuming a difficult talk reach kinder, more lasting resolutions.",
          "Waiting a quiet half hour for two hearts to cool is never avoidance — it is care.",
          "Agreeing ahead of time on a thirty-minute pause — always paired with a clear promise to return — spares both hearts from words spoken in haste."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "reading-the-heart-behind-habitual-im-fine",
    "num": "08",
    "category": "talk",
    "readMin": 6,
    "date": "2026. 11",
    "img": "maison-iso-08.webp",
    "heroCaptionKo": "선선해진 저녁 모퉁이 불빛 아래, 스쳐 가는 거리 풍경 속에서 연인의 목도리를 다정히 여며 주는 손길.",
    "heroCaptionEn": "Under warm corner light on a chilly evening — gently tending to a partner's warmth amid moving streets.",
    "titleKo": "‘괜찮아’라는 습관 뒤에 숨은 마음 읽기",
    "titleEn": "Reading the Quiet Truth Behind a Habitual ‘I’m Fine’",
    "deckKo": "배려심이 깊은 사람일수록 자신의 힘듦을 가장 마지막에 말합니다. 씩씩한 연인의 안부를 조금 더 섬세하게 살피는 법.",
    "deckEn": "Thoughtful partners are often the last to admit they are struggling — here is how to notice sooner.",
    "quoteKo": "유독 씩씩하고 무던해 보이는 사람에게도, 묻지 않고 건네는 따뜻한 차 한 잔 같은 배려가 필요한 날이 있습니다.",
    "quoteEn": "Even the steadiest partner has days when unasked-for gentleness means everything.",
    "sectionsKo": [
      {
        "heading": "무던한 사람이 혼자 감당하는 것들",
        "paras": [
          "어느 커플에게나 상대적으로 더 무던하고 듬직해 보이는 쪽이 있습니다. 메뉴를 고를 때도 ‘네가 먹고 싶은 걸로 하자’고 웃어 주고, 야근이 겹친 주간에도 피곤한 내색 없이 데이트 장소에 먼저 나와 기다려 주는 사람입니다. 곁에 있는 연인은 그 한결같은 다정함에 기대어 편안함을 느끼곤 합니다.",
          "하지만 무던한 사람이라고 해서 피로를 덜 느끼거나 상처를 받지 않는 것은 아닙니다. 어릴 때부터 남에게 폐를 끼치지 않는 것이 몸에 배었거나, 연인이 걱정하는 모습을 보기 싫어서 ‘괜찮아, 별일 아니야’라고 넘기는 습관이 깊게 자리 잡았을 뿐입니다.",
          "이런 사람들은 몸살이 나거나 마음이 아주 지쳐 버린 뒤에야 뒤늦게 힘듦을 들키곤 합니다. 그러면 곁에 있던 연인은 ‘왜 진작 말하지 않았어’라며 속상해하지만, 정작 당사자조차 자신이 얼마나 지쳐 있었는지 미처 몰랐던 경우가 많습니다.",
          "한국 사회에서는 유독 자신의 피로나 약한 모습을 드러내지 않고 묵묵히 해내는 태도를 미덕으로 여기는 분위기가 강합니다. 그러다 보니 가장 편해야 할 연인 사이에서조차 ‘내가 힘들다고 하면 상대방 어깨가 더 무거워지겠지’라며 속마음을 한 겹 접어 두는 사람들이 많습니다."
        ],
        "figure": {
          "img": "maison-iso-35.webp",
          "caption": "가랑비 내리는 저녁 빌딩 광장, 분주한 발걸음들 한가운데서 우산 하나를 함께 쓰고 서 있는 두 사람."
        }
      },
      {
        "heading": "며칠째 이어지는 작은 변화가 보내는 신호",
        "paras": [
          "사람의 컨디션은 어느 날 갑자기 무너지기보다 며칠에 걸쳐 잔잔한 예고편을 먼저 보냅니다. 평소보다 잠드는 시간이 자꾸 늦어지고 새벽에 자주 깨거나, 낮 동안의 걸음 수가 부쩍 줄어들고, 쉬고 있을 때의 기본 맥박이 사나흘 연속으로 평소보다 높게 유지되는 식입니다.",
          "하루치 숫자만 딱 잘라 보면 별일 아닌 것처럼 지나치기 쉽지만, 일주일 남짓한 흐름을 나란히 이어 붙여 보면 ‘아, 이번 주에 이 사람이 무리하고 있구나’ 하는 맥락이 선명하게 드러납니다. 굳이 심각한 표정으로 캐묻지 않아도 먼저 알아차릴 수 있는 작은 힌트가 생기는 셈입니다.",
          "배려란 거창한 해결책을 내놓는 일이 아닙니다. 이번 주말에는 사람 많은 번화가 대신 집 근처 조용한 공원을 천천히 걷자고 제안하거나, 일찍 들어가 푹 자라고 등을 토닥여 주는 작은 선택 하나면 충분합니다."
        ],
        "figure": {
          "img": "maison-iso-68.webp",
          "caption": "비 내리는 오후의 넓은 화강암 계단, 우산 물결에서 한 걸음 비켜나 처마 아래서 빗소리를 듣는 고요한 쉼."
        }
      },
      {
        "heading": "말하지 않아도 나를 살펴주는 사람이 있다는 안도감",
        "paras": [
          "늘 괜찮다고만 말하던 사람이 어느 날 ‘오늘 내가 좀 피곤해 보였어? 고마워’라며 웃을 때, 두 사람 사이의 신뢰는 한 뼘 더 깊어집니다. 내 상태를 일일이 설명하지 않아도 내 리듬을 조용히 살피고 아껴 주는 사람이 세상에 단 한 명 있다는 사실만큼 든든한 일은 없기 때문입니다.",
          "사이가 지향하는 데이터는 차가운 건강 검진표가 아닙니다. 무던한 내 사람의 ‘괜찮아’ 뒤에 숨은 하루를 한발 먼저 헤아리게 돕는, 세상에서 가장 조용한 안부 편지입니다.",
          "사랑하는 사람의 무던함을 당연하게 여기지 않는 일은 아주 작은 관심에서 시작됩니다. 오늘따라 연인의 걸음이 조금 느려 보이거나 밤잠이 얕았다면, 왜 피곤하냐고 캐묻는 대신 조용히 따뜻한 음료를 건네며 일찍 쉬자고 말해 주는 것. 그 말 없는 눈치챔이 씩씩한 사람의 마음을 가장 깊게 녹여 줍니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "What Steady Partners Carry Alone",
        "paras": [
          "In nearly every relationship, one partner seems effortlessly steady — quick to smile, last to complain, always arriving early even after a punishing week.",
          "Yet steadiness does not mean immunity to fatigue. Often it is simply a lifelong habit of saying 'I'm fine' so the person they love never has to worry.",
          "By the time exhaustion finally shows, even they are surprised by how empty their tank has run."
        ],
        "figure": {
          "img": "maison-iso-35.webp",
          "caption": "Sharing one dark umbrella in stillness across a rain-slicked evening plaza."
        }
      },
      {
        "heading": "Noticing Gentle Clues Across Several Days",
        "paras": [
          "Fatigue whispers before it shouts: slightly fragmented sleep across three nights, fewer daytime steps, a resting pulse lingering just above its usual calm.",
          "Seen across a week rather than a single number, those subtle shifts offer a gentle cue to trade a crowded weekend plan for a slow walk and an early night."
        ],
        "figure": {
          "img": "maison-iso-68.webp",
          "caption": "Standing sheltered beneath a stone overhang watching rain-slicked steps."
        }
      },
      {
        "heading": "The Relief of Being Quietly Looked After",
        "paras": [
          "Nothing deepens trust quite like realizing someone noticed you were tired without making you explain it.",
          "In SAI, rhythm data exists not as a report card, but as a quiet prompt for tenderness.",
          "Noticing a quiet dip in sleep or energy and offering an early, unhurried evening speaks louder than asking your partner to explain."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "how-to-send-a-morning-text-when-your-partner-slept-poorly",
    "num": "09",
    "category": "sleep",
    "readMin": 7,
    "date": "2026. 11",
    "img": "maison-iso-09.webp",
    "heroCaptionKo": "출근길 발걸음이 바쁘게 흐르는 오전 7시 반의 역 광장, 간밤의 수면 안부를 확인하며 건네는 아침 인사.",
    "heroCaptionEn": "7:30 AM at a station plaza — checking overnight rest in a shaft of morning sun amid the early commute.",
    "titleKo": "어젯밤 잠을 설친 연인에게 아침 첫 카톡을 보내는 법",
    "titleEn": "How to Send the First Morning Message After a Restless Night",
    "deckKo": "각자의 집에서 눈을 뜨는 커플은 서로의 새벽을 볼 수 없습니다. 간밤의 잠을 알면 아침 첫마디의 온도가 달라집니다.",
    "deckEn": "Couples living apart never see each other's 3 a.m. tossing — yet gentle morning context changes everything.",
    "quoteKo": "어젯밤 네가 잠을 설쳤다는 사실을 알고 나면, 아침의 짧은 답장이 서운함이 아니라 오늘 하루를 응원하고 싶은 마음으로 읽힙니다.",
    "quoteEn": "Knowing your partner had a restless night turns a brief morning reply from a slight into a reason for warmth.",
    "sectionsKo": [
      {
        "heading": "따로 사는 연인들이 알 수 없는 새벽 3시",
        "paras": [
          "결혼 전 각자의 집에서 생활하는 커플에게 자정부터 아침 7시까지의 시간은 서로가 볼 수 없는 빈칸으로 남아 있습니다. 어젯밤 분명 다정하게 ‘잘 자’ 하고 전화를 끊었는데, 정작 그 뒤에 상대방이 다음 날 발표 걱정 때문에 새벽 3시까지 뒤척였는지, 유난히 얕은 잠에 시달리다 알람 소리에 겨우 눈을 떴는지는 알 길이 없습니다.",
          "그 사정을 모른 채 아침 출근길에 밝은 목소리로 연락을 건넸다가 평소보다 짧고 무뚝뚝한 답장을 받으면 마음이 살짝 삐끗하기 쉽습니다. ‘아침부터 기분이 안 좋나? 어제 내가 한 말 때문인가?’ 하는 불필요한 추측이 꼬리를 물고, 상대 역시 잠이 덜 깨 머리가 무거운 상태에서 연인의 눈치까지 살펴야 하는 이중고를 겪습니다.",
          "하루를 여는 첫 10분의 공기가 삐걱거리면 출근길 내내 마음이 개운치 않습니다. 사소한 오해였을 뿐인데도 저녁에 다시 만날 때까지 어색한 기류가 이어지기도 합니다."
        ],
        "figure": {
          "img": "maison-iso-38.webp",
          "caption": "오전 8시 여의도 횡단보도, 쏟아지는 출근 인파 속에서도 서로가 열어 둔 안부 덕분에 차분한 걸음."
        }
      },
      {
        "heading": "하룻밤의 수면 부족이 연인의 대화에 미치는 영향",
        "paras": [
          "미국 버클리 캘리포니아 대학교의 심리학 연구진이 연인들의 수면과 대화를 함께 추적한 실험이 있습니다. 결과는 매우 직관적이었습니다. 둘 중 한 사람만 전날 밤 잠을 설쳐도 다음 날 연인의 표정과 말투를 정확히 읽는 공감 능력이 뚜렷하게 떨어졌고, 고마움을 표현하는 횟수 역시 눈에 띄게 줄어들었습니다.",
          "잠이 부족하면 우리 뇌는 사소한 자극에도 예민하게 반응하는 방어 모드로 바뀝니다. 평소에는 다정하던 사람도 잠을 못 잔 아침에는 말수가 줄어들고 이모티콘 하나 붙일 여유조차 사라지는 것이 지극히 자연스러운 몸의 반응이라는 뜻입니다.",
          "연구진의 실험에서 또 하나 주목할 점은, 상대가 어젯밤 잠을 못 잤다는 사실을 미리 알고 있었던 연인들은 똑같은 상황에서도 전혀 다투지 않았다는 사실입니다. 상대의 무뚝뚝함을 ‘애정의 문제’가 아니라 ‘수면 부족 때문’으로 정확히 이해했기 때문입니다.",
          "특히 출근 시간 지하철과 버스 안에서 주고받는 아침 카톡은 목소리의 높낮이나 표정이 전혀 보이지 않는 글자뿐이라 오해가 생기기 더 쉽습니다. 평소에는 마침표 하나, 짧은 단답 하나에도 별생각이 없다가도 둘 다 아침잠이 부족한 날에는 그 작은 글자들이 유독 차갑게 읽히곤 합니다."
        ],
        "figure": {
          "img": "maison-iso-84.webp",
          "caption": "평일 오전 8시 30분 도심 교차로, 각자의 일터로 향하기 전 모퉁이에서 짧은 포옹으로 하루를 응원하는 아침."
        }
      },
      {
        "heading": "아침 인사의 문장을 바꾸는 작은 단서",
        "paras": [
          "아침에 눈을 떠 ‘우리 홈’을 열었을 때 연인이 간밤에 뒤척임 없이 푹 잤는지, 혹은 잠이 부족했는지 한눈에 볼 수 있다면 아침 첫 메시지의 문장부터 자연스럽게 달라집니다.",
          "푹 잔 날에는 반갑게 오늘의 일정을 나누고, 잠을 설친 날에는 긴 질문 대신 ‘어제 잠 설쳤네, 오늘 출근길 천천히 조심히 가고 점심 꼭 챙겨 먹어’라는 짧은 응원 한 줄을 보내는 것입니다. 점수를 비교하기 위해서가 아니라 아침의 첫마디를 더 다정하게 고르기 위해 잠을 기록하는 일, 그것이 사이가 제안하는 아침의 습관입니다.",
          "간밤의 잠을 함께 안다는 건 서로를 감시하기 위해서가 아니라, 오늘 하루 상대를 어떤 온도로 대할지 미리 작은 우산 하나를 챙기는 일과 같습니다. 잠을 설친 날 아침에 도착하는 ‘오늘은 답장 천천히 해도 돼, 무리하지 마’라는 한 줄만큼 다정한 모닝콜은 없습니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "The Unseen Hours Between Midnight and Seven",
        "paras": [
          "For couples living in separate homes, the hours after 'Good night' remain invisible. You never see whether your partner drifted right off or lay awake until 3 a.m. worrying about a morning presentation.",
          "Without that context, a curt two-word reply on the morning commute is easy to misread as coldness.",
          "A small morning misunderstanding can cast a quiet shadow across the entire workday."
        ],
        "figure": {
          "img": "maison-iso-38.webp",
          "caption": "Crossing a busy morning avenue at a calm, unhurried pace."
        }
      },
      {
        "heading": "What Sleep Research Reveals About Couples",
        "paras": [
          "Psychologists at UC Berkeley found that even a single night of poor sleep dulls our ability to read a partner's tone generously and lowers expressions of gratitude.",
          "Crucially, when partners knew ahead of time that the other had slept poorly, friction vanished — a brief reply was understood as tiredness rather than distance."
        ],
        "figure": {
          "img": "maison-iso-84.webp",
          "caption": "A brief morning embrace at a sunny corner before heading to separate offices."
        }
      },
      {
        "heading": "Choosing a Kinder First Sentence",
        "paras": [
          "Glancing at Us Home in the morning lets you send a short, pressure-free note on tired days: 'Looks like a rough night — take the morning slow.'",
          "Sleep rhythm becomes not a score to compare, but a cue for gentler morning words.",
          "Knowing how the night went is like packing a small umbrella of patience for the day — nothing beats reading 'No rush replying today, take it easy.'"
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "when-late-night-phone-calls-steal-tomorrows-rest",
    "num": "10",
    "category": "sleep",
    "readMin": 6,
    "date": "2026. 11",
    "img": "maison-iso-10.webp",
    "heroCaptionKo": "대부분의 불이 꺼진 밤 11시 반의 고요한 단지, 짧은 호흡 인사를 나누고 커튼을 여미며 잠자리에 드는 밤.",
    "heroCaptionEn": "11:30 PM across a quiet façade — closing the curtains after one shared evening breath.",
    "titleKo": "잠들기 직전까지 이어지는 밤 통화가 다음 날을 망치는 이유",
    "titleEn": "When Late-Night Calls Quietly Steal Tomorrow’s Energy",
    "deckKo": "전화를 끊기 아쉬워 새벽까지 이어가는 대화보다, 제시간에 서로를 깊은 잠으로 보내주는 일이 더 깊은 사랑일 때가 있습니다.",
    "deckEn": "Sometimes the truest affection at midnight is not staying on the line, but tucking each other into real rest.",
    "quoteKo": "오늘 밤의 대화를 10분 일찍 마무리하는 작은 절제가, 내일 다시 만날 두 사람의 얼굴에 훨씬 환한 미소를 남겨 줍니다.",
    "quoteEn": "Ending tonight's call ten minutes earlier leaves a far brighter smile on both faces tomorrow.",
    "sectionsKo": [
      {
        "heading": "끊기 아쉬운 자정의 전화기",
        "paras": [
          "낮 동안 각자의 일터에서 바쁘게 보낸 커플일수록, 씻고 침대에 누운 밤 11시가 되어서야 비로소 둘만의 시간이 시작됩니다. 오늘 있었던 소소한 일들을 이야기하고 웃다 보면 시계 바늘은 금세 자정을 넘어 새벽 1시를 가리킵니다. 눈꺼풀은 천근만근 무거워지고 하품이 연달아 나오는데도, 먼저 끊자고 말하기가 못내 아쉬워 전화기를 귀에 댄 채 버티곤 합니다.",
          "연애 초반에는 그렇게 잠을 줄여 가며 통화하는 열정이 사랑의 크기처럼 느껴집니다. 하지만 이런 밤이 평일 내내 반복되면 두 사람 모두 만성적인 피로에 시달리게 됩니다. 아침마다 일어나기 힘든 것은 물론이고, 막상 주말에 만났을 때 둘 다 지쳐서 꾸벅꾸벅 졸거나 예민해지는 역설적인 상황이 벌어집니다.",
          "더구나 불을 다 끈 어두운 방 안에서 밝은 스마트폰 화면을 들여다보거나 이어폰 너머의 목소리에 계속 귀를 기울이면, 우리 뇌는 아직 낮이 끝나지 않았다고 착각합니다."
        ],
        "figure": {
          "img": "maison-iso-40.webp",
          "caption": "밤 9시 통창 비스트로 안, 유리창 밖으로 흐르는 차 불빛을 뒤로하고 차분히 마주 앉은 저녁."
        }
      },
      {
        "heading": "잠드는 시간만큼 중요한 ‘잠들기 전의 고요’",
        "paras": [
          "수면 전문가들은 잠자리에 누워 실제로 잠이 들기까지 걸리는 시간을 줄이려면, 잠들기 최소 20~30분 전부터는 뇌에 들어오는 빛과 말소리의 자극을 서서히 줄여 주어야 한다고 조언합니다. 침대에 누운 채로 길게 대화를 나누거나 화면을 스크롤하면, 눈을 감은 뒤에도 뇌가 계속 깨어 있어 깊은 잠의 단계로 내려가지 못하고 얕은 잠만 겉돌게 됩니다.",
          "똑같이 6시간을 자더라도 밤새 얕은 잠에 머문 날과 깊은 잠에 푹 빠졌던 날의 아침 컨디션은 하늘과 땅 차이입니다. 연인의 내일 하루를 진심으로 아낀다면, 밤늦게까지 붙잡아 두는 다정함보다 제시간에 편안히 눈을 감을 수 있도록 도와주는 다정함이 필요합니다.",
          "실제로 수면 습관이 건강한 커플일수록 밤 인사를 길게 끌지 않는 대신, 둘만의 짧고 일정한 마무리 습관을 가지고 있습니다.",
          "실제로 자정 전에 잠자리에 들어 7시간 이상 충분히 잔 커플들은 다음 날 낮 동안 연락을 주고받을 때 긍정적인 단어를 쓰는 빈도가 훨씬 높았다는 조사 결과도 있습니다. 어젯밤 통화를 30분 줄인 덕분에 오늘 하루 종일 두 사람이 나누는 대화의 결이 훨씬 부드러워지는 셈입니다."
        ],
        "figure": {
          "img": "maison-iso-71.webp",
          "caption": "밤 10시 45분 조용한 단지 산책로, 낮은 볼라드 조명을 따라 편안한 마음으로 귀가하는 늦은 밤."
        }
      },
      {
        "heading": "길고 피곤한 통화 대신 1분의 같은 호흡으로",
        "paras": [
          "밤 11시 반, 아쉬운 마음을 길게 늘여 뜨리는 대신 짧게 잘 자라는 인사를 나누고 ‘함께 호흡하기’를 켜서 딱 1분 동안만 숨을 맞춰 보는 건 어떨까요. 밝은 글자를 읽을 필요도, 말을 이어갈 필요도 없이 은은한 빛의 움직임을 따라 천천히 숨을 내쉬다 보면 어느새 맥박이 차분해지며 잠들 준비가 끝납니다.",
          "서로의 잠을 빼앗지 않으면서도 잠드는 마지막 순간까지 함께 있다는 평온함을 나누는 일. 오늘 밤을 잘 재워 보내야 내일의 우리도 더 건강하게 사랑할 수 있습니다.",
          "사랑은 오늘 밤의 에너지를 남김없이 끌어다 쓰는 단거리 경주가 아니라, 내일과 모레에도 기분 좋게 마주 보며 웃어야 하는 긴 산책입니다. 가장 다정한 ‘잘 자’는 상대의 아침까지 개운하게 지켜 주는 인사라는 걸 기억해 두면 좋겠습니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Holding Onto the Line Past Midnight",
        "paras": [
          "When busy weekdays leave little time to talk, 11 p.m. under the covers often feels like the only hour a couple truly owns. Before long, midnight turns into 1 a.m. as both partners fight heavy eyelids rather than hang up first.",
          "What feels romantic in the first month eventually drains both people, leaving weekend dates foggy and irritable.",
          "Bright screens and active conversation in a dark room also signal the brain to stay alert long after the call ends."
        ],
        "figure": {
          "img": "maison-iso-40.webp",
          "caption": "Sitting quietly across a warm corner window while night traffic streaks outside."
        }
      },
      {
        "heading": "Why the Quiet Before Sleep Shapes Tomorrow",
        "paras": [
          "Sleep researchers emphasize winding down light and cognitive stimulation twenty to thirty minutes before bed so the brain can descend into deep, restorative stages rather than skimming light sleep.",
          "Caring for your partner's tomorrow sometimes means gently ending tonight's talk while there is still time to rest."
        ],
        "figure": {
          "img": "maison-iso-71.webp",
          "caption": "Walking peacefully along a softly lit residential stone path at night."
        }
      },
      {
        "heading": "One Shared Minute of Breath Instead of an Exhausting Hour",
        "paras": [
          "Saying goodnight at 11:30 and sharing sixty quiet seconds of slow breathing settles both pulses for sleep — keeping you close without stealing tomorrow's energy.",
          "Love is a long walk rather than a midnight sprint; the kindest goodnight is one that leaves tomorrow morning bright."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "how-a-longer-exhale-calms-an-anxious-mind",
    "num": "11",
    "category": "sleep",
    "readMin": 6,
    "date": "2026. 11",
    "img": "maison-iso-11.webp",
    "heroCaptionKo": "저 아래 도로의 불빛이 잔잔히 흐르는 해 질 녘 옥상 테라스, 들숨 4초·날숨 6초로 긴장을 내려놓는 시간.",
    "heroCaptionEn": "Twilight on a quiet stone terrace high above flowing traffic — lengthening the exhale across 4s and 6s.",
    "titleKo": "숨을 길게 내쉬는 것만으로 마음이 가라앉는 원리",
    "titleEn": "How Simply Lengthening Your Exhale Settles the Mind",
    "deckKo": "복잡한 명상법이 아니어도 괜찮습니다. 코로 4초 들이마시고 6초 동안 천천히 내쉬는 숨 안에 우리 몸의 브레이크가 숨어 있습니다.",
    "deckEn": "No complicated meditation required — a four-second inhale and six-second exhale switches on your body's natural brake.",
    "quoteKo": "생각으로 생각을 멈추기는 어렵지만, 숨의 속도를 늦추어 달아오른 마음을 식히는 일은 누구나 지금 당장 할 수 있습니다.",
    "quoteEn": "Thoughts rarely quiet thoughts, yet slowing your breath cools a racing mind right away.",
    "sectionsKo": [
      {
        "heading": "마음부터 진정시키려 할 때 생기는 역효과",
        "paras": [
          "중요한 일을 앞두고 있거나 연인과 사소한 일로 마음이 상한 밤이면 침대에 누워서도 생각이 꼬리에 꼬리를 뭅니다. ‘그만 생각하고 빨리 자야지’ 하고 다짐할수록 머릿속은 오히려 더 또렷해지고 가슴이 답답해지는 경험을 누구나 해본 적이 있을 것입니다.",
          "우리 뇌는 ‘생각하지 말라’는 명령을 잘 따르지 못합니다. 이럴 때 마음을 마음으로 누르려 애쓰는 대신 훨씬 쉽고 확실하게 돌아가는 지름길이 하나 있습니다. 바로 몸의 움직임, 그중에서도 우리가 유일하게 내 뜻대로 속도를 조절할 수 있는 ‘호흡’을 이용하는 방법입니다.",
          "심장 박동이나 소화는 내 마음대로 빠르게 하거나 느리게 할 수 없지만, 숨만큼은 지금 당장이라도 천천히 들이마시고 길게 내쉴 수 있습니다. 그리고 놀랍게도 숨의 속도가 바뀌면 심장과 뇌는 그 신호를 곧바로 따라갑니다."
        ],
        "figure": {
          "img": "maison-iso-48.webp",
          "caption": "안개 낀 이른 아침 공원 보행교, 고요한 수면 위를 혼자 차분히 걸으며 머리를 맑게 비우는 시간."
        }
      },
      {
        "heading": "우리 몸속의 가속 페달과 브레이크 페달",
        "paras": [
          "이 원리를 이해하려면 우리 몸을 자동차에 비유해 보면 아주 쉽습니다. 우리 몸의 신경계에는 낮 동안 에너지를 내고 집중하게 만드는 ‘가속 페달(교감신경)’과, 밤이 되면 심장을 천천히 뛰게 하고 몸을 쉬게 하는 ‘브레이크 페달(부교감신경)’이 함께 달려 있습니다.",
          "재미있는 사실은 숨을 들이마실 때는 가속 페달이 살짝 밟히며 맥박이 아주 조금 빨라지고, 반대로 숨을 후 하고 길게 내쉴 때는 브레이크 페달이 밟히며 맥박이 천천히 느려진다는 점입니다. 우리가 놀랐을 때 ‘헉’ 하고 숨을 들이마시고, 안도할 때 ‘휴우’ 하고 긴 한숨을 내쉬는 것도 모두 이 자연스러운 원리 때문입니다.",
          "그래서 4초 동안 편안하게 코로 숨을 들이마시고, 그보다 조금 더 긴 6초 동안 입이나 코로 천천히 숨을 내쉬는 리듬을 1분만 반복해도 뇌는 ‘아, 이제 안전한 시간이구나’라고 판단해 온몸의 긴장을 부드럽게 풀어 줍니다.",
          "처음부터 숨을 무리하게 깊게 들이마실 필요도 없습니다. 오히려 숨을 너무 크게 들이마시려고 어깨에 힘을 주면 몸이 더 긴장하기 쉽습니다. 평소 쉬던 숨 그대로 편안하게 코로 공기를 받아들이고, 내쉴 때만 입술 사이로 가는 실을 내보내듯 천천히 길게 내보내는 것만으로도 충분합니다."
        ],
        "figure": {
          "img": "maison-iso-79.webp",
          "caption": "잔잔한 검은 화강암 수반 광장, 물결의 반사광 앞에서 잠시 걸음을 멈추고 숨을 고르는 오후."
        }
      },
      {
        "heading": "혼자 하는 심호흡보다 둘이 맞추는 숨이 더 따뜻한 이유",
        "paras": [
          "혼자서 초를 세며 숨을 고르는 일은 생각보다 금세 지루해지거나 다시 잡생각으로 빠지기 쉽습니다. 하지만 멀리 떨어져 있는 연인과 같은 화면을 켜 두고, 서로의 맥박이 조금씩 차분해지는 모습을 보며 4초와 6초의 빛을 따라가면 이야기가 달라집니다.",
          "잘하려고 애쓸 필요도 없고 박자를 조금 놓쳐도 괜찮습니다. 그저 같은 시간, 각자의 방에서 같은 속도로 숨을 고르고 있다는 사실 하나만으로 하루 동안 팽팽하게 당겨졌던 마음의 줄이 한결 느슨해집니다.",
          "말로 위로하기에는 서로 지쳐 있고 그렇다고 그냥 잠들기에는 마음이 허전한 평일 밤마다, 이 고요한 4초와 6초의 리듬을 꺼내어 보세요. 거창한 대화 없이도 하루의 먼지를 함께 털어내는 가장 평화로운 밤의 의식이 되어 줄 것입니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Why Telling Yourself to Calm Down Rarely Works",
        "paras": [
          "On restless nights, ordering your brain to stop overthinking usually wakes it up even more.",
          "Fortunately, there is a gentle back door into calm: while we cannot directly command our heart rate to slow, we can always slow our breath — and the heart immediately follows."
        ],
        "figure": {
          "img": "maison-iso-48.webp",
          "caption": "Crossing a serene misty footbridge in crisp early-morning stillness."
        }
      },
      {
        "heading": "Your Body’s Accelerator and Brake Pedals",
        "paras": [
          "Think of your nervous system as having two pedals: an accelerator for daytime focus and a gentle brake (the parasympathetic system) for evening rest.",
          "Every inhale taps the accelerator slightly, while every long, slow exhale presses the brake — just like a natural sigh of relief.",
          "Inhaling for four seconds and exhaling for six seconds for even a single minute signals the brain that it is safe to let go."
        ],
        "figure": {
          "img": "maison-iso-79.webp",
          "caption": "Pausing calmly beside a minimalist black-granite reflecting pool."
        }
      },
      {
        "heading": "Breathing Together Across Two Rooms",
        "paras": [
          "Counting seconds alone is easy to abandon, yet following one soft rhythm alongside your partner as both pulses calm turns simple breathing into quiet comfort.",
          "No deep straining needed — breathe in naturally and let the exhale drift out slowly, turning any tired weeknight into shared calm."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "why-weekend-catch-up-sleep-still-leaves-monday-heavy",
    "num": "12",
    "category": "sleep",
    "readMin": 6,
    "date": "2026. 11",
    "img": "maison-iso-12.webp",
    "heroCaptionKo": "토요일 오전 11시의 가로수길, 늦은 오후까지 몰아 자는 대신 맑은 아침 햇살을 함께 걷는 주말.",
    "heroCaptionEn": "Saturday at 11 AM — strolling unhurriedly through crisp morning sunbeams along a tree-lined street.",
    "titleKo": "주말에 몰아서 자도 월요일 아침이 무거운 이유",
    "titleEn": "Why Sleeping Until Noon on Sunday Still Leaves Monday Heavy",
    "deckKo": "평일 내내 아껴 둔 잠을 토요일과 일요일에 몰아서 보충했는데도 몸이 찌뿌둥하다면, 수면의 양이 아니라 ‘시차’를 살펴볼 차례입니다.",
    "deckEn": "If twelve hours of weekend sleep still leaves you groggy on Monday, the culprit is not quantity — it is social jet lag.",
    "quoteKo": "몸이 가장 좋아하는 휴식은 주말 한 번의 긴 늦잠이 아니라, 평일과 주말이 크게 어긋나지 않는 잔잔한 리듬입니다.",
    "quoteEn": "The body recovers deepest not from one long Sunday sleep-in, but from a gentle rhythm across the week.",
    "sectionsKo": [
      {
        "heading": "토요일 오후 1시에 눈을 떴을 때의 멍함",
        "paras": [
          "월요일부터 금요일까지 매일 6시간 남짓 자며 버틴 직장인들에게 토요일 아침은 일주일 중 가장 달콤한 보상입니다. 알람을 모두 꺼 두고 암막 커튼을 친 채 정오가 넘도록 푹 자고 일어나면 밀린 피로가 싹 풀릴 것만 같습니다. 그런데 막상 오후 한두 시쯤 눈을 뜨면 개운하기는커녕 머리가 띵하고 하루가 통째로 짧아진 듯한 허탈감이 밀려오곤 합니다.",
          "데이트 약속 시간에 맞춰 부랴부랴 준비해 나가도 몸이 어딘가 무겁고, 일요일 밤에는 잠이 오지 않아 새벽 두세 시까지 말똥말똥 깨어 있다가 가장 피곤한 얼굴로 월요일 아침을 맞이하는 악순환이 되풀이됩니다.",
          "수면 연구자들은 현대인들이 매주 겪는 이 피로를 ‘사회적 시차’라고 부릅니다. 비행기를 타고 외국에 나가지 않았는데도, 금요일 밤부터 월요일 아침 사이에 서울에서 방콕이나 두바이로 짧은 여행을 다녀온 것과 똑같은 시차 적응 실패를 몸이 겪고 있다는 뜻입니다.",
          "특히 금요일 밤에 ‘내일 출근 안 하니까’ 하는 보상 심리로 새벽 세네 시까지 영화나 영상을 몰아 보며 깨어 있는 습관이 겹치면 생체 시계는 더욱 크게 흔들립니다. 몸은 쉬고 싶어 하는데 수면의 시작점과 끝점이 한꺼번에 대여섯 시간씩 밀려나 버리기 때문입니다."
        ],
        "figure": {
          "img": "maison-iso-50.webp",
          "caption": "일요일 오전 10시 반의 코너 테라스, 지나가는 자전거들 너머로 아침 햇살을 쬐며 마주 앉은 여유."
        }
      },
      {
        "heading": "늦잠은 두 시간 안쪽으로, 낮의 산책은 함께",
        "paras": [
          "우리 몸속의 생체 시계는 내가 몇 시간을 잤느냐보다 ‘매일 몇 시에 아침 빛을 보느냐’를 기준으로 하루를 맞춥니다. 평일에 아침 7시에 일어나던 사람이 주말에 오후 1시에 일어나면, 몸속 시계는 6시간이나 뒤로 밀려 버립니다. 그 상태에서 월요일 아침 7시 알람을 듣는 것은 우리 몸 입장에서는 새벽 1시에 억지로 불려 나오는 일과 다름없습니다.",
          "그래서 피로를 현명하게 푸는 커플들은 주말 늦잠을 평소 기상 시간보다 한 시간 반에서 두 시간 정도만 더 자는 선에서 마무리합니다. 아침 9시쯤 가볍게 일어나 창문을 열고, 점심 무렵 연인과 만나 햇살 아래를 30분이라도 천천히 걷는 것입니다.",
          "낮 동안 자연광을 쬐며 가볍게 걸으면 그날 밤 수면을 돕는 호르몬이 제시간에 준비되어 일요일 밤에도 무리 없이 깊은 잠에 들 수 있습니다."
        ],
        "figure": {
          "img": "maison-iso-59.webp",
          "caption": "맑은 주말 오전의 넓은 가로수 산책로, 차와 행인들이 흐르는 옆길에서 여유롭게 발을 맞추는 시간."
        }
      },
      {
        "heading": "서로의 월요일을 가볍게 만들어 주는 주말 데이트",
        "paras": [
          "일요일 밤 늦게까지 아쉬움을 달래다 둘 다 녹초가 되어 월요일을 맞이하기보다, 일요일 오후에는 따뜻한 햇살 아래 산책을 나누고 조금 일찍 각자의 집으로 돌아가 숙면을 챙겨 주는 연애는 오래도록 지치지 않습니다.",
          "두 사람의 일주일 수면 흐름을 함께 돌아보며 서로의 월요일 아침까지 가볍게 지켜 주는 일, 사소한 생활 리듬을 맞추어 가는 과정도 사랑의 중요한 일부입니다.",
          "이번 주말 데이트는 늦은 오후가 아니라 조금 이른 토요일 오전 11시 브런치와 공원 산책으로 시작해 보면 어떨까요. 낮의 햇살을 충분히 함께 누리고 일요일 밤 11시쯤 기분 좋게 잠자리에 드는 주말은, 월요일 아침 출근길의 발걸음까지 놀라울 만큼 가볍게 바꾸어 놓습니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "The Grogginess of Waking at One in the Afternoon",
        "paras": [
          "After five short weeknights, turning off every Saturday alarm and sleeping past noon feels well earned — yet waking in the afternoon often leaves the head heavy and Sunday night wide awake until 2 a.m.",
          "Sleep scientists call this weekly swing 'social jet lag': without boarding a plane, your internal clock shifts several time zones every weekend and crashes back on Monday morning."
        ],
        "figure": {
          "img": "maison-iso-50.webp",
          "caption": "Enjoying warm late-morning sun at a quiet limestone corner table."
        }
      },
      {
        "heading": "Gentle Morning Sleep-Ins and Sunlight Walks",
        "paras": [
          "Because our body clock anchors to when our eyes first meet morning light, sleeping in by just ninety minutes and stepping outside for a sunlit midday walk restores far more energy than staying in a dark room all day."
        ],
        "figure": {
          "img": "maison-iso-59.webp",
          "caption": "Strolling unhurriedly down a sunlit weekend boulevard."
        }
      },
      {
        "heading": "Weekend Dates That Leave Monday Lighter",
        "paras": [
          "Trading late Sunday nights for sunlit afternoon strolls and an early goodnight keeps both partners refreshed for the week ahead.",
          "Starting Saturday a little earlier in daylight and winding down together by Sunday night transforms how Monday morning feels."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "deep-sleep-dreaming-sleep-and-morning-clarity",
    "num": "13",
    "category": "sleep",
    "readMin": 6,
    "date": "2026. 10",
    "img": "maison-iso-13.webp",
    "heroCaptionKo": "기하학적인 아침 그림자가 길게 뻗은 오전 7시의 단지 산책로, 깊은 잠을 지나 가볍게 하루를 여는 발걸음.",
    "heroCaptionEn": "7:00 AM across a sunlit granite courtyard — stepping lightly into crisp morning air after deep rest.",
    "titleKo": "깊은 잠과 꿈꾸는 잠, 아침의 개운함은 어디에서 올까",
    "titleEn": "Deep Sleep, Dreaming Sleep, and Where Morning Clarity Comes From",
    "deckKo": "분명 7시간 넘게 잤는데도 눈꺼풀이 무거운 날이 있습니다. 밤사이 우리 몸과 마음을 나누어 돌보는 두 가지 잠 이야기.",
    "deckEn": "Why seven hours in bed sometimes feels restorative and sometimes exhausting — the two nocturnal shifts inside sleep.",
    "quoteKo": "깊은 잠이 지친 몸의 근육을 다독인다면, 새벽녘의 꿈꾸는 잠은 낮 동안 엉킨 마음의 감정을 부드럽게 빗질해 줍니다.",
    "quoteEn": "If deep sleep mends tired muscles, early-morning dreaming sleep gently combs through the day's tangled emotions.",
    "sectionsKo": [
      {
        "heading": "잠든 시간의 길이만으로는 알 수 없는 것",
        "paras": [
          "침대에 누운 시간부터 일어난 시간까지 따져 보면 분명 7시간 넘게 잤는데도, 아침에 일어났을 때 마치 밤새 누군가와 씨름이라도 한 것처럼 온몸이 뻐근한 날이 있습니다. 반대로 6시간 남짓 잤는데도 머리가 맑고 가뿐하게 눈이 떠지는 기분 좋은 아침도 있습니다.",
          "그 차이는 우리가 눈을 감고 있는 동안 잠이 한 가지 모습으로만 머물러 있지 않기 때문에 생깁니다. 밤사이 우리의 잠은 얕은 잠과 깊은 잠, 그리고 꿈을 꾸는 잠(렘수면)이라는 세 가지 방을 약 90분 주기로 여러 번 오가며 각기 다른 청소를 해냅니다.",
          "이 과정이 방해받지 않고 매끄럽게 이어져야 비로소 아침에 눈을 떴을 때 ‘잘 잤다’는 개운함을 느끼게 됩니다.",
          "우리가 흔히 ‘기절하듯 잠들었다’고 표현하는 날들이 꼭 좋은 잠은 아닙니다. 너무 지치거나 취해서 순식간에 잠든 밤에는 오히려 정상적인 수면의 순서가 흐트러져 새벽 내내 얕은 잠만 맴돌며 자주 깨어나기 쉽습니다."
        ],
        "figure": {
          "img": "maison-iso-43.webp",
          "caption": "새벽 6시 40분의 고요한 발코니 창가, 깊고 개운한 잠을 마치고 얇은 커튼을 여는 아침."
        }
      },
      {
        "heading": "몸을 고치는 초저녁 잠, 마음을 정리하는 새벽 잠",
        "paras": [
          "잠들고 난 뒤 초반부에 주로 찾아오는 ‘깊은 잠’은 하루 동안 지친 몸과 근육, 면역력을 수리하는 시간입니다. 이 시간에는 심장 박동과 호흡이 하루 중 가장 느리고 규칙적으로 내려가며 온몸이 깊은 휴식에 들어갑니다. 늦은 밤에 야식을 먹거나 술을 마시면 소화기관이 쉬지 못해 바로 이 깊은 잠이 가장 먼저 줄어듭니다.",
          "반면 잠의 후반부인 새벽녘에 길어지는 ‘렘수면(꿈꾸는 잠)’은 낮 동안 겪었던 복잡한 기억과 날 선 감정들을 차분히 정리해 서랍에 넣어 두는 마음의 청소 시간입니다. 잠을 너무 적게 자서 새벽 잠을 잘라 먹게 되면, 몸도 피곤하지만 유독 기분이 우울하거나 사소한 일에 짜증이 쉽게 나는 이유가 바로 이 감정 정리 시간이 부족했기 때문입니다.",
          "손목시계를 차고 자면 시계 본체가 침구에 걸리거나 손목을 압박해 뒤척이기 쉽지만, 2.6g의 가벼운 반지는 자는 내내 착용했다는 느낌조차 없이 손가락 안쪽의 맥박과 산소 흐름, 미세한 뒤척임을 조용히 기록해 줍니다."
        ],
        "figure": {
          "img": "maison-iso-77.webp",
          "caption": "오전 6시 50분 물안개 낀 강변 산책로, 가벼운 아침 조깅으로 몸의 리듬을 깨우는 상쾌한 시작."
        }
      },
      {
        "heading": "어젯밤의 결을 알면 오늘의 속도를 조절할 수 있습니다",
        "paras": [
          "어젯밤 깊은 잠이 부족했다면 오늘은 무리한 저녁 운동 대신 가벼운 스트레칭으로 몸을 아껴 주고, 새벽 잠이 짧아 유독 마음이 예민한 날에는 중요한 대화를 조금 미루어 두는 지혜가 생깁니다.",
          "나와 연인의 잠이 어떤 결로 흘러갔는지 이해하는 일은, 서로의 몸과 마음을 가장 세심하게 아끼는 첫걸음입니다.",
          "반지가 밤사이 조용히 그려 놓은 수면의 흐름을 아침마다 가볍게 들여다보다 보면 내 몸이 어떤 날에 가장 깊게 쉬는지 자연스레 알게 됩니다. 저녁 산책을 한 날 깊은 잠이 늘어난다거나, 야식을 거른 날 아침 맥박이 훨씬 편안해진다는 나만의 작은 법칙들을 연인과 함께 발견해 가는 즐거움도 꽤 쏠쏠합니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Why Hours in Bed Tell Only Half the Story",
        "paras": [
          "Some mornings seven hours in bed feels like wrestling all night; other mornings six quiet hours leaves your head remarkably clear.",
          "Across the night, sleep cycles every ninety minutes through light sleep, deep physical repair, and dreaming REM sleep — each tending to a different part of us."
        ],
        "figure": {
          "img": "maison-iso-43.webp",
          "caption": "Opening sheer curtains at dawn after a night of deep, uninterrupted rest."
        }
      },
      {
        "heading": "Early-Night Body Repair, Early-Morning Emotional Care",
        "paras": [
          "Deep sleep in the first half of the night slows pulse and breathing to repair physical fatigue — easily disrupted by late alcohol or heavy meals.",
          "REM sleep toward dawn Gently untangles emotional stress; cutting sleep short clips those final hours, leaving moods raw the next day.",
          "At 2.6 grams without a bulky watch case, SAI Ring tracks overnight rest effortlessly."
        ],
        "figure": {
          "img": "maison-iso-77.webp",
          "caption": "An easy morning jog along a misty riverside granite path."
        }
      },
      {
        "heading": "Pacing Today by How Last Night Felt",
        "paras": [
          "Understanding whether body repair or emotional rest ran short helps both partners pace the day ahead with far more grace.",
          "Over time, glancing gently at overnight rest helps both of you notice which small evening habits — an unhurried walk, an earlier dinner — bring the clearest mornings."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "three-iced-americanos-and-your-afternoon-pulse",
    "num": "14",
    "category": "sleep",
    "readMin": 6,
    "date": "2026. 10",
    "img": "maison-iso-14.webp",
    "heroCaptionKo": "직장인들이 바쁘게 오가는 오후 1시 반의 오피스 광장, 그늘 벤치에 앉아 잠시 심장의 속도를 늦추는 휴식.",
    "heroCaptionEn": "1:30 PM at a busy office plaza — resting quietly in the shade while the midday crowd streams past.",
    "titleKo": "커피 세 잔으로 버틴 평일 오후, 심장이 보내는 작은 신호",
    "titleEn": "Three Iced Coffees In: The Quiet Signal Your Heart Sends by Evening",
    "deckKo": "출근길에 한 잔, 점심 먹고 한 잔, 오후 회의 전에 또 한 잔. 바쁜 한국 직장인 커플의 저녁 맥박이 쉬지 못하는 이유.",
    "deckEn": "Morning commute, post-lunch, pre-meeting — how everyday caffeine habits quietly follow us into evening dates.",
    "quoteKo": "카페인으로 잠시 가려 둔 피로는 사라진 것이 아니라, 오늘 밤으로 잠시 미루어졌을 뿐입니다.",
    "quoteEn": "Fatigue masked by caffeine never vanishes; it simply waits for you at the end of the day.",
    "sectionsKo": [
      {
        "heading": "아이스 아메리카노로 이어 달리는 평일",
        "paras": [
          "한국의 직장인 커플이 평일에 가장 자주 주고받는 기프티콘도, 점심시간마다 손에 들고 걷는 음료도 단연 아이스 아메리카노입니다. 아침 출근길에 잠을 깨기 위해 한 잔을 마시고, 점심을 먹은 뒤 쏟아지는 식곤증을 이기려 습관처럼 또 한 잔을 시킵니다. 오후 4시쯤 눈이 침침해지면 회의실에 들어가기 전 세 번째 컵을 집어 들기도 합니다.",
          "당장 눈앞의 일을 처리할 때는 커피만큼 든든한 지원군이 없습니다. 하지만 그렇게 오후 늦게까지 마신 카페인은 우리 몸속에서 생각보다 훨씬 오랫동안 머무릅니다. 보통 카페인의 절반이 몸 밖으로 빠져나가는 데만 5~6시간이 걸리기 때문입니다.",
          "오후 4시에 마신 커피 한 잔의 절반은 밤 10시가 되어도 여전히 혈관 속을 돌며 심장을 가볍게 두드리고 있다는 뜻입니다.",
          "물론 바쁜 사회생활 속에서 커피를 하루아침에 끊을 수는 없습니다. 점심 식사 뒤 동료들과 테이크아웃 잔을 들고 회사 주변을 잠깐 걷는 시간은 직장인에게 소중한 숨통이기도 하니까요. 중요한 건 무조건 참는 것이 아니라 카페인이 내 저녁 시간까지 침범하지 않도록 작은 선을 그어 두는 일입니다."
        ],
        "figure": {
          "img": "maison-iso-45.webp",
          "caption": "저녁 6시 반 오피스 빌딩 앞 광장, 퇴근 인파 속에서 잠시 고개를 들어 계절의 저녁 하늘을 올려다보는 순간."
        }
      },
      {
        "heading": "가만히 쉬는데도 심장이 평소보다 빨리 뛴다면",
        "paras": [
          "이런 날 저녁에 집에 돌아와 소파에 가만히 앉아 심박을 살펴보면 흥미로운 차이를 발견할 수 있습니다. 평소 편안한 저녁에는 분당 60회 초반으로 차분하게 뛰던 맥박이, 커피와 긴장이 겹친 날에는 70회 중반 아래로 좀처럼 내려오지 않는 것입니다.",
          "이를 ‘안정시 심박수’, 즉 아무 운동도 하지 않고 편히 쉬고 있을 때의 기본 맥박이라고 합니다. 기본 맥박이 평소보다 높다는 건 내 몸의 엔진이 시동을 끄지 못한 채 계속 공회전하고 있다는 신호입니다. 이 상태에서는 데이트를 하더라도 어딘가 조급하고, 밤에 잠자리에 누워도 깊은 잠에 들기 어렵습니다.",
          "내 몸이 카페인과 피로에 얼마나 민감하게 반응하는지 눈으로 한 번 확인하고 나면, 오후 2시 이후의 커피 대신 따뜻한 차나 물을 고르는 작은 변화가 훨씬 자연스럽게 시작됩니다."
        ],
        "figure": {
          "img": "maison-iso-70.webp",
          "caption": "낮 12시 45분 열주 회랑 아래, 규칙적인 기둥 그림자 사이로 잠깐 만나 점심 산책을 나누는 직장인 커플."
        }
      },
      {
        "heading": "서로의 저녁을 조금 더 차분하게 돌보는 습관",
        "paras": [
          "평일 저녁에 만났을 때 연인이 오늘 유독 커피를 많이 마시고 숨 가쁜 오후를 보냈다는 걸 알면, 저녁 식사 뒤 카페에서도 디카페인 차를 고르거나 조용한 밤 산책으로 코스를 바꿀 수 있습니다.",
          "거창한 건강 관리가 아니어도 좋습니다. 오늘 마신 커피 한 잔을 내일은 오후 일찍 마시고, 저녁에는 서로의 심장이 편안한 속도로 내려올 수 있게 돕는 다정한 생활의 감각이면 충분합니다.",
          "오후 2시 전까지만 커피를 즐기고 그 이후에는 보리차나 페퍼민트, 루이보스처럼 향긋한 차로 잔을 바꾸어 보세요. 불과 사나흘만 실천해도 밤에 잠자리에 누웠을 때 심장이 훨씬 조용하고 포근하게 가라앉는 변화를 몸소 느낄 수 있습니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Running the Workweek on Iced Americanos",
        "paras": [
          "For working couples in Seoul, iced coffee is practically punctuation: one on the morning subway, one after lunch, sometimes a third before a 4 p.m. meeting.",
          "Because caffeine has a half-life of five to six hours, half of that late-afternoon cup is still circulating at 10 p.m., quietly tapping on the heart."
        ],
        "figure": {
          "img": "maison-iso-45.webp",
          "caption": "Looking up at the evening sky for a quiet moment outside a busy office forecourt."
        }
      },
      {
        "heading": "When Your Resting Pulse Refuses to Settle",
        "paras": [
          "On heavy-caffeine days, resting heart rate — how fast your heart beats while sitting quietly — often hovers noticeably higher than usual, like an engine idling in park.",
          "Seeing that subtle difference makes trading a 4 p.m. espresso for herbal tea feel effortless."
        ],
        "figure": {
          "img": "maison-iso-70.webp",
          "caption": "Sharing a brief sunlit midday walk beneath rhythmic limestone colonnade shadows."
        }
      },
      {
        "heading": "Choosing Decaf and Slow Walks Together",
        "paras": [
          "Knowing your partner powered through the afternoon on caffeine invites an easy kindness on a weeknight date: a warm decaf cup and a slow stroll home.",
          "Enjoying coffee before 2 p.m. and switching to warm herbal tea afterward lets your evening heart rate settle noticeably within just a few days."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "why-changing-seasons-make-both-of-you-tired",
    "num": "15",
    "category": "sleep",
    "readMin": 6,
    "date": "2026. 10",
    "img": "maison-iso-15.webp",
    "heroCaptionKo": "은행잎이 흩날리는 환절기 오후의 돌담길, 계절이 바뀌는 바람 속을 팔짱을 끼고 천천히 걷는 두 사람.",
    "heroCaptionEn": "Autumn wind along a palace stone wall — walking arm in arm through warm slanting light as seasons turn.",
    "titleKo": "계절이 바뀔 때 유독 둘 다 예민하고 피곤해지는 까닭",
    "titleEn": "Why Changing Seasons Quietly Tire Both of You Out",
    "deckKo": "봄이 오거나 가을이 깊어질 무렵 이유 없이 쏟아지는 졸음과 가라앉는 기분. 계절의 문턱을 부드럽게 함께 건너는 방법.",
    "deckEn": "When sudden shifts in daylight and air leave both partners sluggish or sensitive, gentle seasonal care goes a long way.",
    "quoteKo": "계절이 옷을 갈아입을 때 우리 몸도 새로운 빛의 길이에 적응하느라 바쁩니다. 그 사실을 아는 것만으로 스스로와 서로에게 훨씬 너그러워집니다.",
    "quoteEn": "As the seasons change, our bodies work quietly to match new hours of light — knowing so invites patience.",
    "sectionsKo": [
      {
        "heading": "뚜렷한 사계절을 살아가는 우리의 몸",
        "paras": [
          "한국처럼 봄, 여름, 가을, 겨울의 빛과 공기가 뚜렷하게 바뀌는 곳에서는 계절이 넘어가는 환절기마다 유독 피로를 호소하는 사람들이 많아집니다. 봄에는 점심만 먹으면 눈꺼풀이 무거워지고, 찬 바람이 불기 시작하는 늦가을에는 괜스레 마음이 가라앉거나 잠에서 깨기 힘들어지곤 합니다.",
          "많은 사람이 이를 단순한 의지 부족이나 기분 탓으로 여기지만, 실제로는 아침 해가 뜨는 시각과 낮의 길이가 급격히 달라지면서 몸속 호르몬의 시간표가 새로 맞춰지는 과정에서 나타나는 자연스러운 현상입니다.",
          "아침 햇살은 기분을 밝게 깨우는 세로토닌을 만들고, 밤의 어둠은 잠을 부르는 멜라토닌을 만듭니다. 해의 길이가 갑자기 길어지거나 짧아지는 달에는 이 두 호르몬이 잠시 새 시간표를 짜느라 평소보다 더 많은 에너지를 쓰게 됩니다.",
          "실제로 북유럽이나 사계절이 뚜렷한 나라들에서는 가을에서 겨울로 넘어갈 때 일조량이 줄어들며 생기는 피로를 당연한 자연 현상으로 받아들이고, 생활의 속도를 의식적으로 늦추는 지혜를 실천합니다. 계절이 바뀌는데 나만 여름처럼 전력 질주하려 애쓰면 몸에 무리가 갈 수밖에 없습니다."
        ],
        "figure": {
          "img": "maison-iso-52.webp",
          "caption": "늦은 오후 고궁 박석 마당, 길게 뻗은 두 줄기 그림자와 함께 천천히 걸어가는 고요한 데이트."
        }
      },
      {
        "heading": "환절기 커플에게 찾아오는 작은 무기력",
        "paras": [
          "이 시기에는 연인 사이에서도 작은 오해가 생기기 쉽습니다. 둘 다 몸이 나른하고 감정 기복이 평소보다 커지다 보니, 주말 데이트 계획을 세우는 일조차 버겁게 느껴지거나 상대의 차분해진 텐션을 ‘요즘 나랑 만나는 게 지루한가’ 하고 넘겨짚게 되는 것입니다.",
          "이럴 때 필요한 건 무리해서 기분을 끌어올리는 강행군이 아니라, ‘요즘 계절이 바뀌는 때라 우리 둘 다 몸이 적응 중이구나’ 하고 자연스럽게 인정해 주는 여유입니다.",
          "점심시간에 각자 사무실 밖으로 나와 15분만 가을 햇살이나 봄볕을 쬐며 걷고, 주말에는 실내 쇼핑몰 대신 계절의 바람이 느껴지는 산책로를 천천히 걸어 보는 것만으로도 생체 시계는 훨씬 빠르게 제자리를 찾습니다.",
          "연인 사이에서도 환절기는 서로의 보폭을 잠시 늦추어 주기에 참 좋은 핑계가 됩니다. 평소보다 잠이 많아진 연인을 보며 게을러졌다고 놀리기보다, 따뜻한 제철 음식을 함께 챙겨 먹고 저녁 일찍 집으로 바래다주는 세심함이 빛을 발하는 계절입니다."
        ],
        "figure": {
          "img": "maison-iso-69.webp",
          "caption": "억새가 바람에 부드럽게 일렁이는 가을 저녁 강변길, 코트 깃을 여미며 나란히 걷는 두 사람."
        }
      },
      {
        "heading": "사계절의 변화를 나란히 기록하는 즐거움",
        "paras": [
          "일 년 동안 두 사람의 수면과 걸음, 함께 걸은 데이트 기록이 차곡차곡 쌓이면 우리 커플만의 계절 지도가 만들어집니다. 봄에 가장 많이 걸었던 공원, 유독 잠이 깊어졌던 가을의 주말들을 돌아보며 다가올 다음 계절도 더 편안하게 맞이할 수 있습니다.",
          "계절의 문턱에서 찾아오는 나른함을 두 사람이 함께 쉬어 가라는 자연의 신호로 읽어 보세요. 바람의 온도가 바뀔 때마다 서로의 컨디션을 먼저 챙겨 주는 다정함이 쌓여, 어떤 계절이 와도 흔들리지 않는 단단한 관계가 만들어집니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Living Through Four Distinct Seasons",
        "paras": [
          "Where spring, summer, autumn, and winter shift sharply, transitional months often bring sudden drowsiness or tender moods.",
          "Rather than a lack of willpower, these dips reflect the body recalibrating daytime serotonin and nighttime melatonin to rapidly changing hours of sunlight."
        ],
        "figure": {
          "img": "maison-iso-52.webp",
          "caption": "Long diagonal afternoon shadows stretching across historic granite flagstones."
        }
      },
      {
        "heading": "Making Room for Seasonal Slowness Together",
        "paras": [
          "When both partners feel low-energy during seasonal turns, recognizing the shift prevents mistaking quietness for boredom.",
          "Trading crowded indoor malls for unhurried outdoor walks helps both internal clocks settle naturally."
        ],
        "figure": {
          "img": "maison-iso-69.webp",
          "caption": "Walking side by side past softly swaying autumn reeds along the evening river."
        }
      },
      {
        "heading": "Keeping a Four-Season Map of Us",
        "paras": [
          "Over months together, your shared calendar becomes a gentle chronicle of how the two of you moved and rested through every season.",
          "Treat seasonal tiredness as nature's invitation to slow down together — sharing warm meals and unhurried evenings until both clocks adjust."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "friday-evening-ktx-window-and-long-distance-love",
    "num": "16",
    "category": "date",
    "readMin": 7,
    "date": "2026. 10",
    "img": "maison-iso-16.webp",
    "heroCaptionKo": "열차와 승객들의 움직임이 잔잔히 흐르는 금요일 저녁 KTX 승강장, 일주일 만의 재회로 마주 안은 두 사람.",
    "heroCaptionEn": "Friday evening on a high-speed train platform — two figures embrace still together while travelers blur past.",
    "titleKo": "금요일 저녁 KTX 창가에서 시작되는 장거리 연애의 시간",
    "titleEn": "Friday Sunset Through a Train Window: On Loving Across Distance",
    "deckKo": "서울과 지방, 혹은 왕복 세 시간의 거리를 오가는 커플들에게 평일 닷새의 그리움을 가장 다정하게 건너는 법을 묻습니다.",
    "deckEn": "For couples separated by cities or long commutes, how five quiet weekdays shape the joy of Friday night.",
    "quoteKo": "거리가 먼 연인들을 지치게 하는 건 기차표 값이 아니라, 내가 보지 못하는 상대의 평일이 아득하게 느껴지는 순간입니다.",
    "quoteEn": "What tires long-distance couples is rarely the train fare, but feeling shut out from the ordinary texture of each other's week.",
    "sectionsKo": [
      {
        "heading": "일주일을 두 조각으로 나누어 사는 연인들",
        "paras": [
          "금요일 저녁 6시 반, 서울역이나 수서역 승강장에 서 보면 작은 백팩 하나를 메고 설레는 얼굴로 기차를 기다리는 사람들을 어렵지 않게 만날 수 있습니다. 직장이 다른 도시에 있거나, 같은 수도권 안에서도 끝과 끝에 살아 평일에는 얼굴을 보기 어려운 중·장거리 커플들입니다.",
          "기차가 출발하고 창밖으로 붉은 노을이 스쳐 지나갈 때면 일주일 내내 쌓였던 피로가 조금씩 설렘으로 바뀝니다. 하지만 반대로 일요일 밤 기차역 개찰구 앞에서 손을 흔들고 돌아설 때의 허전함은 몇 년을 반복해도 쉽게 익숙해지지 않습니다.",
          "장거리 연애를 해본 사람들이 입을 모아 말하는 가장 큰 어려움은 물리적인 이동 시간 그 자체가 아닙니다. 아플 때 죽 한 그릇 사다 줄 수 없다는 미안함, 그리고 월요일부터 목요일까지 상대가 어떤 표정으로 하루를 보내고 있는지 체감하기 어렵다는 막연한 거리감입니다."
        ],
        "figure": {
          "img": "maison-iso-51.webp",
          "caption": "금요일 저녁 6시의 기차역 대합실, 수백 명의 발걸음이 교차하는 복판에서 설레는 마음으로 20초 맥박을 보내며 기다리는 사람."
        }
      },
      {
        "heading": "평일 닷새를 이어 주는 ‘배경의 온기’",
        "paras": [
          "장거리 커플에 관한 연구들을 살펴보면 의외의 결과가 눈에 띕니다. 떨어져 지내는 커플이 매일 만나는 커플보다 관계 만족도가 결코 낮지 않으며, 오히려 서로의 작은 표현을 더 깊이 음미하는 경우가 많다는 점입니다. 다만 거기에는 한 가지 조건이 따릅니다. 평일 동안 억지로 몇 시간씩 영상통화에 매달리는 대신, 서로의 일상 리듬이 자연스럽게 이어져 있다는 ‘일상적 현존감’이 있어야 한다는 것입니다.",
          "일상적 현존감이란 거창한 대화를 나누지 않아도 마치 같은 집 거실 한편에 상대가 앉아 있는 것처럼 은은하게 기척을 느끼는 상태를 말합니다. 오늘 아침 몇 시쯤 일어나 출근 준비를 시작했는지, 점심 먹고 산책을 나갔는지, 퇴근길에 내 생각을 하며 20초의 맥박을 보냈는지 조용히 전해지는 감각입니다.",
          "이렇게 평일 닷새 동안 잔잔한 생활의 결을 공유한 커플은 금요일 저녁 기차역에서 만났을 때 서먹함을 푸는 데 시간을 쓸 필요가 없습니다. 방금 어제도 함께 있었던 사람들처럼 자연스럽게 손을 잡고 저녁을 먹으러 걸어갈 수 있기 때문입니다.",
          "오히려 매일 의무감으로 한 시간씩 통화 시간을 채우려 애쓰는 장거리 커플일수록 ‘오늘은 또 무슨 얘기를 해야 하지’ 하는 부담에 지치기 쉽습니다. 대화의 길이보다 중요한 건, 말없는 시간에도 서로의 하루가 어떻게 흘러가고 있는지 잔잔하게 공유되는 안도감입니다."
        ],
        "figure": {
          "img": "maison-iso-82.webp",
          "caption": "일요일 밤 8시 30분 열차 승강장, 떠나가는 기차 불빛을 배웅하며 다음 주의 안부를 기약하는 여운."
        }
      },
      {
        "heading": "같은 반지를 나누어 끼고 각자의 도시를 살아가는 일",
        "paras": [
          "각자 다른 도시의 사무실에서 키보드를 두드리다 문득 손가락 위의 반지를 내려다볼 때, 수백 km 떨어진 곳에서 연인도 똑같은 결의 반지를 끼고 오늘을 살아가고 있다는 사실은 조용한 위안이 됩니다.",
          "거리 때문에 자주 보지 못하는 미안함을 자책하기보다, 떨어져 있는 평일의 그리움과 주말의 밀도 높은 시간을 둘만의 고유한 리듬으로 아껴 주는 것. 사이는 그 먼 길을 오가는 모든 연인의 금요일 저녁을 응원합니다.",
          "일요일 밤 기차역 플랫폼에서 인사를 나누고 돌아설 때도 이제는 너무 쓸쓸해하지 마세요. 월요일 아침 눈을 뜨는 순간부터 다시 금요일 저녁 기차에 오를 때까지, 손가락 위의 반지가 두 사람의 잠과 걸음, 스쳐 가는 그리움의 맥박들을 가장 가까이에서 이어 주고 있을 테니까요."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Living the Week in Two Halves",
        "paras": [
          "Stand on the platform at Seoul Station on a Friday evening and you will spot travelers with small overnight bags waiting eagerly to cross the country for someone they love.",
          "For couples living cities apart — or two hours across metropolitan lines — the hardest part is rarely the train ride itself, but feeling disconnected from the quiet texture of Monday through Thursday."
        ],
        "figure": {
          "img": "maison-iso-51.webp",
          "caption": "Waiting still with a weekender bag in a sunlit station concourse amid rushing travelers."
        }
      },
      {
        "heading": "Ambient Warmth Across Five Weekdays Apart",
        "paras": [
          "Studies on long-distance couples show their bond stays remarkably strong when supported by gentle 'ambient presence' — feeling the quiet rhythm of each other's wake times, walks, and passing twenty-second pulses without forced two-hour video calls.",
          "When Friday evening arrives, there is zero distance to thaw; you simply take each other's hand as if you had never parted."
        ],
        "figure": {
          "img": "maison-iso-82.webp",
          "caption": "Waving farewell on an evening platform as departing train lights streak into dusk."
        }
      },
      {
        "heading": "Two Cities, One Quiet Band on Each Hand",
        "paras": [
          "Glancing down at your finger mid-afternoon and knowing its matching half is worn miles away turns distance into steady companionship.",
          "From Monday morning wake-ups until Friday's train pulls in again, two quiet bands keep your rhythms linked across every mile between you."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "why-walking-side-by-side-unlocks-deeper-honesty",
    "num": "17",
    "category": "date",
    "readMin": 6,
    "date": "2026. 10",
    "img": "maison-iso-17.webp",
    "heroCaptionKo": "자전거와 강물결이 부드럽게 흘러가는 해 질 무렵 한강 산책로, 나란히 걸으며 깊은 속마음을 나누는 시간.",
    "heroCaptionEn": "Twilight along the Han River promenade — walking side by side in quiet honesty beside flowing water.",
    "titleKo": "마주 앉은 카페보다 나란히 걷는 한강 산책에서 속마음이 나오는 이유",
    "titleEn": "Why Walking Side by Side Opens Conversations Cafés Never Reach",
    "deckKo": "테이블을 사이에 두고 눈을 마주칠 때는 나오지 않던 진심이, 강변을 따라 나란히 걸을 때 술술 흘러나오는 까닭.",
    "deckEn": "Truths that stay locked across a café table often surface effortlessly twenty minutes into an evening walk.",
    "quoteKo": "마주 보는 시선이 때로 작은 긴장을 만든다면, 같은 풍경을 바라보며 걷는 발걸음은 어떤 말도 받아줄 것 같은 안전한 여백을 만듭니다.",
    "quoteEn": "Sitting face to face can feel like an interview; walking toward the same horizon turns silence into safe ground.",
    "sectionsKo": [
      {
        "heading": "어려운 이야기일수록 산책길에서 꺼내게 되는 경험",
        "paras": [
          "오랜만에 꺼내는 진지한 고민이나 조금 미안했던 일을 이야기해야 할 때, 밝은 조명의 카페 테이블에 정면으로 마주 앉으면 왠지 모르게 입이 잘 떨어지지 않습니다. 내 말 한마디에 변하는 상대의 미세한 눈빛과 표정이 실시간으로 정면에 들어오다 보니 무의식중에 긴장하게 되기 때문입니다.",
          "그런데 저녁을 먹고 나와 한강공원이나 조용한 동네 산책길을 나란히 걷기 시작하면 신기하게도 분위기가 달라집니다. 선선한 강바람을 맞으며 15분쯤 발을 맞추어 걷다 보면, 아까 식당에서는 차마 꺼내지 못했던 요즘의 속마음이나 미래에 대한 진솔한 이야기가 물 흐르듯 자연스럽게 이어집니다.",
          "주변을 둘러봐도 깊은 대화를 나누며 오래 사귄 커플일수록 시끄러운 실내보다 저녁 산책을 유독 좋아하는 모습을 자주 보게 됩니다.",
          "심리 상담가들도 내담자가 너무 긴장해 말을 잇지 못할 때 마주 앉은 의자 대신 창밖을 나란히 바라보는 자리 배치나 가벼운 산책 상담을 활용하곤 합니다. 사람의 마음이 열리기 위해서는 물리적인 시선의 각도부터 편안해져야 하기 때문입니다."
        ],
        "figure": {
          "img": "maison-iso-44.webp",
          "caption": "노을이 번지는 한강변 계단 데크, 반짝이는 물결을 바라보며 나란히 앉아 하루의 열기를 식히는 저녁."
        }
      },
      {
        "heading": "걷기의 리듬이 뇌의 방어벽을 낮추는 원리",
        "paras": [
          "여기에는 심리학적으로도, 생리학적으로도 아주 흥미로운 이유가 숨어 있습니다. 우선 두 사람이 정면이 아니라 같은 앞쪽 풍경을 바라보며 나란히 서면, 시선이 부딪힐 때 생기는 미묘한 압박감이 사라집니다. 대화 중간에 잠깐 침묵이 흘러도 어색하게 눈을 피할 필요 없이 그저 흐르는 강물이나 가로수를 함께 바라보면 그만이기 때문입니다.",
          "게다가 일정한 속도로 왼발과 오른발을 번갈아 내딛는 걷기 운동은 우리 뇌의 불안 중추를 차분하게 달래 주고, 생각을 유연하게 이어 주는 혈류를 늘려 줍니다. 방 안에 가만히 앉아 고민할 때는 막막하게 꼬여만 보이던 문제도 산책을 하고 돌아오면 한결 담백하게 정리되는 이유입니다.",
          "옆 사람의 발소리와 내 발소리가 자연스럽게 어우러지면서 두 사람은 말을 섞기 전부터 이미 같은 편이라는 깊은 유대감을 느끼게 됩니다."
        ],
        "figure": {
          "img": "maison-iso-73.webp",
          "caption": "늦은 오후 서울숲 자갈 산책로, 자전거와 러너들이 스쳐 가는 옆길에서 긴 그림자를 드리우며 걷는 두 사람."
        }
      },
      {
        "heading": "함께 걸은 길과 그날의 맥박을 남겨 두는 일",
        "paras": [
          "그렇게 속 깊은 이야기를 나누며 한 시간 남짓 걸었던 밤의 산책길은 시간이 지나도 오래 기억하고 싶은 소중한 장면이 됩니다. 사이 앱의 ‘함께 데이트하기’는 두 사람이 나란히 걸은 경로와 걸음 수, 그리고 그 길 위에서 함께 뛰었던 심박의 흐름을 한 장의 기록 카드로 달력에 고스란히 남겨 줍니다.",
          "특별한 비용도 준비도 필요 없는 저녁 산책 한 바퀴가 두 사람의 마음을 가장 가깝게 이어 주는 시간임을 기억해 두면 좋겠습니다.",
          "혹시 요즘 연인과 나누고 싶은 진지한 이야기가 있는데 마땅한 타이밍을 찾지 못해 망설이고 있었다면, 시끄러운 식당 대신 해 질 무렵 강변이나 조용한 공원 산책로를 골라 보세요. 나란히 걷는 20분의 발걸음이 어떤 어색함보다 먼저 두 사람의 마음을 부드럽게 열어 줄 것입니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Words That Wait Until You Step Outside",
        "paras": [
          "Across a brightly lit café table, sharing a vulnerable worry or tender apology can feel oddly daunting under direct eye contact.",
          "Step out onto a riverside path by the Han River, however, and fifteen minutes of walking side by side often unlocks the exact honesty that stayed hidden indoors."
        ],
        "figure": {
          "img": "maison-iso-44.webp",
          "caption": "Sitting side by side on riverside steps watching sunset light settle over the water."
        }
      },
      {
        "heading": "Why Shared Horizons Soften Defensiveness",
        "paras": [
          "Looking toward the same view removes the subtle pressure of face-to-face scrutiny; natural pauses simply blend into watching the water.",
          "Meanwhile, rhythmic walking calms the brain's stress centers and lets tangled thoughts flow freely."
        ],
        "figure": {
          "img": "maison-iso-73.webp",
          "caption": "Strolling hand in hand along a sunlit park path as cyclists blur softly by."
        }
      },
      {
        "heading": "Keeping the Path and Pulse of That Walk",
        "paras": [
          "Date Together quietly saves your walking route, steps, and paired pulse onto your shared calendar — preserving the night a simple stroll brought you closer.",
          "Whenever a tender topic feels hard to raise indoors, invite your partner on a twilight walk — twenty minutes in stride softens almost anything."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "turning-your-phone-face-down-at-the-dinner-table",
    "num": "18",
    "category": "date",
    "readMin": 6,
    "date": "2026. 10",
    "img": "maison-iso-18.webp",
    "heroCaptionKo": "거리의 움직임이 담장 너머로 흐르는 저녁 중정 테라스, 불 켜진 화면 하나 없이 서로의 눈빛에만 집중한 식탁.",
    "heroCaptionEn": "An evening courtyard terrace seen from above — leaning in across a quiet table with zero glowing screens.",
    "titleKo": "식탁 위 스마트폰을 뒤집어 두기만 해도 대화가 달라진다",
    "titleEn": "Simply Turning Your Phone Face-Down Changes Dinner",
    "deckKo": "알림이 울리지 않아도 테이블 위에 놓인 검은 화면 하나가 우리의 대화를 얼마나 얕게 만드는지 알고 계신가요.",
    "deckEn": "Even on silent mode, a visible screen on the table quietly taxes the depth of face-to-face conversation.",
    "quoteKo": "사랑하는 사람 앞에서 화면을 치운다는 건, 지금 이 시간만큼은 세상의 어떤 소식보다 네 목소리가 가장 중요하다는 무언의 고백입니다.",
    "quoteEn": "Putting your screen out of sight tells the person across from you: nothing in the world outranks your voice right now.",
    "sectionsKo": [
      {
        "heading": "습관처럼 식탁 위에 올려두는 세 번째 참석자",
        "paras": [
          "분위기 좋은 식당에 마주 앉아 메뉴를 고른 뒤 우리가 거의 무의식적으로 하는 행동이 있습니다. 주머니나 가방에서 스마트폰을 꺼내 식탁 한쪽 귀퉁이에 자연스럽게 올려두는 일입니다. 물론 예의를 지키기 위해 진동이나 무음으로 해 두고 대화 도중에 일부러 만지작거리지는 않습니다.",
          "하지만 이야기 도중 테이블 위에서 화면이 반짝하고 한 번 켜지기만 해도 시선은 본능적으로 0.5초쯤 아래로 쏠립니다. 별것 아닌 광고 알림인 걸 확인하고 곧바로 고개를 들어 ‘응, 그래서 어떻게 됐어?’라고 되묻지만, 방금 전까지 깊어지려던 이야기의 흐름에는 이미 미세한 금이 간 뒤입니다.",
          "더 놀라운 사실은 화면에 아무 불빛이 들어오지 않고 잠잠히 꺼져 있을 때조차 그 영향력이 사라지지 않는다는 점입니다."
        ],
        "figure": {
          "img": "maison-iso-39.webp",
          "caption": "오후 빛이 내려앉은 성수동 벽돌 중정, 바깥 복도의 움직임 너머로 마주 서서 다정히 안부를 묻는 순간."
        }
      },
      {
        "heading": "보지 않아도 마음을 빼앗는 ‘단순 노출’의 힘",
        "paras": [
          "미국 텍사스 대학교와 영국의 심리학 연구팀들이 진행한 유명한 대화 실험들이 있습니다. 처음 만나거나 친한 두 사람이 10여 분간 대화를 나눌 때, 한 그룹은 식탁 위에 휴대폰을 올려두게 하고 다른 그룹은 휴대폰을 가방 속이나 보이지 않는 곳에 넣어 두게 했습니다. 두 그룹 모두 실험 내내 휴대폰을 한 번도 만지지 않았습니다.",
          "그런데 대화가 끝난 뒤 설문을 해보니 결과는 놀라웠습니다. 식탁 위에 휴대폰이 그냥 보이기만 했던 그룹은 가방에 넣어 둔 그룹에 비해 ‘상대방이 내 말에 깊이 공감해 주었다’고 느끼는 점수와 대화의 친밀도가 뚜렷하게 낮았습니다. 휴대폰이 시야에 들어와 있는 것만으로도 우리 뇌의 일부가 ‘혹시 연락이 오지 않을까’ 경계하느라 눈앞의 연인에게 100% 몰입하지 못했기 때문입니다.",
          "스마트워치를 차고 데이트를 할 때 손목이 울려 무심코 시계를 흘끔거리는 동작 역시 상대방에게는 ‘지금 나랑 있는 시간이 지루한가?’라는 서운한 인상을 남기기 쉽습니다.",
          "생각해 보면 일주일 내내 수많은 업무 연락과 단톡방 알림에 시달리다 겨우 마주 앉은 두 사람만의 저녁 시간입니다. 한두 시간쯤 휴대폰을 가방 깊숙이 넣어 둔다고 해서 세상에 큰일이 일어나는 경우는 거의 없습니다. 정작 우리가 놓치기 쉬운 건 바로 지금 내 눈앞에서 웃고 있는 연인의 표정입니다."
        ],
        "figure": {
          "img": "maison-iso-87.webp",
          "caption": "현대적인 한옥 석조 중정 마루 끝, 흔들리는 나뭇가지 그림자를 바라보며 나란히 앉아 쉬는 고요한 오후."
        }
      },
      {
        "heading": "마주 앉은 식탁의 시선을 온전히 지키기 위하여",
        "paras": [
          "사이가 스마트 링 바깥쪽에서 작은 LED 불빛 하나, 진동 모터 하나까지 끝내 모두 덜어낸 이유는 이 실험들이 말해주는 진실 때문이었습니다. 두 사람이 마주 앉아 눈을 맞추고 웃는 그 소중한 시간만큼은 기술이 절대 끼어들어서는 안 된다고 믿었기 때문입니다.",
          "오늘 저녁 연인과 마주 앉는다면 스마트폰을 가방 속에 넣어 두거나 멀찍이 뒤집어 두어 보세요. 그 작은 여백 위에서 평소보다 훨씬 깊고 다정한 이야기가 피어날 것입니다.",
          "식탁 위에는 두 사람의 물잔과 따뜻한 온기, 그리고 손가락 위에 조용히 빛나는 플랫 반지만 남겨 두세요. 작은 화면 하나를 시야에서 치우는 것만으로도 오늘 저녁 우리가 나누는 대화의 깊이는 어제와 전혀 달라질 것입니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "The Uninvited Third Guest on the Table",
        "paras": [
          "Almost by reflex, we sit down at dinner and set our phones beside our water glasses — politely muted, of course.",
          "Yet a single brief screen wake pulls our eyes downward for half a second, breaking the fragile thread of whatever story was just unfolding."
        ],
        "figure": {
          "img": "maison-iso-39.webp",
          "caption": "Sharing a warm afternoon conversation inside a quiet sunlit courtyard."
        }
      },
      {
        "heading": "Even Silent Screens Tax Our Attention",
        "paras": [
          "Landmark psychological studies on the 'mere presence' of smartphones found that simply leaving a silent, untouched phone visible on a table lowered perceived empathy and closeness compared to keeping phones tucked inside a bag.",
          "Part of the brain stays subtly tethered to the device — just as glancing at a buzzing smartwatch mid-sentence quietly chips away at intimacy."
        ],
        "figure": {
          "img": "maison-iso-87.webp",
          "caption": "Resting side by side on a minimalist courtyard timber edge in soft afternoon light."
        }
      },
      {
        "heading": "Protecting Eye Contact Across the Table",
        "paras": [
          "SAI omitted every outward screen and vibration motor for one simple reason: when two people sit across from each other, technology should disappear completely.",
          "Tucking phones out of sight for a single hour leaves room for the one thing you actually came to dinner for: each other's eyes and voice."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "clearer-than-thousands-of-photos-in-your-camera-roll",
    "num": "19",
    "category": "date",
    "readMin": 6,
    "date": "2026. 09",
    "img": "maison-iso-19.webp",
    "heroCaptionKo": "연말 저녁 명동 거리, 수많은 인파가 장노출로 흐르는 한복판에서 서로의 손을 잡고 선명히 멈춰 선 두 사람.",
    "heroCaptionEn": "Year-end winter evening in Myeongdong — hundreds of shoppers flow in soft motion blur around two joined hands.",
    "titleKo": "사진첩 속 수천 장의 사진보다 선명한 그날의 맥박 기록",
    "titleEn": "Clearer Than Thousands of Photos: Remembering How Your Heart Beat That Day",
    "deckKo": "휴대폰 용량이 가득 차도록 사진을 찍어도 정작 그때 우리의 떨림은 잊히곤 합니다. 풍경 너머의 감정을 간직하는 방식.",
    "deckEn": "Camera rolls overflow with scenery, yet rarely preserve how warmly our hearts beat inside those moments.",
    "quoteKo": "사진이 우리가 어디에 있었는지를 보여준다면, 심박의 흔적은 그날 우리가 얼마나 설레고 편안했는지를 조용히 증언합니다.",
    "quoteEn": "Photographs show where we stood; a trace of our pulse remembers how deeply we felt.",
    "sectionsKo": [
      {
        "heading": "수만 장의 사진 속에서 흐려지는 기억들",
        "paras": [
          "스마트폰 사진첩을 열어 보면 지난 몇 년 동안 찍은 음식 사진, 카페 인테리어, 여행지 풍경이 수만 장씩 쌓여 있습니다. 찍을 때는 분명 오래 간직하고 싶어서 셔터를 눌렀지만, 정작 다시 들춰보는 사진은 그중 극히 일부에 불과합니다. 심지어 완벽한 구도로 사진을 남기느라 정작 눈앞의 노을과 연인의 표정을 충분히 눈에 담지 못하고 지나쳐 버리는 날도 있습니다.",
          "시간이 흐른 뒤 우리가 진짜 그리워하는 건 그날 먹었던 파스타의 접시 모양이 아닙니다. 처음 손을 잡았을 때 손끝에서 전해지던 긴장감, 밤바다 앞을 걸을 때 차분하게 가라앉던 공기, 오랜만에 재회해 마주 웃었을 때 빠르게 뛰던 가슴의 온도 같은 보이지 않는 감각들입니다.",
          "눈으로 본 모습만 남기는 사진 한 장으로는 그날 우리 몸을 스쳐 지나갔던 생생한 떨림까지 온전히 붙잡아 두기 어렵습니다.",
          "물론 여행지의 풍경 사진도 소중하지만, 시간이 많이 흐른 뒤 우리를 진짜 미소 짓게 하는 건 완벽하게 연출된 사진보다 그날의 공기와 감정이 고스란히 묻어 있는 작은 조각들입니다. 다이어리 사이에 끼워 두었던 영화표 한 장이나 짧은 메모 한 줄이 수백 장의 사진보다 더 뭉클하게 다가오는 것처럼요."
        ],
        "figure": {
          "img": "maison-iso-49.webp",
          "caption": "연말 불빛이 반짝이는 겨울 광장, 흐르는 수많은 사람들 한가운데서 지도를 함께 보며 서 있는 두 사람."
        }
      },
      {
        "heading": "감정이 움직인 순간을 뇌가 기억하는 방식",
        "paras": [
          "뇌과학에서 기억을 연구하는 학자들은 우리가 모든 시간을 공평하게 기억하지 않는다고 말합니다. 평범하게 흘러간 10시간은 금세 잊히지만, 마음이 크게 설레거나 깊은 안도감을 느꼈던 짧은 1분은 수년이 지나도 어제 일처럼 선명하게 떠오릅니다. 감정이 움직일 때 심장 박동과 호흡이 변하면서 뇌에 ‘이 순간은 소중하니 진하게 밑줄을 그어 두라’는 신호를 보내기 때문입니다.",
          "만약 풍경 한 조각과 짧은 메모 옆에 그 순간 실제로 뛰고 있던 내 심박의 물결이 함께 남아 있다면 어떨까요. 인위적으로 꾸며낸 포즈가 아니라, 그때 내 몸이 느꼈던 가장 순수하고 정직한 흔적이 사진 위에 겹쳐지는 셈입니다.",
          "설레서 조금 빠르게 뛰던 고백의 밤도, 나란히 앉아 아무 말 없이 쉬며 잔잔하게 흘러가던 일요일 오후의 맥박도 모두 세상에 단 하나뿐인 두 사람의 무늬가 됩니다."
        ],
        "figure": {
          "img": "maison-iso-78.webp",
          "caption": "연말 조명이 켜진 도심 백화점 광장, 수백 명의 겨울 인파가 흐르는 가운데 손을 꼭 잡고 걷는 두 사람."
        }
      },
      {
        "heading": "보여주기 위한 기록이 아닌, 둘만이 꺼내 보는 일기장",
        "paras": [
          "누군가에게 자랑하기 위해 보정하고 올리는 SNS 게시물과 달리, 두 사람만의 달력에 차곡차곡 쌓이는 순간과 심박 기록은 오직 우리 둘만을 위한 조용한 일기장입니다.",
          "계절이 바뀌고 일상이 무뎌질 때쯤 지난봄과 여름의 심박 카드들을 하나씩 열어보면, 우리가 얼마나 많은 순간 서로를 떠올리며 두근거렸는지 다시금 선명하게 만져질 것입니다.",
          "오늘 연인과 걷다가 문득 마음이 따뜻해지는 순간이 찾아오면, 완벽한 각도를 찾으려 애쓰기보다 눈에 보이는 그대로의 풍경 위에 지금 내 심장의 20초를 가볍게 포개어 남겨 보세요. 먼 훗날 다시 펼쳐 보았을 때 그날의 바람 냄새까지 다시 불러와 주는 가장 생생한 책갈피가 되어 줄 것입니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Thousands of Snapshots, Fading Feelings",
        "paras": [
          "Our phones hold tens of thousands of plates, cafés, and travel views — yet scrolling back rarely revives how it actually felt to hold hands there.",
          "What we miss years later is never the plating of dinner, but the quiet flutter or deep calm inside our chest."
        ],
        "figure": {
          "img": "maison-iso-49.webp",
          "caption": "Standing close together under warm winter lights while year-end crowds flow past."
        }
      },
      {
        "heading": "How Emotion Underlines Memory",
        "paras": [
          "Neuroscience shows that moments of genuine warmth or excitement leave vivid memories because shifts in pulse and emotion signal the brain to underline the scene.",
          "Pairing a passing view with twenty live seconds of your actual heartbeat captures an unposed truth no filter can imitate."
        ],
        "figure": {
          "img": "maison-iso-78.webp",
          "caption": "Walking hand in hand through warm winter plaza light amid flowing holiday crowds."
        }
      },
      {
        "heading": "A Private Diary Built Only for Two",
        "paras": [
          "Unlike public social feeds, your shared calendar collects quiet pulse keepsakes meant solely for the two of you to revisit as seasons pass.",
          "Instead of staging the perfect shot, pair the honest view before you with twenty seconds of your pulse — a bookmark that brings back how the air felt."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "when-two-strides-naturally-fall-into-step",
    "num": "20",
    "category": "date",
    "readMin": 6,
    "date": "2026. 09",
    "img": "maison-iso-20.webp",
    "heroCaptionKo": "노을빛이 감도는 강변 러닝 트랙, 스쳐 가는 자전거들 사이에서 똑같은 보폭과 박자로 나란히 달리는 두 사람.",
    "heroCaptionEn": "Dusk along a riverside path — jogging side by side in naturally synchronized stride.",
    "titleKo": "함께 뛰거나 걸을 때 두 사람의 발걸음이 자연스레 맞춰지는 순간",
    "titleEn": "When Two Strides Naturally Fall Into Step Together",
    "deckKo": "키도 보폭도 다른 두 사람이 나란히 걷고 달리다 보면 어느새 같은 박자로 땅을 딛고 있습니다. 몸을 움직이는 데이트가 주는 건강한 유대감.",
    "deckEn": "Even with different heights and paces, partners walking or running together soon strike the ground in unison.",
    "quoteKo": "기록을 단축하려고 달리는 혼자의 러닝과 달리, 연인과 맞추어 달리는 저녁의 러닝은 서로의 속도를 배려하는 가장 기분 좋은 대화입니다.",
    "quoteEn": "Solo runs chase faster splits; running beside the person you love is a moving conversation in mutual pace.",
    "sectionsKo": [
      {
        "heading": "식사와 영화 대신 운동화 끈을 묶는 저녁 데이트",
        "paras": [
          "최근 몇 년 사이 한국의 이삼십 대 커플들 사이에서 가장 자연스럽게 자리 잡은 데이트 풍경 중 하나가 바로 저녁 산책과 러닝입니다. 늘 똑같이 밥을 먹고 카페에 갔다가 헤어지는 실내 데이트에서 벗어나, 퇴근 후 편한 운동복 차림으로 한강공원이나 서울숲, 집 근처 천변에서 만나 나란히 달리는 커플들이 부쩍 늘었습니다.",
          "함께 땀을 흘리는 데이트에는 묘한 해방감이 있습니다. 하루 종일 책상 앞에 앉아 머리로만 씨름하던 복잡한 일들을 시원한 밤바람 속에 털어낼 수 있고, 잘 보이기 위해 애써 꾸미지 않은 편안한 모습으로 마주해도 서로가 더 건강하고 반갑게 느껴지기 때문입니다.",
          "무엇보다 재미있는 장면은 키와 다리 길이, 평소의 걷는 속도가 서로 다른 두 사람이 나란히 걷거나 뛰기 시작한 지 몇 분 지나지 않아 똑같은 박자로 발을 내딛고 있는 모습입니다."
        ],
        "figure": {
          "img": "maison-iso-53.webp",
          "caption": "해 질 무렵 강변 산책로, 가벼운 달리기를 마친 뒤 호흡이 가라앉을 때까지 나란히 천천히 걷는 저녁."
        }
      },
      {
        "heading": "서로의 보폭을 배려할 때 일어나는 몸의 조화",
        "paras": [
          "보행 연구자들이 실제로 연인과 일반 동행자들의 걸음걸이를 측정해 본 실험이 있습니다. 남성이 혼자 걸을 때의 평균 속도는 꽤 빠르고 여성의 평균 보폭은 상대적으로 좁지만, 사랑하는 연인과 나란히 걸을 때 남성은 무의식중에 자신의 걸음 속도를 약 7% 이상 자연스럽게 늦추어 상대의 편안한 리듬에 맞추는 경향을 보였습니다.",
          "누가 시키거나 의식해서 계산한 행동이 아닙니다. 옆 사람의 숨소리가 가빠지지 않는지 귀 기울이며 내 발걸음을 조금씩 조절하는 배려가 몸에 저절로 배어 나오는 것입니다. 이렇게 같은 리듬으로 움직일 때 우리 뇌에서는 스트레스를 녹이고 친밀감을 높여 주는 엔도르핀이 혼자 운동할 때보다 훨씬 풍부하게 분비됩니다.",
          "손목을 꽉 조이는 묵직한 스포츠 시계 없이 가벼운 반지 하나만 끼고 나서면, 달리는 내내 땀이 차거나 거추장스러운 느낌 없이 오직 두 사람의 호흡과 발걸음에만 집중할 수 있습니다.",
          "처음부터 5km나 10km를 쉬지 않고 달려야 한다는 부담을 가질 필요도 전혀 없습니다. 2분쯤 가볍게 뛰다가 숨이 차오르면 3분 동안 손을 잡고 천천히 걷고, 다시 바람이 기분 좋아지면 나란히 뛰어 보는 ‘천천히 달리기’면 충분합니다. 옆 사람과 짧은 대화를 나눌 수 있을 정도의 편안한 심박수 구간이 몸의 피로를 풀기에도 가장 좋습니다."
        ],
        "figure": {
          "img": "maison-iso-88.webp",
          "caption": "노을 진 강변 보행로, 빠르게 지나가는 자전거들 옆에서 미니멀한 자전거를 끌며 나란히 걷는 산책."
        }
      },
      {
        "heading": "숫자 경쟁 대신 함께 흘린 땀을 기억하기",
        "paras": [
          "1km를 몇 분 몇 초에 뛰었는지 경쟁할 필요는 없습니다. 숨이 차오르면 잠시 걸으며 편의점 물 한 병을 나누어 마시고, 다시 천천히 호흡을 맞춰 달렸던 그 저녁의 코스와 두 사람의 심박 리듬이 공유 달력에 나란히 남는 것만으로 충분합니다.",
          "건강해지는 기쁨과 사랑하는 사람과 함께하는 즐거움이 하나로 만나는 저녁, 두 사람의 계절은 훨씬 단단하고 활기차게 채워집니다.",
          "이번 주 평일 저녁이나 주말 오후, 거창한 약속 대신 가벼운 운동화 차림으로 집 앞 공원에서 만나 보세요. 나란히 맞춘 발소리와 기분 좋게 오른 두 사람의 맥박이 일주일 동안 쌓였던 묵은 피로를 가장 산뜻하게 씻어 줄 것입니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Trading Crowded Cafés for Laced-Up Sneakers",
        "paras": [
          "Across Seoul's parks and riverside paths, evening runs and brisk walks have quietly become a favorite ritual for couples in their twenties and thirties.",
          "Shaking off desk-bound tension in cool night air brings an easy, unpretentious closeness indoor dates rarely match."
        ],
        "figure": {
          "img": "maison-iso-53.webp",
          "caption": "Cooling down side by side along the evening river after a shared run."
        }
      },
      {
        "heading": "The Quiet Science of Matching Strides",
        "paras": [
          "Gait researchers found that romantic partners unconsciously adjust their natural walking speeds toward a comfortable middle ground — releasing more mood-lifting endorphins together than solo exercise.",
          "Without a heavy sports watch trapping sweat on the wrist, a 2.6-gram ring lets both of you focus purely on breath and stride."
        ],
        "figure": {
          "img": "maison-iso-88.webp",
          "caption": "Walking calmly side by side with a bicycle along a sunset riverside promenade."
        }
      },
      {
        "heading": "Keeping Shared Routes Rather Than Split Times",
        "paras": [
          "No pace targets required — preserving the riverside loop you ran together and your paired heartbeats is reward enough.",
          "Even alternating two minutes of easy jogging with three minutes of walking side by side clears away a week of desk fatigue."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "one-minute-pause-for-couples-planning-a-wedding",
    "num": "21",
    "category": "date",
    "readMin": 6,
    "date": "2026. 09",
    "img": "maison-iso-21.webp",
    "heroCaptionKo": "주말 오후 분주하게 흐르는 도산대로변, 작은 돌 벤치에 앉아 손을 맞잡고 1분의 숨을 고르는 예비부부.",
    "heroCaptionEn": "Weekend afternoon along a busy Seoul avenue — pausing hand in hand inside a quiet limestone alcove.",
    "titleKo": "결혼을 준비하며 가장 바빠진 두 사람에게 필요한 1분의 쉼표",
    "titleEn": "A One-Minute Pause for Couples Busy Planning Their Wedding",
    "deckKo": "예식장과 스튜디오, 가전과 예산을 비교하느라 주말마다 숙제를 해치우듯 만나는 예비부부에게 건네는 이야기.",
    "deckEn": "When weekend dates turn into spreadsheet reviews and venue tours, how to remember why you chose each other.",
    "quoteKo": "결혼 준비라는 긴 달리기 속에서 잃지 말아야 할 건 완벽한 식순이 아니라, 우리가 왜 평생을 함께하기로 했는지 떠올리는 다정한 눈빛입니다.",
    "quoteEn": "Through months of wedding logistics, what matters most is never the flawless schedule, but remembering why you chose a life together.",
    "sectionsKo": [
      {
        "heading": "주말 데이트가 ‘회의 시간’으로 바뀌어 갈 때",
        "paras": [
          "결혼을 약속한 순간의 벅찬 감동이 채 가시기도 전에, 한국의 예비부부 앞에는 끝이 보이지 않는 결정의 목록이 펼쳐집니다. 일 년 전부터 서둘러야 한다는 예식장 투어를 시작으로 스튜디오·드레스·메이크업 상담, 신혼집 대출과 인테리어, 양가 인사와 청첩장 모임까지 매주 결정하고 계약해야 할 일들이 쉴 새 없이 밀려옵니다.",
          "어느 순간부터 두 사람이 카페에 마주 앉아도 테이블 위에는 공유 스프레드시트와 견적서가 먼저 펼쳐집니다. 예전에는 손잡고 계절 이야기를 나누던 주말 오후가 마치 작은 프로젝트 팀의 주간 회의처럼 변해 버리는 것입니다.",
          "둘 다 잘해보려고 애쓰는 과정인데도 예산과 선택의 기준이 조금씩 어긋나다 보면 평소에는 한 번도 다투지 않던 커플조차 쉽게 날이 서고 지치곤 합니다."
        ],
        "figure": {
          "img": "maison-iso-74.webp",
          "caption": "금요일 저녁 7시 반 도심 도로변, 흐르는 불빛들 앞에서 반갑게 만나 주말의 시작을 여는 두 사람."
        }
      },
      {
        "heading": "준비의 피로가 사랑의 피로로 번지지 않게 하려면",
        "paras": [
          "결혼 준비 기간을 건강하게 지나온 부부들에게 비결을 물어보면 아주 단순하고도 분명한 대답이 돌아옵니다. 일주일에 단 두 시간만이라도 ‘결혼 이야기 금지 시간’을 정해 두고, 연애 초반처럼 아무 목적 없이 손을 잡고 걷거나 조용히 쉬는 시간을 꼭 지켰다는 것입니다.",
          "우리 뇌는 끊임없이 가격을 비교하고 미래의 위험을 계산할 때 큰 피로를 느낍니다. 그 피로가 채 풀리지 않은 상태에서 대화를 이어가면 상대방이 내 편이 아니라 협상 상대처럼 느껴지는 착각에 빠지기 쉽습니다.",
          "상담 일정을 마치고 돌아온 일요일 밤, 각자의 방에 누워 서로의 수고했던 심박 흐름을 보며 1분 동안 천천히 숨을 맞추는 시간은 ‘오늘도 우리 참 애썼다, 결국 우리는 같은 편이야’라고 서로를 다독이는 가장 조용한 포옹이 됩니다.",
          "견적서 숫자 하나, 하객 명단 한 줄을 두고 의견이 조금 다를 때마다 ‘우리가 이렇게 안 맞았나’ 하고 덜컥 겁을 먹을 필요도 없습니다. 평생 각자 다른 환경에서 살아온 두 사람이 처음으로 큰 행사를 함께 치르며 손발을 맞춰 보는 당연한 연습 과정일 뿐이니까요. 서툰 것이 자연스럽다고 인정하는 순간 어깨에 들어갔던 힘이 절반쯤 빠집니다."
        ],
        "figure": {
          "img": "maison-iso-81.webp",
          "caption": "주말 오후 긴 대기 줄이 흐르는 바깥 거리 너머, 한적한 중정 안에서 둘만의 여유로운 걸음을 누리는 데이트."
        }
      },
      {
        "heading": "식장이 아닌 그 이후의 매일 아침을 위한 반지",
        "paras": [
          "화려한 조명 아래서 단 30분 동안 치러지는 예식보다 훨씬 길고 소중한 건, 결혼식이 끝난 뒤 두 사람이 함께 맞이할 수천 번의 평범한 아침과 저녁입니다.",
          "서랍 속에 모셔 두는 예물이 아니라 매일의 잠과 걸음, 서로를 향한 작은 배려를 조용히 이어 주는 일상 속의 커플링으로서 사이는 두 사람의 새로운 시작 곁에 머물고 싶습니다.",
          "오늘 밤만큼은 체크리스트 앱을 잠시 닫아 두고, 처음 결혼을 결심했던 날의 그 설레고 든든했던 마음으로 돌아가 서로에게 짧은 심박 안부 하나를 건네 보세요. 식장의 꽃 장식 색깔은 몇 년 뒤면 흐릿해지지만, 바쁜 준비 기간 동안 서로를 아껴 주었던 다정한 기억은 평생 두 사람의 든든한 뿌리가 되어 줄 것입니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "When Weekend Dates Turn Into Planning Meetings",
        "paras": [
          "Shortly after getting engaged, couples find their weekends filled with venue tours, photography bookings, apartment budgets, and endless spreadsheets.",
          "Even deeply loving partners can feel worn thin when every café date starts feeling like a project review."
        ],
        "figure": {
          "img": "maison-iso-74.webp",
          "caption": "Meeting calmly at a glowing downtown curb as Friday evening unfolds."
        }
      },
      {
        "heading": "Keeping Logistics Fatigue From Touching Your Bond",
        "paras": [
          "Couples who navigate wedding prep gracefully often protect one simple boundary: setting aside wedding-free hours just to walk hand in hand, and sharing one slow evening breath after busy Sundays."
        ],
        "figure": {
          "img": "maison-iso-81.webp",
          "caption": "Choosing a quiet open stone courtyard away from hurried weekend queues."
        }
      },
      {
        "heading": "Made for the Thousands of Mornings After the Ceremony",
        "paras": [
          "More than a thirty-minute ceremony, marriage lives in the thousands of ordinary mornings that follow — where a quiet everyday band truly belongs.",
          "Years from now the floral arrangements will blur, while the gentleness you showed each other during busy months of preparation will anchor your marriage."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "the-quiet-luxury-of-an-unplanned-date",
    "num": "22",
    "category": "date",
    "readMin": 6,
    "date": "2026. 09",
    "img": "maison-iso-22.webp",
    "heroCaptionKo": "오후의 빛과 그림자가 천천히 이동하는 미술관 중정 계단, 아무 일정 없이 나란히 앉아 여백을 누리는 두 사람.",
    "heroCaptionEn": "Sunlit travertine steps of a Seoul museum courtyard — sitting side by side with nowhere else to hurry.",
    "titleKo": "아무것도 하지 않고 같은 공간에 머무는 데이트의 가치",
    "titleEn": "The Value of Doing Nothing Together on a Sunday Afternoon",
    "deckKo": "새로 생긴 팝업스토어와 긴 대기 줄을 따라다니느라 주말이 더 피곤해진 커플들에게 권하는 ‘비워 둔 오후’의 즐거움.",
    "deckEn": "For couples worn out by reservation lines and crowded pop-ups, the restorative joy of an unscheduled afternoon.",
    "quoteKo": "가장 기억에 남는 주말은 많은 곳을 들렀던 날이 아니라, 시간에 쫓기지 않고 서로의 옆얼굴을 천천히 바라보았던 오후입니다.",
    "quoteEn": "Our fondest weekends are rarely the busiest itineraries, but the unhurried afternoons when time stood wide open.",
    "sectionsKo": [
      {
        "heading": "쉬려고 만난 주말에 더 지쳐서 돌아오는 이유",
        "paras": [
          "금요일 밤마다 이번 주말엔 어디를 갈지 검색창을 열고 요즘 가장 유명하다는 성수동이나 한남동의 팝업스토어, 한 시간씩 줄을 서야 들어갈 수 있는 식당을 저장해 두곤 합니다. 모처럼 만나는 날이니 특별한 곳에 데려가고 싶은 예쁜 마음에서 시작된 수고입니다.",
          "하지만 막상 주말 내내 인파 속에서 대기 번호를 확인하고, 다음 예약 시간에 늦지 않으려 발걸음을 재촉하다 보면 일요일 저녁 집에 돌아왔을 때 평일 출근보다 더 진이 빠져 버리는 경우가 적지 않습니다. 정작 두 사람이 차분히 눈을 맞추고 요즘 무슨 생각을 하며 지내는지 나눈 대화는 채 30분도 되지 않는데 말입니다.",
          "어디를 가야만 좋은 데이트라는 작은 강박을 내려놓으면 주말의 풍경은 놀라울 만큼 여유로워집니다.",
          "SNS를 열면 남들은 매주 근사한 신상 공간과 여행지를 부지런히 다니는 것처럼 보여, 우리만 동네에서 조용히 시간을 보내면 왠지 주말을 허투루 쓰는 것 같은 조바심이 들기도 합니다. 하지만 남의 눈에 예뻐 보이는 데이트와 실제 두 사람의 마음이 편안해지는 데이트는 전혀 다릅니다."
        ],
        "figure": {
          "img": "maison-iso-46.webp",
          "caption": "일요일 오후의 선큰 서점 광장, 오가는 사람들 아래에서 책 한 권을 함께 들여다보는 다정한 거리."
        }
      },
      {
        "heading": "여백이 있는 시간 속에서 자라는 친밀감",
        "paras": [
          "여가와 행복을 연구하는 심리학자들은 촘촘하게 시간표를 짜서 움직이는 휴식보다, 다음 일정을 정해 두지 않은 ‘열린 시간’을 함께 보낼 때 사람들의 정서적 회복과 유대감이 훨씬 깊어진다고 말합니다. 시계를 보지 않아도 될 때 우리 뇌가 비로소 긴장을 풀고 상대의 작은 표정 변화와 주변의 계절 냄새를 온전히 느끼기 때문입니다.",
          "한적한 오전 시간의 미술관을 천천히 거닐다가 마음에 드는 그림 앞 벤치에 10분쯤 가만히 앉아 있거나, 동네 공원 그늘에 앉아 바람에 흔들리는 나뭇잎 소리를 함께 듣는 오후를 떠올려 보세요.",
          "무언가를 소비하거나 인증 사진을 남기지 않아도, 그렇게 나란히 쉬고 돌아온 날 저녁에는 두 사람의 심박과 마음 모두가 한결 맑게 가라앉아 있습니다.",
          "오히려 줄을 서고 사진을 찍느라 에너지를 다 써버린 날보다, 조용한 동네 서점에서 각자 고른 책 한 권씩을 사 들고 나와 공원 벤치에서 30분쯤 나란히 바람을 쐬었던 날에 훨씬 깊은 대화가 오가곤 합니다. 지루할 틈을 조금 남겨 두어야 그 틈으로 서로의 진심이 걸어 들어오기 때문입니다."
        ],
        "figure": {
          "img": "maison-iso-76.webp",
          "caption": "햇살이 길게 기우는 원형 석조 계단, 한적한 오후의 단차 위에 나란히 앉아 계절의 바람을 느끼는 시간."
        }
      },
      {
        "heading": "다음 주에 한 번쯤 비워 두는 반나절",
        "paras": [
          "다가오는 주말에는 식당 예약 하나만 가볍게 해두고 나머지 오후 시간은 통째로 비워 두어 보면 어떨까요. 계획이 없어서 생기는 느긋한 산책과 우연히 들어간 조용한 찻집에서의 한 시간이 두 사람에게 가장 오랜 여운을 남겨 줄 것입니다.",
          "이번 주말 하루쯤은 지도 앱의 저장 목록을 모두 꺼 두고, 집 앞 골목길에서 발길이 이끄는 대로 천천히 걸어 보세요. 아무것도 하지 않아서 비로소 채워지는 고요한 충만함이 두 사람을 기다리고 있을 것입니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Coming Home From a Weekend Date More Tired Than Friday",
        "paras": [
          "Chasing the newest pop-up stores and hour-long restaurant queues comes from a sweet wish to make weekends special — yet rushing from line to line often leaves Sunday night more exhausting than work.",
          "Letting go of the pressure to constantly 'do something' opens a different kind of afternoon."
        ],
        "figure": {
          "img": "maison-iso-46.webp",
          "caption": "Browsing an open book together inside a quiet sunken stone courtyard."
        }
      },
      {
        "heading": "How Unscheduled Hours Restore Closeness",
        "paras": [
          "Psychologists studying leisure note that open, unscheduled time deepens emotional recovery far more than tightly packed itineraries.",
          "Lingering ten quiet minutes on a museum bench or listening to wind in the trees lets both nervous systems genuinely rest together."
        ],
        "figure": {
          "img": "maison-iso-76.webp",
          "caption": "Sitting together on sunlit curved travertine tiers in late afternoon."
        }
      },
      {
        "heading": "Leaving Half of Next Saturday Blank",
        "paras": [
          "Try keeping next weekend's afternoon wide open — the unplanned walk you take instead may become your favorite hour of the month.",
          "Dates that look impressive on social feeds and dates that genuinely rest two hearts are rarely the same — leave room for quiet boredom and let closeness walk in."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "the-quiet-subway-ride-home-after-saying-goodbye",
    "num": "23",
    "category": "date",
    "readMin": 6,
    "date": "2026. 08",
    "img": "maison-iso-23.webp",
    "heroCaptionKo": "밤 10시 반의 지하철역 입구 광장, 늦은 귀갓길 흐름 속에서 계단 앞에 멈춰 마지막 인사를 나누는 여운.",
    "heroCaptionEn": "10:30 PM at a subway entrance plaza — one lingering wave on the stone steps as today's walk saves to the calendar.",
    "titleKo": "헤어지고 집으로 돌아가는 지하철 안에서의 여운",
    "titleEn": "The Quiet Subway Ride Home Right After Saying Goodbye",
    "deckKo": "역 개찰구 앞에서 손을 흔들고 돌아선 뒤 각자의 집으로 향하는 30분. 만남과 일상 사이를 부드럽게 이어 주는 시간.",
    "deckEn": "Thirty quiet minutes on the train after waving at the turnstile — the gentle bridge between together and apart.",
    "quoteKo": "좋은 데이트의 진짜 마무리는 식당 문을 나설 때가 아니라, 각자의 방에 무사히 도착해 오늘의 온기를 가만히 되짚어 보는 순간에 완성됩니다.",
    "quoteEn": "A lovely date truly ends not at the station gate, but in the quiet warmth you carry home.",
    "sectionsKo": [
      {
        "heading": "개찰구를 사이에 두고 손을 흔든 직후의 공기",
        "paras": [
          "함께 저녁을 먹고 밤거리를 걸은 뒤 지하철역 개찰구 앞이나 버스 정류장에서 인사를 나눌 때면 언제나 짧은 아쉬움이 남습니다. 한 번 더 뒤돌아 손을 흔들고 계단을 내려와 열차를 기다리는 동안, 조금 전까지 나란히 걷던 손의 온기가 아직 손끝에 선명하게 남아 있습니다.",
          "비교적 한산해진 밤 10시 반의 지하철 좌석에 앉아 어두운 창밖으로 흘러가는 한강 다리의 불빛을 바라보는 30분은 연인들에게 참 특별한 시간입니다. 오늘 나누었던 웃음과 사소한 대화들이 머릿속에서 천천히 되감기며 마음속에 차곡차곡 저장되는 시간이기 때문입니다.",
          "함께 있을 때의 설렘 못지않게, 헤어진 직후 혼자 돌아가는 길에 느끼는 이 잔잔한 행복감이 우리에게 다음 한 주를 살아갈 힘을 줍니다.",
          "특히 각자 사는 방향이 반대라 지하철 승강장 양쪽으로 갈라져 서서 서로의 열차가 올 때까지 손을 흔들던 장면은, 한국에서 연애해 본 사람이라면 누구나 마음 한편에 간직하고 있는 애틋한 풍경일 것입니다. 열차 문이 닫히고 창밖으로 멀어지는 연인의 모습을 바라볼 때 가슴 한편이 몽글해지곤 합니다."
        ],
        "figure": {
          "img": "maison-iso-42.webp",
          "caption": "밤 10시 정류장 불빛 아래, 버스의 긴 궤적이 스쳐 지나가는 동안 나란히 서서 온기를 나누는 귀갓길."
        }
      },
      {
        "heading": "만남에서 각자의 일상으로 부드럽게 건너가기",
        "paras": [
          "심리학에서는 좋은 경험이 오래 기억으로 남으려면 그 경험 직후에 짧은 ‘여운과 정리의 시간’이 필요하다고 말합니다. 헤어지자마자 곧바로 시끄러운 영상이나 업무 이메일로 머릿속을 채워 버리면 방금 나누었던 따뜻한 감정의 결이 금세 흩어지기 쉽습니다.",
          "집으로 가는 지하철 안에서 창밖을 보며 ‘오늘 같이 걸어서 참 좋았어, 조심히 들어가’라는 짧은 한 줄과 함께 차분해진 내 심박을 20초 동안 실어 보내 보세요. 그리고 집에 도착해 씻고 누운 뒤에는 공유 달력에 자동으로 정리된 오늘 우리의 산책 기록을 한 번 가볍게 들여다보는 것입니다.",
          "그 작은 마침표 하나가 데이트의 끝을 허전함이 아닌 충만함으로 바꾸어 놓습니다.",
          "집에 도착하자마자 습관처럼 다시 긴 통화를 시작하기보다, 지하철 창밖으로 흐르는 강물과 불빛을 보며 오늘 나누었던 대화를 마음속으로 한 번 더 천천히 음미해 보는 시간은 두 사람의 관계를 한층 성숙하게 만들어 줍니다."
        ],
        "figure": {
          "img": "maison-iso-54.webp",
          "caption": "밤 11시 동네 어귀 가로등 아래, 헤어지기 전 오늘 하루의 온기를 조용히 눈에 담는 밤 인사."
        }
      },
      {
        "heading": "잘 헤어져야 다음 만남이 더 편안해집니다",
        "paras": [
          "매번 헤어질 때마다 내일이 오지 않을 것처럼 잠을 아껴 가며 매달리기보다, 오늘 나눈 온기를 소중히 갈무리하고 각자의 내일을 기분 좋게 응원하며 잠드는 연인들. 그 단단하고 여유로운 뒷모습이 두 사람의 시간을 가장 오래 지켜 줍니다.",
          "무사히 현관문을 열고 들어와 신발을 벗으며 남기는 짧은 심박 한 줄, 그리고 오늘 함께 걸은 발걸음이 기록된 달력 한 페이지. 그 조용하고 단정한 마무리가 쌓여 내일 아침 다시 힘차게 각자의 일상을 시작할 수 있는 다정한 연료가 됩니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Just Past the Station Turnstile",
        "paras": [
          "Waving once more at the subway gate and stepping onto a quiet late-night car leaves the warmth of your partner's hand still vivid on yours.",
          "Those thirty quiet minutes watching bridge lights shimmer across the river let the evening's laughter settle gently into memory."
        ],
        "figure": {
          "img": "maison-iso-42.webp",
          "caption": "Waiting side by side at a warm-lit night shelter as city lights streak past."
        }
      },
      {
        "heading": "Giving Warm Moments Time to Settle",
        "paras": [
          "Memory thrives on a brief, unhurried afterglow rather than immediately scrolling noisy feeds.",
          "Sending one short 'Made it on the train — tonight was lovely' paired with twenty calm seconds of pulse turns parting ways into a gentle period at the end of the day."
        ],
        "figure": {
          "img": "maison-iso-54.webp",
          "caption": "Pausing beneath a quiet neighborhood streetlamp before saying goodnight."
        }
      },
      {
        "heading": "Parting Gently Makes Reunion Sweeter",
        "paras": [
          "Carrying tonight's warmth peacefully home to bed is what makes waking into a new week feel light.",
          "Standing on opposite subway platforms and carrying that quiet warmth all the way to your front door turns every goodbye into calm fuel for the week ahead."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "why-we-erased-every-screen-and-light-from-the-outside",
    "num": "24",
    "category": "craft",
    "readMin": 6,
    "date": "2026. 08",
    "img": "maison-iso-24.webp",
    "heroCaptionKo": "저녁의 미술관 회랑, 바깥 거리의 불빛이 흐르는 동안 아무 디지털 소음 없이 팔짱을 끼고 걷는 두 사람.",
    "heroCaptionEn": "Along a warm-lit stone colonnade at dusk — walking arm in arm untouched by outward screens or glare.",
    "titleKo": "우리가 반지 바깥에서 화면과 불빛을 모두 지운 이유",
    "titleEn": "Why We Removed Every Screen and Light From the Outside of the Ring",
    "deckKo": "더 밝게 반짝이고 더 자주 울리는 기기들 사이에서, 아무 소리도 빛도 내지 않는 금속 반지 하나가 지키는 일상의 고요함.",
    "deckEn": "In a world of buzzing wrists and glowing displays, why a silent brushed metal band protects everyday peace.",
    "quoteKo": "가장 좋은 기술은 내 시선을 빼앗으며 존재감을 자랑하는 기술이 아니라, 필요할 때만 조용히 돕고 평소에는 보석처럼 사라지는 기술입니다.",
    "quoteEn": "The finest technology never begs for your eyes; it helps quietly from within and disappears like fine jewelry.",
    "sectionsKo": [
      {
        "heading": "손목 위에서 하루에도 수십 번씩 울리는 작은 화면들",
        "paras": [
          "아침에 눈을 뜨는 순간부터 잠자리에 들 때까지 우리는 이미 너무 많은 화면에 둘러싸여 살아갑니다. 책상 위의 모니터와 손안의 스마트폰도 모자라, 이제는 손목 위의 시계까지 쉴 새 없이 진동하며 메신저 알림과 뉴스 속보, 일어나 움직이라는 재촉을 쏟아냅니다.",
          "처음에는 편리함 때문에 착용했던 기기가 어느새 나를 하루 종일 호출하는 작은 상사처럼 느껴져 서랍 속에 빼두게 되었다는 사람들의 이야기는 이제 낯설지 않습니다. 특히 어두운 영화관이나 조용한 저녁 식사 자리에서 손목을 들 때마다 번쩍하고 켜지는 화면 불빛은 분위기를 단숨에 깨뜨리곤 합니다.",
          "사이를 처음 구상할 때 디자인 팀이 칠판 가장 위에 적어 두었던 첫 번째 원칙은 ‘더하는 것이 아니라 끝까지 덜어낼 것’이었습니다."
        ],
        "figure": {
          "img": "maison-iso-56.webp",
          "caption": "차분한 오후의 야외 조각 중정, 불필요한 장식을 덜어낸 돌 조형물 앞에 나란히 멈춰 선 두 사람."
        }
      },
      {
        "heading": "평소에는 잊고 지내는 ‘조용한 기술’의 철학",
        "paras": [
          "컴퓨터 과학자 마크 와이저는 일찍이 미래의 가장 성숙한 기술을 ‘조용한 기술(Calm Technology)’이라고 불렀습니다. 안경이나 잘 만든 가구처럼 내 삶 속에 자연스럽게 녹아들어 평소에는 거기 있는지조차 의식하지 않다가, 내가 궁금해할 때만 차분하게 답을 건네는 기술이라는 뜻입니다.",
          "그래서 사이 링의 바깥면에는 작은 숫자 창도, 상태를 알리는 초록색이나 빨간색 불빛도, 손가락을 간지럽히는 진동 모터도 일절 넣지 않았습니다. 심지어 반지 안쪽에서 혈류를 읽는 광학 센서조차 피부와 빈틈없이 밀착된 안쪽에만 머물러 밖으로는 빛이 새어 나오지 않도록 어두운 스모크 블랙 몰딩으로 마감했습니다.",
          "멀리서 보아도, 가까이에서 손을 맞잡아 보아도 그저 단정하고 품위 있는 한 쌍의 커플링으로만 보이기를 바랐기 때문입니다.",
          "심지어 밤에 불을 끄고 누웠을 때조차 반지 틈새로 초록색이나 붉은색 센서 불빛이 번쩍거리며 수면을 방해하는 일이 없도록, 내측의 광학 창 위치와 밀착 구조까지 수없이 다듬었습니다. 어둠 속에서도 빛나지 않아야 진짜 좋은 잠을 지킬 수 있기 때문입니다."
        ],
        "figure": {
          "img": "maison-iso-60.webp",
          "caption": "밤 9시 반의 강변 전망 데크, 멀리 다리의 불빛과 물결이 흐르는 난간에 나란히 기대어 선 두 사람."
        }
      },
      {
        "heading": "기기가 조용해질 때 비로소 선명해지는 사람",
        "paras": [
          "반지가 말을 걸지 않으니 우리는 일하는 시간에는 일에, 연인과 마주 앉은 시간에는 연인의 눈빛에 온전히 머물 수 있습니다. 그러다 하루 중 문득 상대가 궁금해지는 아침이나 밤에만 잠시 앱을 열어 두 사람의 리듬을 확인하면 됩니다.",
          "기기의 목소리를 가장 작게 줄였을 때 두 사람의 목소리가 가장 또렷하게 들린다는 믿음, 그것이 화면 없는 반지 사이가 지키는 철학입니다.",
          "기술이 발전할수록 역설적이게도 우리가 가장 그리워하게 되는 사치는 ‘방해받지 않을 자유’입니다. 손가락 위에서 아무 소리 없이 침묵을 지키며 오직 두 사람의 리듬만을 조용히 담아내는 반지 하나가, 소란스러운 디지털 시대에 작은 안식처가 되기를 바랍니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Living Surrounded by Buzzing Wrists and Glowing Glass",
        "paras": [
          "Between monitors, phones, and vibrating smartwatches, modern days are punctuated by dozens of tiny demands for attention — even in darkened theaters or quiet restaurants.",
          "When we began designing SAI Ring, our very first rule on the wall was simple: subtract until only calm remains."
        ],
        "figure": {
          "img": "maison-iso-56.webp",
          "caption": "Contemplating a quiet stone monolith together in soft afternoon light."
        }
      },
      {
        "heading": "The Philosophy of Calm Technology",
        "paras": [
          "Designers call technology that recedes peacefully into the background until needed 'calm technology' — like a well-crafted pair of glasses or a favorite chair.",
          "SAI Ring carries zero outward displays, zero blinking LEDs, and zero vibration motors, sealing its sensors inside a dark smoked-black interior so it reads purely as fine jewelry."
        ],
        "figure": {
          "img": "maison-iso-60.webp",
          "caption": "Leaning side by side on a stone riverfront railing above shimmering night water."
        }
      },
      {
        "heading": "When Devices Grow Quiet, People Come Into Focus",
        "paras": [
          "Because the ring never interrupts you, your eyes stay on your work by day and on your partner by night — opening the app only when your heart chooses to look.",
          "Even in a pitch-dark bedroom no stray sensor glow escapes — because in a noisy era, uninterrupted quiet is the rarest luxury of all."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "why-the-inside-of-your-finger-reads-clearer-than-your-wrist",
    "num": "25",
    "category": "craft",
    "readMin": 6,
    "date": "2026. 08",
    "img": "maison-iso-25.webp",
    "heroCaptionKo": "맑은 겨울 오후의 화강암 광장, 길게 뻗은 그림자와 함께 두 손을 따뜻하게 맞잡고 걷는 연인.",
    "heroCaptionEn": "Crisp winter afternoon across a pale granite plaza — walking closely with fingers intertwined and parallel shadows.",
    "titleKo": "왜 손목이 아니라 손가락 안쪽일까",
    "titleEn": "Why the Inside of Your Finger Reads Clearer Than Your Wrist",
    "deckKo": "작은 반지 하나가 어떻게 큼직한 시계 못지않게 정교한 맥박을 읽어낼 수 있을까요. 우리 손가락 안에 숨어 있는 혈관의 비밀.",
    "deckEn": "How a slender 2.6-gram ring captures remarkably clear pulse signals — the simple anatomy of your finger.",
    "quoteKo": "손목 위 시계가 두꺼운 옷소매 위를 달리는 기차 같다면, 손가락 안쪽의 반지는 맥박이 흐르는 길목 바로 옆에 귀를 대고 있는 것과 같습니다.",
    "quoteEn": "Where a wristwatch listens through thicker tissue, a ring rests right beside the clear pulse of palmar arteries.",
    "sectionsKo": [
      {
        "heading": "병원에서 맥박 집게를 손가락 끝에 끼우는 이유",
        "paras": [
          "스마트 링을 처음 본 분들이 가장 신기해하는 질문이 있습니다. ‘이렇게 얇고 작은 반지 안에 도대체 어떻게 센서가 들어가고, 손목시계보다 작으면서 어떻게 정확하게 맥박을 읽나요?’라는 궁금증입니다.",
          "그 답을 가장 쉽게 떠올릴 수 있는 장면이 바로 병원입니다. 병원에서 맥박이나 혈중산소를 정밀하게 잴 때 간호사가 측정 집게를 손목이 아니라 언제나 ‘손가락’에 끼워 주는 모습을 본 적이 있을 것입니다. 여기에는 우리 몸의 아주 명쾌한 해부학적 이유가 있습니다.",
          "우리가 시계를 차는 손목 바깥쪽(손등 방향)은 피부가 비교적 두껍고 뼈와 힘줄이 복잡하게 지나가며, 팔을 움직일 때마다 시계가 흔들려 틈이 생기기 쉽습니다.",
          "손목시계를 차고 운동하거나 잠을 자본 분들은 시계 줄을 한 칸 조이면 답답하고, 한 칸 풀면 시계가 헛돌아 측정이 자꾸 끊기는 불편함을 겪어 보셨을 것입니다. 손목은 뼈의 단면이 납작한 타원형이라 움직일 때마다 피부와 센서 사이에 미세한 들뜸이 생길 수밖에 없기 때문입니다."
        ],
        "figure": {
          "img": "maison-iso-47.webp",
          "caption": "비 개인 뒤 젖은 돌길 교차로, 신호등 불빛이 번지는 거리를 손을 맞잡고 나란히 건너는 산책길 기록."
        }
      },
      {
        "heading": "손바닥 쪽 피부를 따라 흐르는 선명한 혈류",
        "paras": [
          "반면 반지가 감싸고 있는 손가락의 안쪽(손바닥 방향) 피부 바로 아래에는 심장에서 뻗어 나온 맑고 풍부한 작은 동맥들이 얕게 지나갑니다. 피부가 얇고 부드러워 아주 미세한 빛만 비추어도 심장이 뛸 때마다 혈관에 피가 차오르고 빠지는 물결이 손목보다 훨씬 또렷하게 잡힙니다.",
          "이를 빛으로 맥박을 읽는다는 뜻에서 ‘광학 맥파 측정’이라고 부릅니다. 신호 자체가 처음부터 깨끗하고 선명하게 들어오다 보니, 거대한 배터리로 강한 불빛을 쏘지 않아도 20초 동안의 실시간 심박 파형이나 밤사이의 미세한 심박변이도, 혈중산소 흐름까지 섬세하게 읽어낼 수 있는 것입니다.",
          "게다가 원형 반지는 손가락 둘레를 360도로 고르게 감싸고 있어, 잠을 자며 뒤척일 때도 들뜨지 않고 일주일 내내 안정적인 접촉을 유지합니다.",
          "반면 손가락 마디 아래 자리는 둥글고 고른 살결이 반지 안쪽 면을 자연스럽게 감싸 안아, 굳이 꽉 조이지 않아도 일상생활과 수면 내내 일정한 밀착감을 유지합니다. 가볍고 편안한데도 신호는 오히려 더 깨끗하게 읽히는 비결입니다."
        ],
        "figure": {
          "img": "maison-iso-66.webp",
          "caption": "살짝 서리가 내린 겨울 아침 광장, 하얀 돌바닥 위에 나란한 두 줄의 발자국을 남기며 걷는 연인."
        }
      },
      {
        "heading": "가장 정확한 자리가 가장 자연스러운 커플링의 자리",
        "paras": [
          "수천 년 전부터 연인들이 사랑을 약속하며 반지를 끼워 주던 바로 그 손가락 자리가, 생체 신호를 읽기에도 우리 몸에서 가장 이상적인 위치라는 사실은 참 근사한 우연입니다. 기술과 전통적인 약속이 가장 자연스럽게 만나는 지점에 사이 링이 놓여 있습니다.",
          "무거운 장비를 손목에 차지 않아도, 단 2.6g의 작은 고리 하나만으로 내 사람에게 가장 정확한 심장의 안부를 전할 수 있다는 것. 우리 몸의 구조에 순응하는 설계가 만든 가장 자연스러운 결과입니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Why Hospitals Clip Pulse Sensors to Your Finger",
        "paras": [
          "People meeting a smart ring for the first time often wonder how something so slim can read pulse as accurately as a full-sized watch.",
          "Recall where doctors clip an oximeter in a clinic: never on the outer wrist, always on the finger — because the outer wrist has thicker skin, tendons, and constant strap movement."
        ],
        "figure": {
          "img": "maison-iso-47.webp",
          "caption": "Stepping hand in hand onto a rain-washed evening curb."
        }
      },
      {
        "heading": "Clearer Signals Along the Palmar Side",
        "paras": [
          "Just beneath the soft skin on the palm side of your finger run rich arteries close to the surface, offering a remarkably crisp pulse wave without needing bright, power-hungry lights.",
          "Wrapped smoothly around the finger, the ring stays gently in contact even as you turn in your sleep."
        ],
        "figure": {
          "img": "maison-iso-66.webp",
          "caption": "Leaving two neat sets of footprints side by side across a frost-dusted winter plaza."
        }
      },
      {
        "heading": "Where Ancient Tradition Meets Human Anatomy",
        "paras": [
          "It is a lovely coincidence that the very place couples have worn rings for centuries happens to be the clearest place on the body to listen to the heart.",
          "Unlike flat wrists where watch straps loosen or pinch, the rounded base of the finger holds a 2.6-gram ring effortlessly flush day and night."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "finding-the-balance-of-7-5mm-flat-and-2-5mm-slim",
    "num": "26",
    "category": "craft",
    "readMin": 6,
    "date": "2026. 08",
    "img": "maison-iso-26.webp",
    "heroCaptionKo": "오후 빛이 머무는 건축 스튜디오 테라스, 거리 소음 너머 돌 테이블에서 편안하게 작업에 몰두한 일상.",
    "heroCaptionEn": "Afternoon light on an architectural terrace — working effortlessly at a stone table high above the street.",
    "titleKo": "7.5mm의 평평한 면과 2.5mm 두께를 찾기까지",
    "titleEn": "Finding the Exact Balance of a 7.5mm Flat Band and 2.5mm Wall",
    "deckKo": "연인과 손을 맞잡았을 때 이물감이 느껴지지 않고, 키보드를 칠 때도 걸리지 않는 반지의 비례는 어떻게 완성되었을까요.",
    "deckEn": "How fraction-of-a-millimeter choices make a smart ring feel effortless when holding hands or typing all day.",
    "quoteKo": "좋은 반지는 상자 안에 놓여 있을 때보다 손가락에 끼우고 주먹을 가볍게 쥐어 보았을 때 비로소 그 진가가 드러납니다.",
    "quoteEn": "A great ring proves itself not inside a velvet box, but the moment you close your hand or hold someone else's.",
    "sectionsKo": [
      {
        "heading": "0.1mm의 차이가 가장 크게 느껴지는 곳",
        "paras": [
          "우리 손가락 사이는 생각보다 훨씬 예민한 공간입니다. 옷깃의 작은 실밥이나 신발 속 모래알 하나가 하루 종일 신경 쓰이는 것처럼, 손가락에 끼우는 반지의 두께가 단 0.3mm만 두꺼워져도 주먹을 쥐거나 물컵을 잡을 때 양옆 손가락이 벌어지는 이물감이 금세 느껴집니다.",
          "특히 스마트 링은 금속 외장 안쪽에 배터리와 광학 센서, 안테나 기판을 모두 담아야 하기 때문에 자칫하면 둔탁한 너트처럼 두꺼워지기 쉽습니다. 반대로 두께만 얇게 만들려고 폭을 무작정 넓히면 손가락 마디가 답답해 보이곤 합니다.",
          "사이 링이 완성되기까지 수많은 시제품을 직접 끼고 자고 타이핑하며 찾아낸 답은 ‘폭 7.5mm, 두께 2.5mm, 무게 2.6g(작은 호수 기준)’이라는 균형점이었습니다."
        ],
        "figure": {
          "img": "maison-iso-55.webp",
          "caption": "빌딩 사이를 잇는 오후의 공중 보행교, 바쁜 걸음들 사이로 비스듬한 햇살을 맞으며 걷는 평일 한낮."
        }
      },
      {
        "heading": "굴곡 없이 평평하게 뻗은 플랫 헤어라인의 미학",
        "paras": [
          "외장 디자인에서도 사이는 유행을 타는 장식을 모두 덜어냈습니다. 겉면에 복잡한 홈이나 볼록한 굴곡을 넣는 대신, 하이 주얼리 하우스의 클래식한 웨딩 밴드처럼 반듯하고 평평하게 뻗은 ‘플랫(Flat) 실린더’ 형태를 선택했습니다.",
          "그 평평한 표면 위에는 거울처럼 번쩍이는 유광 대신, 원주 방향을 따라 머리카락보다 가느다란 결을 촘촘히 내는 헤어라인 브러시드 마감을 입혔습니다. 덕분에 형광등이나 햇빛 아래서도 차갑게 튀지 않고 은은하고 깊이 있는 광택을 머금으며, 일상 속에서 생기는 미세한 생활 흔적까지 자연스럽게 감싸 안습니다.",
          "손가락과 맞닿는 모서리 끝부분에는 아주 미세한 각도로 부드럽게 다듬는 마감을 더해, 연인과 손깍지를 끼는 순간에도 날카로운 걸림 없이 매끄럽게 감기도록 완성했습니다.",
          "내측 마감 역시 보이지 않는 곳이라 해서 소홀히 하지 않았습니다. 24시간 내내 땀과 물기, 비누 거품이 닿는 안쪽 면에는 피부 자극을 최소화한 매끄러운 스모크 블랙 몰딩을 적용해, 돌출된 센서 턱이 손가락을 누르거나 배기는 느낌 없이 한 덩어리처럼 부드럽게 이어지도록 마감했습니다."
        ],
        "figure": {
          "img": "maison-iso-83.webp",
          "caption": "오후 4시 반 트래버틴 미술관 벽면 아래, 선명한 대각선 그림자와 함께 단정히 걷는 두 사람의 실루엣."
        }
      },
      {
        "heading": "10년 뒤의 사진 속에서도 촌스럽지 않을 형태",
        "paras": [
          "전자 기기는 일 년만 지나도 구형처럼 보이기 쉽지만, 절제된 직선과 비례로 다듬은 반지는 시간이 흘러도 질리지 않습니다. 먼 훗날 두 사람이 찍은 오늘의 사진을 다시 꺼내 보았을 때도 그저 단정하고 아름다운 커플링으로 기억되기를 바랍니다.",
          "매일 아침 반지를 끼울 때마다 느껴지는 매끄러운 촉감과 손가락을 감싸는 가벼운 안정감. 눈에 띄는 화려함 대신 손끝이 먼저 알아보는 정교한 비례 속에 사이가 추구하는 장인정신이 담겨 있습니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Where Tenths of a Millimeter Matter Most",
        "paras": [
          "The space between our fingers notices everything; even a fraction of a millimeter too thick splays neighboring fingers whenever you hold a cup or type.",
          "Housing battery, antenna, and optical sensors inside a slim 2.5mm wall at 7.5mm width and 2.6 grams took countless rounds of daily wear-testing."
        ],
        "figure": {
          "img": "maison-iso-55.webp",
          "caption": "Walking serenely across a sunlit glass-and-stone skybridge."
        }
      },
      {
        "heading": "Why We Chose a Pure Flat Brushed Exterior",
        "paras": [
          "Rather than recessed grooves or flashy mirror polish, SAI Ring follows classic wedding-band architecture: a straight, flat cylinder softened with hairline satin brushing and micro-beveled inner edges.",
          "When you lace fingers with your partner, nothing catches or feels bulky."
        ],
        "figure": {
          "img": "maison-iso-83.webp",
          "caption": "Walking side by side beneath monumental travertine shadows in late afternoon."
        }
      },
      {
        "heading": "Timeless in Photographs Years From Now",
        "paras": [
          "Gadgets age overnight, while quiet proportions endure — looking simply like timeless jewelry in every photograph years down the road.",
          "Inside, a seamless hypoallergenic liner removes protruding ridges so water, soap, and twenty-four-hour wear feel smooth against the skin."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "choosing-finishes-that-flatter-two-different-hands",
    "num": "27",
    "category": "craft",
    "readMin": 6,
    "date": "2026. 07",
    "img": "maison-iso-27.webp",
    "heroCaptionKo": "삼청동 돌길의 늦은 오후, 따뜻한 베이지와 차분한 차콜 코트처럼 각자의 빛깔로 조화를 이루며 걷는 두 사람.",
    "heroCaptionEn": "Late afternoon along a granite gallery lane — warm sand cashmere and cool charcoal wool in quiet harmony.",
    "titleKo": "똑같은 색 대신 각자의 손빛에 어울리는 반지를 고르는 일",
    "titleEn": "Choosing Finishes That Suit Two Different Hands",
    "deckKo": "커플링이라고 해서 반드시 같은 색일 필요는 없습니다. 같은 플랫 실루엣 안에서 각자의 피부 톤에 가장 예쁘게 스미는 조합 찾기.",
    "deckEn": "Couple rings no longer have to match in color — sharing one silhouette while honoring each person's skin tone.",
    "quoteKo": "같은 조형을 나누어 끼되 색은 각자의 손에 가장 어울리는 것으로 고르는 일, 서로의 다름을 존중하는 연애의 모습과도 닮아 있습니다.",
    "quoteEn": "Sharing one form while choosing the shade that flatters each hand mirrors how healthy couples honor individuality.",
    "sectionsKo": [
      {
        "heading": "‘무조건 똑같은 색’이라는 공식을 넘어",
        "paras": [
          "예전에는 커플링을 맞출 때 두 사람이 당연히 똑같은 색상을 고르는 것이 정석처럼 여겨졌습니다. 그러다 보니 한 사람의 손에는 화사하게 잘 어울리는 색이 다른 한 사람의 손 위에서는 왠지 겉돌거나 답답해 보여 아쉬움을 삼키는 경우가 종종 있었습니다.",
          "요즘 웨딩 밴드와 커플 주얼리를 고르는 감각은 훨씬 자연스럽고 유연해졌습니다. 반지의 두께와 평평한 플랫 디자인, 헤어라인 결이라는 ‘조형의 언어’는 똑같이 공유하되, 메탈의 색감만큼은 각자의 피부 톤과 평소 즐겨 입는 옷차림에 맞추어 자유롭게 조합하는 방식입니다.",
          "실제로 두 사람이 손을 나란히 포개어 놓았을 때, 똑같은 색 두 개보다 은은한 로즈골드와 차분한 실버가 어우러질 때 훨씬 세련된 조화가 만들어지기도 합니다.",
          "옷차림을 떠올려 봐도 그렇습니다. 평소 따뜻한 베이지와 브라운 니트를 즐겨 입는 사람과, 차분한 블랙과 그레이 재킷을 즐겨 입는 사람의 손목과 손가락에 어울리는 금속의 온도는 자연히 다를 수밖에 없습니다. 매일 24시간 내내 내 피부 위에 얹혀 있을 반지라면 더더욱 내 손빛과 가장 편안하게 어우러지는 색이어야 손이 자주 갑니다."
        ],
        "figure": {
          "img": "maison-iso-57.webp",
          "caption": "바람에 대나무 잎이 잔잔히 흔들리는 오후의 돌길, 나란한 보폭으로 조용히 걸어가는 연인."
        }
      },
      {
        "heading": "내 손등 위에서 가장 편안하게 어우러지는 세 가지 빛",
        "paras": [
          "사이 링이 준비한 세 가지 마감은 한국인의 다양한 피부 톤 위에서 들뜨지 않도록 채도를 세심하게 낮추어 조색되었습니다. ‘브러시드 로즈골드’는 붉은 기를 과하게 띄우지 않고 은은한 살구빛 온기를 머금고 있어, 따뜻한 웜톤이나 차분한 뉴트럴 피부 톤 위에 올렸을 때 손가락이 한결 부드러워 보입니다.",
          "‘새틴 실버’는 차갑게 번쩍이는 은색이 아니라 안개 낀 듯 정제된 무광 실버 결을 지녀, 평소 스테인리스 시계를 즐겨 차거나 셔츠와 미니멀한 옷차림을 좋아하는 분들의 손에 가장 단정하게 스며듭니다.",
          "‘샴페인 골드’는 노란 기를 덜어낸 깊이 있는 골드 빛으로, 클래식한 반지의 존재감과 우아한 분위기를 선호하는 분들에게 오랜 만족감을 줍니다.",
          "상세페이지의 페어 스튜디오에서 나의 링과 연인의 링 색상을 이리저리 바꾸어 보며 두 반지가 나란히 놓였을 때의 분위기를 미리 맞추어 보는 과정도 커플들에게 설레는 시간입니다. 로즈골드와 실버의 단정한 대비도, 로즈골드와 샴페인 골드의 따뜻한 조화도 모두 근사한 한 쌍을 이룹니다."
        ],
        "figure": {
          "img": "maison-iso-86.webp",
          "caption": "비 오는 평일 오후의 철제 캐노피 아래, 빗속을 바삐 걷는 사람들 옆에서 나란히 비를 피하며 나누는 온기."
        }
      },
      {
        "heading": "닮은 듯 다른 두 사람이 만드는 한 쌍",
        "paras": [
          "취향도 피부빛도 다른 두 사람이 만나 하나의 ‘우리’를 이루듯, 각자의 손에 가장 잘 어울리는 빛깔을 고르고 같은 조형으로 묶이는 비대칭 페어링은 두 사람만의 고유한 멋을 완성해 줍니다.",
          "똑같아야만 하나가 되는 것은 아닙니다. 각자의 고유한 빛깔을 가장 아름답게 살려 주면서 나란히 놓였을 때 비로소 완성되는 한 쌍, 두 사람이 만들어 갈 연애의 모습도 그러하기를 바랍니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "Beyond Identical Colors",
        "paras": [
          "Traditionally, couple rings meant picking the exact same metal — even when a shade that glowed on one hand felt slightly off on the other.",
          "Modern couples increasingly share the exact 7.5mm flat silhouette and brushed texture while tailoring the finish to each person's undertone and wardrobe."
        ],
        "figure": {
          "img": "maison-iso-57.webp",
          "caption": "Walking side by side beside softly swaying bamboo along a granite path."
        }
      },
      {
        "heading": "Three Undertones Tuned for Everyday Wear",
        "paras": [
          "Brushed Rose Gold carries soft warmth without harsh pink; Satin Silver pairs cleanly with everyday watches and minimal tailoring; Champagne Gold offers muted classic depth."
        ],
        "figure": {
          "img": "maison-iso-86.webp",
          "caption": "Standing sheltered together beneath a dark canopy while rainy sidewalks blur past."
        }
      },
      {
        "heading": "Distinct Hands, One Shared Form",
        "paras": [
          "Choosing what flatters each hand while sharing one architectural band reflects love at its healthiest: united, yet distinctly yourselves.",
          "Previewing two distinct finishes side by side lets each partner honor their own wardrobe and skin tone while sharing one unmistakable silhouette."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "why-your-ring-size-shifts-between-morning-and-night",
    "num": "28",
    "category": "craft",
    "readMin": 6,
    "date": "2026. 07",
    "img": "maison-iso-28.webp",
    "heroCaptionKo": "낮에서 밤으로 넘어가는 노을빛 보행교 위, 퇴근길 인파 사이에서 반갑게 마주 걸어와 손을 잡는 순간.",
    "heroCaptionEn": "Golden dusk on a pedestrian bridge — meeting mid-span as day shifts into evening amid flowing commuters.",
    "titleKo": "반지 호수는 왜 아침과 저녁마다 조금씩 달라질까",
    "titleEn": "Why Your Ring Size Subtly Shifts Between Morning and Evening",
    "deckKo": "백화점 매장에서 30초 껴보고 고른 반지가 집에 와서 불편해지는 이유. 실패 없이 가장 편안한 호수를 찾는 하루의 실험.",
    "deckEn": "Why a thirty-second boutique try-on often misleads — and how twenty-four hours at home finds your true fit.",
    "quoteKo": "진짜 내 호수는 시원한 매장 조명 아래서가 아니라, 잠에서 막 깬 아침과 손을 씻는 일상 속에서 찾아집니다.",
    "quoteEn": "Your truest ring size is discovered not in thirty seconds under store lights, but across waking, washing, and sleeping.",
    "sectionsKo": [
      {
        "heading": "매장에서는 분명 딱 맞았던 반지의 배신",
        "paras": [
          "주얼리 매장에서 점원의 안내를 받아 신중하게 호수를 재고 반지를 맞췄는데, 막상 받아서 끼고 다니다 보면 아침마다 손가락이 꽉 조여 자국이 남거나 겨울철 손 씻을 때 미끄러질 듯 헐거워 당황했던 경험이 한 번쯤 있으실 것입니다.",
          "이는 호수를 잘못 재서라기보다, 우리 손가락 둘레가 하루 24시간 내내 고정되어 있는 단단한 나무막대가 아니기 때문에 생기는 자연스러운 일입니다.",
          "밤새 수평으로 누워 잠을 자는 동안에는 몸의 수분이 손끝까지 고르게 퍼지면서 아침 기상 직후 손가락이 하루 중 가장 통통하게 부어오릅니다. 반대로 낮 동안 손을 움직이고 서늘한 공기를 맞으면 저녁 무렵에는 손가락이 다시 가늘어집니다. 짠 음식을 먹은 다음 날이나 더운 여름, 추운 겨울의 실내외 기온 차이에 따라서도 반 호수 가까이나 느낌이 달라집니다."
        ],
        "figure": {
          "img": "maison-iso-58.webp",
          "caption": "저녁 7시 15분 선큰 지하철 광장, 오르내리는 인파의 흐름 너머 난간에 기대어 저녁 공기를 마시는 순간."
        }
      },
      {
        "heading": "집에서 24시간 살아보며 찾는 진짜 호수",
        "paras": [
          "게다가 일반 패션 반지와 달리 안쪽에 센서를 품은 스마트 링은 손가락 안에서 빙글빙글 헛돌지 않을 만큼 안정적으로 밀착되면서도, 하루 종일 끼고 자도 답답하지 않은 절묘한 지점을 찾아야 합니다.",
          "사이가 본품을 보내드리기 전에 6호부터 13호까지 담긴 ‘사이징 키트’를 집으로 먼저 보내드리는 이유가 여기에 있습니다. 매장에서 잠깐 끼웠다 빼는 대신, 내가 평소 자주 쓰는 검지나 중지, 약지에 직접 끼우고 하루 동안 출근도 해보고 손도 씻어 보고 하룻밤 잠도 자보는 것입니다.",
          "그렇게 아침의 미세한 부기와 저녁의 편안함을 모두 겪어 본 뒤에 고른 호수는 본품을 받아 끼는 첫날부터 마치 원래 내 손의 일부였던 것처럼 자연스럽게 감깁니다.",
          "사이징 키트를 착용해 보실 때 기억하면 좋은 아주 간단한 기준이 하나 있습니다. 반지를 손가락 뿌리까지 넣은 뒤 주먹을 가볍게 쥐었다 폈을 때 반지와 손가락 안쪽 피부 사이에 큰 틈이 생기지 않고, 반지를 손으로 잡고 살짝 돌렸을 때 겉돌지 않으면서 피부가 함께 살짝 따라 움직이는 정도가 가장 이상적인 호수입니다."
        ],
        "figure": {
          "img": "maison-iso-72.webp",
          "caption": "주말 오후 문화광장, 바쁘게 스쳐 가는 관람객들 한가운데서 나란히 멈춰 전시 지도를 함께 보는 여유."
        }
      },
      {
        "heading": "호수를 묻지 않고도 건넬 수 있는 서프라이즈 선물",
        "paras": [
          "이 방식에는 또 하나의 기분 좋은 장점이 있습니다. 연인에게 몰래 커플링을 선물하고 싶을 때 어설프게 실이나 종이로 손가락을 재려다 들킬 필요가 없다는 점입니다. 두 사람의 마감 색상만 먼저 골라 선물 상자처럼 키트를 건네고, 주말 데이트에서 서로의 손가락에 여러 호수를 끼워보며 함께 최종 호수를 확정하는 시간 자체가 또 하나의 즐거운 추억이 됩니다.",
          "조금 번거롭게 느껴질 수도 있는 이 하루의 과정이 앞으로 수년간 매일 함께할 반지의 편안함을 결정짓습니다. 서두르지 않고 아침과 밤을 온전히 지내며 내 손가락이 가장 좋아하는 자리를 천천히 찾아보시기를 권합니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "When a Store-Fitted Ring Feels Tight by Morning",
        "paras": [
          "A ring that felt just right during an afternoon boutique visit can feel snug right after waking or loose on a crisp winter walk.",
          "Because fluid redistributes while we lie flat overnight and responds to salt intake and seasonal air, finger volume naturally shifts across every twenty-four hours."
        ],
        "figure": {
          "img": "maison-iso-58.webp",
          "caption": "Pausing by a sunken station parapet while evening commuters stream below."
        }
      },
      {
        "heading": "Living With the Sizer Kit Across a Full Day",
        "paras": [
          "Sending a 6–13 sizer kit home first lets both partners test index, middle, and ring fingers through work, handwashing, and sleep before final rings ship."
        ],
        "figure": {
          "img": "maison-iso-72.webp",
          "caption": "Standing still together over an exhibition guide while weekend crowds stream past."
        }
      },
      {
        "heading": "Gifting a Pair Without Spoiling the Surprise",
        "paras": [
          "Ordering with the sizer kit also lets you surprise your partner without secretly measuring their finger — turning sizing into a shared weekend ritual.",
          "A simple test at home: close your fist gently and rotate the sizer — if skin moves slightly with the band without pinching at dawn, you have found your size."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "leaving-unworn-hours-as-honest-whitespace",
    "num": "29",
    "category": "craft",
    "readMin": 6,
    "date": "2026. 07",
    "img": "maison-iso-29.webp",
    "heroCaptionKo": "넓고 정직한 여백이 펼쳐진 오후의 석조 광장, 임의의 추정선 없이 있는 그대로의 발걸음만 남기는 기록.",
    "heroCaptionEn": "Across an expansive sunlit stone plaza — honest architectural whitespace framing two unhurried figures.",
    "titleKo": "반지를 빼둔 시간을 임의의 선으로 메우지 않는 정직함",
    "titleEn": "Why We Leave Unworn Hours as Honest Whitespace",
    "deckKo": "반지를 잠시 충전하거나 빼두었을 때 그래프가 끊어져 보이는 이유. 그럴듯한 추측 대신 여백을 택한 사이의 데이터 원칙.",
    "deckEn": "Why our charts pause cleanly when your ring is off — choosing honest negative space over guessed lines.",
    "quoteKo": "모르는 시간을 아는 척 이어 그리는 매끈한 가짜 선보다, 비어 있는 시간을 있는 그대로 비워 두는 여백이 훨씬 깊은 신뢰를 만듭니다.",
    "quoteEn": "Clean whitespace where data is absent builds far deeper trust than a smooth, invented line.",
    "sectionsKo": [
      {
        "heading": "끊기지 않는 매끈한 그래프의 유혹",
        "paras": [
          "데이터 화면을 디자인하다 보면 유혹에 빠지기 쉬운 순간이 있습니다. 사용자가 샤워를 하거나 설거지를 하며 한두 시간쯤 반지를 빼두었을 때, 그래프 중간이 뚝 끊어져 보이면 왠지 덜 예뻐 보인다는 생각에 앞뒤 숫자를 적당히 평균 내어 매끈한 곡선으로 이어 붙이고 싶어지는 유혹입니다.",
          "전문 용어로는 이렇게 빈칸의 값을 어림잡아 메우는 방식을 ‘보간법’이라고 부릅니다. 화면을 언뜻 보았을 때는 하루 종일 빈틈없이 기록된 것처럼 그럴듯해 보이지만, 그 선 안에는 실제로 내 심장이 뛰지 않았던 추측의 숫자가 섞여 들어가게 됩니다.",
          "더 나아가 반지를 빼두었던 시간의 걸음 수나 활동량을 ‘영(0)’으로 계산해 전체 평균을 깎아내리는 방식 역시 실제 내 하루를 왜곡하기는 마찬가지입니다.",
          "우리가 매일 마주하는 수많은 건강 앱들은 빈칸을 마치 실패나 게으름처럼 다루곤 합니다. 어제 기기를 잠시 빼두었다는 이유만으로 연속 달성 기록이 깨졌다며 경고를 보내거나, 일주일 평균 점수를 뚝 떨어뜨려 사용자를 은근히 재촉하는 식입니다."
        ],
        "figure": {
          "img": "maison-iso-80.webp",
          "caption": "해 질 무렵 고즈넉한 벽돌 골목길, 큰길의 분주함을 뒤로하고 가로등 불빛 아래를 천천히 걷는 저녁."
        }
      },
      {
        "heading": "아는 것만 기록하고, 비운 시간은 여백으로 남기기",
        "paras": [
          "사이의 엔지니어와 디자이너들은 처음부터 한 가지 약속을 세웠습니다. 반지가 손가락 위에서 실제로 피부와 맞닿아 읽은 생체 신호만을 점과 선으로 그리고, 반지를 빼두어 알 수 없는 시간대는 억지로 잇지 않은 채 깨끗한 여백으로 남겨 두자는 원칙입니다.",
          "일주일 평균 수면이나 심박을 계산할 때도 반지를 끼지 않았던 날을 영점으로 처리해 평균을 망가뜨리지 않고, 실제로 착용하고 측정된 날들만을 기준으로 정직하게 요약합니다.",
          "덕분에 차트 중간에 작은 여백이 보이면 ‘아, 이때는 반지를 잠시 충전기에 올려두었던 시간이구나’ 하고 누구나 직관적으로 이해할 수 있습니다.",
          "하지만 반지는 나를 감시하는 족쇄가 아니라 내 일상을 돕는 동반자여야 합니다. 반죽을 하거나 무거운 운동 기구를 잡을 때, 혹은 그저 손가락에 바람을 쐬어 주고 싶을 때 언제든 마음 편히 반지를 빼두어도 기록이 불이익을 받지 않아야 오래도록 기분 좋게 착용할 수 있습니다."
        ],
        "figure": {
          "img": "maison-iso-89.webp",
          "caption": "정갈한 대각선 석재 그리드가 펼쳐진 광장, 넓은 여백 한가운데를 나란한 보폭으로 걸어가는 두 사람."
        }
      },
      {
        "heading": "연인 사이의 신뢰도 결국 정직함에서 자라납니다",
        "paras": [
          "잘 모르는 것을 아는 척 꾸며내지 않고 있는 그대로 담백하게 보여주는 태도. 비단 차트 디자인뿐만 아니라 두 사람이 오랜 시간 믿음을 쌓아 가는 방식과도 꼭 닮아 있습니다. 사이는 앞으로도 가장 예쁜 가짜 선보다 가장 정직한 여백을 선택할 것입니다.",
          "빈칸을 다그치지 않는 여유, 그리고 측정된 순간만큼은 그 어떤 과장도 없이 정직하게 남기는 단정함. 사이가 화면 위의 작은 점과 여백 하나에도 세심하게 마음을 쓰는 이유입니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "The Temptation of Smooth, Invented Curves",
        "paras": [
          "When you take a wearable off for an hour to charge or knead dough, many apps bridge the missing gap with guessed averages so the graph looks unbroken — or count unworn hours as zeroes that drag down your weekly average.",
          "Smooth as those lines look, they blur fact with guesswork."
        ],
        "figure": {
          "img": "maison-iso-80.webp",
          "caption": "Walking unhurriedly beneath a warm streetlamp down a quiet evening lane."
        }
      },
      {
        "heading": "Drawing What Was Felt, Leaving the Rest Open",
        "paras": [
          "SAI leaves unworn intervals as clean, open whitespace and calculates averages solely from hours the ring actually rested on your hand.",
          "When you see a quiet gap on the timeline, you know right away the ring was simply resting off your finger."
        ],
        "figure": {
          "img": "maison-iso-89.webp",
          "caption": "Walking in quiet harmony across crisp diagonal stone grid lines and open whitespace."
        }
      },
      {
        "heading": "Trust Grows From Unembellished Truth",
        "paras": [
          "Never pretending to know what wasn't felt is how lasting trust grows — both in data and between two people.",
          "Taking your ring off for an hour should never break a streak or penalize your week — calm whitespace respects real life."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  },
  {
    "slug": "the-meaning-of-sai-close-without-losing-yourself",
    "num": "30",
    "category": "craft",
    "readMin": 6,
    "date": "2026. 07",
    "img": "maison-iso-30.webp",
    "heroCaptionKo": "늦은 오후의 조각공원 산책로, 서로를 삼키지 않는 반걸음의 햇살 같은 ‘사이’를 두고 나란히 걷는 두 사람.",
    "heroCaptionEn": "Golden late afternoon along a quiet park path — walking side by side with a graceful half-step of sunlit space.",
    "titleKo": "‘사이’라는 이름에 담긴 뜻 — 가깝지만 서로를 삼키지 않는 거리",
    "titleEn": "On the Name ‘SAI’: Staying Close Without Losing Yourself",
    "deckKo": "두 사람의 ‘관계’를 뜻하면서도 두 존재 사이의 ‘간격’을 뜻하는 아름다운 우리말. 우리가 꿈꾸는 가장 이상적인 연인의 모습.",
    "deckEn": "In Korean, ‘sai’ means both an intimate relationship and the space between two things — our philosophy in one word.",
    "quoteKo": "나무와 나무 사이에 햇빛과 바람이 드나들 틈이 있어야 숲이 함께 자라듯, 연인에게도 각자의 숨이 드나들 고운 ‘사이’가 필요합니다.",
    "quoteEn": "Just as trees need sunlit space between them to grow into a forest, two lovers thrive on gentle breathing room.",
    "sectionsKo": [
      {
        "heading": "두 가지 뜻을 동시에 품은 우리말, ‘사이’",
        "paras": [
          "브랜드의 이름을 지을 때 우리는 화려한 외국어 대신 매일 입에 올리는 아주 짧고 단정한 우리말 단어 하나에 오래 멈추어 섰습니다. 바로 ‘사이’입니다. 국어사전을 펼쳐 보면 이 두 글자 안에는 놀랍게도 서로 다른 두 가지 뜻이 나란히 담겨 있습니다.",
          "하나는 ‘우리는 참 좋은 사이야’라고 말할 때처럼 사람과 사람이 맺는 깊은 ‘관계’라는 뜻입니다. 그리고 다른 하나는 ‘창문과 책상 사이’라고 말할 때처럼 한 곳에서 다른 곳까지의 물리적인 ‘거리와 틈’이라는 뜻입니다.",
          "곰곰이 곱씹어 볼수록 좋은 사랑의 본질을 이토록 정확하게 짚어내는 단어가 또 있을까 싶었습니다. 두 사람이 완전히 하나가 되어 서로의 경계를 지워 버리는 것이 아니라, 적당한 숨구멍과 간격을 지킴으로써 오히려 가장 깊고 오래가는 관계가 된다는 지혜가 이 한 단어 안에 이미 들어 있었기 때문입니다."
        ],
        "figure": {
          "img": "maison-iso-85.webp",
          "caption": "노을이 내려앉는 도심 옥상 정원, 저 아래 흐르는 퇴근길 불빛을 바라보며 나란히 앉아 쉬는 저녁."
        }
      },
      {
        "heading": "너무 멀지도, 숨 막히게 달라붙지도 않는 온도",
        "paras": [
          "연애를 하다 보면 거리 조절에 실패해 아파할 때가 많습니다. 너무 멀어지면 외로움에 추워지고, 반대로 불안한 마음에 한 치의 틈도 없이 달라붙으면 서로의 일상이 부딪히며 열기에 데고 맙니다.",
          "우리가 만들고 싶었던 반지와 앱의 역할도 그 절묘한 ‘사이’를 지켜 주는 일이었습니다. 평일 낮 각자의 일터와 방에서는 자기 삶에 오롯이 집중할 수 있도록 아무 소음 없이 물러나 있고, 문득 그리워지는 저녁이나 잠들기 전의 고요한 순간에는 20초의 맥박과 1분의 호흡으로 두 사람 사이의 거리를 따뜻하게 좁혀 주는 것입니다.",
          "억지로 묶어 두는 족쇄가 아니라, 언제든 부드럽게 닿았다가 다시 각자의 자리로 돌아갈 수 있게 해주는 다정한 다리 하나를 놓는 마음으로 모든 화면과 문장을 다듬었습니다.",
          "계절이 바뀌며 두 사람에게도 유독 가까운 날들과 각자 바쁜 날들이 번갈아 찾아올 것입니다. 매일 만날 수 있는 여유로운 달에는 함께 걸은 산책길의 기록으로 달력을 채우고, 각자의 일로 눈코 뜰 새 없이 바쁜 달에는 아침의 수면 안부와 퇴근길 20초의 맥박으로 조용히 끈을 이어 가면 됩니다."
        ],
        "figure": {
          "img": "maison-iso-90.webp",
          "caption": "푸른 어스름과 따뜻한 다리 불빛이 만나는 수변 산책로, 각자의 그림자를 지킨 채 나란히 걸어가는 저녁."
        }
      },
      {
        "heading": "서로를 알아가는 가장 가까운 기록",
        "paras": [
          "오늘도 각자의 자리에서 최선을 다해 하루를 살아내고, 저녁이면 서로의 안부를 조용히 헤아리는 수많은 연인들에게. 당신과 내 사람 사이에 흐르는 보이지 않는 잠과 걸음, 떨림과 호흡들이 오래도록 다정한 기록으로 남기를 바랍니다.",
          "가깝지만 서로를 삼키지 않는 거리에서, 사이는 언제나 두 사람의 가장 조용한 목격자로 함께하겠습니다.",
          "긴 설명이 필요 없는 단정한 두 개의 링처럼, 두 사람의 사랑 역시 요란하지 않아서 더 깊고 오래가는 시간이 되기를 진심으로 응원합니다."
        ]
      }
    ],
    "sectionsEn": [
      {
        "heading": "One Korean Word With Two Intertwined Meanings",
        "paras": [
          "When naming our house, we paused over a simple two-syllable Korean word: 'sai' (사이).",
          "In everyday speech, 'sai' carries two meanings at once — both an intimate 'relationship' between two people, and the gentle 'interval or space' between two things.",
          "Within that duality lives the secret of lasting love: staying deeply connected precisely because neither person erases the other's room to breathe."
        ],
        "figure": {
          "img": "maison-iso-85.webp",
          "caption": "Sitting side by side on a quiet rooftop stone bench high above evening traffic."
        }
      },
      {
        "heading": "Warm Enough to Feel Close, Spacious Enough to Breathe",
        "paras": [
          "Step too far apart and love grows cold; press too tightly without margin and everyday life chafes.",
          "Every detail of SAI Ring and SAI App was shaped to honor that delicate interval — staying silent while you focus on your own day, then bridging the evening with twenty seconds of pulse and a shared breath."
        ],
        "figure": {
          "img": "maison-iso-90.webp",
          "caption": "Walking side by side along an elevated twilight waterfront promenade."
        }
      },
      {
        "heading": "The Closest Record Between Us",
        "paras": [
          "To every couple living full days in their own spaces and turning gently toward each other at dusk: may the invisible rhythms between you remain a quiet keepsake for years to come.",
          "Through busy months apart and unhurried weekends side by side, may your love stay deep precisely because it never needs to shout."
        ]
      }
    ],
    "editorKo": "사이 에디토리얼",
    "editorEn": "SAI Editorial"
  }
];


// ============================================================================
// Legal Pages (`#/privacy`, `#/terms`)
// ============================================================================
function zh({ kind }) {
  const doc = jh[kind];
  return i.jsxs("article", {
    className: "legal-page",
    children: [
      i.jsxs("a", {
        href: "#/",
        className: "maison-link",
        children: [i.jsx(On, { size: 15 }), T("홈으로", "Back to Flagship")]
      }),
      i.jsxs("div", {
        className: "legal-heading",
        children: [
          i.jsxs("span", {
            className: "maison-eyebrow bronze",
            children: ["MAISON SAI · ", kind === "privacy" ? "PRIVACY POLICY" : "TERMS OF SERVICE"]
          }),
          i.jsx("h1", {
            children: kind === "privacy" ? T("개인정보처리방침", "Privacy Policy") : T("서비스 이용약관", "Terms of Service")
          }),
          i.jsx("p", { children: T("시행 예정일 · 2026년 12월 15일", "Effective date · December 15, 2026") }),
          i.jsx("p", {
            className: "legal-notice",
            children: T(
              "앱 서비스 공식 한국어 원문이며, 스토어 판매약관과는 별도로 운영됩니다.",
              "Official Korean policy document for the app service, separate from store sales terms."
            )
          }),
          i.jsxs("a", {
            href: "/hello99/legal/sai-app-" + kind + ".docx",
            download: true,
            className: "maison-link",
            children: [i.jsx(hh, { size: 16 }), T("원문 저장 (.docx)", "Download (.docx)")]
          })
        ]
      }),
      i.jsx("div", {
        className: "legal-body",
        lang: "ko",
        children: doc.map((block, idx) =>
          block.type === "table"
            ? i.jsx(
                "div",
                {
                  className: "legal-table",
                  tabIndex: 0,
                  role: "region",
                  "aria-label": T("가로 스크롤 표", "Scrollable policy table"),
                  children: i.jsxs("table", {
                    children: [
                      i.jsx("thead", {
                        children: i.jsx("tr", {
                          children: block.rows[0].map((cell, cIdx) => i.jsx("th", { children: cell }, cIdx))
                        })
                      }),
                      i.jsx("tbody", {
                        children: block.rows.slice(1).map((row, rIdx) =>
                          i.jsx("tr", { children: row.map((cell, cIdx) => i.jsx("td", { children: cell }, cIdx)) }, rIdx)
                        )
                      })
                    ]
                  })
                },
                idx
              )
            : block.type === "heading"
              ? i.jsx("h2", { children: block.text }, idx)
              : i.jsx("p", { children: block.text }, idx)
        )
      }),
      i.jsx("a", {
        className: "maison-link",
        href: kind === "privacy" ? "#/terms" : "#/privacy",
        children: kind === "privacy" ? T("서비스 이용약관 보기", "View Terms of Service") : T("개인정보처리방침 보기", "View Privacy Policy")
      })
    ]
  });
}

// ============================================================================
// Modal & Side Slip Wrapper
// ============================================================================
function Wu({ open, onClose, children, side = false, wide = false, label }) {
  const dialogRef = s.useRef(null);
  s.useEffect(() => {
    const el = dialogRef.current;
    if (open) {
      if (!el.open) el.showModal();
      document.body.style.overflow = "hidden";
    } else if (el.open) {
      el.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return i.jsx("dialog", {
    ref: dialogRef,
    className: side ? "modal drawer" : wide ? "modal story-modal" : "modal",
    "aria-label": label,
    onCancel: (e) => {
      e.preventDefault();
      onClose();
    },
    onClick: (e) => {
      if (e.target === e.currentTarget) onClose();
    },
    children: i.jsxs("div", {
      className: "dialog-inner",
      children: [
        i.jsx("button", {
          type: "button",
          className: "icon close",
          "aria-label": T("닫기", "Close"),
          onClick: onClose,
          children: i.jsx(H0, { size: 18 })
        }),
        children
      ]
    })
  });
}

// Discreet Private Invitation / Promo Code (Used ONLY inside Bag Slip & Checkout — NEVER on PDP Pedestal)
function or({ promotion, setPromotion, collapsible = true }) {
  const [code, setCode] = s.useState(() => {
    try {
      return localStorage.getItem("sai-coupon-code") || "";
    } catch {
      return "";
    }
  });
  const [err, setErr] = s.useState("");
  const [expanded, setExpanded] = s.useState(false);

  const applyCode = (e) => {
    if (e) e.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (!cleaned) {
      setErr(T("코드를 입력해 주세요.", "Enter an invitation or promo code."));
      return;
    }
    try {
      localStorage.setItem("sai-coupon-code", cleaned);
    } catch {}
    setCode(cleaned);
    setErr("");
    setPromotion(true);
  };

  const removeCode = () => {
    try {
      localStorage.removeItem("sai-coupon-code");
    } catch {}
    setCode("");
    setErr("");
    setPromotion(false);
    setExpanded(false);
  };

  if (collapsible && !promotion && !expanded) {
    return i.jsx("div", {
      className: "promotion promotion-discreet",
      children: i.jsxs("button", {
        type: "button",
        className: "promo-toggle-link",
        onClick: () => setExpanded(true),
        children: [T("프라이빗 초청 / 프로모션 코드", "Invitation or Promo Code"), i.jsx("span", { children: "+" })]
      })
    });
  }

  return i.jsxs("div", {
    className: "promotion",
    children: [
      i.jsxs("div", {
        className: "promotion-head",
        children: [
          i.jsx("span", { children: T("프라이빗 코드", "Private Code") }),
          promotion && i.jsx("small", { children: T("₩140,000 혜택 적용됨", "₩140,000 privilege applied") })
        ]
      }),
      promotion
        ? i.jsxs("div", {
            className: "coupon-applied",
            children: [
              i.jsxs("span", { className: "coupon-badge", children: [i.jsx(G2, { size: 13 }), code || "VIP"] }),
              i.jsx("button", { type: "button", className: "coupon-remove", onClick: removeCode, children: T("해제", "Remove") })
            ]
          })
        : i.jsxs("div", {
            className: "coupon-form",
            children: [
              i.jsx("input", {
                type: "text",
                className: "coupon-input",
                value: code,
                onChange: (e) => {
                  setCode(e.target.value);
                  setErr("");
                },
                onKeyDown: (e) => {
                  if (e.key === "Enter") applyCode(e);
                },
                placeholder: T("코드 입력", "Enter code"),
                "aria-label": T("프로모션 코드", "Promo code")
              }),
              i.jsx("button", { type: "button", className: "coupon-btn", onClick: applyCode, children: T("적용", "Apply") })
            ]
          }),
      err && i.jsx("p", { className: "coupon-error", role: "alert", children: err })
    ]
  });
}


// ============================================================================
// Maison Pair Store (`Sh` — `#/shop`) — v21 Natural Korean Edition
// ============================================================================
function RingStepConfigurator({ labelRoman, titleKo, titleEn, ring, onChange, onOpenGuide }) {
  const isKit = ring.kit;

  return i.jsxs("div", {
    className: "v19-ring-slot",
    children: [
      i.jsxs("div", {
        className: "v19-slot-head",
        children: [
          i.jsxs("div", {
            className: "v19-slot-title-wrap",
            children: [
              i.jsx("span", { className: "v19-slot-roman", children: labelRoman }),
              i.jsx("h2", { className: "v19-slot-title", children: T(titleKo, titleEn) })
            ]
          }),
          i.jsx("span", { className: "v19-slot-summary", children: formatRingOpt(ring) })
        ]
      }),

      i.jsxs("div", {
        className: "v19-sub",
        children: [
          i.jsxs("div", {
            className: "v19-sub-head",
            children: [
              i.jsx("span", { children: T("메탈 마감", "Finish") }),
              i.jsx("strong", { children: ee(ring.color) })
            ]
          }),
          i.jsx("div", {
            className: "v19-finish-grid",
            role: "radiogroup",
            "aria-label": T(titleKo + " 마감", titleEn + " finish"),
            children: ir.map((c) => {
              const sel = ring.color === c;
              return i.jsxs(
                "button",
                {
                  type: "button",
                  className: "v19-finish-tile" + (sel ? " selected" : ""),
                  "aria-pressed": sel,
                  onClick: () => onChange({ color: c }),
                  children: [
                    i.jsx("span", { className: "swatch-medal " + c, "aria-hidden": "true" }),
                    i.jsx("span", { className: "v19-ft-name", children: eeShort(c) })
                  ]
                },
                c
              );
            })
          }),
          i.jsx("p", { className: "v19-finish-whisper", children: eeFinishNote(ring.color) })
        ]
      }),

      i.jsxs("div", {
        className: "v19-sub",
        children: [
          i.jsxs("div", {
            className: "v19-sub-head",
            children: [
              i.jsx("span", { children: T("사이즈", "Size") }),
              i.jsx("button", {
                type: "button",
                className: "bespoke-guide-btn",
                onClick: onOpenGuide,
                children: T("사이징 안내", "Sizing Guide")
              })
            ]
          }),
          i.jsxs("div", {
            className: "v19-size-mode-row",
            children: [
              i.jsx("button", {
                type: "button",
                className: "v19-mode-btn" + (isKit ? " selected" : ""),
                "aria-pressed": isKit,
                onClick: () => onChange({ kit: true, size: null }),
                children: T("사이징 키트 수령", "Sizing Kit First")
              }),
              i.jsx("button", {
                type: "button",
                className: "v19-mode-btn" + (!isKit ? " selected" : ""),
                "aria-pressed": !isKit,
                onClick: () => onChange({ kit: false, size: ring.size || 10 }),
                children: T("호수 선택 (6–13)", "Select Size (6–13)")
              })
            ]
          }),
          isKit
            ? i.jsx("p", {
                className: "v19-size-whisper",
                children: T(
                  "6–13호 측정 키트가 먼저 발송되며, 집에서 착용해 보신 뒤 계정 페이지에서 호수를 확정합니다.",
                  "A 6–13 sizer set ships first; confirm your final ring size online after wearing at home."
                )
              })
            : i.jsx("div", {
                className: "v19-size-grid",
                children: fr.map((sz) => {
                  const isSel = ring.size === sz && !ring.kit;
                  return i.jsx(
                    "button",
                    {
                      type: "button",
                      className: "bsg-cell" + (isSel ? " selected" : ""),
                      "aria-pressed": isSel,
                      onClick: () => onChange({ kit: false, size: sz }),
                      children: i.jsx("strong", { children: sz })
                    },
                    sz
                  );
                })
              })
        ]
      })
    ]
  });
}

function Sh({ add, promotion, showInfo }) {
  const [rings, setRings] = s.useState([
    { color: "rosegold", size: null, kit: true },
    { color: "silver", size: null, kit: true }
  ]);
  const [stageMode, setStageMode] = s.useState("pair");
  const [angleIdx, setAngleIdx] = s.useState(0);
  const [showError, setShowError] = s.useState(false);

  const inspectedSlot = stageMode === 1 ? 1 : 0;
  const inspectedRing = rings[inspectedSlot] || rings[0];
  const cutoutList = rrCutoutAngles(inspectedRing.color);
  const labels = cutoutAngleLabels();
  const setPrice = promotion ? SET_PROMO : SET_REGULAR;

  const updateSlot = (slotIdx, patch) => {
    setRings((prev) => prev.map((r, idx) => (idx === slotIdx ? { ...r, ...patch } : r)));
    setShowError(false);
  };

  const openFitGuide = () =>
    showInfo(
      T("사이징 안내", "Sizing & Fit"),
      T(
        "사이 링은 검지, 중지, 약지 어느 손가락에나 착용하실 수 있습니다. 아침과 저녁의 미세한 손가락 둘레 변화까지 확인하실 수 있도록 ‘사이징 키트 수령’으로 하루 동안 직접 착용해 보시는 방법을 권장합니다.",
        "SAI Ring may be worn on the index, middle, or ring finger. Wearing our 6–13 sizer set across a full day and night ensures a natural, flush fit."
      )
    );

  const handleAction = (goCheckout = false) => {
    if (!rings.every(isValidRing)) {
      setShowError(true);
      return;
    }
    const r1 = normRing(rings[0]);
    const r2 = normRing(rings[1]);
    add({ ring1: r1, ring2: r2, qty: 1, key: pairKey(r1, r2) }, goCheckout);
  };

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const anyKit = rings[0].kit || rings[1].kit;

  const specs = [
    [T("구성", "Edition"), T("2인 페어 에디션 전용 (마감 · 호수 개별 선택)", "2-Ring Couple Edition (Independent finish & size)")],
    [T("외장 디자인", "Exterior"), T("7.5mm 직선형 플랫 실린더 · 원주 헤어라인 브러시드", "7.5mm Flat Cylinder · Circumferential Hairline Satin")],
    [T("내측 마감", "Interior"), T("무화면 설계 · 저자극 생체친화 스모크 블랙 몰딩", "Screenless · Hypoallergenic Smoked-Black Molding")],
    [T("마감 컬러", "Finishes"), T("브러시드 로즈골드 · 새틴 실버 · 샴페인 골드", "Brushed Rose Gold · Satin Silver · Champagne Gold")],
    [T("크기 · 무게", "Dimensions"), T("폭 7.5mm · 두께 2.5mm · 무게 2.6–3.2g", "7.5mm width · 2.5mm wall · 2.6–3.2g")],
    [T("호수 범위", "Sizes"), T("6호 – 13호 · 무료 사이징 키트 지원", "Sizes 6–13 · Home Sizing Kit")],
    [T("내측 센서", "Sensors"), T("광학 심박 · 심박변이도(HRV) · 혈중산소(SpO2, PPG) · 3축 가속도", "Optical HR & HRV · SpO2 (PPG) · 3-Axis Motion")],
    [T("방수 · 배터리", "Endurance"), T("5 ATM 방수 · 최대 7일 지속 (약 1시간 충전)", "5 ATM Water Resistance · Up to 7 Days (~1h charge)")],
    [T("프라이버시", "Privacy"), T("수면 · 걸음 · 심박 항목별 선택 공유 및 일시 정지", "Per-metric sharing toggles & instant pause")],
    [T("패키지 구성", "Presentation"), T("사이 링 × 2 · 호수별 충전 케이스 × 2 · USB-C 케이블 × 2 · 북릿", "2 SAI Rings · 2 Charging Cases · 2 USB-C Cables · Dossier")],
    [T("호환 · 보증", "Care"), T("사이 앱 (iOS · Android) · 1년 하드웨어 제한 보증", "SAI App (iOS & Android) · 1-Year Limited Warranty")]
  ];

  return i.jsxs("div", {
    className: "atelier-page",
    children: [
      i.jsx("nav", {
        className: "pdp-local-subnav",
        "aria-label": T("상세 섹션", "Sections"),
        children: i.jsxs("div", {
          className: "pls-inner",
          children: [
            i.jsxs("button", {
              type: "button",
              className: "pls-brand",
              onClick: () => scrollToId("shop-configurator"),
              children: ["SAI Ring ", i.jsx("span", { children: "The Couple Edition" })]
            }),
            i.jsxs("div", {
              className: "pls-links",
              children: [
                ["shop-configurator", T("페어 구성", "The Pair")],
                ["pdp-design", T("디자인", "Craft")],
                ["pdp-experience", T("일상", "Rituals")],
                ["pdp-sensors", T("센서", "Optics")],
                ["pdp-specs", T("상세 제원", "Details")]
              ].map(([secId, lbl]) =>
                i.jsx("button", { type: "button", onClick: () => scrollToId(secId), children: lbl }, secId)
              )
            }),
            i.jsx("span", { className: "pls-price", children: TtKo(setPrice) })
          ]
        })
      }),

      // ======================================================================
      // Block 1: Jewel-Box Pair Studio & Pair Configurator
      // ======================================================================
      i.jsxs("section", {
        id: "shop-configurator",
        className: "atelier-configurator",
        children: [
          i.jsxs("div", {
            className: "atelier-gallery-stage",
            children: [
              i.jsxs("div", {
                className: "atelier-stage-top",
                children: [
                  i.jsxs("div", {
                    className: "atelier-ring-tabs",
                    role: "tablist",
                    children: [
                      i.jsxs("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": stageMode === "pair",
                        className: "art-tab " + (stageMode === "pair" ? "active" : ""),
                        onClick: () => setStageMode("pair"),
                        children: [
                          i.jsx("em", { children: "THE PAIR" }),
                          i.jsx("span", { children: `${eeShort(rings[0].color)} · ${eeShort(rings[1].color)}` })
                        ]
                      }),
                      i.jsxs("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": stageMode === 0,
                        className: "art-tab " + (stageMode === 0 ? "active" : ""),
                        onClick: () => setStageMode(0),
                        children: [
                          i.jsx("em", { children: "RING I" }),
                          i.jsx("span", { children: eeShort(rings[0].color) })
                        ]
                      }),
                      i.jsxs("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": stageMode === 1,
                        className: "art-tab " + (stageMode === 1 ? "active" : ""),
                        onClick: () => setStageMode(1),
                        children: [
                          i.jsx("em", { children: "RING II" }),
                          i.jsx("span", { children: eeShort(rings[1].color) })
                        ]
                      })
                    ]
                  }),
                  i.jsx("span", {
                    className: "atelier-angle-index",
                    children: stageMode === "pair" ? "I & II" : "0" + (angleIdx + 1) + " / 04"
                  })
                ]
              }),

              stageMode === "pair"
                ? i.jsxs("div", {
                    className: "atelier-cad-canvas is-duo-cutout",
                    children: [
                      i.jsxs("div", {
                        className: "duo-cutout-unit primary",
                        onClick: () => { setStageMode(0); setAngleIdx(0); },
                        children: [
                          i.jsx("img", {
                            key: "r1-" + rings[0].color,
                            src: rr(rings[0].color),
                            alt: `RING I · ${ee(rings[0].color)}`
                          }),
                          i.jsxs("span", {
                            className: "duo-cutout-tag",
                            children: ["RING I · ", ee(rings[0].color)]
                          })
                        ]
                      }),
                      i.jsxs("div", {
                        className: "duo-cutout-unit partner",
                        onClick: () => { setStageMode(1); setAngleIdx(0); },
                        children: [
                          i.jsx("img", {
                            key: "r2-" + rings[1].color,
                            src: rrStanding(rings[1].color),
                            alt: `RING II · ${ee(rings[1].color)}`
                          }),
                          i.jsxs("span", {
                            className: "duo-cutout-tag",
                            children: ["RING II · ", ee(rings[1].color)]
                          })
                        ]
                      })
                    ]
                  })
                : i.jsx("div", {
                    className: "atelier-cad-canvas",
                    children: i.jsx("img", {
                      key: `${inspectedRing.color}-${angleIdx}`,
                      className: "atelier-cad-main",
                      src: cutoutList[angleIdx],
                      alt: `SAI Ring ${ee(inspectedRing.color)} — ${labels[angleIdx]}`
                    })
                  }),

              i.jsxs("div", {
                className: "atelier-stage-bottom",
                children: [
                  i.jsx("div", {
                    className: "atelier-thumbs",
                    children: cutoutList.map((src, idx) => {
                      const isActive = stageMode !== "pair" && angleIdx === idx;
                      return i.jsx(
                        "button",
                        {
                          type: "button",
                          className: "atelier-thumb" + (isActive ? " active" : ""),
                          "aria-label": labels[idx],
                          "aria-pressed": isActive,
                          onClick: () => {
                            if (stageMode === "pair") setStageMode(0);
                            setAngleIdx(idx);
                          },
                          children: i.jsx("img", { src, alt: labels[idx] })
                        },
                        idx
                      );
                    })
                  }),
                  i.jsx("span", {
                    className: "atelier-angle-caption",
                    children:
                      stageMode === "pair"
                        ? `${ee(rings[0].color)} · ${ee(rings[1].color)}`
                        : `${ee(inspectedRing.color)} · ${labels[angleIdx]}`
                  })
                ]
              })
            ]
          }),

          i.jsxs("div", {
            className: "atelier-order-sheet",
            children: [
              i.jsx("span", { className: "maison-eyebrow bronze", children: "THE COUPLE EDITION" }),
              i.jsx("h1", { className: "atelier-title v19-serif-title", children: "SAI Ring" }),
              i.jsx("p", {
                className: "atelier-intro-copy",
                children: T(
                  "두 사람의 시간을 잇는 한 쌍의 7.5mm 플랫 브러시드 링.",
                  "Two 7.5mm flat-brushed rings, conceived as a single pair."
                )
              }),

              i.jsxs("div", {
                className: "atelier-price-row",
                children: [
                  i.jsxs("div", {
                    children: [
                      i.jsx("strong", { className: "atelier-price", children: TtKo(setPrice) }),
                      promotion && i.jsx("del", { className: "atelier-price-del", children: TtKo(SET_REGULAR) })
                    ]
                  }),
                  i.jsx("span", {
                    className: "atelier-tax-note",
                    children: T("2인 세트 · 전용 충전 케이스 2개 포함", "Set of Two · Two Charging Cases")
                  })
                ]
              }),

              i.jsx(RingStepConfigurator, {
                labelRoman: "RING I",
                titleKo: "나의 링",
                titleEn: "Your Ring",
                ring: rings[0],
                onChange: (patch) => updateSlot(0, patch),
                onOpenGuide: openFitGuide
              }),

              i.jsx(RingStepConfigurator, {
                labelRoman: "RING II",
                titleKo: "연인의 링",
                titleEn: "Partner's Ring",
                ring: rings[1],
                onChange: (patch) => updateSlot(1, patch),
                onOpenGuide: openFitGuide
              }),

              i.jsxs("div", {
                className: "v19-acquire-block",
                children: [
                  showError &&
                    i.jsx("p", {
                      className: "selection-error",
                      role: "alert",
                      children: T(
                        "두 링의 호수 또는 사이징 키트 옵션을 선택해 주세요.",
                        "Please select a ring size or the Sizing Kit for both rings."
                      )
                    }),

                  i.jsxs("div", {
                    className: "atelier-actions",
                    children: [
                      i.jsx("button", {
                        type: "button",
                        className: "maison-btn primary full",
                        onClick: () => handleAction(false),
                        children: T("쇼핑백에 담기", "Add to Bag")
                      }),
                      i.jsx("button", {
                        type: "button",
                        className: "maison-btn ghost-ink full",
                        onClick: () => handleAction(true),
                        children: T("바로 주문하기", "Order Now")
                      })
                    ]
                  }),

                  i.jsxs("ul", {
                    className: "v19-care-notes",
                    children: [
                      i.jsx("li", {
                        children: anyKit
                          ? T("사이징 키트 먼저 발송 · 집에서 착용 후 호수 확정 시 본품 출고", "Complimentary sizer kit dispatches first; final rings ship upon confirmation")
                          : T("선택하신 마감과 호수로 검수 후 페어 패키지 출고", "Inspected and dispatched in our signature pair presentation box")
                      }),
                      i.jsx("li", {
                        children: T("전 주문 무료 배송 · iOS 및 Android 교차 연결 지원", "Complimentary delivery · Seamless iOS & Android pairing")
                      })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      }),

      // ======================================================================
      // Block 2: Craft & Proportion (`#pdp-design`)
      // ======================================================================
      i.jsxs("section", {
        id: "pdp-design",
        className: "maison-section ecru-surface",
        children: [
          i.jsxs("div", {
            className: "maison-section-head split-head",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("span", { className: "maison-eyebrow bronze", children: "CRAFT" }),
                  i.jsxs("h2", {
                    className: "maison-h2",
                    children: [
                      T("정통 웨딩 밴드의 비례,", "A pure 7.5mm flat band"),
                      i.jsx("br", {}),
                      T("7.5mm 플랫 실루엣", "that rests like fine jewelry")
                    ]
                  })
                ]
              }),
              i.jsx("p", {
                className: "maison-lead",
                children: T(
                  "평평하게 뻗은 겉면 위에 섬세한 원주 방향 헤어라인 결을 입혔습니다. 2.5mm의 얇은 두께와 2.6g의 가벼운 무게로 낮과 깊은 밤 언제나 손가락 위에 편안하게 머뭅니다.",
                  "Finished with circumferential satin brushing across a straight flat band. At 2.5mm thin and 2.6 grams, it disappears effortlessly onto the hand."
                )
              })
            ]
          }),

          i.jsxs("div", {
            className: "savoir-duet-grid",
            children: [
              i.jsxs("figure", {
                className: "savoir-plate wide",
                children: [
                  i.jsx("div", {
                    className: "savoir-img-wrap",
                    children: i.jsx("img", {
                      src: `${Fe}maison-pdp-comfort.webp?v=${ASSET_VER}`,
                      alt: T("부드러운 코트 옷깃 위에 자연스럽게 밀착된 브러시드 로즈골드 사이 링", "Slim flat-surface Brushed Rose Gold SAI Ring on the hand"),
                      loading: "lazy"
                    })
                  }),
                  i.jsxs("figcaption", {
                    children: [
                      i.jsx("strong", { children: T("2.5mm 슬림 단면", "2.5mm Low-Profile Comfort") }),
                      i.jsx("p", {
                        children: T(
                          "양옆 손가락에 걸리지 않는 얇은 두께와 부드러운 안쪽 모서리로 손을 맞잡는 순간에도 자연스럽습니다.",
                          "Micro-beveled inner edges sit flush between fingers whether holding hands, working, or sleeping."
                        )
                      })
                    ]
                  })
                ]
              }),
              i.jsxs("figure", {
                className: "savoir-plate",
                children: [
                  i.jsx("div", {
                    className: "savoir-img-wrap",
                    children: i.jsx("img", {
                      src: `${Fe}maison-pdp-atelier.webp?v=${ASSET_VER}`,
                      alt: T("라임스톤 위에 놓인 세 가지 플랫 헤어라인 마감의 사이 링", "Three flat brushed metal finishes of SAI Ring on limestone"),
                      loading: "lazy"
                    })
                  }),
                  i.jsxs("figcaption", {
                    children: [
                      i.jsx("strong", { children: T("세 가지 헤어라인 마감", "Three Hairline Finishes") }),
                      i.jsx("p", {
                        children: T(
                          "빛을 차분하게 머금는 브러시드 로즈골드, 새틴 실버, 샴페인 골드를 각자의 피부 톤에 맞추어 고릅니다.",
                          "Brushed Rose Gold, Satin Silver, and Champagne Gold — selected independently for each hand."
                        )
                      })
                    ]
                  })
                ]
              })
            ]
          }),

          i.jsx("div", {
            className: "maison-metrics-row",
            children: [
              ["7.5 mm", T("플랫 밴드 폭", "Band Width")],
              ["2.5 mm", T("슬림 단면 두께", "Wall Profile")],
              ["2.6 – 3.2 g", T("잠들 때도 가벼운 무게", "Weight")],
              ["5 ATM", T("일상 및 수영 방수", "Water Resistance")]
            ].map(([val, lbl]) =>
              i.jsxs("div", { className: "mmr-cell", children: [i.jsx("strong", { children: val }), i.jsx("span", { children: lbl })] }, val)
            )
          })
        ]
      }),

      // ======================================================================
      // Block 3: Four Quiet Rituals (`#pdp-experience`)
      // ======================================================================
      i.jsx("section", {
        id: "pdp-experience",
        className: "maison-alabaster-band",
        children: i.jsxs("div", {
          className: "maison-section",
          children: [
            i.jsxs("div", {
              className: "maison-section-head split-head",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsx("span", { className: "maison-eyebrow bronze", children: "RITUALS" }),
                    i.jsxs("h2", {
                      className: "maison-h2",
                      children: [
                        T("떨어져 지내는 평일부터", "From weekdays apart"),
                        i.jsx("br", {}),
                        T("나란히 걷는 주말까지", "to weekends side by side")
                      ]
                    })
                  ]
                }),
                i.jsx("p", {
                  className: "maison-lead",
                  children: T(
                    "각자의 공간에서 보낸 밤의 회복부터 퇴근길의 짧은 맥박, 함께 걸은 오후의 기록까지 네 가지 순간으로 이어집니다.",
                    "Four quiet rituals connect overnight rest, fleeting evening thoughts, and walks shared together."
                  )
                })
              ]
            }),

            i.jsx("div", {
              className: "v19-ritual-ledger",
              children: [
                [
                  "07:20",
                  T("아침의 안부", "Morning Rest"),
                  T("각자의 집에서 눈을 떴을 때 간밤에 상대가 얼마나 깊이 잠들었는지 조용히 헤아립니다.", "Wake in your own room knowing how peacefully your partner rested through the night.")
                ],
                [
                  "18:40",
                  T("이 순간 보내기", "Send Moment"),
                  T("노을 진 퇴근길 풍경과 짧은 메모에 지금 뛰고 있는 20초의 심박 파형을 담아 건넵니다.", "Share the view before you with a brief note and 20 live seconds of your pulse.")
                ],
                [
                  "15:00",
                  T("함께 데이트하기", "Shared Stride"),
                  T("오랜만에 만나 발맞추어 걸은 산책 경로와 걸음, 두 사람의 맥박이 한 장의 기록으로 남습니다.", "Preserve your walking path, steps, and paired pulse on your shared calendar.")
                ],
                [
                  "23:10",
                  T("함께 호흡하기", "Evening Breath"),
                  T("하루의 끝, 서로의 심박이 잔잔해지는 흐름을 바라보며 들숨 4초·날숨 6초 호흡에 머뭅니다.", "Close a long day from separate rooms across one calm 4-second, 6-second breath.")
                ]
              ].map(([timeCode, title, desc]) =>
                i.jsxs(
                  "article",
                  {
                    className: "v19-rl-row",
                    children: [
                      i.jsx("span", { className: "v19-rl-time", children: timeCode }),
                      i.jsx("h3", { children: title }),
                      i.jsx("p", { children: desc })
                    ]
                  },
                  timeCode
                )
              )
            })
          ]
        })
      }),

      // ======================================================================
      // Block 4: Inner Bio-Optics (`#pdp-sensors`)
      // ======================================================================
      i.jsx("section", {
        id: "pdp-sensors",
        className: "maison-obsidian-band",
        children: i.jsxs("div", {
          className: "maison-section",
          children: [
            i.jsxs("div", {
              className: "maison-section-head split-head",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsx("span", { className: "maison-eyebrow bronze", children: "OPTICS" }),
                    i.jsxs("h2", {
                      className: "maison-h2 light-ink",
                      children: [
                        T("손가락 안쪽에 감춘", "Palmar bio-optics,"),
                        i.jsx("br", {}),
                        T("7일간의 고요한 지속", "seven days of quiet power")
                      ]
                    })
                  ]
                }),
                i.jsx("p", {
                  className: "maison-lead light-muted",
                  children: T(
                    "겉면에는 어떠한 화면도 불빛도 드러내지 않습니다. 혈류가 풍부한 손가락 안쪽 면에서 맥박과 수면의 깊이를 읽으며 최대 7일간 조용히 깨어 있습니다.",
                    "Zero outward screens or visible light. Smoked-black inner optics read pulse and sleep directly from the palmar side of the finger."
                  )
                })
              ]
            }),

            i.jsx("div", {
              className: "horology-cad-stage",
              children: i.jsx("img", {
                src: `${Fe}maison-cad-inner-obsidian.webp?v=${ASSET_VER}`,
                alt: T("플랫 브러시드 외장과 스모크 블랙 내측 광학 창을 지닌 사이 링", "Flat-brushed SAI Rings with smoked-black inner optical windows"),
                loading: "lazy"
              })
            }),

            i.jsx("div", {
              className: "horology-spec-strip",
              children: [
                [
                  "PULSE · HRV",
                  T("심박과 심박변이도", "Live Pulse & HRV"),
                  T("손가락 안쪽 세동맥 혈류에서 20초 실시간 파형과 자율신경 회복 리듬을 정밀하게 읽습니다.", "Reads live pulse waveforms and beat-to-beat recovery from palmar arteries.")
                ],
                [
                  "SLEEP · SpO2",
                  T("수면 깊이와 혈중산소", "Sleep & Blood Oxygen"),
                  T("밤사이 혈중산소 흐름과 미세 움직임을 바탕으로 깊은 잠과 기상 리듬을 기록합니다.", "Pairs overnight optical SpO2 sensing with micro-motion to map restorative rest.")
                ],
                [
                  "7 DAYS · 5 ATM",
                  T("7일 배터리와 일상 방수", "Seven Days & 5 ATM"),
                  T("약 1시간 충전으로 최대 7일간 지속되며, 세안과 샤워, 수영할 때도 그대로 함께합니다.", "Up to a week on a single charge, water-resistant through showers and swims.")
                ]
              ].map(([code, title, desc]) =>
                i.jsxs(
                  "div",
                  {
                    className: "hss-col",
                    children: [
                      i.jsx("em", { children: code }),
                      i.jsx("strong", { children: title }),
                      i.jsx("p", { children: desc })
                    ]
                  },
                  code
                )
              )
            })
          ]
        })
      }),

      // ======================================================================
      // Block 5: Privacy & Home Sizing (`#pdp-sizing`)
      // ======================================================================
      i.jsxs("section", {
        id: "pdp-sizing",
        className: "maison-section ecru-surface",
        children: [
          i.jsxs("div", {
            className: "v19-open-split",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("span", { className: "maison-eyebrow bronze", children: "PRIVACY" }),
                  i.jsxs("h2", {
                    className: "maison-h2",
                    children: [
                      T("내가 건네고 싶은 만큼만", "Shared by choice,"),
                      i.jsx("br", {}),
                      T("열리는 기록", "honest in every gap")
                    ]
                  })
                ]
              }),
              i.jsxs("div", {
                className: "ppb-pillars",
                children: [
                  i.jsxs("div", {
                    className: "ppb-item",
                    children: [
                      i.jsx("strong", { children: T("항목별 선택 공유", "Independent Sharing") }),
                      i.jsx("p", { children: T("수면, 걸음, 심박 중 본인이 켠 기록만 연인에게 열리며 언제든 따로 조정할 수 있습니다.", "Toggle sleep, steps, and pulse individually whenever you wish.") })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "ppb-item",
                    children: [
                      i.jsx("strong", { children: T("언제든 잠시 쉬어가기", "Quiet Pause") }),
                      i.jsx("p", { children: T("혼자만의 고요한 시간이 필요한 날에는 연결을 유지한 채 공유만 잠시 멈출 수 있습니다.", "Step back into personal silence anytime without unpairing.") })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "ppb-item",
                    children: [
                      i.jsx("strong", { children: T("비워두는 정직함", "Uninterpolated Records") }),
                      i.jsx("p", { children: T("반지를 빼둔 시간은 임의의 추정선으로 메우지 않고 여백 그대로 남겨 실제 측정치만 기록합니다.", "Unworn hours remain open whitespace, never filled with synthetic estimates.") })
                    ]
                  })
                ]
              })
            ]
          }),

          i.jsx("hr", { className: "v19-section-rule" }),

          i.jsxs("div", {
            className: "maison-section-head split-head",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("span", { className: "maison-eyebrow bronze", children: "SIZING" }),
                  i.jsxs("h2", {
                    className: "maison-h2",
                    children: [
                      T("하루를 온전히 지내며 찾는", "Home sizing across"),
                      i.jsx("br", {}),
                      T("가장 편안한 호수", "24 hours")
                    ]
                  })
                ]
              }),
              i.jsx("p", {
                className: "maison-lead",
                children: T(
                  "손가락 둘레는 아침과 저녁에 미세하게 달라집니다. 본품 출고에 앞서 보내드리는 사이징 키트로 일상과 수면 중 가장 자연스러운 호수를 확인할 수 있습니다.",
                  "Because finger volume shifts from morning to night, our complimentary sizer set lets both of you live with the fit before your rings dispatch."
                )
              })
            ]
          }),

          i.jsx("div", {
            className: "maison-roman-steps",
            children: [
              [
                "I",
                T("마감 선택 후 주문", "Select Finishes"),
                T("두 링의 메탈 마감을 먼저 고르고 ‘사이징 키트 수령’으로 주문을 마칩니다.", "Choose your two metal finishes and order with the Sizing Kit option.")
              ],
              [
                "II",
                T("집에서 하루 착용", "Wear-Test at Home"),
                T("6–13호 키트를 검지·중지·약지에 껴보며 낮과 잠든 밤 모두 들뜸 없는 호수를 찾습니다.", "Test sizes 6–13 across daily routines and overnight rest.")
              ],
              [
                "III",
                T("호수 확정 및 본품 출고", "Confirm & Dispatch"),
                T("계정 페이지에서 두 사람의 최종 호수를 입력하면 새 본품 페어 세트가 발송됩니다.", "Enter both confirmed sizes in your account for prompt dispatch.")
              ]
            ].map(([roman, stTitle, stSub]) =>
              i.jsxs(
                "div",
                {
                  className: "mrs-col",
                  children: [
                    i.jsx("span", { className: "mrs-roman", children: roman }),
                    i.jsx("strong", { children: stTitle }),
                    i.jsx("p", { children: stSub })
                  ]
                },
                roman
              )
            )
          })
        ]
      }),

      // ======================================================================
      // Block 6: Specifications & Client Care FAQ (`#pdp-specs`)
      // ======================================================================
      i.jsxs("section", {
        id: "pdp-specs",
        className: "maison-alabaster-band",
        children: i.jsxs("div", {
          className: "maison-section dossier-section",
          children: [
            i.jsxs("div", {
              className: "maison-section-head split-head",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsx("span", { className: "maison-eyebrow bronze", children: "SPECIFICATIONS" }),
                    i.jsx("h2", { className: "maison-h2", children: T("상세 제원", "Specifications") })
                  ]
                })
              ]
            }),
            i.jsx("dl", {
              className: "maison-dossier-grid",
              children: specs.map(([dt, dd]) =>
                i.jsxs("div", { className: "mdg-row", children: [i.jsx("dt", { children: dt }), i.jsx("dd", { children: dd })] }, dt)
              )
            })
          ]
        })
      }),

      i.jsx(Th, {})
    ]
  });
}


// ============================================================================
// Maison Bag Slip Drawer (`bh`) — Couple Set Unit Only
// ============================================================================
function bh({ cart, setCart, promotion, setPromotion, onClose }) {
  const totals = calcSetTotals(cart, promotion);
  const unitSetPrice = promotion ? SET_PROMO : SET_REGULAR;

  return i.jsxs(i.Fragment, {
    children: [
      i.jsxs("div", {
        className: "drawer-head-block",
        children: [
          i.jsx("span", { className: "maison-eyebrow bronze", children: "SHOPPING BAG" }),
          i.jsxs("h2", {
            className: "drawer-title",
            children: [T("쇼핑백", "Your Bag"), " ", i.jsxs("span", { children: ["(", totals.setCount, ")"] })]
          })
        ]
      }),
      cart.length
        ? i.jsxs(i.Fragment, {
            children: [
              i.jsx("div", {
                className: "cart-items",
                children: cart.map((item) =>
                  i.jsxs(
                    "article",
                    {
                      className: "cart-item pair-cart-item",
                      children: [
                        i.jsxs("div", {
                          className: "pair-cart-thumbs",
                          children: [
                            i.jsx("img", { src: rr(item.ring1.color), alt: ee(item.ring1.color) }),
                            i.jsx("img", { src: rr(item.ring2.color), alt: ee(item.ring2.color) })
                          ]
                        }),
                        i.jsxs("div", {
                          className: "pair-cart-meta",
                          children: [
                            i.jsx("h3", { children: T("SAI Ring — The Couple Edition", "SAI Ring — The Couple Edition") }),
                            i.jsxs("p", { children: ["RING I · ", formatRingOpt(item.ring1)] }),
                            i.jsxs("p", { children: ["RING II · ", formatRingOpt(item.ring2)] }),
                            i.jsx("strong", { className: "pair-cart-price", children: TtKo(unitSetPrice * item.qty) }),
                            i.jsxs("div", {
                              className: "quantity",
                              children: [
                                i.jsx("button", {
                                  type: "button",
                                  "aria-label": T("세트 수량 줄이기", "Decrease sets"),
                                  disabled: item.qty === 1,
                                  onClick: () => setCart(cart.map((c) => (c.key === item.key ? { ...c, qty: c.qty - 1 } : c))),
                                  children: i.jsx(tr, { size: 13 })
                                }),
                                i.jsxs("span", { "aria-live": "polite", children: [item.qty, T("세트", " set")] }),
                                i.jsx("button", {
                                  type: "button",
                                  "aria-label": T("세트 수량 늘리기", "Increase sets"),
                                  disabled: item.qty >= 99,
                                  onClick: () => setCart(cart.map((c) => (c.key === item.key ? { ...c, qty: c.qty + 1 } : c))),
                                  children: i.jsx(Pu, { size: 13 })
                                }),
                                i.jsx("button", {
                                  type: "button",
                                  className: "remove",
                                  onClick: () => setCart(cart.filter((c) => c.key !== item.key)),
                                  children: T("삭제", "Remove")
                                })
                              ]
                            })
                          ]
                        })
                      ]
                    },
                    item.key
                  )
                )
              }),
              i.jsxs("div", {
                className: "cart-bottom",
                children: [
                  i.jsx(or, { promotion, setPromotion, collapsible: true }),
                  i.jsxs("div", { className: "amount-row", children: [i.jsx("span", { children: T("에디션 합계", "Subtotal") }), i.jsx("span", { children: TtKo(totals.regular) })] }),
                  promotion && i.jsxs("div", { className: "amount-row saving", children: [i.jsx("span", { children: T("프라이빗 혜택", "Privilege") }), i.jsxs("span", { children: ["−", TtKo(totals.discount)] })] }),
                  i.jsxs("div", { className: "amount-row", children: [i.jsx("span", { children: T("배송비", "Shipping") }), i.jsx("span", { children: T("무료", "Complimentary") })] }),
                  i.jsxs("div", { className: "total", children: [i.jsx("span", { children: T("결제 예정 금액", "Total") }), i.jsx("strong", { children: TtKo(totals.subtotal) })] }),
                  i.jsxs("a", {
                    href: "#/checkout",
                    className: "maison-btn primary full cart-checkout-btn",
                    onClick: onClose,
                    children: [T("주문하기", "Proceed to Checkout"), " →"]
                  })
                ]
              })
            ]
          })
        : i.jsxs("div", {
            className: "empty",
            children: [
              i.jsx("span", { className: "empty-monogram", children: "SAI" }),
              i.jsx("h3", { children: T("쇼핑백이 비어 있습니다.", "Your shopping bag is empty.") }),
              i.jsx("p", { className: "muted", children: T("두 사람을 위한 한 쌍의 반지, 사이 링 페어 에디션을 만나보세요.", "Discover SAI Ring — The Couple Edition.") }),
              i.jsx("a", { href: "#/shop", className: "maison-btn primary", onClick: onClose, children: T("페어 에디션 보기", "Discover the Pair") })
            ]
          })
    ]
  });
}

// ============================================================================
// Checkout & MyPage (Preserving Full E-Commerce & Sizing Confirmation Flow)
// ============================================================================
const SHIPPING_STEPS = [
  { key: "paid", ko: "결제완료", en: "Confirmed", placeKo: "SAI 온라인 부티크", placeEn: "SAI Boutique", descKo: "주문 및 결제 승인이 완료되었습니다.", descEn: "Order confirmed." },
  { key: "preparing", ko: "검수 · 준비중", en: "Preparing", placeKo: "성수 아틀리에", placeEn: "Seongsu Atelier", descKo: "페어 에디션 검수 및 패키징 중입니다.", descEn: "Inspecting & packaging your Pair Set." },
  { key: "picked_up", ko: "발송완료", en: "Dispatched", placeKo: "CJ대한통운 성수", placeEn: "Courier Hub", descKo: "전담 택배사 인수가 완료되었습니다.", descEn: "Handed to courier." },
  { key: "in_transit", ko: "배송중", en: "In Transit", placeKo: "배송지역 캠프", placeEn: "Local Hub", descKo: "고객님 배송지로 이동 중입니다.", descEn: "In transit to destination." },
  { key: "delivered", ko: "전달완료", en: "Delivered", placeKo: "고객님 배송지", placeEn: "Destination", descKo: "배송이 완료되었습니다.", descEn: "Delivered." }
];

const ADDRESS_PRESETS = [
  { postalCode: "04783", address: "서울특별시 성동구 연무장길 42 (성수동2가)" },
  { postalCode: "06028", address: "서울특별시 강남구 압구정로 162 (신사동)" },
  { postalCode: "04399", address: "서울특별시 용산구 이태원로 240 (한남동)" },
  { postalCode: "13529", address: "경기도 성남시 분당구 판교역로 146 (백현동)" },
  { postalCode: "48058", address: "부산광역시 해운대구 센텀남대로 35 (우동)" }
];

function UserIcon({ size = 19 }) {
  return i.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 256 256",
    fill: "currentColor",
    children: i.jsx("path", {
      d: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a6,6,0,1,0,10.35,6c19.8-34.19,53.14-54,92.57-54s72.77,19.81,92.57,54a6,6,0,1,0,10.35-6ZM70,96a58,58,0,1,1,58,58A58.07,58.07,0,0,1,70,96Z"
    })
  });
}

function formatCardNumber(val) {
  const digits = val.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1-");
}
function formatPhone(val) {
  const digits = val.replace(/\D/g, "").slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return digits.slice(0, 3) + "-" + digits.slice(3);
  return digits.slice(0, 3) + "-" + digits.slice(3, 7) + "-" + digits.slice(7);
}
function formatExpiry(val) {
  const digits = val.replace(/\D/g, "").slice(0, 4);
  if (digits.length < 3) return digits;
  return digits.slice(0, 2) + "/" + digits.slice(2);
}

function CheckoutPage({ cart, setCart, promotion, setPromotion, user, onSaveUser, onCreateOrder }) {
  const totals = calcSetTotals(cart, promotion);
  const unitSetPrice = promotion ? SET_PROMO : SET_REGULAR;
  const unitRingPrice = promotion ? RING_PROMO : RING_REGULAR;

  const [name, setName] = s.useState(user?.name || "");
  const [phone, setPhone] = s.useState(user?.phone || "");
  const [email, setEmail] = s.useState(user?.email || "");
  const [password, setPassword] = s.useState("");
  const [sameAsBuyer, setSameAsBuyer] = s.useState(true);
  const [recipient, setRecipient] = s.useState(user?.name || "");
  const [recipientPhone, setRecipientPhone] = s.useState(user?.phone || "");
  const [postalCode, setPostalCode] = s.useState(user?.postalCode || "");
  const [address, setAddress] = s.useState(user?.address || "");
  const [addressDetail, setAddressDetail] = s.useState(user?.addressDetail || "");
  const [memoType, setMemoType] = s.useState(user?.memo || "문 앞에 놓아주세요");
  const [customMemo, setCustomMemo] = s.useState("");
  const [addrModal, setAddrModal] = s.useState(false);
  const [addrQuery, setAddrQuery] = s.useState("");

  const [payMethod, setPayMethod] = s.useState("card");
  const [cardCompany, setCardCompany] = s.useState("현대카드");
  const [cardNumber, setCardNumber] = s.useState("");
  const [cardExpiry, setCardExpiry] = s.useState("");
  const [cardCvc, setCardCvc] = s.useState("");
  const [installment, setInstallment] = s.useState("일시불");
  const [naverPayType, setNaverPayType] = s.useState("card");
  const [agree, setAgree] = s.useState(false);
  const [error, setError] = s.useState("");
  const [processing, setProcessing] = s.useState(false);

  s.useEffect(() => {
    if (sameAsBuyer) {
      setRecipient(name);
      setRecipientPhone(phone);
    }
  }, [sameAsBuyer, name, phone]);

  if (!cart.length && !processing) {
    return i.jsx("div", {
      className: "checkout-page",
      children: i.jsxs("div", {
        className: "checkout-empty",
        children: [
          i.jsx("span", { className: "maison-eyebrow bronze", children: "BESPOKE ORDER" }),
          i.jsx("h1", { children: T("쇼핑백이 비어 있습니다.", "Your bag is empty.") }),
          i.jsx("p", { children: T("두 사람을 위한 사이 링 페어 에디션을 먼저 선택해 주세요.", "Configure your 2-Ring Couple Edition first.") }),
          i.jsxs("div", {
            className: "checkout-empty-actions",
            children: [
              i.jsx("a", { href: "#/shop", className: "maison-btn primary", children: T("페어 에디션 보기", "Configure Pair") }),
              i.jsx("a", { href: "#/mypage", className: "maison-btn ghost-ink", children: T("주문 조회", "Order History") })
            ]
          })
        ]
      })
    });
  }

  const submitOrder = (e) => {
    if (e) e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError(T("주문자 정보를 모두 입력해 주세요.", "Please complete client details."));
      return;
    }
    const finalRecipient = sameAsBuyer ? name.trim() : recipient.trim();
    const finalRecPhone = sameAsBuyer ? phone.trim() : recipientPhone.trim();
    if (!finalRecipient || !finalRecPhone || !postalCode.trim() || !address.trim()) {
      setError(T("배송지 정보를 모두 입력해 주세요.", "Please complete delivery address."));
      return;
    }
    if (payMethod === "card") {
      const digits = cardNumber.replace(/\D/g, "");
      if (digits.length < 15 || cardExpiry.length < 5 || cardCvc.length < 3) {
        setError(T("카드 번호·유효기간·CVC를 확인해 주세요.", "Please verify card details."));
        return;
      }
    }
    if (!agree) {
      setError(T("주문 내용 확인 및 결제 동의에 체크해 주세요.", "Please confirm order agreement."));
      return;
    }
    setError("");
    setProcessing(true);

    setTimeout(() => {
      const now = new Date();
      const datePart = now.getFullYear().toString() + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0");
      const randPart = String(Math.floor(1000 + Math.random() * 9000));
      const orderId = "SAI-" + datePart + "-" + randPart;
      const trk = "6482-" + String(Math.floor(1000 + Math.random() * 9000)) + "-" + randPart;
      const timeStr =
        now.getFullYear() + ". " + String(now.getMonth() + 1).padStart(2, "0") + ". " + String(now.getDate()).padStart(2, "0") + " " +
        String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
      const finalMemo = memoType === "직접 입력" ? customMemo.trim() || "문 앞에 놓아주세요" : memoType;
      const couponCode = (() => { try { return localStorage.getItem("sai-coupon-code") || ""; } catch { return ""; } })();

      const memberProfile = {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        postalCode: postalCode.trim(),
        address: address.trim(),
        addressDetail: addressDetail.trim(),
        memo: finalMemo
      };
      if (password.trim() || user) onSaveUser(memberProfile, password.trim() || undefined);

      const cardDigits = cardNumber.replace(/\D/g, "");
      const orderRings = [];
      for (const pair of cart) {
        for (let sIdx = 0; sIdx < pair.qty; sIdx++) {
          orderRings.push({
            slotLabelKo: "RING I · 나의 링",
            slotLabelEn: "RING I (Yours)",
            color: pair.ring1.color,
            size: pair.ring1.kit ? null : pair.ring1.size,
            kit: !!pair.ring1.kit,
            qty: 1,
            unitPrice: unitRingPrice
          });
          orderRings.push({
            slotLabelKo: "RING II · 연인의 링",
            slotLabelEn: "RING II (Partner)",
            color: pair.ring2.color,
            size: pair.ring2.kit ? null : pair.ring2.size,
            kit: !!pair.ring2.kit,
            qty: 1,
            unitPrice: unitRingPrice
          });
        }
      }

      const newOrder = {
        id: orderId,
        createdAt: timeStr,
        timestamp: now.getTime(),
        buyer: { name: name.trim(), phone: phone.trim(), email: email.trim().toLowerCase() },
        shipping: {
          recipient: finalRecipient,
          phone: finalRecPhone,
          postalCode: postalCode.trim(),
          address: address.trim(),
          addressDetail: addressDetail.trim(),
          memo: finalMemo
        },
        items: orderRings,
        pricing: {
          regular: totals.regular,
          discount: totals.discount,
          subtotal: totals.subtotal,
          couponCode: promotion ? couponCode : ""
        },
        payment:
          payMethod === "card"
            ? {
                method: "card",
                company: cardCompany,
                last4: cardDigits.slice(-4),
                installment,
                labelKo: "신용카드 (" + cardCompany + " · " + cardDigits.slice(-4) + ")",
                labelEn: "Card (" + cardCompany + " · " + cardDigits.slice(-4) + ")"
              }
            : {
                method: "naverpay",
                subType: naverPayType,
                labelKo: "네이버페이",
                labelEn: "Naver Pay"
              },
        statusStep: 0,
        courier: "CJ대한통운",
        trackingNumber: trk,
        canceled: false
      };

      onCreateOrder(newOrder);
      setCart([]);
      setProcessing(false);
      location.hash = "#/mypage?order=" + encodeURIComponent(orderId);
    }, 800);
  };

  return i.jsxs("div", {
    className: "checkout-page",
    children: [
      processing &&
        i.jsx("div", {
          className: "payment-overlay",
          role: "status",
          "aria-live": "polite",
          children: i.jsxs("div", {
            className: "payment-overlay-card",
            children: [
              i.jsx("div", { className: "payment-spinner" }),
              i.jsx("h3", { children: T("주문을 안전하게 처리하고 있습니다", "Processing your bespoke order") })
            ]
          })
        }),
      i.jsxs("div", {
        className: "checkout-header",
        children: [
          i.jsxs("a", { href: "#/shop", className: "maison-link", children: [i.jsx(On, { size: 15 }), T("스토어로 돌아가기", "Back to Atelier")] }),
          i.jsx("span", { className: "maison-eyebrow bronze", children: "PRIVATE ORDER · THE COUPLE EDITION" }),
          i.jsx("h1", { children: T("주문 및 결제", "Order & Payment") })
        ]
      }),
      i.jsxs("form", {
        className: "checkout-layout",
        onSubmit: submitOrder,
        children: [
          i.jsxs("div", {
            className: "checkout-main",
            children: [
              i.jsxs("section", {
                className: "checkout-section",
                children: [
                  i.jsxs("div", {
                    className: "section-title-row",
                    children: [
                      i.jsx("h2", { children: T("I. 주문 고객 정보", "I. Client Information") }),
                      !user && i.jsx("a", { href: "#/mypage?tab=auth", className: "maison-link small", children: T("회원 로그인", "Sign in") })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "form-grid-2",
                    children: [
                      i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("성함", "Name") }), i.jsx("input", { type: "text", value: name, onChange: (e) => setName(e.target.value), placeholder: T("홍길동", "Full name"), required: true })] }),
                      i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("연락처", "Phone") }), i.jsx("input", { type: "tel", value: phone, onChange: (e) => setPhone(formatPhone(e.target.value)), placeholder: "010-0000-0000", required: true })] })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "form-grid-2",
                    children: [
                      i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("이메일", "Email") }), i.jsx("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "client@domain.com", required: true })] }),
                      !user &&
                        i.jsxs("label", {
                          className: "field",
                          children: [
                            i.jsx("span", { children: T("비밀번호 (계정 생성 · 선택)", "Password (optional)") }),
                            i.jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), placeholder: T("입력 시 마이페이지 자동 연동", "Optional account") })
                          ]
                        })
                    ]
                  })
                ]
              }),
              i.jsxs("section", {
                className: "checkout-section",
                children: [
                  i.jsxs("div", {
                    className: "section-title-row",
                    children: [
                      i.jsx("h2", { children: T("II. 배송지 정보", "II. Delivery Address") }),
                      i.jsxs("label", {
                        className: "inline-check",
                        children: [
                          i.jsx("input", { type: "checkbox", checked: sameAsBuyer, onChange: (e) => setSameAsBuyer(e.target.checked) }),
                          T("주문 고객과 동일", "Same as client")
                        ]
                      })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "form-grid-2",
                    children: [
                      i.jsxs("label", {
                        className: "field",
                        children: [
                          i.jsx("span", { children: T("수령인", "Recipient") }),
                          i.jsx("input", { type: "text", value: sameAsBuyer ? name : recipient, onChange: (e) => { setSameAsBuyer(false); setRecipient(e.target.value); }, required: true })
                        ]
                      }),
                      i.jsxs("label", {
                        className: "field",
                        children: [
                          i.jsx("span", { children: T("연락처", "Phone") }),
                          i.jsx("input", { type: "tel", value: sameAsBuyer ? phone : recipientPhone, onChange: (e) => { setSameAsBuyer(false); setRecipientPhone(formatPhone(e.target.value)); }, placeholder: "010-0000-0000", required: true })
                        ]
                      })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "postal-row",
                    children: [
                      i.jsxs("label", { className: "field postal-field", children: [i.jsx("span", { children: T("우편번호", "Postal Code") }), i.jsx("input", { type: "text", value: postalCode, onChange: (e) => setPostalCode(e.target.value.replace(/\D/g, "").slice(0, 5)), placeholder: "04783", required: true })] }),
                      i.jsx("button", { type: "button", className: "maison-btn ghost-ink postal-btn", onClick: () => setAddrModal(true), children: T("주소 검색", "Search") })
                    ]
                  }),
                  i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("기본 주소", "Address") }), i.jsx("input", { type: "text", value: address, onChange: (e) => setAddress(e.target.value), required: true })] }),
                  i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("상세 주소", "Apt / Suite") }), i.jsx("input", { type: "text", value: addressDetail, onChange: (e) => setAddressDetail(e.target.value) })] }),
                  i.jsxs("label", {
                    className: "field",
                    children: [
                      i.jsx("span", { children: T("배송 요청사항", "Delivery Note") }),
                      i.jsx("select", {
                        value: memoType,
                        onChange: (e) => setMemoType(e.target.value),
                        children: ["문 앞에 놓아주세요", "경비실에 맡겨주세요", "배송 전 연락 바랍니다", "택배함에 넣어주세요", "직접 입력"].map((opt) =>
                          i.jsx("option", { value: opt, children: opt }, opt)
                        )
                      })
                    ]
                  }),
                  memoType === "직접 입력" &&
                    i.jsx("input", { type: "text", className: "custom-memo-input", value: customMemo, onChange: (e) => setCustomMemo(e.target.value), placeholder: T("요청사항 입력", "Enter note") })
                ]
              }),
              i.jsxs("section", {
                className: "checkout-section",
                children: [
                  i.jsx("h2", { children: T("III. 결제 수단", "III. Payment Method") }),
                  i.jsxs("div", {
                    className: "pay-methods",
                    role: "radiogroup",
                    children: [
                      i.jsxs("button", {
                        type: "button",
                        className: "pay-method-tab " + (payMethod === "card" ? "active" : ""),
                        onClick: () => setPayMethod("card"),
                        children: [i.jsx("span", { className: "pay-tab-title", children: T("신용 · 체크카드", "Credit / Debit Card") }), i.jsx("small", { children: T("무이자 할부 지원", "Installments available") })]
                      }),
                      i.jsxs("button", {
                        type: "button",
                        className: "pay-method-tab naver " + (payMethod === "naverpay" ? "active" : ""),
                        onClick: () => setPayMethod("naverpay"),
                        children: [
                          i.jsxs("span", { className: "pay-tab-title", children: [i.jsx("b", { className: "npay-badge", children: "N Pay" }), T("네이버페이", "Naver Pay")] }),
                          i.jsx("small", { children: T("간편결제 · 포인트", "Express Pay") })
                        ]
                      })
                    ]
                  }),
                  payMethod === "card"
                    ? i.jsxs("div", {
                        className: "pay-panel card-panel",
                        children: [
                          i.jsxs("div", {
                            className: "form-grid-2",
                            children: [
                              i.jsxs("label", {
                                className: "field",
                                children: [
                                  i.jsx("span", { children: T("카드사", "Issuer") }),
                                  i.jsx("select", {
                                    value: cardCompany,
                                    onChange: (e) => setCardCompany(e.target.value),
                                    children: ["현대카드", "삼성카드", "신한카드", "KB국민카드", "롯데카드", "하나카드", "우리카드", "NH농협카드", "BC카드"].map((c) =>
                                      i.jsx("option", { value: c, children: c }, c)
                                    )
                                  })
                                ]
                              }),
                              i.jsxs("label", {
                                className: "field",
                                children: [
                                  i.jsx("span", { children: T("할부", "Installment") }),
                                  i.jsx("select", {
                                    value: installment,
                                    onChange: (e) => setInstallment(e.target.value),
                                    children: ["일시불", "2개월 (무이자)", "3개월 (무이자)", "6개월 (무이자)", "12개월"].map((m) =>
                                      i.jsx("option", { value: m, children: m }, m)
                                    )
                                  })
                                ]
                              })
                            ]
                          }),
                          i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("카드 번호", "Card Number") }), i.jsx("input", { type: "text", inputMode: "numeric", value: cardNumber, onChange: (e) => setCardNumber(formatCardNumber(e.target.value)), placeholder: "0000-0000-0000-0000" })] }),
                          i.jsxs("div", {
                            className: "form-grid-2",
                            children: [
                              i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("유효기간 (MM/YY)", "Expiry (MM/YY)") }), i.jsx("input", { type: "text", inputMode: "numeric", value: cardExpiry, onChange: (e) => setCardExpiry(formatExpiry(e.target.value)), placeholder: "MM/YY" })] }),
                              i.jsxs("label", { className: "field", children: [i.jsx("span", { children: "CVC" }), i.jsx("input", { type: "password", inputMode: "numeric", maxLength: 3, value: cardCvc, onChange: (e) => setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 3)), placeholder: "•••" })] })
                            ]
                          })
                        ]
                      })
                    : i.jsxs("div", {
                        className: "pay-panel npay-panel",
                        children: [
                          i.jsxs("div", { className: "npay-header", children: [i.jsx("span", { className: "npay-logo", children: "N Pay" }), i.jsx("strong", { children: T("네이버페이 간편결제", "Naver Pay") })] }),
                          i.jsxs("div", {
                            className: "npay-options",
                            children: [
                              i.jsxs("label", {
                                className: naverPayType === "card" ? "selected" : "",
                                children: [
                                  i.jsx("input", { type: "radio", name: "npayType", checked: naverPayType === "card", onChange: () => setNaverPayType("card") }),
                                  i.jsxs("div", { children: [i.jsx("strong", { children: T("간편카드", "Registered Card") }), i.jsx("small", { children: T("원클릭 결제", "One-click") })] })
                                ]
                              }),
                              i.jsxs("label", {
                                className: naverPayType === "point" ? "selected" : "",
                                children: [
                                  i.jsx("input", { type: "radio", name: "npayType", checked: naverPayType === "point", onChange: () => setNaverPayType("point") }),
                                  i.jsxs("div", { children: [i.jsx("strong", { children: T("머니 · 포인트", "Money & Points") }), i.jsx("small", { children: T("최대 1.5% 적립", "Points reward") })] })
                                ]
                              })
                            ]
                          })
                        ]
                      }),
                  i.jsxs("label", {
                    className: "agree-row",
                    children: [
                      i.jsx("input", { type: "checkbox", checked: agree, onChange: (e) => setAgree(e.target.checked) }),
                      i.jsx("span", { children: T("사이 링 페어 에디션 주문 내용 확인 및 결제 진행에 동의합니다.", "I confirm the Couple Edition configuration and payment.") })
                    ]
                  })
                ]
              })
            ]
          }),
          i.jsxs("aside", {
            className: "checkout-summary",
            children: [
              i.jsx("h2", { children: T("주문 요약", "Order Summary") }),
              i.jsx("div", {
                className: "checkout-items",
                children: cart.map((item) =>
                  i.jsxs(
                    "div",
                    {
                      className: "checkout-item",
                      children: [
                        i.jsx("img", { src: rr(item.ring1.color), alt: "SAI Ring" }),
                        i.jsxs("div", {
                          className: "checkout-item-info",
                          children: [
                            i.jsx("strong", { children: T("SAI Ring — The Couple Edition", "SAI Ring — Couple Edition") }),
                            i.jsxs("span", { children: ["RING I · ", formatRingOpt(item.ring1)] }),
                            i.jsxs("span", { children: ["RING II · ", formatRingOpt(item.ring2)] }),
                            i.jsx("small", { children: T(item.qty + "세트 (총 " + item.qty * 2 + "개)", item.qty + " set") })
                          ]
                        }),
                        i.jsx("strong", { className: "checkout-item-price", children: TtKo(unitSetPrice * item.qty) })
                      ]
                    },
                    item.key
                  )
                )
              }),
              i.jsx(or, { promotion, setPromotion, collapsible: true }),
              i.jsxs("div", {
                className: "summary-rows",
                children: [
                  i.jsxs("div", { className: "amount-row", children: [i.jsx("span", { children: T("에디션 금액", "Edition Price") }), i.jsx("span", { children: TtKo(totals.regular) })] }),
                  promotion && i.jsxs("div", { className: "amount-row saving", children: [i.jsx("span", { children: T("프라이빗 혜택", "Privilege") }), i.jsxs("span", { children: ["−", TtKo(totals.discount)] })] }),
                  i.jsxs("div", { className: "amount-row", children: [i.jsx("span", { children: T("배송비", "Delivery") }), i.jsx("span", { children: T("무료", "Complimentary") })] }),
                  i.jsxs("div", { className: "total", children: [i.jsx("span", { children: T("최종 결제 금액", "Total") }), i.jsx("strong", { children: TtKo(totals.subtotal) })] })
                ]
              }),
              error && i.jsx("p", { className: "selection-error", role: "alert", children: error }),
              i.jsx("button", {
                type: "submit",
                className: "maison-btn " + (payMethod === "naverpay" ? "npay-submit" : "primary") + " full",
                disabled: processing,
                children: TtKo(totals.subtotal) + " · " + (payMethod === "naverpay" ? T("네이버페이 결제", "Naver Pay") : T("결제 확정하기", "Complete Order"))
              })
            ]
          })
        ]
      }),
      i.jsx(Wu, {
        open: addrModal,
        onClose: () => setAddrModal(false),
        label: T("주소 검색", "Address Search"),
        children: i.jsxs("div", {
          className: "addr-search-modal",
          children: [
            i.jsx("span", { className: "maison-eyebrow bronze", children: "ADDRESS DIRECTORY" }),
            i.jsx("h3", { children: T("주소 검색", "Search Address") }),
            i.jsx("input", {
              type: "text",
              className: "coupon-input addr-query-input",
              value: addrQuery,
              onChange: (e) => setAddrQuery(e.target.value),
              placeholder: T("도로명 또는 건물명 입력", "Street or building")
            }),
            i.jsx("div", {
              className: "addr-preset-list",
              children: ADDRESS_PRESETS.filter((p) => !addrQuery.trim() || p.address.includes(addrQuery.trim()) || p.postalCode.includes(addrQuery.trim())).map((p) =>
                i.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "addr-preset-item",
                    onClick: () => {
                      setPostalCode(p.postalCode);
                      setAddress(p.address);
                      setAddrModal(false);
                    },
                    children: [i.jsx("strong", { children: "[" + p.postalCode + "]" }), i.jsx("span", { children: p.address })]
                  },
                  p.postalCode
                )
              )
            })
          ]
        })
      })
    ]
  });
}

function MyPage({ user, onLogin, onSignup, onLogout, onUpdateUser, orders, onUpdateOrder }) {
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  const highlightOrder = params.get("order") || null;
  const initialTab = params.get("tab") === "auth" ? "profile" : "orders";
  const [activeTab, setActiveTab] = s.useState(initialTab);
  const [authMode, setAuthMode] = s.useState("login");
  const [authEmail, setAuthEmail] = s.useState("");
  const [authPassword, setAuthPassword] = s.useState("");
  const [authName, setAuthName] = s.useState("");
  const [authPhone, setAuthPhone] = s.useState("");
  const [authPostal, setAuthPostal] = s.useState("");
  const [authAddr, setAuthAddr] = s.useState("");
  const [authAddrDetail, setAuthAddrDetail] = s.useState("");
  const [authMsg, setAuthMsg] = s.useState("");

  const [expandedTrackingId, setExpandedTrackingId] = s.useState(highlightOrder);
  const [editingShippingOrder, setEditingShippingOrder] = s.useState(null);
  const [receiptOrder, setReceiptOrder] = s.useState(null);

  const activeOrders = orders.filter((o) => !o.canceled);
  const stepCounts = SHIPPING_STEPS.map((_, idx) => activeOrders.filter((o) => o.statusStep === idx).length);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (authMode === "login") {
      const ok = onLogin(authEmail.trim().toLowerCase(), authPassword);
      if (!ok) {
        setAuthMsg(T("이메일 또는 비밀번호를 확인해 주세요.", "Check email or password."));
        return;
      }
      setAuthMsg("");
      setActiveTab("orders");
    } else {
      if (!authName.trim() || !authEmail.trim() || !authPhone.trim() || !authPassword.trim()) {
        setAuthMsg(T("필수 항목을 입력해 주세요.", "Complete required fields."));
        return;
      }
      onSignup(
        {
          name: authName.trim(),
          email: authEmail.trim().toLowerCase(),
          phone: authPhone.trim(),
          postalCode: authPostal.trim(),
          address: authAddr.trim(),
          addressDetail: authAddrDetail.trim(),
          memo: "문 앞에 놓아주세요"
        },
        authPassword
      );
      setAuthMsg("");
      setActiveTab("orders");
    }
  };

  return i.jsxs("div", {
    className: "mypage",
    children: [
      i.jsxs("div", {
        className: "mypage-header",
        children: [
          i.jsxs("div", {
            children: [
              i.jsx("span", { className: "maison-eyebrow bronze", children: "CLIENT CONCIERGE & SIZING" }),
              i.jsx("h1", { children: T("마이페이지", "Client Concierge") }),
              i.jsx("p", {
                className: "mypage-sub",
                children: user
                  ? T(`${user.name}님 · 배송 현황 조회 및 사이징 키트 호수 확정`, `${user.name} · Delivery status & ring size confirmation`)
                  : T("주문 발송 조회 및 프라이빗 사이징 키트 호수 확정", "Track orders & confirm final ring sizes")
              })
            ]
          }),
          i.jsxs("div", {
            className: "mypage-tabs",
            children: [
              i.jsxs("button", { type: "button", className: activeTab === "orders" ? "active" : "", onClick: () => setActiveTab("orders"), children: [T("주문 · 발송", "Orders"), " (", orders.length, ")"] }),
              i.jsx("button", { type: "button", className: activeTab === "profile" ? "active" : "", onClick: () => setActiveTab("profile"), children: user ? T("회원 정보", "Profile") : T("로그인 · 가입", "Sign In") })
            ]
          })
        ]
      }),
      highlightOrder &&
        orders.some((o) => o.id === highlightOrder) &&
        i.jsxs("div", {
          className: "order-complete-banner",
          children: [
            i.jsxs("div", {
              children: [
                i.jsxs("strong", { children: ["✓ ", T("주문이 접수되었습니다.", "Your order has been placed.")] }),
                i.jsx("p", { children: T(`주문번호 ${highlightOrder} · 아래에서 발송 단계와 각 링의 최종 호수 확정을 관리하실 수 있습니다.`, `Order ${highlightOrder}`) })
              ]
            }),
            i.jsx("a", { href: "#/shop", className: "maison-link", children: T("스토어 보기 →", "Atelier →") })
          ]
        }),
      activeTab === "orders"
        ? i.jsxs("div", {
            className: "mypage-orders-view",
            children: [
              i.jsx("div", {
                className: "delivery-summary-bar",
                children: SHIPPING_STEPS.map((st, idx) =>
                  i.jsxs("div", { className: "summary-step-box " + (stepCounts[idx] > 0 ? "has-count" : ""), children: [i.jsx("span", { children: T(st.ko, st.en) }), i.jsx("strong", { children: stepCounts[idx] })] }, st.key)
                )
              }),
              orders.length === 0
                ? i.jsxs("div", {
                    className: "checkout-empty",
                    children: [
                      i.jsx("h3", { children: T("접수된 주문 내역이 없습니다.", "No bespoke orders yet.") }),
                      i.jsx("p", { children: T("사이 링 페어 에디션을 주문하시면 이곳에서 배송 조회와 호수 확정을 관리할 수 있습니다.", "Configure your 2-Ring Couple Edition to manage delivery and sizing here.") }),
                      i.jsx("a", { href: "#/shop", className: "maison-btn primary", children: T("페어 에디션 보기", "Discover the Pair") })
                    ]
                  })
                : i.jsx("div", {
                    className: "order-list",
                    children: orders.map((ord) => {
                      const step = ord.statusStep || 0;
                      const isExpanded = expandedTrackingId === ord.id;
                      return i.jsxs(
                        "article",
                        {
                          className: "order-card " + (ord.canceled ? "canceled" : ""),
                          children: [
                            i.jsxs("div", {
                              className: "order-card-head",
                              children: [
                                i.jsxs("div", {
                                  className: "order-meta",
                                  children: [
                                    i.jsx("strong", { className: "order-id", children: ord.id }),
                                    i.jsx("span", { children: ord.createdAt }),
                                    i.jsx("span", { children: T(ord.payment.labelKo, ord.payment.labelEn) })
                                  ]
                                }),
                                i.jsxs("div", {
                                  className: "order-head-right",
                                  children: [
                                    i.jsx("span", { className: "order-status-pill " + (ord.canceled ? "canceled" : "step-" + step), children: ord.canceled ? T("주문취소", "Canceled") : T(SHIPPING_STEPS[step].ko, SHIPPING_STEPS[step].en) }),
                                    i.jsx("strong", { className: "order-total-amt", children: TtKo(ord.pricing.subtotal) })
                                  ]
                                })
                              ]
                            }),
                            !ord.canceled &&
                              i.jsxs("div", {
                                className: "shipping-stepper-wrap",
                                children: [
                                  i.jsx("div", {
                                    className: "shipping-stepper",
                                    children: SHIPPING_STEPS.map((st, idx) =>
                                      i.jsxs(
                                        "button",
                                        {
                                          type: "button",
                                          className: "step-node " + (idx <= step ? "done " : "") + (idx === step ? "current" : ""),
                                          onClick: () => onUpdateOrder(ord.id, { statusStep: idx }),
                                          children: [
                                            i.jsx("span", { className: "step-dot", children: idx < step ? "✓" : idx + 1 }),
                                            i.jsx("strong", { children: T(st.ko, st.en) })
                                          ]
                                        },
                                        st.key
                                      )
                                    )
                                  }),
                                  i.jsxs("div", {
                                    className: "shipping-Controls-bar",
                                    children: [
                                      i.jsxs("div", {
                                        className: "courier-badge",
                                        children: [
                                          i.jsx("span", { children: ord.courier + " · " + ord.trackingNumber }),
                                          i.jsx("small", { children: T(SHIPPING_STEPS[step].descKo, SHIPPING_STEPS[step].descEn) })
                                        ]
                                      }),
                                      i.jsxs("div", {
                                        className: "shipping-action-btns",
                                        children: [
                                          step < 4 &&
                                            i.jsx("button", {
                                              type: "button",
                                              className: "chip-btn accent-chip",
                                              onClick: () => onUpdateOrder(ord.id, { statusStep: Math.min(4, step + 1) }),
                                              children: T("다음 단계 (" + SHIPPING_STEPS[step + 1].ko + ")", "Advance")
                                            }),
                                          i.jsx("button", { type: "button", className: "chip-btn", onClick: () => setExpandedTrackingId(isExpanded ? null : ord.id), children: isExpanded ? T("접기", "Hide") : T("상세 이력", "History") }),
                                          step < 4 && i.jsx("button", { type: "button", className: "chip-btn", onClick: () => setEditingShippingOrder({ orderId: ord.id, ...ord.shipping }), children: T("주소지 변경", "Edit Address") })
                                        ]
                                      })
                                    ]
                                  }),
                                  isExpanded &&
                                    i.jsx("div", {
                                      className: "tracking-log-box",
                                      children: i.jsxs("table", {
                                        className: "tracking-table",
                                        children: [
                                          i.jsx("thead", {
                                            children: i.jsxs("tr", {
                                              children: [
                                                i.jsx("th", { children: T("단계", "Status") }),
                                                i.jsx("th", { children: T("위치", "Location") }),
                                                i.jsx("th", { children: T("상세", "Note") })
                                              ]
                                            })
                                          }),
                                          i.jsx("tbody", {
                                            children: SHIPPING_STEPS.slice(0, step + 1).reverse().map((st) =>
                                              i.jsxs("tr", { children: [i.jsx("td", { children: T(st.ko, st.en) }), i.jsx("td", { children: T(st.placeKo, st.placeEn) }), i.jsx("td", { children: T(st.descKo, st.descEn) })] }, st.key)
                                            )
                                          })
                                        ]
                                      })
                                    })
                                ]
                              }),
                            i.jsx("div", {
                              className: "order-items-list",
                              children: ord.items.map((it, idx) =>
                                i.jsxs(
                                  "div",
                                  {
                                    className: "order-item-row",
                                    children: [
                                      i.jsx("img", { src: rr(it.color), alt: ee(it.color) }),
                                      i.jsxs("div", {
                                        className: "order-item-detail",
                                        children: [
                                          i.jsxs("strong", { children: [T(it.slotLabelKo || "SAI Ring", it.slotLabelEn || "SAI Ring"), " · ", ee(it.color)] }),
                                          i.jsx("p", {
                                            children: it.kit
                                              ? it.confirmedSize
                                                ? T("사이징 키트 확인 완료 · 최종 " + it.confirmedSize + "호 확정", "Confirmed size " + it.confirmedSize)
                                                : T("사이징 키트 착용 후 아래에서 최종 호수를 확정해 주세요", "Select final ring size below")
                                              : T(it.size + "호", "Size " + it.size)
                                          }),
                                          it.kit &&
                                            !ord.canceled &&
                                            i.jsxs("div", {
                                              className: "kit-confirm-row",
                                              children: [
                                                i.jsx("span", { children: T("호수 확정:", "Size:") }),
                                                fr.map((sz) =>
                                                  i.jsx(
                                                    "button",
                                                    {
                                                      type: "button",
                                                      className: "kit-size-btn " + (it.confirmedSize === sz ? "active" : ""),
                                                      onClick: () => {
                                                        const nextItems = ord.items.map((item, iIdx) => (iIdx === idx ? { ...item, confirmedSize: sz } : item));
                                                        onUpdateOrder(ord.id, { items: nextItems });
                                                      },
                                                      children: sz
                                                    },
                                                    sz
                                                  )
                                                )
                                              ]
                                            })
                                        ]
                                      }),
                                      i.jsx("strong", { children: TtKo(it.unitPrice * it.qty) })
                                    ]
                                  },
                                  idx
                                )
                              )
                            }),
                            i.jsxs("div", {
                              className: "order-shipping-summary",
                              children: [
                                i.jsxs("div", {
                                  children: [
                                    i.jsx("span", { className: "mini-label", children: T("배송지", "DELIVERY") }),
                                    i.jsxs("p", { children: [ord.shipping.recipient, " · [", ord.shipping.postalCode, "] ", ord.shipping.address, " ", ord.shipping.addressDetail] })
                                  ]
                                }),
                                i.jsxs("div", {
                                  className: "order-footer-btns",
                                  children: [
                                    i.jsx("button", { type: "button", className: "chip-btn", onClick: () => setReceiptOrder(ord), children: T("영수증", "Receipt") }),
                                    !ord.canceled && step < 2 && i.jsx("button", { type: "button", className: "chip-btn danger-chip", onClick: () => onUpdateOrder(ord.id, { canceled: true }), children: T("주문 취소", "Cancel") })
                                  ]
                                })
                              ]
                            })
                          ]
                        },
                        ord.id
                      );
                    })
                  })
            ]
          })
        : i.jsx("div", {
            className: "mypage-profile-view",
            children: user
              ? i.jsxs("div", {
                  className: "member-profile-card",
                  children: [
                    i.jsxs("div", {
                      className: "section-title-row",
                      children: [
                        i.jsx("h2", { children: T("회원 및 기본 배송지 정보", "Client Profile") }),
                        i.jsx("button", { type: "button", className: "chip-btn", onClick: onLogout, children: T("로그아웃", "Sign out") })
                      ]
                    }),
                    i.jsxs("form", {
                      onSubmit: (e) => {
                        e.preventDefault();
                        const fd = new FormData(e.currentTarget);
                        onUpdateUser({
                          ...user,
                          name: String(fd.get("name") || user.name),
                          phone: String(fd.get("phone") || user.phone),
                          postalCode: String(fd.get("postalCode") || ""),
                          address: String(fd.get("address") || ""),
                          addressDetail: String(fd.get("addressDetail") || ""),
                          memo: String(fd.get("memo") || "문 앞에 놓아주세요")
                        });
                        setAuthMsg(T("저장되었습니다.", "Saved."));
                      },
                      children: [
                        i.jsxs("div", {
                          className: "form-grid-2",
                          children: [
                            i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("성함", "Name") }), i.jsx("input", { name: "name", defaultValue: user.name, required: true })] }),
                            i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("연락처", "Phone") }), i.jsx("input", { name: "phone", defaultValue: user.phone, required: true })] })
                          ]
                        }),
                        i.jsxs("div", {
                          className: "form-grid-2",
                          children: [
                            i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("이메일", "Email") }), i.jsx("input", { value: user.email, disabled: true })] }),
                            i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("우편번호", "Postal") }), i.jsx("input", { name: "postalCode", defaultValue: user.postalCode || "" })] })
                          ]
                        }),
                        i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("기본 주소", "Address") }), i.jsx("input", { name: "address", defaultValue: user.address || "" })] }),
                        i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("상세 주소", "Detail") }), i.jsx("input", { name: "addressDetail", defaultValue: user.addressDetail || "" })] }),
                        authMsg && i.jsx("p", { className: "save-notice", children: authMsg }),
                        i.jsx("button", { type: "submit", className: "maison-btn primary", children: T("정보 저장", "Save Profile") })
                      ]
                    })
                  ]
                })
              : i.jsxs("div", {
                  className: "auth-card",
                  children: [
                    i.jsxs("div", {
                      className: "auth-mode-tabs",
                      children: [
                        i.jsx("button", { type: "button", className: authMode === "login" ? "active" : "", onClick: () => { setAuthMode("login"); setAuthMsg(""); }, children: T("로그인", "Sign In") }),
                        i.jsx("button", { type: "button", className: authMode === "signup" ? "active" : "", onClick: () => { setAuthMode("signup"); setAuthMsg(""); }, children: T("회원가입", "Create Account") })
                      ]
                    }),
                    i.jsxs("form", {
                      onSubmit: handleAuthSubmit,
                      children: [
                        authMode === "signup" &&
                          i.jsxs("div", {
                            className: "form-grid-2",
                            children: [
                              i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("성함", "Name") }), i.jsx("input", { type: "text", value: authName, onChange: (e) => setAuthName(e.target.value), required: true })] }),
                              i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("연락처", "Phone") }), i.jsx("input", { type: "tel", value: authPhone, onChange: (e) => setAuthPhone(formatPhone(e.target.value)), required: true })] })
                            ]
                          }),
                        i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("이메일", "Email") }), i.jsx("input", { type: "email", value: authEmail, onChange: (e) => setAuthEmail(e.target.value), required: true })] }),
                        i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("비밀번호", "Password") }), i.jsx("input", { type: "password", value: authPassword, onChange: (e) => setAuthPassword(e.target.value), required: true })] }),
                        authMsg && i.jsx("p", { className: "selection-error", role: "alert", children: authMsg }),
                        i.jsx("button", { type: "submit", className: "maison-btn primary full", children: authMode === "login" ? T("로그인", "Sign In") : T("계정 생성", "Create Account") })
                      ]
                    })
                  ]
                })
          }),
      i.jsx(Wu, {
        open: !!editingShippingOrder,
        onClose: () => setEditingShippingOrder(null),
        label: T("배송지 변경", "Edit Address"),
        children:
          editingShippingOrder &&
          i.jsxs("div", {
            className: "edit-shipping-modal",
            children: [
              i.jsx("span", { className: "maison-eyebrow bronze", children: "DELIVERY UPDATE" }),
              i.jsx("h3", { children: T("배송지 변경", "Update Address") }),
              i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("수령인", "Recipient") }), i.jsx("input", { type: "text", value: editingShippingOrder.recipient, onChange: (e) => setEditingShippingOrder({ ...editingShippingOrder, recipient: e.target.value }) })] }),
              i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("연락처", "Phone") }), i.jsx("input", { type: "tel", value: editingShippingOrder.phone, onChange: (e) => setEditingShippingOrder({ ...editingShippingOrder, phone: formatPhone(e.target.value) }) })] }),
              i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("우편번호", "Postal") }), i.jsx("input", { type: "text", value: editingShippingOrder.postalCode, onChange: (e) => setEditingShippingOrder({ ...editingShippingOrder, postalCode: e.target.value.replace(/\D/g, "").slice(0, 5) }) })] }),
              i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("기본 주소", "Address") }), i.jsx("input", { type: "text", value: editingShippingOrder.address, onChange: (e) => setEditingShippingOrder({ ...editingShippingOrder, address: e.target.value }) })] }),
              i.jsxs("label", { className: "field", children: [i.jsx("span", { children: T("상세 주소", "Detail") }), i.jsx("input", { type: "text", value: editingShippingOrder.addressDetail, onChange: (e) => setEditingShippingOrder({ ...editingShippingOrder, addressDetail: e.target.value }) })] }),
              i.jsx("button", {
                type: "button",
                className: "maison-btn primary full",
                onClick: () => {
                  const { orderId, ...shipData } = editingShippingOrder;
                  onUpdateOrder(orderId, { shipping: shipData });
                  setEditingShippingOrder(null);
                },
                children: T("변경 사항 저장", "Save Address")
              })
            ]
          })
      }),
      i.jsx(Wu, {
        open: !!receiptOrder,
        onClose: () => setReceiptOrder(null),
        label: T("영수증", "Receipt"),
        children:
          receiptOrder &&
          i.jsxs("div", {
            className: "receipt-modal",
            children: [
              i.jsx("span", { className: "maison-eyebrow bronze", children: "OFFICIAL RECEIPT" }),
              i.jsx("h3", { children: T("결제 영수증", "Order Receipt") }),
              i.jsxs("div", {
                className: "receipt-rows",
                children: [
                  i.jsxs("div", { children: [i.jsx("span", { children: T("주문번호", "Order") }), i.jsx("strong", { children: receiptOrder.id })] }),
                  i.jsxs("div", { children: [i.jsx("span", { children: T("결제일시", "Date") }), i.jsx("strong", { children: receiptOrder.createdAt })] }),
                  i.jsxs("div", { children: [i.jsx("span", { children: T("결제수단", "Payment") }), i.jsx("strong", { children: T(receiptOrder.payment.labelKo, receiptOrder.payment.labelEn) })] }),
                  i.jsxs("div", { className: "receipt-total", children: [i.jsx("span", { children: T("승인 금액", "Total") }), i.jsx("strong", { children: TtKo(receiptOrder.pricing.subtotal) })] })
                ]
              }),
              i.jsx("button", { type: "button", className: "maison-btn primary full", onClick: () => setReceiptOrder(null), children: T("닫기", "Close") })
            ]
          })
      })
    ]
  });
}


// ============================================================================
// THE SAI JOURNAL v21 (`#/journal` & `#/journal/:slug`)
// Ongoing Living Editorial Publication · Zero Fixed Count · Natural Korean
// ============================================================================
function getCatLabel(catKey) {
  const found = JOURNAL_CATEGORIES.find((c) => c.key === catKey);
  return found ? T(found.ko, found.en) : catKey;
}

function JournalPage({ slug }) {
  const [cat, setCat] = s.useState("all");

  if (slug) {
    const idx = JOURNAL_ARTICLES.findIndex((a) => a.slug === slug);
    const art = idx >= 0 ? JOURNAL_ARTICLES[idx] : JOURNAL_ARTICLES[0];
    const prevArt = JOURNAL_ARTICLES[(idx - 1 + JOURNAL_ARTICLES.length) % JOURNAL_ARTICLES.length];
    const nextArt = JOURNAL_ARTICLES[(idx + 1) % JOURNAL_ARTICLES.length];
    const sections = T0 === "en" ? art.sectionsEn : art.sectionsKo;

    return i.jsxs("article", {
      className: "journal-reader-page",
      children: [
        i.jsxs("div", {
          className: "jr-topbar",
          children: [
            i.jsxs("a", {
              href: "#/journal",
              className: "maison-link",
              children: ["← ", T("저널 목록", "All Stories")]
            }),
            i.jsxs("span", {
              className: "jr-meta-code",
              children: ["NO. ", art.num, " · ", getCatLabel(art.category)]
            })
          ]
        }),

        i.jsxs("header", {
          className: "jr-header",
          children: [
            i.jsxs("span", {
              className: "maison-eyebrow bronze",
              children: [getCatLabel(art.category), " · NO. ", art.num]
            }),
            i.jsx("h1", { className: "jr-title", children: T(art.titleKo, art.titleEn) }),
            i.jsx("p", { className: "jr-deck", children: T(art.deckKo, art.deckEn) }),
            i.jsxs("div", {
              className: "jr-byline",
              children: [
                i.jsx("span", { children: T(`글 · ${art.editorKo}`, `Words · ${art.editorEn}`) }),
                i.jsx("span", { className: "jr-dot", "aria-hidden": "true", children: "·" }),
                i.jsx("span", { children: art.date }),
                i.jsx("span", { className: "jr-dot", "aria-hidden": "true", children: "·" }),
                i.jsxs("span", { children: [art.readMin, T("분 읽기", " min read")] })
              ]
            })
          ]
        }),

        i.jsxs("figure", {
          className: "jr-hero-plate",
          children: [
            i.jsx("img", {
              src: `${Fe}${art.img}?v=${ASSET_VER}`,
              alt: T(art.titleKo, art.titleEn)
            }),
            i.jsx("figcaption", {
              className: "jr-fig-caption",
              children: T(art.heroCaptionKo, art.heroCaptionEn)
            })
          ]
        }),

        i.jsxs("div", {
          className: "jr-body-wrap",
          children: [
            i.jsx("div", {
              className: "jr-prose",
              children: sections.map((sec, sIdx) =>
                i.jsxs(
                  "section",
                  {
                    className: "jr-section-block",
                    children: [
                      i.jsx("h2", { className: "jr-sec-heading", children: sec.heading }),
                      sec.paras.map((pText, pIdx) => i.jsx("p", { children: pText }, pIdx)),
                      sIdx === 0 &&
                        i.jsx("blockquote", {
                          className: "jr-pullquote",
                          children: T(art.quoteKo, art.quoteEn)
                        }),
                      sec.figure &&
                        i.jsxs("figure", {
                          className: "jr-inline-figure",
                          children: [
                            i.jsx("img", {
                              src: `${Fe}${sec.figure.img}?v=${ASSET_VER}`,
                              alt: sec.figure.caption,
                              loading: "lazy"
                            }),
                            i.jsx("figcaption", {
                              className: "jr-fig-caption",
                              children: sec.figure.caption
                            })
                          ]
                        })
                    ]
                  },
                  sIdx
                )
              )
            }),

            i.jsxs("footer", {
              className: "jr-editorial-signoff",
              children: [
                i.jsx("p", {
                  children: T(
                    "사이 에디토리얼은 두 사람의 일상과 마음을 더 편안하게 이어 주는 방법을 꾸준히 기록합니다.",
                    "SAI Editorial chronicles quiet ways two lives stay thoughtfully connected."
                  )
                }),
                i.jsxs("div", {
                  className: "jrsb-links",
                  children: [
                    i.jsxs("a", {
                      href: "#/shop",
                      className: "maison-underline-cta ink",
                      children: [T("사이 링 페어 에디션 보기", "Discover SAI Ring"), i.jsx("span", { children: "→" })]
                    }),
                    i.jsx("a", {
                      href: "#/journal",
                      className: "maison-link",
                      children: T("저널 목록 보기", "All Journal Stories")
                    })
                  ]
                })
              ]
            })
          ]
        }),

        i.jsxs("nav", {
          className: "jr-nextprev",
          "aria-label": T("이전 및 다음 이야기", "Previous and next story"),
          children: [
            i.jsxs("a", {
              href: `#/journal/${prevArt.slug}`,
              className: "jr-np-card",
              children: [
                i.jsxs("span", { children: ["← NO. ", prevArt.num, " · ", getCatLabel(prevArt.category)] }),
                i.jsx("strong", { children: T(prevArt.titleKo, prevArt.titleEn) })
              ]
            }),
            i.jsxs("a", {
              href: `#/journal/${nextArt.slug}`,
              className: "jr-np-card align-right",
              children: [
                i.jsxs("span", { children: ["NO. ", nextArt.num, " · ", getCatLabel(nextArt.category), " →"] }),
                i.jsx("strong", { children: T(nextArt.titleKo, nextArt.titleEn) })
              ]
            })
          ]
        })
      ]
    });
  }

  const filtered = cat === "all" ? JOURNAL_ARTICLES : JOURNAL_ARTICLES.filter((a) => a.category === cat);
  const leadEssay = cat === "all" ? filtered[0] : null;
  const gridEssays = cat === "all" ? filtered.slice(1) : filtered;

  return i.jsxs("div", {
    className: "journal-archive-page",
    children: [
      i.jsx("section", {
        className: "journal-masthead",
        children: i.jsxs("div", {
          className: "maison-section journal-mast-inner",
          children: [
            i.jsx("span", { className: "maison-eyebrow bronze", children: "JOURNAL" }),
            i.jsx("h1", {
              className: "journal-h1",
              children: T("두 사람 사이를 읽는 기록", "Stories Between Two")
            }),
            i.jsx("p", {
              className: "maison-lead",
              children: T(
                "연락의 속도부터 잠든 밤의 안부, 나란히 걷는 주말 오후까지. 두 사람 사이에 흐르는 마음과 몸의 이야기를 차곡차곡 기록합니다.",
                "From texting pace and overnight rest to unhurried walks — an ongoing chronicle of the everyday life between two."
              )
            }),

            i.jsx("div", {
              className: "journal-filter-bar",
              role: "tablist",
              "aria-label": T("주제별 보기", "Filter by topic"),
              children: JOURNAL_CATEGORIES.map((c) => {
                const active = cat === c.key;
                return i.jsx(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": active,
                    className: "jfb-tab" + (active ? " active" : ""),
                    onClick: () => setCat(c.key),
                    children: T(c.ko, c.en)
                  },
                  c.key
                );
              })
            })
          ]
        })
      }),

      leadEssay &&
        i.jsx("section", {
          className: "journal-lead-band",
          children: i.jsx("div", {
            className: "maison-section journal-lead-wrap",
            children: i.jsxs("a", {
              href: `#/journal/${leadEssay.slug}`,
              className: "journal-lead-card",
              children: [
                i.jsx("div", {
                  className: "jlc-media",
                  children: i.jsx("img", {
                    src: `${Fe}${leadEssay.img}?v=${ASSET_VER}`,
                    alt: T(leadEssay.titleKo, leadEssay.titleEn)
                  })
                }),
                i.jsxs("div", {
                  className: "jlc-copy",
                  children: [
                    i.jsxs("span", {
                      className: "maison-eyebrow bronze",
                      children: [getCatLabel(leadEssay.category), " · NO. ", leadEssay.num]
                    }),
                    i.jsx("h2", { children: T(leadEssay.titleKo, leadEssay.titleEn) }),
                    i.jsx("p", { className: "jlc-deck", children: T(leadEssay.deckKo, leadEssay.deckEn) }),
                    i.jsxs("span", {
                      className: "maison-underline-cta ink",
                      children: [T("이야기 읽기", "Read Story"), i.jsx("span", { children: "→" })]
                    })
                  ]
                })
              ]
            })
          })
        }),

      i.jsx("section", {
        className: "maison-section ecru-surface journal-grid-section",
        children: i.jsx("div", {
          className: "journal-archive-grid",
          children: gridEssays.map((art) =>
            i.jsx(
              "article",
              {
                className: "jag-card",
                children: i.jsxs("a", {
                  href: `#/journal/${art.slug}`,
                  className: "jag-link",
                  children: [
                    i.jsx("div", {
                      className: "jag-media",
                      children: i.jsx("img", {
                        src: `${Fe}${art.img}?v=${ASSET_VER}`,
                        alt: T(art.titleKo, art.titleEn),
                        loading: "lazy"
                      })
                    }),
                    i.jsxs("div", {
                      className: "jag-meta",
                      children: [
                        i.jsxs("span", { children: ["NO. ", art.num, " · ", getCatLabel(art.category)] }),
                        i.jsxs("em", { children: [art.readMin, T("분", " min")] })
                      ]
                    }),
                    i.jsx("h3", { children: T(art.titleKo, art.titleEn) }),
                    i.jsx("p", { children: T(art.deckKo, art.deckEn) })
                  ]
                })
              },
              art.slug
            )
          )
        })
      }),

      i.jsx("section", {
        className: "maison-obsidian-band",
        children: i.jsxs("div", {
          className: "maison-section centered-head journal-cta-band",
          children: [
            i.jsx("span", { className: "maison-eyebrow bronze", children: "THE COUPLE EDITION" }),
            i.jsx("h2", {
              className: "maison-h2 light-ink",
              children: T("두 사람을 위한 한 쌍의 링", "One quiet object for two")
            }),
            i.jsxs("a", {
              href: "#/shop",
              className: "maison-underline-cta light",
              children: [T("페어 에디션 보기", "Discover the Pair"), i.jsx("span", { children: "→" })]
            })
          ]
        })
      })
    ]
  });
}

// ============================================================================
// Main Digital Flagship (`Hh` — `#/`)
// ============================================================================
function Hh({ onNavigateSection }) {
  const featuredJournals = [JOURNAL_ARTICLES[0], JOURNAL_ARTICLES[16], JOURNAL_ARTICLES[18]];

  return i.jsxs(i.Fragment, {
    children: [
      i.jsxs("section", {
        className: "maison-hero",
        children: [
          i.jsxs("picture", {
            className: "maison-hero-media",
            children: [
              i.jsx("source", {
                media: "(max-width: 767px)",
                srcSet: `${Fe}maison-hero-mobile.webp?v=${ASSET_VER}`,
                type: "image/webp"
              }),
              i.jsx("img", {
                className: "maison-hero-img",
                src: `${Fe}maison-hero-desktop.webp?v=${ASSET_VER}`,
                alt: T(
                  "플랫 브러시드 로즈골드와 새틴 실버 사이 링을 착용한 두 사람의 손",
                  "A couple wearing flat-brushed Rose Gold and Satin Silver SAI Rings"
                ),
                fetchPriority: "high"
              })
            ]
          }),
          i.jsx("div", { className: "maison-hero-scrim", "aria-hidden": "true" }),
          i.jsxs("div", {
            className: "maison-hero-content",
            children: [
              i.jsx("span", { className: "maison-eyebrow hero-eyebrow", children: "SAI RING · THE COUPLE EDITION" }),
              i.jsxs("h1", {
                className: "maison-hero-title",
                children: [
                  T("서로를 알아가는", "Getting to know each other,"),
                  i.jsx("br", {}),
                  T("가장 가까운 기록", "the closest record between us")
                ]
              }),
              i.jsx("p", {
                className: "maison-hero-sub",
                children: T(
                  "고요한 금속의 결 아래, 두 사람의 호흡과 맥박이 흐릅니다.",
                  "Beneath brushed metal, two rhythms of rest, pulse, and breath quietly meet."
                )
              }),
              i.jsx("div", {
                className: "maison-hero-links",
                children: i.jsxs("a", {
                  className: "maison-underline-cta light",
                  href: "#/shop",
                  children: [T("페어 에디션 보기", "Discover the Pair"), i.jsx("span", { "aria-hidden": "true", children: "→" })]
                })
              })
            ]
          })
        ]
      }),

      i.jsx("section", {
        id: "the-object",
        className: "maison-obsidian-band object-showcase-band",
        children: i.jsxs("div", {
          className: "maison-section",
          children: [
            i.jsxs("div", {
              className: "maison-section-head split-head",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsx("span", { className: "maison-eyebrow bronze", children: "THE OBJECT" }),
                    i.jsx("h2", {
                      className: "maison-h2 light-ink",
                      children: T("침묵을 닮은 7.5mm", "Pure 7.5mm Silence")
                    })
                  ]
                }),
                i.jsx("p", {
                  className: "maison-lead light-muted",
                  children: T(
                    "겉면에는 오직 평평하게 다듬은 헤어라인 결만 남겼습니다. 두 사람의 리듬을 읽는 광학 센서는 반지 안쪽에 고요히 잠들어 있습니다.",
                    "A straight, flat hairline band with zero outward display — concealing palmar bio-optics quietly within."
                  )
                })
              ]
            }),

            i.jsx("div", {
              className: "object-cad-monolith",
              children: i.jsx("img", {
                src: `${Fe}maison-cad-trio-obsidian.webp?v=${ASSET_VER}`,
                alt: T("새틴 실버, 브러시드 로즈골드, 샴페인 골드 플랫 사이 링", "Flat Satin Silver, Brushed Rose Gold, and Champagne Gold SAI Rings"),
                loading: "lazy"
              })
            }),

            i.jsx("div", {
              className: "object-pillars",
              children: [
                ["7.5 mm", T("직선형 플랫 브러시드", "Flat hairline band")],
                ["2.5 mm", T("슬림 단면 두께", "Low-profile wall")],
                ["2.6 g", T("잠들 때도 잊히는 무게", "Weightless 24/7 fit")],
                ["5 ATM", T("일상과 수영 방수", "Water resistance")]
              ].map(([metric, desc]) =>
                i.jsxs(
                  "div",
                  {
                    className: "op-col",
                    children: [
                      i.jsx("strong", { children: metric }),
                      i.jsx("span", { children: desc })
                    ]
                  },
                  metric
                )
              )
            })
          ]
        })
      }),

      i.jsxs("section", {
        id: "story",
        className: "maison-section ecru-surface lookbook-section",
        children: [
          i.jsxs("div", {
            className: "maison-section-head split-head",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("span", { className: "maison-eyebrow bronze", children: "INTIMACY" }),
                  i.jsxs("h2", {
                    className: "maison-h2",
                    children: [
                      T("각자의 아침과", "Mornings apart,"),
                      i.jsx("br", {}),
                      T("나란히 걷는 오후", "afternoons side by side")
                    ]
                  })
                ]
              }),
              i.jsx("p", {
                className: "maison-lead",
                children: T(
                  "떨어져 지내는 평일의 기척부터 함께 걷는 주말의 발걸음까지, 두 사람만의 시간 위에 조용히 포개어집니다.",
                  "From quiet weekday mornings in separate rooms to unhurried weekend walks together."
                )
              })
            ]
          }),

          i.jsxs("div", {
            className: "lookbook-spread-top",
            children: [
              i.jsxs("figure", {
                className: "lookbook-plate plate-primary",
                children: [
                  i.jsx("div", {
                    className: "lp-media aspect-16-10",
                    children: i.jsx("img", {
                      src: `${Fe}maison-look-01-morning.webp?v=${ASSET_VER}`,
                      alt: T("아침 창가에 놓인 브러시드 로즈골드 사이 링을 착용한 손", "Morning window light and a Brushed Rose Gold SAI Ring"),
                      loading: "lazy"
                    })
                  }),
                  i.jsxs("figcaption", {
                    className: "lp-caption",
                    children: [
                      i.jsx("span", { className: "lp-roman", children: "07:20 · MORNING" }),
                      i.jsx("p", {
                        children: T(
                          "따로 잠든 밤 너머, 묻지 않아도 먼저 헤아리는 아침의 안부.",
                          "Quiet morning empathy across separate rooms."
                        )
                      })
                    ]
                  })
                ]
              }),

              i.jsxs("figure", {
                className: "lookbook-plate plate-offset",
                children: [
                  i.jsx("div", {
                    className: "lp-media aspect-4-3",
                    children: i.jsx("img", {
                      src: `${Fe}maison-look-02-together.webp?v=${ASSET_VER}`,
                      alt: T("로즈골드와 새틴 실버 사이 링을 나누어 끼고 가볍게 맞닿은 두 사람의 손", "A couple wearing Brushed Rose Gold and Satin Silver SAI Rings"),
                      loading: "lazy"
                    })
                  }),
                  i.jsxs("figcaption", {
                    className: "lp-caption",
                    children: [
                      i.jsx("span", { className: "lp-roman", children: "15:00 · RENDEZVOUS" }),
                      i.jsx("p", {
                        children: T(
                          "나란히 걸은 산책길과 두 사람의 맥박이 한 장의 기록으로 남습니다.",
                          "Shared walks and dual pulse preserved on one calendar."
                        )
                      })
                    ]
                  })
                ]
              })
            ]
          }),

          i.jsxs("div", {
            className: "lookbook-spread-nocturne",
            children: [
              i.jsx("div", {
                className: "nocturne-media",
                children: i.jsx("img", {
                  src: `${Fe}maison-look-03-night.webp?v=${ASSET_VER}`,
                  alt: T("해 질 녘 창가에 기대어 새틴 실버 사이 링을 착용한 모습", "Evening twilight portrait with Satin Silver SAI Ring"),
                  loading: "lazy"
                })
              }),
              i.jsxs("div", {
                className: "nocturne-editorial-note",
                children: [
                  i.jsx("span", { className: "lp-roman", children: "23:10 · EVENING" }),
                  i.jsxs("h3", {
                    children: [
                      T("헤어진 뒤", "Back in our own rooms,"),
                      i.jsx("br", {}),
                      T("하루를 닫는 같은 숨", "one shared evening breath")
                    ]
                  }),
                  i.jsx("p", {
                    children: T(
                      "각자의 방으로 돌아온 늦은 밤, 20초의 심박 파형과 느린 호흡으로 긴 하루의 끝을 함께 가라앉힙니다.",
                      "20 seconds of live pulse and synchronized breathing settle the night across distance."
                    )
                  })
                ]
              })
            ]
          })
        ]
      }),

      i.jsx("section", {
        id: "features",
        className: "maison-obsidian-band app-theater-band",
        children: i.jsx("div", {
          className: "maison-section",
          children: i.jsx(AppFeatureCards, {})
        })
      }),

      i.jsx("section", {
        id: "journal-preview",
        className: "maison-alabaster-band",
        children: i.jsxs("div", {
          className: "maison-section",
          children: [
            i.jsxs("div", {
              className: "maison-section-head split-head",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsx("span", { className: "maison-eyebrow bronze", children: "JOURNAL" }),
                    i.jsx("h2", {
                      className: "maison-h2",
                      children: T("두 사람 사이를 읽는 기록", "Stories Between Two")
                    })
                  ]
                }),
                i.jsxs("div", {
                  className: "home-journal-head-cta",
                  children: [
                    i.jsx("p", {
                      className: "maison-lead",
                      children: T(
                        "연락의 속도부터 잠든 밤의 안부, 나란히 걷는 산책길까지. 두 사람의 매일을 가까이에서 들여다보며 기록을 이어 갑니다.",
                        "Ongoing essays on everyday communication, overnight rest, and quiet ways couples stay close."
                      )
                    }),
                    i.jsxs("a", {
                      href: "#/journal",
                      className: "maison-underline-cta ink",
                      children: [T("저널 전체 보기", "Read the Journal"), i.jsx("span", { children: "→" })]
                    })
                  ]
                })
              ]
            }),

            i.jsx("div", {
              className: "home-journal-grid",
              children: featuredJournals.map((art) =>
                i.jsx(
                  "article",
                  {
                    className: "jag-card",
                    children: i.jsxs("a", {
                      href: `#/journal/${art.slug}`,
                      className: "jag-link",
                      children: [
                        i.jsx("div", {
                          className: "jag-media",
                          children: i.jsx("img", {
                            src: `${Fe}${art.img}?v=${ASSET_VER}`,
                            alt: T(art.titleKo, art.titleEn),
                            loading: "lazy"
                          })
                        }),
                        i.jsxs("div", {
                          className: "jag-meta",
                          children: [
                            i.jsxs("span", { children: ["NO. ", art.num, " · ", getCatLabel(art.category)] }),
                            i.jsxs("em", { children: [art.readMin, T("분", " min")] })
                          ]
                        }),
                        i.jsx("h3", { children: T(art.titleKo, art.titleEn) }),
                        i.jsx("p", { children: T(art.deckKo, art.deckEn) })
                      ]
                    })
                  },
                  art.slug
                )
              )
            })
          ]
        })
      }),

      i.jsx("section", {
        id: "edition",
        className: "maison-pair-band",
        children: i.jsxs("div", {
          className: "maison-pair-grid",
          children: [
            i.jsx("div", {
              className: "mpg-plinth-media",
              children: i.jsx("img", {
                src: `${Fe}maison-pair-plinth.webp?v=${ASSET_VER}`,
                alt: T("슬레이트 위에 놓인 새틴 실버와 브러시드 로즈골드 사이 링 페어", "Satin Silver and Brushed Rose Gold SAI Rings on dark slate"),
                loading: "lazy"
              })
            }),
            i.jsxs("div", {
              className: "mpg-copy",
              children: [
                i.jsx("span", { className: "maison-eyebrow bronze", children: "THE COUPLE EDITION" }),
                i.jsxs("h2", {
                  className: "maison-h2 light-ink",
                  children: [
                    T("오직 두 사람을 위한", "Conceived exclusively"),
                    i.jsx("br", {}),
                    T("한 쌍의 반지", "as a pair for two")
                  ]
                }),
                i.jsx("p", {
                  className: "maison-lead light-muted",
                  children: T(
                    "사이 링은 두 개의 반지가 하나의 세트를 이룹니다. 각자의 피부 톤에 어울리는 마감과 호수를 따로 고를 수 있습니다.",
                    "Presented solely as a two-ring set, with each finish and size tailored to its wearer."
                  )
                }),
                i.jsxs("div", {
                  className: "mpg-meta-line",
                  children: [
                    i.jsx("span", { children: T("사이 링 2개 · 충전 케이스 2개 · 사이징 키트", "2 Rings · 2 Charging Cases · Sizing Kit") }),
                    i.jsx("span", { children: "₩698,000" })
                  ]
                }),
                i.jsxs("a", {
                  href: "#/shop",
                  className: "maison-underline-cta light",
                  children: [T("페어 에디션 구성하기", "Configure the Pair"), i.jsx("span", { children: "→" })]
                })
              ]
            })
          ]
        })
      })
    ]
  });
}

function Th() {
  const faqs = getFaqs();
  return i.jsxs("section", {
    id: "faq",
    className: "maison-section ecru-surface faq-section",
    children: [
      i.jsxs("div", {
        className: "faq-intro",
        children: [
          i.jsx("span", { className: "maison-eyebrow bronze", children: "CLIENT CARE" }),
          i.jsx("h2", { className: "maison-h2", children: T("자주 묻는 질문", "Questions") })
        ]
      }),
      i.jsx("div", {
        className: "maison-faq-list",
        children: faqs.map(([qText, aText]) =>
          i.jsxs(
            "details",
            {
              className: "maison-faq-item",
              children: [
                i.jsxs("summary", { children: [i.jsx("span", { children: qText }), i.jsx("em", { "aria-hidden": "true", children: "+" })] }),
                i.jsx("p", { children: aText })
              ]
            },
            qText
          )
        )
      })
    ]
  });
}

function Nh({ home, showInfo }) {
  const faqs = getFaqs();
  return i.jsxs("footer", {
    className: "maison-footer",
    children: [
      i.jsxs("div", {
        className: "footer-top",
        children: [
          i.jsx("a", { className: "logo", href: "#/", onClick: () => home(), "aria-label": "SAI", children: i.jsx(z0, {}) }),
          i.jsx("span", { className: "footer-motto", children: "THE CLOSEST RECORD BETWEEN TWO" })
        ]
      }),
      i.jsxs("div", {
        className: "footer-grid",
        children: [
          i.jsxs("div", {
            className: "footer-brand-col",
            children: [
              i.jsxs("h2", {
                children: [
                  T("서로를 알아가는", "Getting to know each other,"),
                  i.jsx("br", {}),
                  T("가장 가까운 기록", "the closest record between us")
                ]
              }),
              i.jsxs("a", { className: "maison-underline-cta light", href: "#/shop", children: [T("페어 에디션 보기", "Discover the Pair"), i.jsx("span", { children: "→" })] })
            ]
          }),
          i.jsxs("div", {
            children: [
              i.jsx("h3", { children: "MAISON" }),
              i.jsx("button", { type: "button", onClick: () => home("the-object"), children: T("사이 링", "The Object") }),
              i.jsx("button", { type: "button", onClick: () => home("story"), children: T("룩북", "Lookbook") }),
              i.jsx("button", { type: "button", onClick: () => home("features"), children: T("사이 앱", "SAI App") }),
              i.jsx("a", { href: "#/journal", children: T("저널", "Journal") })
            ]
          }),
          i.jsxs("div", {
            children: [
              i.jsx("h3", { children: "CLIENT CARE" }),
              i.jsx("a", { href: "#/shop", children: T("페어 에디션", "The Pair") }),
              i.jsx("button", { type: "button", onClick: () => showInfo(T("사이징 키트 안내", "Sizing Kit"), faqs[1][1]), children: T("사이징 키트", "Sizing Kit") }),
              i.jsx("a", { href: "#/mypage", children: T("계정 · 호수 확정", "Account & Sizing") })
            ]
          }),
          i.jsxs("div", {
            children: [
              i.jsx("h3", { children: "LEGAL" }),
              i.jsx("a", { href: "#/privacy", children: T("개인정보처리방침", "Privacy Policy") }),
              i.jsx("a", { href: "#/terms", children: T("이용약관", "Terms of Service") })
            ]
          })
        ]
      }),
      i.jsxs("div", {
        className: "footer-bottom",
        children: [
          i.jsx("span", { children: "© 2026 SAI" }),
          i.jsx("span", { children: T("SEOUL", "SEOUL") })
        ]
      })
    ]
  });
}

function Mh() {
  const [lang, setLang] = s.useState(() => {
    try {
      return localStorage.getItem("sai-language") === "en" ? "en" : "ko";
    } catch {
      return "ko";
    }
  });
  ph(lang);

  s.useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("sai-language", lang);
    } catch {}
  }, [lang]);

  const [hash, setHash] = s.useState(location.hash);
  const [menuOpen, setMenuOpen] = s.useState(false);
  const [cartOpen, setCartOpen] = s.useState(false);
  const [infoModal, setInfoModal] = s.useState(null);
  const [cart, setCart] = s.useState(() => {
    try {
      return parsePairCart(localStorage.getItem("sai-cart-pair-v5"));
    } catch {
      return [];
    }
  });
  const [scrolled, setScrolled] = s.useState(false);

  const cleanHash = hash.split("?")[0];
  const isShop = cleanHash.startsWith("#/shop");
  const isJournal = cleanHash.startsWith("#/journal");
  const journalSlug =
    isJournal && cleanHash.length > "#/journal/".length
      ? decodeURIComponent(cleanHash.slice("#/journal/".length))
      : null;
  const isCheckout = cleanHash.startsWith("#/checkout");
  const isMyPage = cleanHash.startsWith("#/mypage") || cleanHash.startsWith("#/auth");
  const legalKind = cleanHash.startsWith("#/privacy") ? "privacy" : cleanHash.startsWith("#/terms") ? "terms" : null;
  const cartSets = calcSetTotals(cart).setCount;

  const [promotion, setPromotion] = s.useState(() => {
    try {
      return localStorage.getItem("sai-coupon-applied") === "true";
    } catch {
      return false;
    }
  });
  const [user, setUser] = s.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sai-member-session") || "null");
    } catch {
      return null;
    }
  });
  const [orders, setOrders] = s.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sai-orders-v1") || "[]");
    } catch {
      return [];
    }
  });

  s.useEffect(() => {
    try {
      if (user) localStorage.setItem("sai-member-session", JSON.stringify(user));
      else localStorage.removeItem("sai-member-session");
    } catch {}
  }, [user]);

  s.useEffect(() => {
    try {
      localStorage.setItem("sai-orders-v1", JSON.stringify(orders));
    } catch {}
  }, [orders]);

  const saveMember = (profile, pw) => {
    try {
      const list = JSON.parse(localStorage.getItem("sai-members-v1") || "[]");
      const idx = list.findIndex((m) => m.email === profile.email);
      const rec = { ...(idx >= 0 ? list[idx] : {}), ...profile, ...(pw ? { password: pw } : {}) };
      if (idx >= 0) list[idx] = rec;
      else list.push(rec);
      localStorage.setItem("sai-members-v1", JSON.stringify(list));
    } catch {}
    setUser(profile);
  };

  const loginMember = (em, pw) => {
    try {
      const list = JSON.parse(localStorage.getItem("sai-members-v1") || "[]");
      const found = list.find((m) => m.email === em && (!m.password || m.password === pw));
      if (!found) return false;
      const { password: _, ...prof } = found;
      setUser(prof);
      return true;
    } catch {
      return false;
    }
  };

  const createOrder = (ord) => setOrders((prev) => [ord, ...prev]);
  const updateOrder = (id, patch) => setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, ...patch } : o)));

  s.useEffect(() => {
    try {
      localStorage.setItem("sai-coupon-applied", String(promotion));
    } catch {}
  }, [promotion]);

  s.useEffect(() => {
    const onHash = () => {
      setHash(location.hash);
      setMenuOpen(false);
      if (location.hash.startsWith("#/") || !location.hash) {
        window.scrollTo({ top: 0, behavior: "instant" });
      } else {
        setTimeout(() => {
          const target = document.getElementById(location.hash.slice(1));
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }, 30);
      }
    };
    window.addEventListener("hashchange", onHash);
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  s.useEffect(() => {
    try {
      localStorage.setItem("sai-cart-pair-v5", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  function goHome(sectionId = "") {
    setMenuOpen(false);
    if (!sectionId) window.scrollTo({ top: 0, behavior: "instant" });
    location.hash = sectionId || "/";
    if (sectionId && location.hash === "#" + sectionId) {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  }

  function addPairSetToCart(pairItem, goCheckout = false) {
    setCart((prev) => {
      const next = prev.map((x) => ({ ...x }));
      const found = next.find((x) => x.key === pairItem.key);
      if (found) found.qty = Math.min(99, found.qty + pairItem.qty);
      else next.push(pairItem);
      return next;
    });
    if (goCheckout) location.hash = "#/checkout";
    else setCartOpen(true);
  }

  const showInfo = (title, text) => setInfoModal({ title, text });
  const isSolidHeader = scrolled || isShop || isJournal || isCheckout || isMyPage || legalKind || menuOpen;
  const activeOrderCount = orders.filter((o) => !o.canceled).length;

  return i.jsxs(i.Fragment, {
    children: [
      i.jsx("a", { className: "skip", href: "#main", children: T("본문으로 건너뛰기", "Skip to content") }),
      i.jsxs("header", {
        className: "maison-header " + (isSolidHeader ? "solid" : ""),
        children: [
          i.jsx("a", {
            className: "logo",
            href: "#/",
            onClick: () => goHome(),
            "aria-label": "SAI",
            children: i.jsx(z0, {})
          }),
          i.jsxs("nav", {
            className: "maison-desktop-nav",
            "aria-label": T("주 메뉴", "Primary Navigation"),
            children: [
              i.jsx("button", { type: "button", onClick: () => goHome("the-object"), children: T("사이 링", "The Object") }),
              i.jsx("button", { type: "button", onClick: () => goHome("story"), children: T("룩북", "Lookbook") }),
              i.jsx("button", { type: "button", onClick: () => goHome("features"), children: T("사이 앱", "SAI App") }),
              i.jsx("a", {
                href: "#/journal",
                className: isJournal ? "active" : "",
                children: T("저널", "Journal")
              }),
              i.jsx("a", {
                href: "#/shop",
                className: isShop ? "active" : "",
                children: T("스토어", "The Pair")
              })
            ]
          }),
          i.jsxs("div", {
            className: "maison-header-utils",
            children: [
              i.jsxs("button", {
                type: "button",
                className: "maison-lang-btn",
                "aria-label": lang === "ko" ? "Switch to English" : "한국어로 전환",
                onClick: () => setLang(lang === "ko" ? "en" : "ko"),
                children: [
                  i.jsx("span", { className: lang === "ko" ? "on" : "", children: "KR" }),
                  i.jsx("span", { className: "sep", children: "/" }),
                  i.jsx("span", { className: lang === "en" ? "on" : "", children: "EN" })
                ]
              }),
              i.jsxs("a", {
                href: "#/mypage",
                className: "maison-util-link",
                "aria-label": T("계정", "Account"),
                children: [
                  T("계정", "Account"),
                  activeOrderCount > 0 && i.jsxs("em", { children: [" (", activeOrderCount, ")"] })
                ]
              }),
              i.jsxs("button", {
                type: "button",
                className: "maison-bag-btn",
                "aria-label": T("쇼핑백", "Shopping Bag"),
                onClick: () => setCartOpen(true),
                children: [T("쇼핑백", "Bag"), i.jsxs("em", { children: [" (", cartSets, ")"] })]
              }),
              i.jsx("button", {
                type: "button",
                className: "icon mobile-toggle",
                "aria-label": T("메뉴 열기", "Open Menu"),
                onClick: () => setMenuOpen(true),
                children: i.jsx(mh, { size: 22, weight: "light" })
              })
            ]
          })
        ]
      }),
      i.jsx("main", {
        id: "main",
        children: isShop
          ? i.jsx(Sh, { add: addPairSetToCart, promotion, setPromotion, showInfo })
          : isJournal
            ? i.jsx(JournalPage, { slug: journalSlug })
            : isCheckout
              ? i.jsx(CheckoutPage, { cart, setCart, promotion, setPromotion, user, onSaveUser: saveMember, onCreateOrder: createOrder })
              : isMyPage
                ? i.jsx(MyPage, { user, onLogin: loginMember, onSignup: saveMember, onLogout: () => setUser(null), onUpdateUser: (u) => saveMember(u), orders, onUpdateOrder: updateOrder })
                : legalKind
                  ? i.jsx(zh, { kind: legalKind })
                  : i.jsx(Hh, { onNavigateSection: goHome })
      }),
      i.jsx(Nh, { home: goHome, showInfo }),
      i.jsx(Wu, {
        open: menuOpen,
        onClose: () => setMenuOpen(false),
        label: T("메뉴", "Menu"),
        children: i.jsxs("div", {
          className: "mobile-menu",
          children: [
            i.jsx("a", { className: "logo", href: "#/", onClick: () => setMenuOpen(false), children: i.jsx(z0, {}) }),
            i.jsxs("button", { type: "button", onClick: () => goHome("the-object"), children: [T("사이 링", "The Object"), i.jsx("span", { children: "→" })] }),
            i.jsxs("button", { type: "button", onClick: () => goHome("story"), children: [T("룩북", "Lookbook"), i.jsx("span", { children: "→" })] }),
            i.jsxs("button", { type: "button", onClick: () => goHome("features"), children: [T("사이 앱", "SAI App"), i.jsx("span", { children: "→" })] }),
            i.jsxs("a", { href: "#/journal", onClick: () => setMenuOpen(false), children: [T("저널", "Journal"), i.jsx("span", { children: "→" })] }),
            i.jsxs("a", { href: "#/shop", onClick: () => setMenuOpen(false), children: [T("스토어", "The Pair"), i.jsx("span", { children: "→" })] }),
            i.jsxs("a", { href: "#/mypage", onClick: () => setMenuOpen(false), children: [T("계정", "Account"), i.jsx("span", { children: "→" })] }),
            i.jsx("button", {
              type: "button",
              className: "language-menu small",
              onClick: () => setLang(lang === "ko" ? "en" : "ko"),
              children: lang === "ko" ? "English" : "한국어"
            })
          ]
        })
      }),
      i.jsx(Wu, {
        open: cartOpen,
        onClose: () => setCartOpen(false),
        side: true,
        label: T("쇼핑백", "Shopping Bag"),
        children: i.jsx(bh, { cart, setCart, promotion, setPromotion, onClose: () => setCartOpen(false) })
      }),
      i.jsx(Wu, {
        open: !!infoModal,
        onClose: () => setInfoModal(null),
        label: (infoModal && infoModal.title) || "SAI",
        children: i.jsxs("div", {
          className: "info-content",
          children: [
            i.jsx("span", { className: "maison-eyebrow bronze", children: "SAI" }),
            i.jsx("h2", { children: infoModal && infoModal.title }),
            i.jsx("p", { children: infoModal && infoModal.text }),
            i.jsx("button", { type: "button", className: "maison-btn primary", onClick: () => setInfoModal(null), children: T("닫기", "Close") })
          ]
        })
      })
    ]
  });
}

w6.createRoot(document.getElementById("root")).render(i.jsx(Y6.StrictMode, { children: i.jsx(Mh, {}) }));
