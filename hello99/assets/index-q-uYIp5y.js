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
// MAISON SAI (/hello99) — v18 Master Edition
// Flat-Surface 2.5mm SAI Ring · 3000px Film-Grain Plates · Native 60fps App Stage
// Apple × Maison Guided PDP & Studio Cutouts · 20-Essay Research Journal
// ============================================================================

let T0 = "ko";
const ph = (lang) => { T0 = lang; };
const T = (ko, en) => (T0 === "en" ? en : ko);

const Fe = "/hello99/assets/";
const ASSET_VER = "20261203v18";

// Couple-Set-Only Pricing (2 Rings per Set — Never sold individually)
const RING_REGULAR = 349000;
const RING_PROMO = 279000;
const SET_REGULAR = RING_REGULAR * 2; // ₩698,000 (2개 커플 세트)
const SET_PROMO = RING_PROMO * 2;     // ₩558,000 (프라이빗 코드 적용 시)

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
  rosegold: T("은은한 온기의 로즈빛 헤어라인 · 웜톤과 뉴트럴 피부 톤에 자연스러운 조화", "Warm rose hairline sheen · blends effortlessly with warm and neutral skin tones"),
  silver: T("정제되고 차분한 무광 실버 결 · 시계 및 데일리 주얼리와 가장 단정한 매치", "Architectural matte-satin silver · pairs cleanly with everyday watches and jewelry"),
  gold: T("깊이 있는 샴페인 골드 광택 · 클래식하고 우아한 존재감의 커플 밴드", "Subtle champagne gold luster · timeless warmth with understated presence")
})[color];

// 100% Authentic Official Flat-Surface 1800x1800 RGBA Studio Cutouts ONLY (`누끼컷만`)
const rr = (color) => `${Fe}ring-flat-${color}-1.webp?v=${ASSET_VER}`;
const rrStanding = (color) => `${Fe}ring-flat-${color}-2.webp?v=${ASSET_VER}`;
const rrCutoutAngles = (color) => [
  `${Fe}ring-flat-${color}-1.webp?v=${ASSET_VER}`,
  `${Fe}ring-flat-${color}-2.webp?v=${ASSET_VER}`,
  `${Fe}ring-flat-${color}-3.webp?v=${ASSET_VER}`,
  `${Fe}ring-flat-${color}-4.webp?v=${ASSET_VER}`
];
const cutoutAngleLabels = () => [
  T("3/4 시그니처 스튜디오 뷰", "3/4 Signature Studio Cutout"),
  T("스탠딩 측면 프로파일 뷰", "Standing Profile Cutout"),
  T("7.5mm 플랫 브러시드 외장", "7.5mm Flat Brushed Exterior"),
  T("2.5mm 초슬림 서클 실루엣", "2.5mm Slim Circle Silhouette")
];

const formatRingOpt = (r) =>
  `${eeShort(r.color)} · ${
    r.kit
      ? T("무료 사이징 키트 선발송", "Free Sizing Kit First")
      : r.size
        ? T(r.size + "호", "Size " + r.size)
        : T("호수 선택 대기", "Select Size")
  }`;

// Standalone Official SAI Vector Wordmark ONLY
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

// 4 Core App Flows — Real 60fps v18 Native-Motion Prototype Videos (ZERO wrap-around glitch!)
function getKeyFeatures() {
  return [
    {
      roman: "I",
      num: "01",
      code: "SEND MOMENT · 20S LIVE PULSE",
      cardTitle: T("이 순간 보내기", "Send Moment"),
      mobileTab: T("이 순간", "Moment"),
      lead: T(
        "혼자 걷는 퇴근길 문득 생각날 때, 상황 메모와 눈앞의 라이브 풍경 위에 20초 동안 측정한 실제 심박 파형을 담아 조용히 건넵니다.",
        "Walking home on your own, pair a brief note and live camera view with 20 seconds of your real-time pulse waveform."
      ),
      video: `proto-v18-01-moment.mp4?v=${ASSET_VER}`,
      poster: `proto-v18-01-poster.webp?v=${ASSET_VER}`
    },
    {
      roman: "II",
      num: "02",
      code: "BREATHE TOGETHER · 4S / 6S",
      cardTitle: T("함께 호흡하기", "Breathe Together"),
      mobileTab: T("함께 호흡", "Breathe"),
      lead: T(
        "각자의 방에서 하루를 닫는 밤, 떨어져 있어도 두 사람의 실시간 심박 파형이 완만해지는 흐름을 보며 들숨 4초·날숨 6초로 숨을 맞춥니다.",
        "From separate rooms at night, watch both live pulse waves settle together across a calm 4s-inhale, 6s-exhale rhythm."
      ),
      video: `proto-v18-02-breathe.mp4?v=${ASSET_VER}`,
      poster: `proto-v18-02-poster.webp?v=${ASSET_VER}`
    },
    {
      roman: "III",
      num: "03",
      code: "US HOME · SELECTIVE SHARE",
      cardTitle: T("우리 홈 · 선택 공유", "Us Home"),
      mobileTab: T("우리 홈", "Us Home"),
      lead: T(
        "수면·걸음·심박 중 내가 켠 기록만 연인에게 열리며, 따로 잠든 아침의 회복부터 낮의 활동과 저녁의 안정까지 하루의 맥락이 이어집니다.",
        "Only the metrics you choose to enable are shared, connecting morning rest, daytime stride, and evening calm."
      ),
      video: `proto-v18-03-ushome.mp4?v=${ASSET_VER}`,
      poster: `proto-v18-03-poster.webp?v=${ASSET_VER}`
    },
    {
      roman: "IV",
      num: "04",
      code: "DATE TOGETHER · SHARED ARCHIVE",
      cardTitle: T("함께 데이트하기", "Date Together"),
      mobileTab: T("함께 데이트", "Dates"),
      lead: T(
        "오랜만에 마주 만나 걸음을 맞추면 두 프로필이 하나로 맞물리고, 함께 걸은 산책 경로와 두 사람의 심박 리듬이 한 장의 추억 카드로 남습니다.",
        "When you meet in person, your profiles dock together and archive your shared walking path and dual pulse as a keepsake card."
      ),
      video: `proto-v18-04-date.mp4?v=${ASSET_VER}`,
      poster: `proto-v18-04-poster.webp?v=${ASSET_VER}`
    }
  ];
}

function getFaqs() {
  return [
    [
      T("단품(1개)으로 구매할 수 있나요?", "Can I purchase a single ring?"),
      T(
        "SAI Ring은 두 사람의 시간을 잇는 한 쌍의 오브제로 설계되어 오직 2개 1세트(The Couple Edition)로만 선보입니다. 다만 두 링의 메탈 마감(브러시드 로즈골드 · 새틴 실버 · 샴페인 골드)과 호수(6–13호)는 추가 비용 없이 각자 독립적으로 조합하실 수 있습니다.",
        "Conceived exclusively to connect two people, SAI Ring is offered only as a 2-Ring Couple Edition. Each partner's metal finish and size (6–13) can be selected independently at no extra cost."
      )
    ],
    [
      T("연인의 반지 호수를 모를 때 서프라이즈 선물은 어떻게 주문하나요?", "How do I gift SAI Ring if I don't know my partner's exact size?"),
      T(
        "상단 구성 단계에서 호수 선택 방식을 ‘무료 사이징 키트 먼저 받기’로 선택해 주문을 완료해 주세요. 결제 즉시 6–13호 정밀 측정 키트가 먼저 발송되며, 두 분이 아침·저녁 일상과 수면 중 직접 껴본 뒤 마이페이지에서 최종 호수를 입력하시면 검수를 마친 새 본품 페어 세트가 즉시 출고됩니다.",
        "Choose 'Receive Complimentary Sizing Kit First' when ordering. We ship a 6–13 sizer kit right away so both of you can test the fit through daily wear and sleep before confirming your final sizes in My Page."
      )
    ],
    [
      T("어느 손가락에 착용하는 것이 가장 좋나요?", "Which finger is recommended for wearing SAI Ring?"),
      T(
        "검지, 중지, 약지 모두 정확한 생체 신호 측정이 가능합니다. 마디를 부드럽게 통과하면서도 주먹을 가볍게 쥐었을 때 반지가 헛돌지 않고 손가락 안쪽(손바닥 방향) 피부와 빈틈 없이 밀착되는 손가락과 호수를 권장합니다.",
        "SAI Ring performs accurately on your index, middle, or ring finger. Choose a finger and size that glides smoothly over the knuckle while sitting snugly against the palmar skin without spinning."
      )
    ],
    [
      T("연인에게 나의 모든 데이터가 24시간 그대로 공개되나요?", "Is all of my biometric data automatically visible to my partner 24/7?"),
      T(
        "아닙니다. SAI는 ‘감시가 아닌 다정한 배려’를 원칙으로 설계되었습니다. 수면, 걸음, 심박 각각의 공유 스위치를 본인이 직접 켜고 끌 수 있으며, 혼자만의 휴식이 필요한 날에는 언제든 공유를 잠시 쉬어갈 수 있습니다.",
        "Never. Built on privacy by choice, SAI gives you independent toggles for sleep, steps, and heart rate, with the freedom to pause sharing whenever you wish."
      )
    ],
    [
      T("아이폰(iOS)과 갤럭시(Android) 커플도 서로 연결할 수 있나요?", "Can an iOS user and an Android user pair together as a couple?"),
      T(
        "네, 완벽히 호환됩니다. 한 분이 iOS, 다른 한 분이 Android 스마트폰을 사용하더라도 SAI 전용 앱을 통해 실시간 심박 전송, 함께 호흡하기, 우리 홈, 데이트 기록 등 모든 커플 기능을 동일하게 함께 사용할 수 있습니다.",
        "Yes. Cross-platform pairing between iOS and Android works seamlessly across every SAI App feature."
      )
    ],
    [
      T("샤워나 수영, 운동 중에도 계속 끼고 있어도 되나요?", "Can I keep the ring on during showers, swimming, and workouts?"),
      T(
        "5 ATM(수심 50m 상당) 방수 설계와 저자극 생체친화 내측 몰딩이 적용되어 손 씻기, 샤워, 수영장 물놀이, 러닝 시에도 벗을 필요 없이 편안하게 착용하실 수 있습니다. 단, 고온의 사우나나 무거운 바벨 그립 운동 시에는 외장 보호를 위해 잠시 빼두시는 것을 권장합니다.",
        "Engineered to 5 ATM water resistance with a seamless hypoallergenic interior, SAI Ring stays on through handwashing, showers, and swimming."
      )
    ],
    [
      T("배터리는 얼마나 가며, 패키지에는 무엇이 포함되나요?", "How long does the battery last, and what is included in the box?"),
      T(
        "약 1시간 충전으로 최대 7일간 연속 사용이 가능해 매일 충전할 번거로움이 없습니다. 모든 페어 에디션 패키지에는 SAI Ring 본품 2개, 각 링 호수에 맞춘 전용 충전 케이스 2개, USB-C 케이블 2개, 웰컴 & 사이징 가이드 북릿이 기본 동봉됩니다.",
        "Enjoy up to 7 days of battery life on a ~1-hour charge. Every Couple Edition includes 2 SAI Rings, 2 size-matched charging cradles, 2 USB-C cables, and a welcome dossier."
      )
    ],
    [
      T("보증 기간 및 사후 케어 서비스는 어떻게 운영되나요?", "What warranty and client care services are included?"),
      T(
        "본품 수령일로부터 1년간 하드웨어 제한 보증이 기본 제공되며, 초기 불량 시 무상 새 제품 교환을 지원합니다. 사용 중 페어링이나 호수 확정 등 도움이 필요하실 때 마이페이지 전담 컨시어지를 통해 신속히 안내받으실 수 있습니다.",
        "Every Couple Edition carries a 1-year limited hardware warranty and dedicated client concierge support through My Page."
      )
    ]
  ];
}

// ============================================================================
// Act IV · Quiet Intelligence (`SAI APP`) — Seamless Glitch-Free 60fps Stage
// ============================================================================
function AppFeatureCards() {
  const features = getKeyFeatures();
  const [featIdx, setFeatIdx] = s.useState(0);
  const [userPinnedFeat, setUserPinnedFeat] = s.useState(false);
  const [isTransitioning, setIsTransitioning] = s.useState(false);
  const [progress, setProgress] = s.useState(0);
  const videoRef = s.useRef(null);

  const currentFeat = features[featIdx] || features[0];

  const switchChapterCleanly = s.useCallback((nextIdx, pinned = false) => {
    setIsTransitioning(true);
    setProgress(0);
    setTimeout(() => {
      setFeatIdx(nextIdx);
      if (pinned) setUserPinnedFeat(true);
      setTimeout(() => setIsTransitioning(false), 60);
    }, 170);
  }, []);

  s.useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    const p = vid.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }, [featIdx]);

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setProgress(Math.min(100, (vid.currentTime / vid.duration) * 100));
  };

  const handleVideoEnded = () => {
    // Because v18 MP4s have ZERO wrap-around frames at the tail, ending holds cleanly on the final screen
    // and smoothly fades into the next chapter with zero flash of the previous chapter's beginning!
    if (!userPinnedFeat) {
      switchChapterCleanly((featIdx + 1) % features.length, false);
    } else if (videoRef.current) {
      setIsTransitioning(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play().catch(() => {});
        }
        setTimeout(() => setIsTransitioning(false), 60);
      }, 170);
    }
  };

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
                width: 46,
                height: 46
              }),
              i.jsx("span", { className: "maison-eyebrow bronze", children: "III · SAI APP · QUIET INTELLIGENCE" }),
              i.jsxs("h2", {
                className: "maison-h2 light-ink",
                children: [
                  T("멀리 있어도,", "Even from afar,"),
                  i.jsx("br", {}),
                  T("이어지는 순간.", "moments stay close.")
                ]
              }),
              i.jsx("p", {
                className: "maison-app-sublead",
                children: T(
                  "알림을 쏟아내는 대신 꼭 필요한 네 가지 연결 경험만 남겼습니다. 실제 앱의 호흡과 맥박 흐름 그대로 확인해 보세요.",
                  "Distilled to four calm rituals — rendered with the exact rhythm and motion of the live SAI App."
                )
              })
            ]
          }),

          i.jsx("div", {
            className: "maison-mobile-app-tabs",
            role: "tablist",
            "aria-label": T("주요 기능 선택", "Select feature"),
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
                    i.jsx("em", { children: feat.roman }),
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
            "aria-label": T("앱 프로토타입 흐름", "App prototype flows"),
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
                        i.jsx("span", { className: "mai-roman", children: feat.roman }),
                        i.jsx("strong", { className: "mai-title", children: feat.cardTitle }),
                        i.jsx("span", { className: "mai-code", children: feat.code })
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

      i.jsxs("div", {
        className: "maison-app-stage",
        children: [
          i.jsx("div", {
            className: "maison-phone-bezel",
            children: i.jsx("div", {
              className: "maison-phone-screen" + (isTransitioning ? " is-fading" : ""),
              children: i.jsx(
                "video",
                {
                  ref: videoRef,
                  className: "proto-flow-video",
                  src: Fe + currentFeat.video,
                  poster: Fe + currentFeat.poster,
                  muted: true,
                  autoPlay: true,
                  playsInline: true,
                  preload: "auto",
                  onTimeUpdate: handleTimeUpdate,
                  onEnded: handleVideoEnded,
                  "aria-label": currentFeat.cardTitle
                },
                currentFeat.num
              )
            })
          }),
          i.jsx("div", {
            className: "maison-mobile-app-caption",
            children: i.jsx("p", { children: currentFeat.lead })
          })
        ]
      })
    ]
  });
}


// ============================================================================
// THE SAI JOURNAL — 20 Research-Backed Luxury Editorial Essays (KO / EN)
// Grounded in empirical couple psychophysiology, relationship psychology,
// palmar optical bio-sensing, and screenless high-jewelry craftsmanship.
// ============================================================================

const JOURNAL_CATEGORIES = [
  { key: "all", ko: "전체 아카이브", en: "All Essays" },
  { key: "synchrony", ko: "생체 동조 · 관계 심리", en: "Synchrony & Psychology" },
  { key: "sleep", ko: "수면 · 회복 · 배려", en: "Sleep & Quiet Care" },
  { key: "distance", ko: "거리와 비언어적 연결", en: "Distance & Presence" },
  { key: "craft", ko: "콰이어트 테크 · 조형", en: "Quiet Tech & Craft" }
];

const JOURNAL_ARTICLES = [
  {
    slug: "autonomic-coregulation-between-partners",
    num: "01",
    category: "synchrony",
    readMin: 5,
    date: "2026. 12",
    img: "maison-journal-01.webp",
    featured: true,
    titleKo: "두 사람의 심장과 호흡은 어떻게 서로를 닮아가는가",
    titleEn: "How Two Hearts and Breaths Learn Each Other's Tempo",
    deckKo: "연인이 마주하거나 같은 호흡 리듬에 머물 때 일어나는 자율신경계 공조(Coregulation) 현상과, 거리를 넘어선 생체 리듬의 조율에 대하여.",
    deckEn: "On autonomic coregulation in romantic dyads, and how shared respiratory pacing calms two nervous systems across distance.",
    citeKo: "Helm, J. L., Sbarra, D. A., & Ferrer, E. (2012). Assessing cross-partner associations in physiological responses via coupled oscillator models. Emotion (UC Davis).",
    citeEn: "Helm, J. L., Sbarra, D. A., & Ferrer, E. (2012). Coupled oscillator models of respiration and heart rate in romantic partners. Emotion (UC Davis).",
    quoteKo: "친밀한 연인은 서로의 감정을 위로할 뿐 아니라, 서로의 자율신경계가 돌아갈 가장 평온한 기준점이 됩니다.",
    quoteEn: "Intimate partners do more than comfort one another in words — they serve as external anchors for each other's nervous systems.",
    bodyKo: [
      "캘리포니아 대학교 데이비스(UC Davis)의 심리생리학 연구진(Helm, Sbarra & Ferrer, 2012)은 실제 연인 커플과 임의로 짝지어진 타인 그룹의 심박수 및 호흡 파형을 정밀 비교했습니다. 결과는 흥미로웠습니다. 아무런 대화를 나누지 않고 조용히 서로에게 집중하는 것만으로도, 연인의 호흡 주기와 심박 리듬은 두 개의 진자가 공명하듯 서서히 같은 주기로 수렴했습니다.",
      "주목할 점은 이러한 ‘생체 동조(Physiological Synchrony)’의 방향성입니다. 갈등 상황에서 감정이 격해질 때의 동조가 긴장을 증폭시킨다면, 반대로 의도적으로 호흡을 늦추고 고요한 리듬을 공유할 때의 동조는 가팔랐던 심박수를 낮추고 부교감신경을 깨우는 가장 자연스러운 안정 장치가 됩니다.",
      "결혼 전 각자의 집에서 하루를 마무리하는 연인에게는 이 조용한 조율의 순간이 자주 비어 있습니다. 텍스트 메시지는 의미를 전달할 수 있어도 숨의 속도를 전달하지는 못하기 때문입니다. 말로 다 풀기 어려운 긴 하루의 끝일수록, 설명 대신 같은 템포의 호흡 하나가 두 사람 사이의 긴장을 훨씬 부드럽게 가라앉힙니다."
    ],
    bodyEn: [
      "Psychophysiologists at UC Davis (Helm, Sbarra & Ferrer, 2012) compared respiratory and cardiac waveforms between romantic partners and randomly paired strangers. Even in complete silence, romantic partners exhibited coupled oscillator dynamics — their breathing cycles and heart rates gradually converged into shared cadence.",
      "Crucially, context shapes what physiological linkage means. While reactivity during conflict escalates tension, intentional respiratory pacing in a calm setting acts as a biological anchor, activating parasympathetic recovery for both partners simultaneously.",
      "For couples living in separate homes, bedtime often lacks this quiet somatic presence. Text messages carry syntax, never tempo. Sharing sixty unhurried seconds of synchronized breathing bridges physical distance without requiring a single polished sentence."
    ],
    saiTag: "SAI APP · 함께 호흡하기",
    saiTitleKo: "리서치를 경험으로: 각자의 방에서 맞추는 들숨 4초 · 날숨 6초",
    saiTitleEn: "Translated into SAI: Remote 4s Inhale · 6s Exhale Co-Breathing",
    saiDescKo: "SAI 앱의 ‘함께 호흡하기’는 멀리 떨어진 두 사람이 서로의 실시간 심박 파형이 완만해지는 과정을 바라보며 같은 빛의 호흡 가이드를 따라 숨을 고르도록 설계되었습니다.",
    saiDescEn: "Breathe Together lets apart partners watch both live pulse waves settle in real time as they follow one luminous 4s-inhale, 6s-exhale guide."
  },
  {
    slug: "micro-bids-and-twenty-second-pulse",
    num: "02",
    category: "synchrony",
    readMin: 4,
    date: "2026. 12",
    img: "maison-journal-03.webp",
    titleKo: "거창한 이벤트보다 관계를 지키는 ‘작은 신호(Micro-Bids)’의 힘",
    titleEn: "Why Quiet Micro-Bids Matter More Than Grand Gestures",
    deckKo: "관계 연구가 밝혀낸 일상 속 짧은 관심 표현의 결정적 가치와, 퇴근길 20초의 실시간 심박이 건네는 부담 없는 다정함.",
    deckEn: "Relationship science shows lasting closeness is built on fleeting everyday bids for connection — not rare dramatic milestones.",
    citeKo: "Gottman, J. M., & Driver, J. L. (2005). Everyday playful moments and 'bids for connection' in longitudinal relationship stability.",
    citeEn: "Gottman, J. M., & Driver, J. L. (2005). Turning toward everyday bids for emotional connection in romantic dyads.",
    quoteKo: "사랑의 밀도는 특별한 기념일이 아니라, 퇴근길 노을 앞에서 문득 떠올린 20초의 안부에서 결정됩니다.",
    quoteEn: "Closeness is rarely forged on anniversaries; it accumulates in twenty-second moments when you see dusk and think of one person.",
    bodyKo: [
      "존 가트맨(John Gottman) 박사 연구팀이 오랜 기간 커플들의 일상을 관찰하며 발견한 가장 강력한 관계 지속 지표는 거창한 화해 기술이나 기념일 이벤트가 아니었습니다. 창밖의 풍경을 보며 건네는 짧은 한마디처럼, 일상 속 사소한 ‘연결의 신호(Bids for Connection)’를 얼마나 자주 건네고 또 다정하게 응답하는가였습니다.",
      "하지만 바쁜 평일을 각자의 일터와 공간에서 보내는 현대의 연인들에게 메신저는 종종 또 다른 업무 창구처럼 피로하게 느껴집니다. 답장을 기다리게 만들까 봐, 혹은 지금 바쁠까 봐 스쳐 지나간 다정한 생각들을 삼켜버리는 일이 잦아집니다.",
      "SAI는 바로 이 지점에서 질문을 던졌습니다. 상대에게 답장의 의무를 지우지 않으면서도, ‘지금 이 풍경 앞에서 네 생각이 났고 내 심장은 이렇게 뛰고 있어’라는 사실만큼은 가장 생생하게 건넬 수 없을까?"
    ],
    bodyEn: [
      "Longitudinal observational studies by John Gottman and colleagues revealed that enduring intimacy hinges less on grand gestures than on tiny, mundane 'bids for connection' — brief moments of noticing beauty and reaching out to share it.",
      "Yet for busy couples apart during the workweek, chat apps often carry the cognitive weight of workplace messaging. Fleeting impulses of affection go unsent out of hesitation to interrupt or demand an immediate reply.",
      "SAI designed an alternative: a way to send genuine presence — the view before your eyes and twenty live seconds of your actual pulse — with zero pressure for a lengthy text exchange."
    ],
    saiTag: "SAI APP · 이 순간 보내기",
    saiTitleKo: "리서치를 경험으로: 한 줄 메모와 라이브 풍경 위의 20초 심박",
    saiTitleEn: "Translated into SAI: A Live View Paired with 20 Seconds of Pulse",
    saiDescKo: "‘이 순간 보내기’는 상황 선택과 짧은 메모, 라이브 카메라 풍경 위에 20초 동안 측정한 실제 심박 파형을 얹어 연인의 홈과 공유 달력에 조용히 남깁니다.",
    saiDescEn: "Send Moment pairs a brief note and live camera view with 20 seconds of real-time pulse waveform,archived quietly on your shared calendar."
  },
  {
    slug: "sleep-empathy-when-living-apart",
    num: "03",
    category: "sleep",
    readMin: 5,
    date: "2026. 11",
    img: "maison-journal-02.webp",
    titleKo: "따로 잠드는 연인이 아침에 서로의 컨디션을 이해하는 법",
    titleEn: "Understanding How Your Partner Slept — Even from Separate Rooms",
    deckKo: "수면의 질이 연인 간 공감 능력과 말투에 미치는 심리학적 영향, 그리고 묻지 않아도 먼저 배려하게 만드는 아침 데이터의 역할.",
    deckEn: "How overnight rest shapes empathy between partners, and why gentle morning context prevents misunderstandings before they begin.",
    citeKo: "Gordon, A. M., & Chen, S. (2014). The role of sleep in interpersonal conflict and empathic accuracy in romantic relationships. UC Berkeley.",
    citeEn: "Gordon, A. M., & Chen, S. (2014). Sleep quality, empathic accuracy, and relationship harmony. UC Berkeley.",
    quoteKo: "어젯밤 네가 설친 잠을 알고 나면, 오늘 아침의 짧은 답장이 서운함이 아닌 안쓰러움으로 읽힙니다.",
    quoteEn: "Knowing your partner tossed through a restless night turns a brief morning reply from a slight into a reason for tenderness.",
    bodyKo: [
      "버클리 캘리포니아 대학교(UC Berkeley)의 아미 고든(Amie Gordon)과 세레나 첸(Serena Chen) 연구진은 수면 부족이 연인 관계에 미치는 미묘한 파장을 추적했습니다. 단 하룻밤만 잠을 설쳐도 상대방의 감정을 정확히 읽는 ‘공감 정확도(Empathic Accuracy)’가 눈에 띄게 낮아지고, 사소한 말투의 차이를 부정적으로 해석할 확률이 높아졌습니다.",
      "특히 결혼 전 각자의 공간에서 잠드는 커플은 상대가 지난밤 새벽까지 뒤척였는지, 유난히 얕은 잠을 잤는지 알기 어렵습니다. 맥락을 모른 채 마주하는 아침의 피곤한 목소리는 불필요한 오해를 만들곤 합니다.",
      "수면 기록을 연인과 나눈다는 것은 수면 점수를 경쟁하기 위함이 아닙니다. 묻지 않아도 ‘오늘은 조금 천천히 하루를 시작하게 해줘야겠다’는 다정한 배려의 실마리를 아침 첫 인사에 건네기 위함입니다."
    ],
    bodyEn: [
      "Researchers Amie Gordon and Serena Chen at UC Berkeley demonstrated that even a single night of poor sleep measurably reduces empathic accuracy between romantic partners, making minor tonal shifts far easier to misread.",
      "Couples who live in separate apartments never witness each other's restless 3 a.m. awakenings. Without that quiet context, a tired morning voice or delayed message can easily trigger unnecessary friction.",
      "Sharing overnight sleep rhythm in SAI is never about comparing scores; it is an effortless cue for morning kindness — knowing when to let your partner ease into the day slowly."
    ],
    saiTag: "SAI APP · 우리 홈 아침 리듬",
    saiTitleKo: "리서치를 경험으로: 혼자의 점수가 아닌 둘의 아침 맥락으로",
    saiTitleEn: "Translated into SAI: Overnight Rest as a Cue for Morning Care",
    saiDescKo: "‘우리 홈’은 각자의 공간에서 보낸 수면 시간과 회복 흐름을 차분한 아침 브리핑으로 엮어, 하루의 첫 대화가 배려에서 시작되도록 돕습니다.",
    saiDescEn: "Us Home weaves each partner's overnight rest into a calm morning view, turning raw sleep metrics into effortless mutual consideration."
  },
  {
    slug: "screenless-presence-across-the-table",
    num: "04",
    category: "craft",
    readMin: 4,
    date: "2026. 11",
    img: "maison-journal-05.webp",
    titleKo: "식탁 위의 화면을 껐을 때 비로소 깊어지는 대화에 대하여",
    titleEn: "What Happens to Conversation When Every Glowing Screen Disappears",
    deckKo: "디지털 기기의 ‘단순 노출(Mere Presence)’만으로도 대면 친밀감이 낮아진다는 실험 결과와, SAI가 끝내 화면과 진동을 비워낸 이유.",
    deckEn: "Empirical studies on the 'mere presence' effect of digital screens during face-to-face dates — and why SAI Ring has zero display.",
    citeKo: "Przybylski, A. K., & Weinstein, N. (2013); Ward, A. F. et al. (2017). Can't Take My Eyes Off My Phone: Mere presence of digital devices and conversational quality.",
    citeEn: "Przybylski & Weinstein (2013); Ward et al. (2017). Effects of visible digital devices on perceived empathy and conversational depth.",
    quoteKo: "두 사람이 마주 앉은 저녁 식탁 위에, 대화를 끊고 빛나는 세 번째 화면은 필요하지 않습니다.",
    quoteEn: "Across a dinner table for two, there should never be a third glowing screen competing for your eyes.",
    bodyKo: [
      "사회심리학자 앤드루 프지빌스키(Andrew Przybylski)의 실험에 따르면, 두 사람이 대화를 나눌 때 테이블 위에 꺼진 스마트폰이나 스마트 기기가 시야에 놓여 있는 것(‘Mere Presence’)만으로도 대화 상대에게 느끼는 공감도와 친밀감이 유의미하게 감소했습니다. 손목 위에서 불쑥 켜지는 스마트워치 화면 역시 마찬가지입니다. 상대가 알림을 슬쩍 확인하는 0.5초의 시선 이탈만으로도 깊은 대화의 흐름은 쉽게 끊어집니다.",
      "연인을 더 가까이 이어주겠다는 웨어러블 기기가 정작 둘이 마주 앉은 자리에서 시선을 빼앗는다면 그것은 모순입니다. 그래서 SAI는 설계의 첫 단계에서 모든 외부 디스플레이, 버튼, 불필요한 발광 표시, 그리고 대화를 방해하는 물리적 알림 요소를 과감히 제거했습니다.",
      "겉으로 보이는 것은 오직 정교하게 세공된 7.5mm 플랫 브러시드 커플링뿐입니다. 기술은 손가락 안쪽 보이지 않는 곳에서 조용히 기록을 이어가고, 식탁 위에는 오직 서로의 눈빛과 목소리만 남깁니다."
    ],
    bodyEn: [
      "Controlled experiments by Przybylski & Weinstein (2013) revealed that the mere visibility of a personal digital device on a table measurably lowers perceived empathy and conversational depth — even when no notification arrives. A wrist screen lighting up mid-sentence breaks intimacy in half a second.",
      "A wearable meant to bring two people closer should never interrupt them when they finally sit face to face. From day one, SAI removed every outward display, button, and distracting visual alert from the ring's exterior.",
      "What remains on the hand is pure, understated flat-brushed couple jewelry — leaving your eyes entirely for the person across from you."
    ],
    saiTag: "SAI RING · SCREENLESS DESIGN",
    saiTitleKo: "리서치를 경험으로: 화면 0개, 알림 소음 0데시벨의 순수 주얼리",
    saiTitleEn: "Translated into SAI: Zero Screens, Zero Interruptions",
    saiDescKo: "SAI Ring의 외면에는 어떠한 화면이나 불빛도 드러나지 않습니다. 함께 있는 시간에는 온전히 서로에게만 집중할 수 있도록 침묵으로 설계했습니다.",
    saiDescEn: "With zero outward displays or flashing LEDs, SAI Ring stays invisible to the moment whenever you are together."
  },
  {
    slug: "selective-sharing-and-healthy-autonomy",
    num: "05",
    category: "synchrony",
    readMin: 5,
    date: "2026. 11",
    img: "maison-look-01-morning.webp",
    titleKo: "건강한 친밀감은 왜 ‘전부 공개’가 아닌 ‘선택적 개방’에서 자라는가",
    titleEn: "Why Lasting Intimacy Grows from Chosen Openness, Never Surveillance",
    deckKo: "자율성(Autonomy)과 연결성(Relatedness)이 공존할 때 관계 만족도가 가장 높아진다는 심리학 연구와 SAI의 선택 공유 원칙.",
    deckEn: "Self-Determination Theory in romantic relationships explains why voluntary, granular sharing builds deeper trust than mandatory transparency.",
    citeKo: "Knee, C. R., Lonsbary, C., Canevello, A., & Patrick, H. (2005); Reis, H. T., & Shaver, P. Interpersonal process model of intimacy & autonomy.",
    citeEn: "Knee et al. (2005); Reis & Shaver. Autonomy support and voluntary self-disclosure in close relationships.",
    quoteKo: "가까워진다는 것은 서로의 방 문고리를 없애는 일이 아니라, 기꺼이 열어두고 싶은 창문을 스스로 고르는 일입니다.",
    quoteEn: "True closeness never removes the door to one's own room; it lets each person choose which window to open.",
    bodyKo: [
      "커플 앱이나 공유 서비스를 망설이게 만드는 가장 흔한 이유는 ‘모든 일거수일투족이 실시간으로 감시당하는 듯한 피로감’입니다. 관계 심리학의 자기결정이론(Self-Determination Theory)은 연인 사이에서 친밀감(Relatedness)만큼이나 개인의 자율성(Autonomy)이 존중받을 때 가장 안정적이고 깊은 애착이 형성된다고 설명합니다.",
      "강제로 모든 데이터를 열어두는 구조는 결국 방어적인 태도를 낳지만, 내가 원하는 항목을 스스로 켜서 건네는 ‘자발적 개방(Voluntary Self-Disclosure)’은 오히려 상대에게 신뢰와 다정함의 표현으로 전달됩니다.",
      "그래서 SAI는 처음 연결하는 순간부터 ‘수면’, ‘걸음’, ‘심박’ 각각의 공유 여부를 본인이 직접 선택하도록 설계했습니다. 컨디션이 유독 무거운 날에는 잠시 공유를 쉬어갈 수도 있습니다. 서로의 여백을 지켜줄 때, 이어지는 기록도 오래도록 편안할 수 있기 때문입니다."
    ],
    bodyEn: [
      "Many couples hesitate to adopt shared digital tools out of an instinctive resistance to 24/7 surveillance. Relationship research rooted in Self-Determination Theory confirms that intimacy thrives only alongside personal autonomy.",
      "Mandatory, all-or-nothing transparency breeds fatigue, whereas voluntary self-disclosure — choosing what to open and when — strengthens felt security and mutual respect.",
      "In SAI, sleep, daily steps, and heart rate each carry an independent sharing toggle under your control, with the freedom to pause anytime. Protecting personal breathing room is what makes shared data feel like a gift."
    ],
    saiTag: "SAI APP · 선택 공유 아키텍처",
    saiTitleKo: "리서치를 경험으로: 수면 · 걸음 · 심박 항목별 독립 공유 스위치",
    saiTitleEn: "Translated into SAI: Granular Per-Metric Sharing Controls",
    saiDescKo: "내가 켠 기록만 연인의 ‘우리 홈’에 표시되며, 언제든 설정에서 개별 항목을 켜고 끄거나 일시 정지할 수 있습니다.",
    saiDescEn: "Only the metrics you explicitly enable appear in your partner's Us Home, with instant per-metric toggles anytime."
  },
  {
    slug: "physiology-of-six-breaths-per-minute",
    num: "06",
    category: "sleep",
    readMin: 4,
    date: "2026. 10",
    img: "maison-journal-06.webp",
    titleKo: "왜 때로는 백 마디 위로보다 60초의 느린 호흡이 먼저 닿을까",
    titleEn: "The Cardiorespiratory Science of Slow 4–6 Second Paced Breathing",
    deckKo: "들숨보다 날숨을 길게 가져가는 호흡 리듬이 미주신경과 심박변이도(HRV)에 일으키는 즉각적인 생리적 변화.",
    deckEn: "How extending exhalation relative to inhalation stimulates vagal tone and gently lowers elevated evening heart rates.",
    citeKo: "Russo, M. A., Santarelli, D. M., & O'Rourke, D. (2017); Laborde, S. et al. (2022). Slow-paced breathing, respiratory sinus arrhythmia, and vagal regulation.",
    citeEn: "Russo et al. (2017); Laborde et al. (2022). Physiological effects of slow breathing at ~6 breaths per minute with prolonged exhalation.",
    quoteKo: "네 초 동안 들이마시고 여섯 초 동안 천천히 비워내는 숨결 속에서, 가팔랐던 하루의 맥박은 제자리를 찾습니다.",
    quoteEn: "In four seconds of gentle inhale and six seconds of unhurried exhale, an overworked pulse remembers how to rest.",
    bodyKo: [
      "우리의 심장은 시계추처럼 똑같은 간격으로 뛰지 않습니다. 숨을 들이마실 때는 심박이 미세하게 빨라지고, 숨을 길게 내쉴 때는 미주신경(Vagus Nerve)을 통해 아세틸콜린이 분비되며 심박이 차분히 느려집니다. 호흡성 동성 부정맥(RSA)이라 불리는 이 자연스러운 파동이 원활할수록 우리의 몸은 스트레스로부터 빠르게 회복합니다.",
      "호흡 생리학 연구들은 분당 약 6회 호흡, 특히 들숨(4초)보다 날숨(6초)을 길게 유지하는 리듬이 교감신경의 과각성을 낮추고 심박 안정화를 유도하는 데 가장 효과적임을 보여줍니다.",
      "유난히 지친 밤이나 사소한 일로 마음이 복잡해진 저녁, 긴 말로 감정을 해명하려 애쓰기보다 두 사람이 함께 4초 들숨·6초 날숨의 파동을 따라가 보세요. 몸의 긴장이 먼저 내려앉으면, 마음의 여유도 자연스레 뒤따라옵니다."
    ],
    bodyEn: [
      "A healthy heart subtly accelerates on inhalation and slows during exhalation via vagal nerve pathways — a phenomenon known as respiratory sinus arrhythmia (RSA).",
      "Clinical psychophysiology studies consistently show that breathing around six cycles per minute, particularly pairing a 4-second inhale with a longer 6-second exhale, maximizes vagal tone and eases sympathetic tension.",
      "When an evening feels overwhelming, guiding two people through this exact 4s–6s cadence settles physiological arousal first, making space for gentler conversation afterward."
    ],
    saiTag: "SAI APP · 클래식 & 밸런스 호흡",
    saiTitleKo: "리서치를 경험으로: 들숨 4초 · 날숨 6초 과학적 호흡 가이드",
    saiTitleEn: "Translated into SAI: Scientifically Paced 4s–6s Breath Guides",
    saiDescKo: "SAI의 호흡 프로그램은 호흡 생리학에 기반한 들숨·날숨 비율과 두 사람의 실시간 심박 피드백을 결합해 짧고 깊은 이완을 돕습니다.",
    saiDescEn: "SAI pairs evidence-based inhale/exhale ratios with dual live heart-rate feedback so calm becomes visibly tangible."
  },
  {
    slug: "ambient-presence-across-separate-weekdays",
    num: "07",
    category: "distance",
    readMin: 5,
    date: "2026. 10",
    img: "maison-journal-03.webp",
    titleKo: "떨어져 지내는 평일 닷새가 주말의 만남을 더 단단하게 만드는 조건",
    titleEn: "Ambient Presence: Staying Gently Connected Across Five Busy Weekdays",
    deckKo: "비동거 커플의 ‘배경적 현존감(Ambient Awareness)’이 관계 안정감에 미치는 역할과, 연락의 양보다 중요한 리듬의 공유.",
    deckEn: "How subtle, non-intrusive awareness of a partner's daily rhythm sustains closeness without phone fatigue during separate workweeks.",
    citeKo: "Levordashka, A., & Utz, S. (2016); Stafford, L., & Merolla, A. J. Ambient awareness and relational maintenance in non-cohabiting couples.",
    citeEn: "Levordashka & Utz (2016); Stafford & Merolla. Ambient presence and relational maintenance across physical separation.",
    quoteKo: "끊임없이 메시지를 주고받지 않아도, 네가 오늘 잘 자고 활기차게 걷고 있다는 조용한 기척만으로 충분할 때가 있습니다.",
    quoteEn: "Sometimes you need no conversation at all — only the quiet reassurance that the person you love slept deeply and is moving well through their day.",
    bodyKo: [
      "미디어 심리학에서는 끊임없는 직접 대화 없이도 상대의 일상 기척을 은은하게 느끼는 상태를 ‘배경적 현존감(Ambient Presence)’이라 부릅니다. 같은 공간에 있을 때 말없이 각자의 책을 읽으면서도 평온한 연결감을 느끼는 감각과 닮아 있습니다.",
      "각자의 집에서 출퇴근하며 평일 닷새를 치열하게 보내는 커플들에게는 이 조용한 기척이 큰 위로가 됩니다. 매시간 안부 문자를 보내지 못해도, 아침에 눈을 떴을 때 상대가 7시간 넘게 푹 잤다는 사실, 오후에 바쁘게 걸음을 옮기고 있다는 사실이 잔잔한 배경음처럼 전해지기 때문입니다.",
      "평일의 각기 다른 속도를 있는 그대로 이해하고 나면, 금요일 저녁 마주 앉는 순간의 대화는 ‘오늘 뭐 했어?’라는 피상적인 확인을 넘어 훨씬 깊고 다정한 이야기로 곧장 이어집니다."
    ],
    bodyEn: [
      "Communication researchers describe 'ambient presence' as the comforting peripheral sense of another person's wellbeing without active, interruptive dialogue — much like reading quietly in the same room.",
      "For couples living apart through demanding weekdays, seeing that your partner rested well last night or is taking an afternoon walk offers steady warmth without adding notification pressure.",
      "When separate weekdays are held in gentle context, weekend reunions skip superficial catch-up and begin immediately in deeper presence."
    ],
    saiTag: "SAI APP · 아침 · 낮 · 저녁 우리 홈",
    saiTitleKo: "리서치를 경험으로: 시간대별 흐름에 맞춘 조용한 하루 브리핑",
    saiTitleEn: "Translated into SAI: Time-Aware Morning, Day & Evening Views",
    saiDescKo: "‘우리 홈’은 아침의 수면, 낮의 활동 걸음, 저녁의 심박 흐름을 시간대의 공기감에 맞추어 차분하게 보여줍니다.",
    saiDescEn: "Us Home adapts gracefully from morning sleep to daytime steps and evening pulse, offering quiet ambient awareness all week."
  },
  {
    slug: "walking-side-by-side-and-date-memory",
    num: "08",
    category: "distance",
    readMin: 4,
    date: "2026. 10",
    img: "maison-journal-04.webp",
    titleKo: "나란히 걸을 때 두 사람의 걸음과 심박에 일어나는 일",
    titleEn: "Side by Side: The Quiet Physiology of Walking Together on a Date",
    deckKo: "연인과 나란히 걷는 산책이 정서적 개방성과 심박 리듬에 미치는 효과, 그리고 함께 걸은 길과 두근거림을 한 장의 기록으로 남기는 법.",
    deckEn: "Why walking shoulder-to-shoulder unlocks effortless conversation and synchronized cadence, preserved as a shared keepsake.",
    citeKo: "Zivotofsky, A. Z., & Hausdorff, J. M. (2007); Webb, C. E. et al. Interpersonal movement coordination and emotional openness during shared walks.",
    citeEn: "Zivotofsky & Hausdorff (2007); Webb et al. Spontaneous interpersonal stride harmony and rapport during shared walking.",
    quoteKo: "오랜만에 만나 나란히 걸은 두 시간 사십 분, 지도 위의 선과 두 사람의 심박이 그날의 온도를 기억합니다.",
    quoteEn: "Two hours and forty minutes side by side — a traced path and two pulse lines holding the warmth of an autumn afternoon.",
    bodyKo: [
      "마주 보고 앉은 자리가 때로 긴장감을 만든다면, 나란히 같은 방향을 바라보며 걷는 산책은 사람의 마음을 가장 자연스럽게 무장 해제시킵니다. 실제로 두 사람이 호감을 느끼며 함께 걸을 때는 의식하지 않아도 걸음의 리듬이 조화를 이루고, 시각적 자극과 가벼운 유산소 움직임이 어우러져 평소보다 솔직하고 깊은 대화가 오갑니다.",
      "하지만 즐거운 데이트가 끝난 뒤 사진첩에 남는 것은 카페의 디저트 사진 몇 장뿐인 경우가 많습니다. 정작 가장 행복했던 골목길 산책과 그때 두 사람의 설레던 심박의 흐름은 기억 속에만 흩어지곤 합니다.",
      "SAI의 ‘함께 데이트하기’는 두 사람이 만나 함께 보낸 시간과 산책 경로, 걸음 수, 그리고 나란히 뛴 평균 심박을 한 장의 정제된 기록 카드로 엮어 공유 달력 위에 오래도록 남깁니다."
    ],
    bodyEn: [
      "Walking shoulder-to-shoulder naturally softens self-consciousness, inviting deeper, unhurried conversation as two people move through a neighborhood at a shared pace.",
      "Yet camera rolls mostly capture plated desserts or posed snapshots, missing the long twilight walk between them — often the truest part of the date.",
      "SAI's Date Together preserves the duration, shared route, steps, and dual heart-rate rhythm of your time together as an understated keepsake card on your calendar."
    ],
    saiTag: "SAI APP · 함께 데이트하기",
    saiTitleKo: "리서치를 경험으로: 만남의 경로 · 시간 · 두 사람의 심박 리캡 카드",
    saiTitleEn: "Translated into SAI: Shared Route, Steps & Dual-Pulse Keepsake",
    saiDescKo: "두 사람이 함께 있는 시간 동안의 실시간 심박과 이동 경로를 기록하고, 산책·카페·데이트 등 그날의 이름으로 저장해 공유 카드로 간직합니다.",
    saiDescEn: "Record your live dual BPM and walking route when you meet, then save and customize a clean editorial recap card."
  },
  {
    slug: "photos-keep-the-view-pulse-keeps-the-feeling",
    num: "09",
    category: "synchrony",
    readMin: 4,
    date: "2026. 10",
    img: "maison-journal-01.webp",
    titleKo: "사진은 풍경을 남기지만, 심박은 그날의 떨림을 남긴다",
    titleEn: "Photos Keep the View; Heartbeat Keeps How the Moment Felt",
    deckKo: "정서적 각성(Emotional Arousal)이 자전적 기억을 선명하게 각인시키는 원리와, 시간순 기록 달력이 연인의 서사를 쌓아 올리는 방식.",
    deckEn: "Cognitive neuroscience of emotional arousal in autobiographical memory, and why pairing pulse with memory deepens nostalgia.",
    citeKo: "McGaugh, J. L. (2004); Kensinger, E. A. (2009). Physiological arousal and vividness of emotional autobiographical memories.",
    citeEn: "McGaugh (2004); Kensinger (2009). Autonomic arousal and the encoding of vivid personal memories.",
    quoteKo: "지나간 달력 위 작은 점 하나를 누르면, 그날의 노을빛과 함께 104 bpm으로 뛰던 우리의 저녁이 다시 열립니다.",
    quoteEn: "Tap a single quiet dot on last month's calendar, and the dusk light returns alongside the exact pulse of that evening.",
    bodyKo: [
      "뇌과학자 제임스 맥고(James McGaugh)와 엘리자베스 켄싱어(Elizabeth Kensinger)의 기억 연구에 따르면, 우리가 수년 뒤에도 유독 생생하게 떠올리는 기억들은 언제나 미세한 자율신경계의 떨림(심박의 변화와 정서적 각성)과 함께 부호화된 순간들입니다.",
      "스마트폰 속 수만 장의 사진은 너무 쉽게 쌓이고 잊히지만, 그날의 짧은 한 줄 메모와 함께 기록된 두 사람의 심박수는 당시의 공기감과 설렘을 놀라울 만큼 구체적으로 되살려 줍니다.",
      "SAI의 ‘순간’ 탭은 최상단 월간 캘린더 위에 둘이 함께 남긴 주황빛 기록과 내가 스스로를 돌아보며 남긴 개인 기록을 시간의 흐름대로 차곡차곡 쌓아, 두 사람만의 고유한 계절 연대기를 완성합니다."
    ],
    bodyEn: [
      "Memory research by James McGaugh and Elizabeth Kensinger shows that our most enduring autobiographical memories are anchored by subtle autonomic arousal — the physical quickening of the heart when a moment matters.",
      "Thousands of phone photos blur together, yet a single line of text paired with the real pulse of that evening restores its emotional texture years later.",
      "SAI's Moment calendar gathers shared couple memories alongside personal reflections in clean chronological order, building an intimate archive of your seasons together."
    ],
    saiTag: "SAI APP · 순간 캘린더 아카이브",
    saiTitleKo: "리서치를 경험으로: 달력 위에 시간순으로 쌓이는 두 사람의 떨림",
    saiTitleEn: "Translated into SAI: A Chronological Calendar of Shared Pulse & Notes",
    saiDescKo: "날짜를 누르면 그날 주고받은 20초 심박 순간과 데이트 기록 카드가 열려, 지나간 계절의 감정을 언제든 다시 꺼내볼 수 있습니다.",
    saiDescEn: "Tap any date on your Moment calendar to revisit the live pulse waves, notes, and date cards saved on that day."
  },
  {
    slug: "aesthetics-of-flat-brushed-cylinder",
    num: "10",
    category: "craft",
    readMin: 4,
    date: "2026. 09",
    img: "maison-pdp-atelier.webp",
    titleKo: "장식을 덜어낸 7.5mm 플랫 브러시드 실린더의 조형 미학",
    titleEn: "Pure Geometry: The Craft of a Flat 7.5mm Circumferential Brushed Band",
    deckKo: "불필요한 굴곡이나 과장된 장식 없이 평평하게 뻗은 직선형 플랫 표면과 미세 헤어라인 마감이 파인 커플 주얼리로서 지니는 영속성.",
    deckEn: "Why SAI Ring embraces a crisp, flat cylindrical outer wall with fine circumferential hairline brushing and subtle bevelled edges.",
    citeKo: "Maison SAI Industrial Design Studio Note — Architectural Band Proportions & Surface Light Diffusion.",
    citeEn: "Maison SAI Industrial Design Studio Note — Flat Cylindrical Proportions & Hairline Light Diffusion.",
    quoteKo: "가장 오래 끼게 되는 반지는 유행하는 기교가 아닌, 단정하고 평평한 한 줄의 면과 정직한 빛의 결에서 완성됩니다.",
    quoteEn: "The ring you wear every day for years needs no ornament — only one honest, flat brushed plane catching light with restraint.",
    bodyKo: [
      "하이 주얼리 하우스의 가장 상징적인 웨딩·커플 밴드들을 살펴보면 공통된 조형 언어가 발견됩니다. 과장되게 파인 굴곡이나 복잡한 단차를 두기보다, 건축적인 직선으로 곧게 뻗은 ‘플랫(Flat) 밴드’ 위에 정교한 표면 마감만으로 깊이를 만든다는 점입니다.",
      "SAI Ring의 외장은 인위적인 굴곡이나 단차 없이, 단정하고 매끄럽게 뻗은 폭 7.5mm의 플랫 실린더 구조를 채택했습니다. 평평한 외장 표면을 따라 원주 방향으로 한 올씩 결을 낸 미세 헤어라인 브러시드(Hairline Brushed) 마감은 차가운 거울 반사 대신 은은하고 깊이 있는 실크 광택을 만들어냅니다.",
      "양끝 모서리에는 손가락 마디에 닿을 때 부드럽게 미끄러지도록 정밀한 마이크로 베벨(Micro-Bevel) 커팅을 더했습니다. 멀리서 보면 절제된 하이 주얼리 커플링 그대로이며, 일상의 미세한 생활 스크래치마저 자연스러운 시간의 결로 스며듭니다."
    ],
    bodyEn: [
      "Across the history of fine jewelry maisons, the most enduring couple bands share an architectural discipline: a clean, flat cylindrical exterior free of exaggerated curves or trendy ornament.",
      "SAI Ring is sculpted with a straight, flat 7.5mm outer band finished in fine circumferential hairline brushing. Rather than harsh mirror glare, its flat brushed plane diffuses light into a warm, satin glow.",
      "Precision micro-bevelled edges allow the ring to glide smoothly over the knuckle while aging gracefully through years of daily wear."
    ],
    saiTag: "SAI RING · FLAT BRUSHED EXTERIOR",
    saiTitleKo: "리서치를 경험으로: 플랫 외장 표면과 미세 헤어라인 브러시드 마감",
    saiTitleEn: "Translated into SAI: Straight Flat Silhouette & Hairline Satin Finish",
    saiDescKo: "평평하고 직선적인 7.5mm 플랫 외장 위에 브러시드 로즈골드, 새틴 실버, 샴페인 골드 세 가지 섬세한 메탈 결을 입혔습니다.",
    saiDescEn: "Crafted with a completely flat outer band in Brushed Rose Gold, Satin Silver, and Champagne Gold."
  },
  {
    slug: "ergonomics-of-2-6-grams-and-2-5-millimeters",
    num: "11",
    category: "craft",
    readMin: 4,
    date: "2026. 09",
    img: "maison-pdp-comfort.webp",
    titleKo: "손가락이 먼저 잊어버리는 무게, 2.6그램과 2.5밀리미터의 균형",
    titleEn: "2.6 Grams & 2.5 Millimeters: Designing a Ring the Hand Forgets",
    deckKo: "인접한 손가락 사이의 이물감을 결정하는 임계 두께 2.5mm와, 24시간 연속 착용을 가능케 하는 초경량 밸런스 설계.",
    deckEn: "Anthropometric insights on inter-digital comfort thresholds, and how a 2.5mm low-profile wall disappears during typing, workouts, and sleep.",
    citeKo: "Ergonomic Finger Clearance & Continuous Wearable Adherence Literature — Digital Interspace Tactile Thresholds.",
    citeEn: "Hand Ergonomics & Wearable Adherence Studies — Inter-digital thickness thresholds for 24/7 ring comfort.",
    quoteKo: "좋은 스마트링의 첫 번째 조건은 기술의 화려함이 아니라, 잠자리에 들 때 빼고 싶지 않은 편안함입니다.",
    quoteEn: "The first test of any 24-hour ring is simple: you never feel the urge to slip it off before sleep.",
    bodyKo: [
      "일반 반지보다 두꺼운 초기 스마트링들이 겪었던 가장 큰 장벽은 옆 손가락(중지와 약지, 혹은 검지와 중지) 사이가 벌어지며 느껴지는 묵직한 이물감이었습니다. 인체공학 연구에서 손가락을 자연스럽게 오므렸을 때 인접 관절이 부담을 느끼지 않는 두께의 경계선은 약 2.5mm 내외에서 형성됩니다.",
      "SAI Ring은 광학 센서 모듈과 배터리, 안테나를 초고밀도로 적층하여 전체 두께를 단 2.5mm, 무게를 동전 반 개보다 가벼운 2.6–3.2g으로 억제했습니다. 내측에는 피부 자극을 최소화하는 매끄러운 생체친화 몰딩을 적용해 비누 거품이나 물기가 닿아도 답답함 없이 밀착됩니다.",
      "키보드를 두드리는 오후의 업무 시간부터 저녁의 샤워, 그리고 뒤척이는 새벽의 수면까지 손가락 위에 조용히 녹아드는 비례가 끊김 없는 기록의 바탕이 됩니다."
    ],
    bodyEn: [
      "Early smart rings often failed the simplest test of jewelry: bulky walls forced adjacent fingers apart, creating constant awareness when gripping a steering wheel or typing.",
      "By laminating optical sensors, curved battery cells, and antennas into a 2.5mm low-profile wall weighing just 2.6–3.2g, SAI Ring stays below the hand's tactile distraction threshold.",
      "Paired with a seamless hypoallergenic inner liner and 5ATM water resistance, it remains effortlessly comfortable through work, showers, and sleep."
    ],
    saiTag: "SAI RING · 2.5MM SLIM PROFILE",
    saiTitleKo: "리서치를 경험으로: 2.5mm 슬림 두께와 5ATM 일상·수영 방수",
    saiTitleEn: "Translated into SAI: 2.5mm Low-Profile Wall & 5ATM Water Resistance",
    saiDescKo: "인접 손가락과의 마찰을 줄인 2.5mm 슬림 프로파일과 2.6g 초경량 설계로 하루 24시간 벗을 필요 없는 착용감을 완성했습니다.",
    saiDescEn: "Engineered to 2.5mm thinness and 2.6–3.2g featherweight balance for seamless 24/7 wear."
  },
  {
    slug: "social-baseline-theory-and-felt-security",
    num: "12",
    category: "distance",
    readMin: 5,
    date: "2026. 09",
    img: "maison-look-02-together.webp",
    titleKo: "‘네가 곁에 있다’는 감각만으로 뇌의 긴장이 낮아지는 이유",
    titleEn: "Social Baseline Theory: Why Knowing You Are There Quiets the Brain",
    deckKo: "버지니아 대학교 제임스 코안 교수의 ‘사회적 기저선 이론’을 통해 본 친밀한 유대와 스트레스 완화의 신경과학.",
    deckEn: "Neuroscientist James Coan's landmark fMRI research shows the human brain treats trusted connection as its natural resting state.",
    citeKo: "Coan, J. A., Schaefer, H. S., & Davidson, R. J. (2006); Beckes & Coan (2011). Social Baseline Theory & neural threat regulation.",
    citeEn: "Coan, Schaefer & Davidson (2006); Beckes & Coan (2011). Social Baseline Theory, Psychological Science.",
    quoteKo: "인간의 뇌는 완전히 혼자일 때를 기본값으로 삼지 않습니다. 믿고 의지할 한 사람이 연결되어 있을 때 비로소 가장 적은 에너지를 씁니다.",
    quoteEn: "The human brain treats trusted companionship — not isolation — as its true baseline of safety.",
    bodyKo: [
      "신경과학자 제임스 코안(James Coan) 교수의 유명한 fMRI 실험에서, 긴장되는 자극을 앞둔 참가자들이 사랑하는 연인의 손을 잡았을 때 뇌의 위협 반응 영역(시상하부 및 전방 뇌섬엽) 활성도가 극적으로 낮아졌습니다. 코안 교수는 이를 ‘사회적 기저선 이론(Social Baseline Theory)’으로 정리했습니다. 인간의 뇌는 신뢰하는 파트너와 연결되어 있다고 느낄 때 세상의 부담을 훨씬 가볍게 인식한다는 것입니다.",
      "물리적으로 매일 손을 잡고 있을 수 없는 평일의 일상에서도, 손가락 위에 끼워진 커플링과 앱 너머로 이어진 연인의 살아 있는 리듬은 이 ‘연결된 안전기지’의 감각을 조용히 지탱해 줍니다.",
      "유난히 긴장되는 발표를 앞둔 오후나 낯선 출장지의 밤, 내 손가락 위의 반지와 똑같은 한 쌍이 연인의 손에도 머물고 있으며 언제든 서로의 심박을 나눌 수 있다는 사실은 생각보다 훨씬 든든한 정서적 지지가 됩니다."
    ],
    bodyEn: [
      "In landmark fMRI studies, neuroscientist James Coan discovered that holding a romantic partner's hand dramatically attenuates neural threat responses in the hypothalamus and anterior insula. His Social Baseline Theory proposes that the brain expects trusted connection as its default state.",
      "Even on weekdays spent across town, wearing a matched pair of rings linked to each other's live physiological rhythm extends this sense of felt security.",
      "Before a high-stakes meeting or late at night in a quiet apartment, knowing your partner's pulse is one tap away quietly lightens the load."
    ],
    saiTag: "COUPLE EDITION · 2-RING PAIR",
    saiTitleKo: "리서치를 경험으로: 오직 두 사람을 위한 한 쌍으로만 존재하는 오브제",
    saiTitleEn: "Translated into SAI: Offered Exclusively as a Pair for Two",
    saiDescKo: "SAI Ring이 단품이 아닌 2인 커플 세트로만 선보이는 이유는, 이 반지의 본질이 혼자만의 측정이 아닌 두 사람의 연결된 안전기지에 있기 때문입니다.",
    saiDescEn: "SAI Ring is crafted exclusively as a 2-Ring Couple Edition because its purpose begins between two people."
  },
  {
    slug: "why-finger-arteries-read-pulse-clearer-than-wrists",
    num: "13",
    category: "craft",
    readMin: 5,
    date: "2026. 09",
    img: "maison-cad-inner-obsidian.webp",
    titleKo: "손목보다 손가락 안쪽에서 읽는 맥파(PPG)가 더 정교한 이유",
    titleEn: "Why Palmar Finger Arteries Yield Cleaner Optical Signals Than the Wrist",
    deckKo: "손가락 바닥면 디지털 동맥의 해부학적 구조가 광학 심박·심박변이도(HRV)·혈중산소(SpO2) 측정 정밀도에 주는 이점.",
    deckEn: "Biomedical optics explain why measuring blood volume pulse at the palmar side of the finger outperforms wrist-worn sensors.",
    citeKo: "Allen, J. (2007). Photoplethysmography and its application in clinical physiological measurement. Physiological Measurement.",
    citeEn: "Allen, J. (2007); Kinnunen et al. Anatomical advantages of palmar finger photoplethysmography over dorsal wrist sensing.",
    quoteKo: "병원에서 가장 정확한 맥파와 산소포화도를 잴 때 손목이 아닌 손가락 끝을 감싸는 데에는 분명한 해부학적 이유가 있습니다.",
    quoteEn: "There is an anatomical reason clinical pulse oximeters clip onto the finger rather than strapping to the back of the wrist.",
    bodyKo: [
      "임상 의료 현장에서 맥박과 혈중산소포화도(SpO2)를 측정할 때 언제나 손가락을 사용하는 이유는 명확합니다. 손목 바깥쪽은 두꺼운 피부층과 힘줄, 뼈, 체모로 가려져 있고 주요 동맥이 깊숙이 자리하지만, 손가락 안쪽(손바닥 방향) 피부 바로 아래에는 풍부한 모세혈관망과 좌우 손가락 동맥(Palmar Digital Arteries)이 얕고 조밀하게 지나가기 때문입니다.",
      "또한 무거운 시계 본체가 손목 위에서 흔들리며 노이즈를 만드는 것과 달리, 손가락 둘레에 밀착된 2.6g의 가벼운 링은 수면 중 뒤척임 속에서도 센서와 피부 사이의 간격을 일정하게 유지합니다.",
      "SAI Ring은 이 해부학적 이점을 극대화하기 위해 내측 센서가 손가락 안쪽 바닥면을 향하도록 설계되었으며, 광학 심박·심박변이도(HRV)·혈중산소(SpO2)와 3축 모션 데이터를 조용하고 정교하게 수집합니다."
    ],
    bodyEn: [
      "Clinical pulse oximetry relies on the finger rather than the dorsal wrist for clear anatomical reasons: the palmar side of the finger houses dense, superficial digital arteries free of thick tendons and wrist-bone motion artifacts.",
      "Unlike a heavy watch case shifting during sleep, a 2.6g ring fitted snugly around the proximal phalanx maintains consistent optical coupling throughout the night.",
      "Positioned along the palmar side of the finger, SAI Ring's inner PPG, SpO2, and 3-axis motion sensors capture crisp beat-to-beat intervals and overnight respiratory oxygen dynamics."
    ],
    saiTag: "SAI RING · INNER BIO-OPTICS",
    saiTitleKo: "리서치를 경험으로: 손가락 안쪽에 밀착되는 정밀 광학 PPG & SpO2",
    saiTitleEn: "Translated into SAI: Palmar Optical HR, HRV & SpO2 Architecture",
    saiDescKo: "광학 심박·혈중산소(PPG) 센서와 3축 가속도 센서를 손가락 안쪽 곡면에 정밀 배치해 수면과 일상의 생체 신호를 선명하게 읽어냅니다.",
    saiDescEn: "Precision optical PPG, SpO2, and 3-axis motion sensors sit flush inside the band for clinical-inspired signal clarity."
  },
  {
    slug: "translating-numbers-into-the-language-of-care",
    num: "14",
    category: "synchrony",
    readMin: 4,
    date: "2026. 08",
    img: "maison-journal-02.webp",
    titleKo: "성적표가 아닌 다정한 신호로: 숫자를 관계의 언어로 번역하기",
    titleEn: "From Scorecards to Quiet Cues: Designing Data for Two, Not Competition",
    deckKo: "개인용 피트니스 기기의 ‘목표 달성·경쟁 문법’이 연인 관계에 맞지 않는 이유와, SAI가 데이터를 문장과 맥락으로 풀어내는 방식.",
    deckEn: "Why gamified fitness rings and red warning scores create anxiety, and how SAI reframes physiological metrics into relational warmth.",
    citeKo: "Lupton, D. (2016); Elsden, C. et al. Quantified Self vs. Intimate Life — Human-Computer Interaction in Personal Informatics.",
    citeEn: "Elsden et al. (CHI); Lupton (2016). Beyond self-optimization: Designing intimate and empathetic personal informatics.",
    quoteKo: "같은 6시간의 수면도 혼자 보면 ‘부족함’이라는 판정이 되지만, 둘 사이에서는 ‘오늘 저녁엔 일찍 쉬게 해주자’는 다정함이 됩니다.",
    quoteEn: "Seen alone, six hours of sleep reads like a deficit; shared between two, it becomes an invitation to keep tonight gentle.",
    bodyKo: [
      "기존의 웨어러블 헬스케어 시장은 철저히 ‘1인 자기관리와 성취’의 언어로 만들어져 왔습니다. 매일 아침 매겨지는 냉정한 점수와 붉은 경고 표시는 때로 쉬고 싶은 날마저 숫자의 압박을 느끼게 만듭니다. 만약 이 성적표 문법을 연인 사이에 그대로 가져온다면, 서로를 보살피기보다 걸음 수를 비교하거나 생활 습관을 지적하는 도구가 되기 쉽습니다.",
      "인간-컴퓨터 상호작용(HCI) 연구자들은 친밀한 관계를 위한 데이터 디자인은 ‘평가(Evaluation)’가 아니라 ‘공감적 해석(Empathetic Translation)’이어야 한다고 강조합니다.",
      "그래서 SAI의 화면은 차가운 등수나 압박감을 주는 목표 링 대신, ‘지우는 아직 자고 있어요’, ‘두 사람의 하루를 돌아봐요’ 같은 온기 있는 문장과 두 줄기의 나란한 곡선으로 서로의 하루를 전합니다."
    ],
    bodyEn: [
      "Conventional wearables speak the language of solo optimization — daily grades, streaks, and red deficit warnings. Imported directly into a relationship, leaderboard mechanics risk turning care into comparison.",
      "HCI researchers studying intimate informatics emphasize that relational data should foster empathetic interpretation rather than performance judgment.",
      "SAI replaces stressful scorecards with calm, human-centered phrasing and paired rhythm curves — helping two people understand, never grade, one another."
    ],
    saiTag: "SAI DESIGN · CALM DATA UX",
    saiTitleKo: "리서치를 경험으로: 실선과 점선으로 나란히 흐르는 듀얼 리듬 차트",
    saiTitleEn: "Translated into SAI: Paired Solid & Dashed Rhythm Curves",
    saiDescKo: "나(실선)와 연인(점선)의 수면·활동·심박 흐름을 경쟁 없이 한 눈높이에서 나란히 보여주어 서로의 리듬을 직관적으로 헤아리게 합니다.",
    saiDescEn: "Paired solid and dashed curves present both partners' rhythms side by side without competitive rankings."
  },
  {
    slug: "honest-gaps-when-the-ring-is-off",
    num: "15",
    category: "craft",
    readMin: 4,
    date: "2026. 08",
    img: "maison-journal-05.webp",
    titleKo: "반지를 빼둔 시간을 가짜 선으로 잇지 않는 이유",
    titleEn: "The Integrity of Empty Space: Why SAI Never Fabricates Missing Data",
    deckKo: "미착용 구간의 결측치를 임의로 보간(Interpolation)하지 않고 정직한 여백과 중공 마커(◦)로 남기는 SAI 차트 시스템의 원칙.",
    deckEn: "Why drawing fake straight lines across hours when a ring wasn't worn distorts trust — and how SAI treats unrecorded moments.",
    citeKo: "SAI Data Engineering Standard DS_08 — Non-Interpolated Null Segment Rendering & Honest Averaging.",
    citeEn: "SAI Chart System Specification DS_08 — True-wear denominator averaging and explicit gap segmentation.",
    quoteKo: "기록되지 않은 한 시간을 그럴듯한 선으로 꾸며내는 것보다, 잠깐 반지를 빼두었다는 정직한 여백 하나가 더 깊은 신뢰를 만듭니다.",
    quoteEn: "An honest pause on a timeline earns far more trust than a smoothed line pretending to know what was never measured.",
    bodyKo: [
      "요리를 하거나 충전을 위해 잠깐 반지를 빼두었을 때, 많은 헬스 앱들은 앞뒤 시간의 숫자를 직선이나 곡선으로 매끄럽게 이어 붙여 마치 그 시간에도 맥박을 측정한 것처럼 그래프를 그립니다. 심지어 미착용 구간의 ‘0’ 값이 평균 계산에 섞여 하루 평균 심박이나 활동량이 왜곡되기도 합니다.",
      "두 사람 사이의 신뢰를 다루는 브랜드라면 데이터의 작은 디테일에서도 거짓이 없어야 합니다. SAI의 차트 집계 엔진은 반지를 착용하지 않은 시간대를 철저히 분리하여, 임의의 추정선으로 메우는 대신 차트 위에 깨끗한 여백으로 비워 두고 끊어진 양 끝점에만 작은 중공 원(◦)을 표시합니다.",
      "기간 평균을 계산할 때 역시 실제로 반지를 착용하고 측정된 유효 시간만을 분모로 삼습니다. 보이지 않는 산식 하나까지 정직하게 다듬는 태도가 프리미엄 프로덕트의 완성도를 결정합니다."
    ],
    bodyEn: [
      "When you slip off a wearable for an hour to knead dough or recharge, many apps draw an artificial line connecting before and after — or worse, let zero-values skew your daily average.",
      "A product built for trust between two people must practice data honesty down to every pixel. SAI's chart engine never interpolates across unworn intervals: segments break cleanly with subtle hollow endpoint markers (◦), and period averages count only verified wear time.",
      "True luxury in software lies in quiet mathematical integrity where the user never even thinks to look."
    ],
    saiTag: "SAI ENGINEERING · HONEST CHARTS",
    saiTitleKo: "리서치를 경험으로: 미착용 구간 비보간 원칙과 정밀 평균 산식",
    saiTitleEn: "Translated into SAI: Non-Interpolated Segments & Verified Averages",
    saiDescKo: "링을 잠시 빼둔 시간대는 억지로 선을 잇지 않고 정직하게 비워 두며, 실제 착용 시간의 데이터만으로 정확한 리듬 요약을 산출합니다.",
    saiDescEn: "Unworn intervals remain cleanly open without artificial interpolation, preserving genuine daily and weekly summaries."
  },
  {
    slug: "asymmetric-metal-pairing-for-two-individuals",
    num: "16",
    category: "craft",
    readMin: 4,
    date: "2026. 08",
    img: "maison-cad-trio-obsidian.webp",
    titleKo: "서로 다른 두 손, 각자의 피부 톤에 스며드는 비대칭 페어링",
    titleEn: "Two Hands, Two Tones: The Rise of Asymmetric Couple Ring Pairing",
    deckKo: "똑같은 색을 맞추는 대신 같은 조형 아래 각자의 피부 언더톤과 스타일에 맞는 메탈 피니시를 고르는 현대 하이 주얼리 트렌드.",
    deckEn: "Modern couples increasingly pair one shared architectural silhouette across two distinct precious metal finishes tailored to each hand.",
    citeKo: "Contemporary Bridal & Fine Couple Jewelry Styling Report — Silhouette Unity & Undertone Personalization.",
    citeEn: "Modern High-Jewelry Pairing Insights — Shared form with personalized metal finishes.",
    quoteKo: "같은 반지라는 사실은 7.5mm의 단정한 플랫 실루엣이 증명하고, 각자의 개성은 피부 위에 얹힌 서로 다른 빛깔이 완성합니다.",
    quoteEn: "One shared 7.5mm flat silhouette speaks for 'us'; two chosen metal tones honor each individual hand.",
    bodyKo: [
      "과거의 커플링이 두 사람 모두 완전히 똑같은 색상과 디자인을 끼는 것에 집중했다면, 오늘날 파리 방돔 광장의 하이 주얼리 부티크를 찾는 커플들의 선택은 훨씬 유연하고 세련되어졌습니다. 조형적 실루엣과 브러시드 마감의 결은 하나로 통일하되, 메탈의 색감만큼은 각자의 피부 언더톤과 평소 착용하는 시계·주얼리에 맞추어 조합하는 ‘비대칭 페어링(Asymmetric Pairing)’입니다.",
      "따뜻하고 우아한 온기를 머금은 ‘브러시드 로즈골드’와 도회적이고 절제된 무광의 ‘새틴 실버’ 조합, 혹은 클래식한 존재감의 ‘샴페인 골드’와의 매치는 나란히 손을 포개었을 때 오히려 더 입체적이고 감각적인 조화를 이룹니다.",
      "SAI의 비스포크 페어 스튜디오에서는 나의 링(RING I)과 연인의 링(RING II) 마감을 추가 비용 없이 완전히 독립적으로 조합할 수 있습니다."
    ],
    bodyEn: [
      "Walk into any storied Place Vendôme maison today and you will notice how modern couples choose rings: rather than forcing identical colors onto two different hands, they unite around one unmistakable silhouette while tailoring the metal tone to each person's skin undertone and daily wardrobe.",
      "Pairing warm Brushed Rose Gold with cool, architectural Satin Silver — or classic Champagne Gold — creates a richer visual dialogue whenever two hands meet.",
      "In SAI's Bespoke Studio, Ring I and Ring II finishes and sizes are always selected independently within every Couple Edition."
    ],
    saiTag: "BESPOKE STUDIO · MIX & MATCH",
    saiTitleKo: "리서치를 경험으로: 로즈골드 · 실버 · 골드 자유로운 1:1 페어 조합",
    saiTitleEn: "Translated into SAI: Independent Finish Selection for Ring I & Ring II",
    saiDescKo: "각자의 피부 톤과 취향에 맞추어 브러시드 로즈골드, 새틴 실버, 샴페인 골드 중 원하는 조합으로 두 사람만의 세트를 완성할 수 있습니다.",
    saiDescEn: "Combine Brushed Rose Gold, Satin Silver, or Champagne Gold freely across Ring I and Ring II at no extra cost."
  },
  {
    slug: "evening-wind-down-without-blue-light-fatigue",
    num: "17",
    category: "sleep",
    readMin: 4,
    date: "2026. 07",
    img: "maison-look-03-night.webp",
    titleKo: "하루를 닫는 밤 11시, 각자의 방에서 나누는 가장 조용한 인사",
    titleEn: "11 P.M. Apart: Closing the Day Without Endless Late-Night Scrolling",
    deckKo: "취침 직전 길어지는 연락과 자극적인 화면 노출이 수면 잠복기를 늦추는 현상, 그리고 깊고 짧은 밤의 연결 리추얼.",
    deckEn: "Sleep hygiene research on pre-bedtime cognitive arousal, and how a calm evening check-in protects both intimacy and deep rest.",
    citeKo: "Exelmans, L., & Van den Bulck, J. (2016); Sleep Medicine Reviews — Pre-sleep screen arousal and sleep onset latency.",
    citeEn: "Exelmans & Van den Bulck (2016). Bedtime digital engagement, cognitive arousal, and sleep quality.",
    quoteKo: "사랑하는 사람과의 밤 인사가 잠을 깨우는 또 하나의 각성이 아니라, 더 깊은 잠으로 데려다주는 마침표가 되기를 바랐습니다.",
    quoteEn: "Goodnight between two people who love each other should feel like a soft landing into sleep, never another wave of stimulation.",
    bodyKo: [
      "각자의 방에 누워 잠들기 전까지 이어지는 끝없는 메시지와 통화는 연인에게 달콤한 습관이지만, 수면 의학의 관점에서는 뇌의 각성 상태를 유지시켜 입면 시간(Sleep Onset Latency)을 늦추고 첫 깊은 수면 주기를 방해하는 주된 원인이 되기도 합니다. 특히 피곤한 평일 밤에는 ‘연락을 더 이어가야 한다’는 미안함과 수면 욕구가 부딪히곤 합니다.",
      "좋은 밤의 리추얼은 길고 자극적인 대화가 아니라, 짧지만 밀도 높은 안도감에서 완성됩니다. 어두운 다크 톤으로 정돈된 화면 속에서 서로의 하루 심박 흐름이 평온하게 내려앉았음을 확인하고, 1~5분간 조용히 호흡을 맞춘 뒤 기분 좋게 눈을 감는 것입니다.",
      "잘 자라는 짧은 인사가 진짜 깊은 잠으로 이어질 때, 다음 날 아침 두 사람이 마주하는 컨디션도 한결 맑아집니다."
    ],
    bodyEn: [
      "Late-night texting from separate beds feels comforting in the moment, yet sleep researchers note that prolonged cognitive engagement and bright white UIs delay melatonin onset and fragment early slow-wave sleep.",
      "A restorative bedtime ritual relies on concentrated calm rather than duration: glancing at low-luminance dusk cards to see that your partner's evening pulse has settled, sharing a brief paced breath, and letting both rooms fall quiet.",
      "Protecting each other's sleep is one of the most practical forms of everyday love."
    ],
    saiTag: "SAI APP · DUSK & NIGHT CALM UI",
    saiTitleKo: "리서치를 경험으로: 눈부심을 낮춘 다크 더스크 무드와 짧은 밤의 리추얼",
    saiTitleEn: "Translated into SAI: Low-Glare Dusk Interface & Brief Bedtime Rituals",
    saiDescKo: "저녁 시간대의 SAI 앱은 시신경 자극을 최소화한 딥 더스크 톤으로 전환되어, 잠들기 전 눈의 피로 없이 차분하게 서로의 하루를 닫을 수 있습니다.",
    saiDescEn: "Evening screens use low-glare twilight palettes so checking in before sleep calms rather than stimulates."
  },
  {
    slug: "heart-rate-variability-and-unspoken-fatigue",
    num: "18",
    category: "sleep",
    readMin: 5,
    date: "2026. 07",
    img: "maison-journal-06.webp",
    titleKo: "심박변이도(HRV)가 들려주는 연인의 보이지 않는 피로",
    titleEn: "What Heart Rate Variability Reveals Before Tiredness Finds Words",
    deckKo: "‘괜찮아’라는 습관적인 대답 뒤에 숨은 자율신경계의 누적 피로를 읽고, 말보다 한발 앞서 배려의 타이밍을 찾는 법.",
    deckEn: "Understanding HRV as an objective window into autonomic recovery — helping partners notice hidden exhaustion with grace.",
    citeKo: "Shaffer, F., & Ginsberg, J. P. (2017). An overview of heart rate variability metrics and autonomic nervous system resilience.",
    citeEn: "Shaffer & Ginsberg (2017). Heart rate variability metrics and autonomic stress-recovery balance.",
    quoteKo: "아끼는 사람일수록 힘들다는 말을 가장 마지막에 꺼내기에, 몸이 보내는 조용한 신호는 때로 말보다 정직합니다.",
    quoteEn: "Because the people we love often hide their exhaustion longest, a quiet physiological cue can speak before they do.",
    bodyKo: [
      "심박변이도(HRV, Heart Rate Variability)는 심장 박동과 박동 사이의 미세한 시간 간격 변화를 뜻합니다. 얼핏 일정하게 뛰는 것이 좋을 것 같지만, 실제로는 자율신경계가 건강하고 여유로울수록 박동 간격이 유연하게 변화하며 높은 HRV를 보입니다. 반대로 업무 스트레스나 피로가 누적되면 몸이 긴장 모드를 유지하면서 안정시 심박수가 평소보다 소폭 높아지고 HRV는 낮아집니다.",
      "연인 사이에서는 상대를 걱정시키고 싶지 않아 피곤한 날에도 습관처럼 ‘괜찮아, 안 피곤해’라고 말하곤 합니다. 그러다 작은 일정 변경이나 사소한 대화에서 예상치 못한 피로가 터져 나오기도 합니다.",
      "평소 연인의 안정 심박과 회복 추이를 조용히 알고 있으면, 굳이 캐묻지 않고도 오늘 데이트 코스를 활동적인 야외 대신 조용한 식사와 산책으로 바꾸는 사려 깊은 센스가 가능해집니다."
    ],
    bodyEn: [
      "Heart Rate Variability (HRV) measures subtle millisecond fluctuations between consecutive heartbeats. Counterintuitively, higher variability signals a resilient, well-recovered nervous system, while sustained stress elevates resting BPM and compresses HRV.",
      "Out of care, partners frequently mask cumulative workweek fatigue behind a reflexive 'I'm fine.'",
      "Quietly noticing a dip in recovery lets you suggest an unhurried dinner instead of a crowded itinerary — offering thoughtfulness without making your partner explain their exhaustion."
    ],
    saiTag: "SAI APP · 심박 & HRV 주간 흐름",
    saiTitleKo: "리서치를 경험으로: 일간 · 7일 · 30일 흐름으로 읽는 회복의 여유",
    saiTitleEn: "Translated into SAI: Daily, 7-Day & 30-Day Pulse & HRV Trends",
    saiDescKo: "단편적인 순간 수치를 넘어 최근 일주일과 한 달간의 안정 심박 및 HRV 추이를 차분한 그래프로 보여주어 컨디션의 흐름을 깊이 있게 이해하도록 돕습니다.",
    saiDescEn: "Clean 7-day and 30-day trend views reveal subtle shifts in resting heart rate and HRV baseline over time."
  },
  {
    slug: "art-of-gifting-without-spoiling-the-surprise",
    num: "19",
    category: "craft",
    readMin: 4,
    date: "2026. 07",
    img: "maison-pair-plinth.webp",
    titleKo: "반지 호수를 묻지 않고도 가장 완벽한 커플링을 건네는 법",
    titleEn: "Gifting a Bespoke Couple Ring Without Spoiling the Surprise",
    deckKo: "아침과 밤, 계절에 따라 달라지는 손가락 둘레의 생리적 변화와 ‘프라이빗 사이징 키트 선발송’ 여정이 만든 새로운 선물 방식.",
    deckEn: "Why finger circumference fluctuates across 24 hours, and how SAI's Sizing-Kit-First concierge makes surprise gifting effortless.",
    citeKo: "Maison SAI Client Concierge Study — Diurnal Finger Volume Shift & Optical Sensor Fit Optimization.",
    citeEn: "Maison SAI Concierge Guide — Diurnal finger volume changes and 24-hour home sizing.",
    quoteKo: "서프라이즈를 준비하며 몰래 실로 손가락을 재던 서툰 추측 대신, 함께 호수를 골라가는 시간까지 선물의 일부로 만들었습니다.",
    quoteEn: "Instead of guessing a ring size in secret, choosing your truest fit together becomes the opening chapter of the gift.",
    bodyKo: [
      "커플링을 선물하려 할 때 가장 먼저 부딪히는 현실적인 고민은 ‘상대방의 정확한 반지 호수를 모른다’는 점입니다. 더구나 일반 패션 반지와 달리 내측 광학 센서가 피부와 안정적으로 맞닿아야 하는 스마트링은 아침 기상 직후의 부기와 저녁의 손가락 둘레 변화까지 고려해 24시간 착용해 보아야 가장 이상적인 호수를 찾을 수 있습니다.",
      "주얼리 매장에서 잠깐 30초 껴보고 고른 반지가 막상 잠잘 때 답답하거나 손 씻을 때 헐거워지는 이유가 바로 여기에 있습니다.",
      "SAI는 주문 단계에서 메탈 마감만 먼저 고르고 ‘무료 사이징 키트 먼저 받기’를 선택할 수 있도록 설계했습니다. 먼저 도착한 6–13호 측정 키트를 선물처럼 건네고, 두 사람이 하루 동안 직접 착용해 본 뒤 온라인에서 호수를 확정하면 검수를 마친 새 본품 페어 세트가 즉시 발송됩니다."
    ],
    bodyEn: [
      "Every thoughtful ring gift faces the same dilemma: asking for a ring size ruins the surprise, while guessing risks an imperfect fit — especially for a bio-sensing ring that must sit comfortably across morning swelling and cool evening air.",
      "Trying a ring under boutique lights for thirty seconds rarely predicts how it feels at 2 a.m. or after a workout.",
      "With SAI's Complimentary Sizing Kit First option, you order by selecting finishes today, experience sizes 6–13 together through a full day and night at home, and confirm online for immediate dispatch of your brand-new pair."
    ],
    saiTag: "CONCIERGE · SIZING KIT FIRST",
    saiTitleKo: "리서치를 경험으로: 6–13호 무료 사이징 키트 선발송 컨시어지",
    saiTitleEn: "Translated into SAI: Complimentary 6–13 Home Sizing Before Dispatch",
    saiDescKo: "나와 연인 중 한 사람만 호수를 몰라도 각자 사이징 키트를 신청할 수 있으며, 마이페이지에서 최종 호수를 입력하는 즉시 새 본품이 출고됩니다.",
    saiDescEn: "Request the complimentary 6–13 sizer kit for either or both rings, then confirm your final sizes in My Page."
  },
  {
    slug: "on-the-korean-word-sai-and-space-between-two",
    num: "20",
    category: "distance",
    readMin: 5,
    date: "2026. 07",
    img: "maison-hero-desktop.webp",
    titleKo: "사이(SAI)라는 이름에 대하여: 두 사람 사이의 여백을 기록하는 일",
    titleEn: "On the Word 'SAI': Honoring the Quiet Space Between Two People",
    deckKo: "관계이자 거리이며 시간의 틈을 뜻하는 한국어 ‘사이’에서 출발한 메종 SAI의 브랜드 철학과 디자인 선언.",
    deckEn: "In Korean, 'sai' means both relationship and the interval between two things — a philosophy of closeness that respects distance.",
    citeKo: "Maison SAI Founding Manifesto — On Intimacy, Interval, and Quiet Craftsmanship.",
    citeEn: "Maison SAI Founding Essay — Closeness through interval, restraint, and shared rhythm.",
    quoteKo: "아름다운 관계는 두 사람이 하나로 합쳐져 틈이 사라진 상태가 아니라, 서로의 간격 위로 다정한 다리가 놓인 상태입니다.",
    quoteEn: "Intimacy is not the erasure of space between two lives, but the quiet bridge built across it.",
    bodyKo: [
      "한국어 ‘사이’는 참으로 입체적인 단어입니다. ‘우리 사이가 좋다’고 말할 때 그것은 두 사람을 잇는 깊은 관계와 유대를 뜻하지만, 동시에 물리적인 두 지점 사이의 ‘간격’과 시간의 ‘여백’을 가리키기도 합니다. 곧 관계란 본질적으로 서로 다른 두 세계 사이에 놓인 거리 위에서만 성립한다는 통찰이 이 짧은 두 글자 안에 담겨 있습니다.",
      "우리는 종종 사랑하면 모든 시간과 공간을 겹쳐야 한다고 믿지만, 각자의 일과 삶, 각자의 방과 고요한 시간을 건강하게 지키는 두 사람이 만났을 때 관계의 숨결은 훨씬 길고 깊어집니다.",
      "SAI가 화려한 화면 대신 단정한 2.6g의 플랫 링을 깎고, 자극적인 알림 대신 20초의 실시간 심박과 60초의 호흡, 선택적 아침 기록만을 남긴 이유도 그 때문입니다. 두 사람 사이의 거리를 없애는 대신, 그 사이를 가장 따뜻하고 정직한 기록으로 채워가는 것 — 그것이 메종 SAI가 정의하는 가장 가까운 기록입니다."
    ],
    bodyEn: [
      "The Korean word 'sai' holds a quiet duality: it means 'relationship' — the bond between two people — while simultaneously naming the spatial and temporal interval separating two points.",
      "Modern love flourishes not by collapsing two independent lives into constant noise, but by honoring each person's own space while keeping a tender thread strung between them.",
      "That is why SAI sculpts a screenless 2.6g flat band and distills digital connection down to live pulse, shared breath, selective rest, and walks side by side — turning the space between two into their closest record."
    ],
    saiTag: "MAISON SAI · BRAND MANIFESTO",
    saiTitleKo: "브랜드 철학: 서로를 알아가는 가장 가까운 기록",
    saiTitleEn: "Maison Manifesto: The Closest Record Between Two",
    saiDescKo: "각자의 공간에서 여는 고요한 아침부터 나란히 발맞추어 걷는 주말의 데이트까지, 두 사람의 시간을 가장 절제된 하이 주얼리 오브제로 잇습니다.",
    saiDescEn: "From quiet weekday mornings apart to unhurried weekend walks side by side — crafted exclusively for two."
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
        children: [i.jsx(On, { size: 15 }), T("플래그십 홈으로", "Back to Flagship")]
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
// Apple × Maison Guided Product Detail & Bespoke Studio (`Sh` — `#/shop`)
// Pure 1800x1800 Studio Cutouts ONLY · Step-by-Step Guided Pair Flow · Rich Context
// ============================================================================
function RingStepConfigurator({ slotIdx, labelRoman, titleKo, titleEn, ring, onChange, onOpenGuide }) {
  const isKit = ring.kit;
  const isComplete = isValidRing(ring);

  return i.jsxs("div", {
    className: "apple-step-block",
    children: [
      i.jsxs("div", {
        className: "asb-head",
        children: [
          i.jsxs("div", {
            children: [
              i.jsxs("span", { className: "asb-step-num", children: ["STEP 0", slotIdx + 1, " · ", labelRoman] }),
              i.jsx("h2", { className: "asb-title", children: T(titleKo, titleEn) })
            ]
          }),
          isComplete &&
            i.jsxs("span", {
              className: "asb-done-pill",
              children: ["✓ ", formatRingOpt(ring)]
            })
        ]
      }),

      // Sub-step A: Finish cards with helpful skin-tone & mood context
      i.jsxs("div", {
        className: "asb-sub",
        children: [
          i.jsxs("div", {
            className: "asb-sub-label",
            children: [
              i.jsx("span", { children: T("1. 메탈 마감 선택", "1. Choose Finish") }),
              i.jsx("strong", { children: ee(ring.color) })
            ]
          }),
          i.jsx("div", {
            className: "apple-finish-list",
            role: "radiogroup",
            "aria-label": T(titleKo + " 메탈 마감", titleEn + " finish"),
            children: ir.map((c) => {
              const sel = ring.color === c;
              return i.jsxs(
                "button",
                {
                  type: "button",
                  className: "apple-finish-card" + (sel ? " selected" : ""),
                  "aria-pressed": sel,
                  onClick: () => onChange({ color: c }),
                  children: [
                    i.jsx("img", {
                      className: "afc-cutout",
                      src: rr(c),
                      alt: ee(c)
                    }),
                    i.jsxs("div", {
                      className: "afc-copy",
                      children: [
                        i.jsx("strong", { children: ee(c) }),
                        i.jsx("p", { children: eeFinishNote(c) })
                      ]
                    }),
                    i.jsx("span", { className: "swatch-medal " + c, "aria-hidden": "true" })
                  ]
                },
                c
              );
            })
          })
        ]
      }),

      // Sub-step B: Friendly Two-Path Sizing Decision (Sizing Kit First vs Direct Size 6-13)
      i.jsxs("div", {
        className: "asb-sub",
        children: [
          i.jsxs("div", {
            className: "asb-sub-label",
            children: [
              i.jsx("span", { children: T("2. 호수 결정 방법", "2. Select Sizing Method") }),
              i.jsx("button", {
                type: "button",
                className: "bespoke-guide-btn",
                onClick: onOpenGuide,
                children: T("착용 손가락 & 측정 가이드", "Fit & Finger Guide")
              })
            ]
          }),

          i.jsxs("div", {
            className: "apple-sizing-mode-cards",
            children: [
              i.jsxs("button", {
                type: "button",
                className: "asm-card" + (isKit ? " selected" : ""),
                "aria-pressed": isKit,
                onClick: () => onChange({ kit: true, size: null }),
                children: [
                  i.jsxs("div", {
                    className: "asm-top",
                    children: [
                      i.jsx("strong", { children: T("무료 사이징 키트 먼저 받기", "Receive Free Sizing Kit First") }),
                      i.jsx("em", { className: "asm-badge", children: T("추천 · 무료", "RECOMMENDED") })
                    ]
                  }),
                  i.jsx("p", {
                    children: T(
                      "연인의 호수를 모르거나 처음 착용하시는 분께 권장합니다. 6–13호 측정 키트를 집에서 먼저 껴본 뒤 온라인에서 확정하면 새 본품이 발송됩니다.",
                      "Try sizes 6–13 at home through daily life and sleep first, then confirm your final size online for immediate dispatch."
                    )
                  })
                ]
              }),

              i.jsxs("button", {
                type: "button",
                className: "asm-card" + (!isKit && ring.size !== null ? " selected" : ""),
                "aria-pressed": !isKit && ring.size !== null,
                onClick: () => onChange({ kit: false, size: ring.size || 10 }),
                children: [
                  i.jsxs("div", {
                    className: "asm-top",
                    children: [
                      i.jsx("strong", { children: T("호수 바로 선택하기 (6호 – 13호)", "Choose Ring Size Now (6–13)") }),
                      !isKit && ring.size && i.jsx("em", { className: "asm-badge ink", children: T(ring.size + "호 선택됨", "Size " + ring.size) })
                    ]
                  }),
                  i.jsx("p", {
                    children: T(
                      "이미 정확한 SAI Ring 호수를 알고 계신 경우, 별도 대기 없이 본품 세트가 바로 검수 후 출고됩니다.",
                      "Already know your exact SAI Ring size? Your brand-new ring ships directly after inspection."
                    )
                  })
                ]
              })
            ]
          }),

          !isKit &&
            i.jsxs("div", {
              className: "apple-size-drawer",
              children: [
                i.jsx("div", {
                  className: "bespoke-size-grid",
                  children: fr.map((sz) => {
                    const isSel = ring.size === sz && !ring.kit;
                    return i.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "bsg-cell" + (isSel ? " selected" : ""),
                        "aria-pressed": isSel,
                        onClick: () => onChange({ kit: false, size: sz }),
                        children: [i.jsx("strong", { children: sz }), i.jsx("small", { children: T("호", "") })]
                      },
                      sz
                    );
                  })
                }),
                i.jsx("p", {
                  className: "asd-tip",
                  children: T(
                    "팁: 일반 패션 반지보다 내측 센서 밀착이 중요합니다. 검지·중지·약지 중 마디를 부드럽게 통과하면서 주먹을 쥐었을 때 빈틈이 없는 호수를 골라 주세요.",
                    "Tip: Choose a snug fit on your index, middle, or ring finger that does not spin freely."
                  )
                })
              ]
            })
        ]
      })
    ]
  });
}

function Sh({ add, promotion, showInfo }) {
  // Default to the friendly recommended Sizing Kit on first visit OR clear selection
  const [rings, setRings] = s.useState([
    { color: "rosegold", size: null, kit: true },
    { color: "silver", size: null, kit: true }
  ]);
  // stageMode: "pair" (shows both clean RGBA cutouts side-by-side) | 0 (Ring I) | 1 (Ring II)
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
      T("착용 손가락 및 프라이빗 사이징 안내", "Finger Placement & Home Sizing Guide"),
      T(
        "SAI Ring은 손가락 안쪽(손바닥 방향)의 세동맥 혈류를 광학 센서로 읽어냅니다. 검지·중지·약지 어느 손가락에나 착용할 수 있으며, 아침 기상 직후의 미세한 부기와 저녁 컨디션까지 확인하실 수 있도록 ‘무료 사이징 키트 먼저 받기’를 통해 24시간 착용해 보시는 것을 가장 권장합니다.",
        "SAI Ring reads blood volume pulse from the palmar side of your index, middle, or ring finger. We recommend wearing the complimentary 6–13 sizer kit for a full 24 hours to account for natural morning and evening finger changes."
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
    [T("에디션 구성", "Edition"), T("2인 커플 세트 전용 (단품 판매 불가 · 두 링 마감 및 호수 독립 선택)", "2-Ring Couple Edition Only (Independent finish & size)")],
    [T("외장 조형 · 마감", "Exterior Form"), T("7.5 mm 직선형 플랫(Flat) 실린더 · 원주 방향 미세 헤어라인 브러시드", "7.5 mm Straight Flat Cylinder · Circumferential Hairline Satin")],
    [T("내측 마감", "Inner Liner"), T("화면·외부 불빛 없는 스크린리스 설계 · 저자극 생체친화 스모크 블랙 몰딩", "Screenless Exterior · Hypoallergenic Smoked-Black Inner Molding")],
    [T("메탈 피니시", "Metal Finishes"), T("브러시드 로즈골드 · 새틴 실버 · 샴페인 골드", "Brushed Rose Gold · Satin Silver · Champagne Gold")],
    [T("비례 · 무게", "Dimensions"), T("밴드 폭 7.5 mm · 슬림 두께 2.5 mm · 초경량 2.6 – 3.2 g (호수별 상이)", "7.5 mm width · 2.5 mm slim wall · 2.6–3.2 g featherweight")],
    [T("사이즈 체계", "Ring Sizes"), T("6호 – 13호 (무료 사이징 키트 자택 선발송 지원)", "Sizes 6–13 (Complimentary Home Sizing Kit supported)")],
    [T("내장 바이오 센서", "Inner Sensors"), T("광학 심박 · 심박변이도(HRV) · 혈중산소(SpO2, PPG) · 3축 모션 가속도", "Optical HR & HRV · Blood Oxygen (SpO2, PPG) · 3-Axis Motion")],
    [T("방수 · 배터리", "Water & Power"), T("5 ATM 방수 (세안·샤워·수영 가능) · 최대 7일 지속 (약 1시간 충전)", "5 ATM Water-Resistant · Up to 7 Days (~1-hour charge)")],
    [T("프라이버시 제어", "Privacy Control"), T("수면 · 걸음 · 심박 항목별 개별 공유 스위치 및 언제든 일시 정지 지원", "Granular per-metric sharing toggles & instant pause")],
    [T("패키지 기본 동봉", "In the Box"), T("SAI Ring 본품 × 2 · 호수별 전용 충전 케이스 × 2 · USB-C 케이블 × 2 · 가이드 북릿", "2 SAI Rings · 2 Charging Cases · 2 USB-C Cables · Welcome Dossier")],
    [T("호환 환경 · 보증", "OS & Warranty"), T("SAI App (iOS · Android 교차 커플 완벽 호환) · 1년 하드웨어 제한 보증", "SAI App (iOS & Android cross-compatible) · 1-Year Limited Warranty")]
  ];

  return i.jsxs("div", {
    className: "atelier-page",
    children: [
      // Apple-Style Sticky Local Product Sub-Navigation Bar
      i.jsx("nav", {
        className: "pdp-local-subnav",
        "aria-label": T("제품 상세 섹션 이동", "Product page sections"),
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
                ["shop-configurator", T("구성하기", "Configure")],
                ["pdp-design", T("플랫 디자인", "Flat Design")],
                ["pdp-experience", T("두 사람의 연결", "For Two")],
                ["pdp-sensors", T("센서 · 배터리", "Sensors")],
                ["pdp-sizing", T("사이징 안내", "Sizing")],
                ["pdp-specs", T("상세 제원", "Specs")]
              ].map(([secId, lbl]) =>
                i.jsx("button", { type: "button", onClick: () => scrollToId(secId), children: lbl }, secId)
              )
            }),
            i.jsx("span", { className: "pls-price", children: TtKo(setPrice) })
          ]
        })
      }),

      // ======================================================================
      // Block 1: Apple Studio-Inspired Guided Pair Configurator (`#shop-configurator`)
      // Pure 1800px RGBA Studio Cutouts ONLY (`누끼컷만`, Zero Artificial Borders!)
      // ======================================================================
      i.jsxs("section", {
        id: "shop-configurator",
        className: "atelier-configurator",
        children: [
          // Left: Sticky Frameless Studio Cutout Stage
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
                          i.jsx("em", { children: "PAIR STUDIO" }),
                          i.jsx("span", { children: `${eeShort(rings[0].color)} + ${eeShort(rings[1].color)}` })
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
                    children: stageMode === "pair" ? "DUO" : "0" + (angleIdx + 1) + " / 04"
                  })
                ]
              }),

              // Main Studio Cutout Stage (Frameless, Pure RGBA Cutouts at 1800px Retina sharpness)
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
                            children: ["RING I · ", formatRingOpt(rings[0])]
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
                            children: ["RING II · ", formatRingOpt(rings[1])]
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

              // Bottom Pure Cutout Thumbnails ONLY (`누끼컷만` — 4 crisp angles, ZERO stone/AI composites!)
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
                        ? T("두 링의 마감을 바꾸면 페어 스튜디오 뷰가 실시간으로 전환됩니다 · 각 앵글 클릭 시 단독 확대", "Live 2-ring studio cutout preview · click any cutout angle to inspect")
                        : `${ee(inspectedRing.color)} — ${labels[angleIdx]}`
                  })
                ]
              }),

              // Apple Buy-Page Reassurance Bar inside Sticky Stage
              i.jsxs("div", {
                className: "studio-reassurance-strip",
                children: [
                  i.jsxs("div", { children: [i.jsx("strong", { children: T("무료 발송 & 기프트 패키징", "Free Delivery & Gift Box") }), i.jsx("span", { children: T("2인 세트 전용 패키지 기본 제공", "Signature pair presentation") })] }),
                  i.jsxs("div", { children: [i.jsx("strong", { children: T("무료 사이징 키트 지원", "Free Home Sizing Kit") }), i.jsx("span", { children: T("6–13호 착용 후 온라인 확정", "Try sizes 6–13 before dispatch") })] }),
                  i.jsxs("div", { children: [i.jsx("strong", { children: T("iOS · Android 완벽 호환", "iOS & Android Ready") }), i.jsx("span", { children: T("서로 다른 OS 커플도 즉시 연결", "Cross-platform couple sync") })] })
                ]
              })
            ]
          }),

          // Right: Friendly Sequential Apple-Style Guided Order Sheet
          i.jsxs("div", {
            className: "atelier-order-sheet",
            children: [
              i.jsx("span", { className: "maison-eyebrow bronze", children: "THE COUPLE EDITION · BESPOKE PAIR STUDIO" }),
              i.jsx("h1", { className: "atelier-title", children: T("SAI Ring 구성하기", "Configure Your SAI Ring") }),
              i.jsx("p", {
                className: "atelier-intro-copy",
                children: T(
                  "화면도 알림 소음도 없는 7.5mm 플랫 브러시드 커플링 안에 두 사람의 수면, 걸음, 20초 실시간 심박과 동시 호흡을 담았습니다. 나의 링과 연인의 링을 순서대로 선택해 두 분만의 세트를 완성해 보세요.",
                  "Sculpted as a screenless 7.5mm flat brushed band that quietly links your sleep, daily stride, 20-second live pulse, and shared breath. Customize both rings step by step below."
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
                    children: T("2개 1세트 기본가 · 전용 충전 케이스 2개 포함 · 무료 배송", "2-Ring Set · 2 Charging Cases Included · Free Shipping")
                  })
                ]
              }),

              // Guided Step 1: Ring I (Yours)
              i.jsx(RingStepConfigurator, {
                slotIdx: 0,
                labelRoman: "RING I",
                titleKo: "나의 링 선택",
                titleEn: "Your Ring",
                ring: rings[0],
                onChange: (patch) => updateSlot(0, patch),
                onOpenGuide: openFitGuide
              }),

              // Guided Step 2: Ring II (Partner's)
              i.jsx(RingStepConfigurator, {
                slotIdx: 1,
                labelRoman: "RING II",
                titleKo: "연인의 링 선택",
                titleEn: "Partner's Ring",
                ring: rings[1],
                onChange: (patch) => updateSlot(1, patch),
                onOpenGuide: openFitGuide
              }),

              // Guided Step 3: Apple-Style Bespoke Configuration Summary Box & Actions
              i.jsxs("div", {
                className: "apple-summary-box",
                children: [
                  i.jsx("span", { className: "asb-step-num", children: "STEP 03 · YOUR COUPLE EDITION SUMMARY" }),
                  i.jsx("h3", { children: T("선택한 페어 구성 확인", "Your Bespoke Pair Summary") }),
                  i.jsxs("div", {
                    className: "asb-summary-rows",
                    children: [
                      i.jsxs("div", {
                        className: "asb-srow",
                        children: [
                          i.jsx("img", { src: rr(rings[0].color), alt: "" }),
                          i.jsxs("div", {
                            children: [
                              i.jsx("small", { children: T("RING I · 나의 링", "RING I · YOURS") }),
                              i.jsx("strong", { children: `${ee(rings[0].color)} · ${rings[0].kit ? T("무료 사이징 키트 먼저 수령", "Free Sizing Kit First") : rings[0].size ? rings[0].size + T("호", "") : T("호수 미선택", "Select size")}` })
                            ]
                          })
                        ]
                      }),
                      i.jsxs("div", {
                        className: "asb-srow",
                        children: [
                          i.jsx("img", { src: rr(rings[1].color), alt: "" }),
                          i.jsxs("div", {
                            children: [
                              i.jsx("small", { children: T("RING II · 연인의 링", "RING II · PARTNER") }),
                              i.jsx("strong", { children: `${ee(rings[1].color)} · ${rings[1].kit ? T("무료 사이징 키트 먼저 수령", "Free Sizing Kit First") : rings[1].size ? rings[1].size + T("호", "") : T("호수 미선택", "Select size")}` })
                            ]
                          })
                        ]
                      })
                    ]
                  }),

                  i.jsxs("div", {
                    className: "asb-logistics-note",
                    children: [
                      i.jsx("strong", {
                        children: anyKit
                          ? T("출고 안내 · 무료 사이징 키트 선발송", "Dispatch · Complimentary Sizing Kit Ships First")
                          : T("출고 안내 · 본품 페어 세트 즉시 준비", "Dispatch · Brand-New Couple Set Ships Directly")
                      }),
                      i.jsx("p", {
                        children: anyKit
                          ? T(
                              "결제 완료 후 6–13호 측정 키트가 자택으로 먼저 발송됩니다. 두 분이 직접 착용해 보신 뒤 마이페이지에서 호수를 확정하시면 새 본품 2개와 전용 충전 케이스 2세트가 무료 발송됩니다.",
                              "Your 6–13 sizer kit dispatches first at no cost. Once both sizes are confirmed in My Page, your brand-new rings and two charging cases ship immediately."
                            )
                          : T(
                              "선택하신 마감과 호수에 맞추어 SAI Ring 본품 2개와 호수별 전용 충전 케이스 2세트, USB-C 케이블 2개가 2인 전용 기프트 패키지에 담겨 무료 발송됩니다.",
                              "2 SAI Rings, 2 size-matched charging cases, and 2 USB-C cables ship free in our pair presentation box."
                            )
                      })
                    ]
                  }),

                  showError &&
                    i.jsx("p", {
                      className: "selection-error",
                      role: "alert",
                      children: T(
                        "나의 링(RING I)과 연인의 링(RING II)의 호수 또는 무료 사이징 키트를 모두 선택해 주세요.",
                        "Please select a ring size or the Free Sizing Kit for both Ring I and Ring II."
                      )
                    }),

                  i.jsxs("div", {
                    className: "atelier-actions",
                    children: [
                      i.jsxs("button", {
                        type: "button",
                        className: "maison-btn primary full",
                        onClick: () => handleAction(false),
                        children: [T("쇼핑백에 담기", "Add to Bag"), " — ", TtKo(setPrice)]
                      }),
                      i.jsx("button", {
                        type: "button",
                        className: "maison-btn ghost-ink full",
                        onClick: () => handleAction(true),
                        children: T("바로 주문서 작성하기", "Proceed Directly to Checkout")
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
      // Block 2: Design & Flat Craftsmanship (`#pdp-design` — Why Flat & 2.5mm Slim)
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
                  i.jsx("span", { className: "maison-eyebrow bronze", children: "01 · FLAT ARCHITECTURAL CRAFT" }),
                  i.jsxs("h2", {
                    className: "maison-h2",
                    children: [
                      T("기교 없이 평평하게 뻗은", "A crisp 7.5mm flat band"),
                      i.jsx("br", {}),
                      T("7.5mm 플랫 밴드와 2.6g의 편안함.", "that disappears on the hand.")
                    ]
                  })
                ]
              }),
              i.jsx("p", {
                className: "maison-lead",
                children: T(
                  "불필요한 굴곡이나 과장된 테두리 없이, 파인 주얼리의 정통 웨딩 밴드처럼 매끄럽고 평평한 플랫(Flat) 외장 위에 미세 헤어라인 브러시드 결만을 입혔습니다. 인접한 손가락에 걸리지 않는 2.5mm 슬림 두께로 낮의 업무부터 깊은 잠까지 착용을 잊게 합니다.",
                  "Free of recessed grooves or bulky ridges, SAI Ring pairs a straight, flat circumferential hairline-brushed exterior with an ultra-low 2.5mm profile engineered for 24/7 comfort."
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
                      alt: T("자연광 아래 손가락에 매끄럽게 밀착된 2.5mm 플랫 브러시드 로즈골드 SAI Ring", "2.5mm slim flat-surface Brushed Rose Gold SAI Ring worn naturally on the hand"),
                      loading: "lazy"
                    })
                  }),
                  i.jsxs("figcaption", {
                    children: [
                      i.jsx("span", { children: "2.5 MM ULTRA-SLIM WALL · 2.6 G" }),
                      i.jsx("strong", { children: T("옆 손가락에 닿아도 이물감 없는 2.5mm 저중심 비례", "2.5mm Low-Profile Ergonomics") }),
                      i.jsx("p", {
                        children: T(
                          "키보드 타이핑이나 손을 맞잡는 순간에도 옆 손가락이 벌어지지 않도록 두께를 2.5mm로 정밀 억제하고 모서리에 마이크로 베벨 마감을 더했습니다.",
                          "Micro-bevelled edges and a 2.5mm thin wall prevent finger splay while typing, holding hands, or sleeping."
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
                      alt: T("라임스톤 위에 놓인 플랫 표면의 브러시드 로즈골드, 새틴 실버, 샴페인 골드 SAI Ring", "Three flat-surface brushed metal finishes of SAI Ring on honed limestone"),
                      loading: "lazy"
                    })
                  }),
                  i.jsxs("figcaption", {
                    children: [
                      i.jsx("span", { children: "THREE HAIRLINE FINISHES" }),
                      i.jsx("strong", { children: T("각자의 피부 톤에 스미는 세 가지 플랫 헤어라인 마감", "Three Finishes Tailored to Each Skin Tone") }),
                      i.jsx("p", {
                        children: T(
                          "차가운 거울 광택 대신 빛을 은은하게 머금는 원주 방향 브러시드 마감으로, 각자의 피부 톤과 취향에 맞추어 로즈골드 · 실버 · 골드를 독립 선택할 수 있습니다.",
                          "Circumferential satin brushing softens glare and lets each partner choose Rose Gold, Silver, or Gold independently."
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
              ["7.5 mm", T("직선형 플랫 밴드 폭", "Flat Band Width")],
              ["2.5 mm", T("초슬림 프로파일 두께", "Slim Wall Profile")],
              ["2.6 – 3.2 g", T("동전 반 개보다 가벼운 무게", "Featherlight Balance")],
              ["0 Screen", T("대화를 방해하지 않는 무화면 설계", "Zero Outward Display")]
            ].map(([val, lbl]) =>
              i.jsxs("div", { className: "mmr-cell", children: [i.jsx("strong", { children: val }), i.jsx("span", { children: lbl })] }, val)
            )
          })
        ]
      }),

      // ======================================================================
      // Block 3: Connected Couple Experience (`#pdp-experience` — Informative Context!)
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
                    i.jsx("span", { className: "maison-eyebrow bronze", children: "02 · HOW TWO LIVES CONNECT" }),
                    i.jsxs("h2", {
                      className: "maison-h2",
                      children: [
                        T("떨어진 평일부터 마주 걷는 주말까지,", "From weekdays apart"),
                        i.jsx("br", {}),
                        T("반지가 건네는 네 가지 다정한 맥락.", "to weekend walks together.")
                      ]
                    })
                  ]
                }),
                i.jsx("p", {
                  className: "maison-lead",
                  children: T(
                    "혼자만의 숫자를 평가하는 1인용 헬스 트래커와 다릅니다. SAI Ring은 각자의 공간에서 지내는 시간에는 부담 없는 기척을, 함께 만난 날에는 오래 꺼내볼 기억을 남깁니다.",
                    "Unlike solo fitness trackers built around grades and streaks, SAI translates biometric rhythm into quiet mutual care."
                  )
                })
              ]
            }),

            i.jsx("div", {
              className: "pdp-journey-grid",
              children: [
                [
                  "07:20 · MORNING APART",
                  T("따로 잠든 밤 너머, 먼저 헤아리는 아침", "Morning Care Without Asking"),
                  T("각자의 집에서 눈을 떴을 때 간밤에 연인이 얼마나 깊이 잠들었는지 조용히 확인합니다. 잠을 설친 날에는 재촉 대신 다정한 안부 한마디로 하루를 열 수 있습니다.", "See how peacefully your partner slept in their own apartment, turning raw rest data into thoughtful morning kindness."),
                  T("우리 홈 · 수면 & 아침 리듬", "Us Home · Morning Rest")
                ],
                [
                  "18:40 · ON THE WAY HOME",
                  T("긴 문장 대신 건네는 20초 실시간 심박", "20 Seconds of Your Real Pulse"),
                  T("퇴근길 노을이 예뻐 문득 생각날 때, 답장 부담을 주는 긴 메시지 대신 눈앞의 라이브 풍경과 한 줄 메모에 지금 뛰는 20초 심박 파형을 실어 보냅니다.", "Pair a fleeting sunset view and short note with 20 live seconds of your actual heartbeat waveform."),
                  T("이 순간 보내기 · 실시간 파형", "Send Moment · Live Pulse")
                ],
                [
                  "15:00 · WEEKEND RENDEZVOUS",
                  T("나란히 걸은 산책길과 두근거림의 기록", "Shared Walks & Dual-Pulse Keepsakes"),
                  T("오랜만에 만나 발맞추어 걷기 시작하면 함께 보낸 시간과 산책 경로, 걸음 수, 두 사람의 평균 심박이 한 장의 에디토리얼 카드로 공유 달력에 저장됩니다.", "When you meet for a walk or date, preserve your route, steps, and paired BPM as a keepsake card on your calendar."),
                  T("함께 데이트하기 · 달력 아카이브", "Date Together · Shared Calendar")
                ],
                [
                  "23:10 · WINDING DOWN APART",
                  T("말이 어려운 밤, 60초간 맞추는 같은 숨", "Synchronized 4s–6s Evening Breath"),
                  T("각자의 방으로 돌아온 늦은 밤이나 하루의 피로가 깊을 때, 서로의 실시간 심박이 잔잔해지는 흐름을 바라보며 들숨 4초·날숨 6초 호흡으로 긴장을 내려놓습니다.", "Settle an exhausting day from separate rooms by breathing in a 4s-inhale, 6s-exhale cadence as both live pulse curves calm."),
                  T("함께 호흡하기 · 실시간 공조", "Breathe Together · Live Sync")
                ]
              ].map(([timeCode, title, desc, pill]) =>
                i.jsxs(
                  "article",
                  {
                    className: "pjg-card",
                    children: [
                      i.jsx("span", { className: "pjg-time", children: timeCode }),
                      i.jsx("h3", { children: title }),
                      i.jsx("p", { children: desc }),
                      i.jsx("em", { className: "pjg-pill", children: pill })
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
      // Block 4: Inner Bio-Optics & 7-Day Power (`#pdp-sensors`)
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
                    i.jsx("span", { className: "maison-eyebrow bronze", children: "03 · INNER BIO-OPTICS & ENDURANCE" }),
                    i.jsxs("h2", {
                      className: "maison-h2 light-ink",
                      children: [
                        T("손목보다 정교한 손가락 안쪽에서,", "Precision palmar bio-optics,"),
                        i.jsx("br", {}),
                        T("일주일간 끊김 없이 읽는 생체 리듬.", "up to seven days on a charge.")
                      ]
                    })
                  ]
                }),
                i.jsx("p", {
                  className: "maison-lead light-muted",
                  children: T(
                    "외면에는 그 어떤 화면이나 불빛도 드러내지 않고, 세동맥 혈류가 얕고 풍부하게 흐르는 손가락 안쪽 면에 광학 심박·혈중산소(PPG)와 3축 모션 센서를 정교하게 수납했습니다.",
                    "With zero outward screens or distracting lights, optical PPG pulse, SpO2, and 3-axis motion sensors read directly from the artery-rich palmar side of your finger."
                  )
                })
              ]
            }),

            i.jsx("div", {
              className: "horology-cad-stage",
              children: i.jsx("img", {
                src: `${Fe}maison-cad-inner-obsidian.webp?v=${ASSET_VER}`,
                alt: T("플랫 브러시드 외장과 스모크 블랙 내측 광학 센서 윈도우를 갖춘 SAI Ring 매크로", "Macro view of flat-brushed SAI Rings revealing smoked-black inner optical PPG sensors"),
                loading: "lazy"
              })
            }),

            i.jsx("div", {
              className: "horology-spec-strip",
              children: [
                [
                  "PPG · HRV",
                  T("실시간 심박 및 심박변이도", "Live Pulse & HRV"),
                  T("손가락 바닥면 혈류에서 20초 실시간 맥박 파형과 안정시 심박·자율신경 회복 추이(HRV)를 정밀 측정합니다.", "Captures 20s live pulse waveforms, resting BPM, and beat-to-beat HRV recovery from palmar arteries.")
                ],
                [
                  "SpO2 · SLEEP",
                  T("수면 단계 및 혈중산소 포화도", "Sleep Stages & Blood Oxygen"),
                  T("3축 미세 움직임과 야간 광학 혈중산소(SpO2) 흐름을 결합해 깊은 잠·렘수면·기상 리듬을 조용히 기록합니다.", "Combines 3-axis micro-motion with overnight optical SpO2 sensing to map sleep depth and rest.")
                ],
                [
                  "7 DAYS · 5 ATM",
                  T("최대 7일 배터리와 일상 방수", "Up to 7-Day Power & 5 ATM"),
                  T("약 1시간 충전으로 일주일간 지속되며, 세안·샤워·수영까지 벗을 필요 없는 5 ATM 방수를 지원합니다.", "Runs up to a full week on a ~1-hour charge with 5 ATM water resistance for showers and swims.")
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
      // Block 5: Privacy by Choice & Honest Data (`#pdp-privacy`)
      // ======================================================================
      i.jsxs("section", {
        id: "pdp-privacy",
        className: "maison-section ecru-surface",
        children: [
          i.jsxs("div", {
            className: "pdp-privacy-banner",
            children: [
              i.jsxs("div", {
                className: "ppb-left",
                children: [
                  i.jsx("span", { className: "maison-eyebrow bronze", children: "04 · PRIVACY BY CHOICE & DATA INTEGRITY" }),
                  i.jsxs("h2", {
                    className: "maison-h2",
                    children: [
                      T("모든 기록의 공개가 아닌,", "Designed for tenderness,"),
                      i.jsx("br", {}),
                      T("내가 건네고 싶은 만큼의 연결.", "never surveillance.")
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
                      i.jsx("strong", { children: T("항목별 독립 공유 스위치", "Independent Metric Toggles") }),
                      i.jsx("p", { children: T("수면, 걸음, 심박 중 내가 직접 켠 항목만 연인의 ‘우리 홈’에 표시되며 언제든 개별 변경이 가능합니다.", "Enable or disable sleep, steps, and heart rate independently at any time in your settings.") })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "ppb-item",
                    children: [
                      i.jsx("strong", { children: T("언제든 가능한 잠시 쉬어가기", "Effortless Pause Anytime") }),
                      i.jsx("p", { children: T("혼자만의 고요한 시간이 필요한 날에는 연결을 끊지 않고도 공유만 부드럽게 일시 정지할 수 있습니다.", "Take quiet personal space whenever needed without unpairing your couple account.") })
                    ]
                  }),
                  i.jsxs("div", {
                    className: "ppb-item",
                    children: [
                      i.jsx("strong", { children: T("가짜 선을 그리지 않는 정직한 기록", "Non-Interpolated Honest Charts") }),
                      i.jsx("p", { children: T("반지를 빼둔 시간대는 임의의 추정선으로 메우지 않고 깨끗한 여백으로 남겨 실제 측정된 데이터만 정직하게 요약합니다.", "Unworn hours are never filled with artificial lines or zero-skewed averages.") })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      }),

      // ======================================================================
      // Block 6: Friendly Step-by-Step Sizing & Fit Guide (`#pdp-sizing`)
      // ======================================================================
      i.jsx("section", {
        id: "pdp-sizing",
        className: "maison-alabaster-band",
        children: i.jsxs("div", {
          className: "maison-section",
          children: [
            i.jsxs("div", {
              className: "maison-section-head split-head",
              children: [
                i.jsxs("div", {
                  children: [
                    i.jsx("span", { className: "maison-eyebrow bronze", children: "05 · COMPLIMENTARY SIZING & FIT GUIDE" }),
                    i.jsxs("h2", {
                      className: "maison-h2",
                      children: [
                        T("호수를 몰라도 실패 없는,", "Zero-guesswork home sizing,"),
                        i.jsx("br", {}),
                        T("프라이빗 사이징 3단계 여정.", "tailored across 24 hours.")
                      ]
                    })
                  ]
                }),
                i.jsx("p", {
                  className: "maison-lead",
                  children: T(
                    "사람의 손가락 둘레는 아침 기상 직후와 저녁, 계절에 따라 미세하게 달라집니다. 주얼리 매장에서 30초 껴보는 것보다 집에서 하루 동안 직접 생활해 보는 것이 가장 정확합니다.",
                    "Finger volume shifts subtly between morning and night. Wearing our complimentary sizer kit through a full day at home ensures your truest fit."
                  )
                })
              ]
            }),

            i.jsx("div", {
              className: "maison-roman-steps",
              children: [
                [
                  "I",
                  T("마감 선택 후 ‘무료 사이징 키트’로 주문", "Order with Finishes & Free Sizing Kit"),
                  T("상단 스튜디오에서 두 링의 메탈 색상만 먼저 고른 뒤 ‘무료 사이징 키트 먼저 받기’로 주문을 완료합니다. 서프라이즈 선물로도 손색없습니다.", "Pick your finishes today and select 'Receive Free Sizing Kit First' — ideal for surprise gifts.")
                ],
                [
                  "II",
                  T("자택에서 6–13호 하루 동안 직접 착용", "Test Sizes 6–13 Through Day & Sleep"),
                  T("먼저 도착한 측정 키트를 검지·중지·약지에 끼워보며 세안과 수면 중에도 헛돌거나 조이지 않는 가장 편안한 호수를 찾습니다.", "Wear the sizers on your index, middle, or ring finger overnight to find effortless, non-spinning contact.")
                ],
                [
                  "III",
                  T("마이페이지 호수 확정 즉시 새 본품 발송", "Confirm Online for Immediate Dispatch"),
                  T("웹사이트 ‘주문조회(마이페이지)’에서 두 사람의 최종 호수를 클릭해 확정하면, 검수를 마친 새 본품 페어 세트가 즉시 출고됩니다.", "Select both final sizes in My Page and your brand-new Couple Edition ships right away.")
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
            }),

            i.jsxs("div", {
              className: "maison-box-ledger",
              children: [
                i.jsx("span", { className: "mbl-title", children: T("IN THE PRESENTATION BOX · 2인 커플 세트 기본 동봉 구성품", "IN THE PRESENTATION BOX · INCLUDED WITH EVERY COUPLE SET") }),
                i.jsx("div", {
                  className: "mbl-items",
                  children: [
                    ["01", T("SAI Ring 본품 × 2 (각자 선택한 마감·호수)", "SAI Ring × 2 (Custom Finish & Size)")],
                    ["02", T("호수별 전용 충전 케이스 × 2", "Size-Matched Charging Case × 2")],
                    ["03", T("전용 USB-C 충전 케이블 × 2", "USB-C Charging Cable × 2")],
                    ["04", T("웰컴 페어링 & 케어 가이드 북릿", "Welcome Pairing & Care Dossier")]
                  ].map(([idxStr, labelTxt]) =>
                    i.jsxs("div", { className: "mbl-cell", children: [i.jsx("em", { children: idxStr }), i.jsx("span", { children: labelTxt })] }, idxStr)
                  )
                })
              ]
            })
          ]
        })
      }),

      // ======================================================================
      // Block 7: Technical Specifications & Client Care FAQ (`#pdp-specs`)
      // ======================================================================
      i.jsxs("section", {
        id: "pdp-specs",
        className: "maison-section ecru-surface dossier-section",
        children: [
          i.jsxs("div", {
            className: "maison-section-head split-head",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("span", { className: "maison-eyebrow bronze", children: "06 · TECHNICAL SPECIFICATIONS" }),
                  i.jsx("h2", { className: "maison-h2", children: T("상세 제원", "Specifications") })
                ]
              }),
              i.jsx("p", {
                className: "maison-lead",
                children: T(
                  "실제 하드웨어에 탑재된 검증된 사양만을 투명하고 정확하게 안내합니다.",
                  "Clear, transparent hardware specifications engineered for everyday reliability."
                )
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
      }),

      i.jsx(Th, {}),

      i.jsx("div", {
        className: "atelier-closing-bar",
        children: i.jsxs("div", {
          className: "acb-inner",
          children: [
            i.jsxs("div", {
              children: [
                i.jsx("strong", { children: "SAI Ring — The Couple Edition" }),
                i.jsx("span", { children: `${formatRingOpt(rings[0])}  +  ${formatRingOpt(rings[1])} · ${TtKo(setPrice)}` })
              ]
            }),
            i.jsxs("button", {
              type: "button",
              className: "maison-btn primary",
              onClick: () => scrollToId("shop-configurator"),
              children: [T("상단 스튜디오에서 구성 완료하기", "Finish Configuring Above"), " ↑"]
            })
          ]
        })
      })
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
                  i.jsxs("div", { className: "amount-row", children: [i.jsx("span", { children: T("발송 비용", "Shipping") }), i.jsx("span", { children: T("무료 발송", "Complimentary") })] }),
                  i.jsxs("div", { className: "total", children: [i.jsx("span", { children: T("결제 예정 금액", "Total") }), i.jsx("strong", { children: TtKo(totals.subtotal) })] }),
                  i.jsxs("a", {
                    href: "#/checkout",
                    className: "maison-btn primary full cart-checkout-btn",
                    onClick: onClose,
                    children: [T("주문서 작성하기", "Proceed to Checkout"), " →"]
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
              i.jsx("p", { className: "muted", children: T("두 사람을 위한 SAI Ring 페어 에디션을 비스포크 구성해 보세요.", "Configure your bespoke 2-Ring Couple Edition.") }),
              i.jsx("a", { href: "#/shop", className: "maison-btn primary", onClick: onClose, children: T("비스포크 아틀리에 이동", "Visit Bespoke Atelier") })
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
          i.jsx("p", { children: T("두 사람을 위한 SAI Ring 페어 에디션을 먼저 구성해 주세요.", "Configure your 2-Ring Couple Edition first.") }),
          i.jsxs("div", {
            className: "checkout-empty-actions",
            children: [
              i.jsx("a", { href: "#/shop", className: "maison-btn primary", children: T("비스포크 아틀리에로 이동", "Configure Pair") }),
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
          i.jsxs("a", { href: "#/shop", className: "maison-link", children: [i.jsx(On, { size: 15 }), T("비스포크 아틀리에로 돌아가기", "Back to Atelier")] }),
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
                      i.jsx("h2", { children: T("II. 수령 주소지", "II. Delivery Address") }),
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
                      i.jsx("span", { children: T("전달 요청사항", "Delivery Note") }),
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
                      i.jsx("span", { children: T("SAI Ring 페어 에디션 구성 확인 및 결제 진행에 동의합니다.", "I confirm the Couple Edition configuration and payment.") })
                    ]
                  })
                ]
              })
            ]
          }),
          i.jsxs("aside", {
            className: "checkout-summary",
            children: [
              i.jsx("h2", { children: T("비스포크 주문 요약", "Order Summary") }),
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
                  i.jsxs("div", { className: "amount-row", children: [i.jsx("span", { children: T("발송 비용", "Delivery") }), i.jsx("span", { children: T("무료 발송", "Complimentary") })] }),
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
            i.jsx("h3", { children: T("수령지 검색", "Search Address") }),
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
                  ? T(`${user.name}님 · 발송 현황 조회 및 프라이빗 사이징 키트 호수 확정`, `${user.name} · Delivery status & ring size confirmation`)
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
            i.jsx("a", { href: "#/shop", className: "maison-link", children: T("아틀리에 보기 →", "Atelier →") })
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
                      i.jsx("p", { children: T("SAI Ring 페어 에디션을 구성하고 이곳에서 발송 및 호수 확정을 관리하세요.", "Configure your 2-Ring Couple Edition to manage delivery and sizing here.") }),
                      i.jsx("a", { href: "#/shop", className: "maison-btn primary", children: T("비스포크 아틀리에로 이동", "Visit Bespoke Atelier") })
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
                                                : T("프라이빗 사이징 키트 · 아래에서 최종 호수를 확정해 주세요", "Select final ring size below")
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
                                    i.jsx("span", { className: "mini-label", children: T("수령지", "DELIVERY") }),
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
                        i.jsx("h2", { children: T("회원 및 기본 수령지 정보", "Client Profile") }),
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
        label: T("수령지 변경", "Edit Address"),
        children:
          editingShippingOrder &&
          i.jsxs("div", {
            className: "edit-shipping-modal",
            children: [
              i.jsx("span", { className: "maison-eyebrow bronze", children: "DELIVERY UPDATE" }),
              i.jsx("h3", { children: T("수령지 변경", "Update Address") }),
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
// THE SAI JOURNAL (`#/journal` & `#/journal/:slug`) — 20 Research-Backed Essays
// ============================================================================
function getCatLabel(catKey) {
  const found = JOURNAL_CATEGORIES.find((c) => c.key === catKey);
  return found ? T(found.ko, found.en) : catKey;
}

function JournalPage({ slug }) {
  const [cat, setCat] = s.useState("all");

  // Single Article Reader View (`#/journal/:slug`)
  if (slug) {
    const idx = JOURNAL_ARTICLES.findIndex((a) => a.slug === slug);
    const art = idx >= 0 ? JOURNAL_ARTICLES[idx] : JOURNAL_ARTICLES[0];
    const prevArt = JOURNAL_ARTICLES[(idx - 1 + JOURNAL_ARTICLES.length) % JOURNAL_ARTICLES.length];
    const nextArt = JOURNAL_ARTICLES[(idx + 1) % JOURNAL_ARTICLES.length];
    const paragraphs = T0 === "en" ? art.bodyEn : art.bodyKo;

    return i.jsxs("article", {
      className: "journal-reader-page",
      children: [
        i.jsxs("div", {
          className: "jr-topbar",
          children: [
            i.jsxs("a", {
              href: "#/journal",
              className: "maison-link",
              children: ["← ", T("저널 아카이브 전체 보기 (20)", "Back to All 20 Essays")]
            }),
            i.jsxs("span", {
              className: "jr-meta-code",
              children: ["ESSAY NO. ", art.num, " · ", getCatLabel(art.category)]
            })
          ]
        }),

        i.jsxs("header", {
          className: "jr-header",
          children: [
            i.jsxs("span", {
              className: "maison-eyebrow bronze",
              children: ["ESSAY ", art.num, " · ", getCatLabel(art.category), " · ", art.readMin, T("분 읽기", " MIN READ")]
            }),
            i.jsx("h1", { className: "jr-title", children: T(art.titleKo, art.titleEn) }),
            i.jsx("p", { className: "jr-deck", children: T(art.deckKo, art.deckEn) }),
            i.jsx("span", { className: "jr-date", children: art.date + " · MAISON SAI RESEARCH ARCHIVE" })
          ]
        }),

        i.jsx("figure", {
          className: "jr-hero-plate",
          children: i.jsx("img", {
            src: `${Fe}${art.img}?v=${ASSET_VER}`,
            alt: T(art.titleKo, art.titleEn)
          })
        }),

        i.jsxs("div", {
          className: "jr-body-wrap",
          children: [
            i.jsxs("aside", {
              className: "jr-research-box",
              children: [
                i.jsx("span", { className: "jrb-label", children: "RESEARCH & DESIGN REFERENCE" }),
                i.jsx("p", { children: T(art.citeKo, art.citeEn) })
              ]
            }),

            i.jsx("div", {
              className: "jr-prose",
              children: paragraphs.map((para, pIdx) =>
                i.jsxs(
                  i.Fragment,
                  {
                    children: [
                      i.jsx("p", { children: para }),
                      pIdx === 0 &&
                        i.jsx("blockquote", {
                          className: "jr-pullquote",
                          children: T(art.quoteKo, art.quoteEn)
                        })
                    ]
                  },
                  pIdx
                )
              )
            }),

            i.jsxs("section", {
              className: "jr-sai-bridge",
              children: [
                i.jsx("span", { className: "maison-eyebrow bronze", children: art.saiTag }),
                i.jsx("h2", { children: T(art.saiTitleKo, art.saiTitleEn) }),
                i.jsx("p", { children: T(art.saiDescKo, art.saiDescEn) }),
                i.jsxs("div", {
                  className: "jrsb-links",
                  children: [
                    i.jsxs("a", {
                      href: "#/shop",
                      className: "maison-underline-cta ink",
                      children: [T("제품 상세 & 페어 구성 살펴보기", "Explore SAI Ring & Configure Pair"), i.jsx("span", { children: "→" })]
                    }),
                    i.jsx("a", {
                      href: "#/journal",
                      className: "maison-link",
                      children: T("다른 리서치 에세이 보기", "Browse More Essays")
                    })
                  ]
                })
              ]
            })
          ]
        }),

        i.jsxs("nav", {
          className: "jr-nextprev",
          "aria-label": T("이전 및 다음 에세이", "Previous and next essay"),
          children: [
            i.jsxs("a", {
              href: `#/journal/${prevArt.slug}`,
              className: "jr-np-card",
              children: [
                i.jsxs("span", { children: ["← ESSAY NO. ", prevArt.num] }),
                i.jsx("strong", { children: T(prevArt.titleKo, prevArt.titleEn) })
              ]
            }),
            i.jsxs("a", {
              href: `#/journal/${nextArt.slug}`,
              className: "jr-np-card align-right",
              children: [
                i.jsxs("span", { children: ["ESSAY NO. ", nextArt.num, " →"] }),
                i.jsx("strong", { children: T(nextArt.titleKo, nextArt.titleEn) })
              ]
            })
          ]
        })
      ]
    });
  }

  // Full 20-Article Archive View (`#/journal`)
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
            i.jsx("span", { className: "maison-eyebrow bronze", children: "THE SAI JOURNAL · RESEARCH & STORIES" }),
            i.jsxs("h1", {
              className: "journal-h1",
              children: [
                T("두 사람 사이의 리듬과", "Essays on shared rhythm,"),
                i.jsx("br", {}),
                T("조용한 기술에 관한 기록.", "intimacy, and quiet craft.")
              ]
            }),
            i.jsx("p", {
              className: "maison-lead",
              children: T(
                "실제 연인들을 대상으로 이루어진 관계 심리학·자율신경 생리학·수면 과학 리서치에서 출발해, SAI가 어떻게 화면 없는 플랫 커플링과 네 가지 연결 기능을 설계했는지 20편의 에세이로 전합니다.",
                "Twenty editorial essays exploring how empirical research on romantic psychophysiology, sleep empathy, and non-verbal intimacy shaped SAI Ring and SAI App."
              )
            }),

            // Category Filter Bar
            i.jsx("div", {
              className: "journal-filter-bar",
              role: "tablist",
              "aria-label": T("저널 주제별 보기", "Filter journal by theme"),
              children: JOURNAL_CATEGORIES.map((c) => {
                const count = c.key === "all" ? JOURNAL_ARTICLES.length : JOURNAL_ARTICLES.filter((a) => a.category === c.key).length;
                const active = cat === c.key;
                return i.jsxs(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": active,
                    className: "jfb-tab" + (active ? " active" : ""),
                    onClick: () => setCat(c.key),
                    children: [T(c.ko, c.en), i.jsxs("em", { children: [" (", count, ")"] })]
                  },
                  c.key
                );
              })
            })
          ]
        })
      }),

      // Featured Lead Essay (`No. 01`)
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
                      children: ["FEATURED ESSAY · NO. ", leadEssay.num, " · ", getCatLabel(leadEssay.category)]
                    }),
                    i.jsx("h2", { children: T(leadEssay.titleKo, leadEssay.titleEn) }),
                    i.jsx("p", { className: "jlc-deck", children: T(leadEssay.deckKo, leadEssay.deckEn) }),
                    i.jsx("blockquote", { className: "jlc-quote", children: "“" + T(leadEssay.quoteKo, leadEssay.quoteEn) + "”" }),
                    i.jsxs("span", {
                      className: "maison-underline-cta ink",
                      children: [T("에세이 전문 읽기", "Read Full Essay"), " · ", leadEssay.readMin, T("분", " min"), i.jsx("span", { children: "→" })]
                    })
                  ]
                })
              ]
            })
          })
        }),

      // Archive Grid (`19` or filtered essays)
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
                    i.jsx("p", { children: T(art.deckKo, art.deckEn) }),
                    i.jsx("small", { className: "jag-feature-tag", children: art.saiTag })
                  ]
                })
              },
              art.slug
            )
          )
        })
      }),

      // Closing Invitation to Bespoke Studio
      i.jsx("section", {
        className: "maison-obsidian-band",
        children: i.jsxs("div", {
          className: "maison-section centered-head journal-cta-band",
          children: [
            i.jsx("span", { className: "maison-eyebrow bronze", children: "FROM RESEARCH TO OBJECT" }),
            i.jsxs("h2", {
              className: "maison-h2 light-ink",
              children: [
                T("20편의 질문 끝에 완성한", "Twenty questions answered in"),
                i.jsx("br", {}),
                T("단 하나의 커플 오브제.", "one quiet object for two.")
              ]
            }),
            i.jsxs("a", {
              href: "#/shop",
              className: "maison-btn light-outline",
              children: [T("제품 상세 및 페어 구성하기", "Explore SAI Ring & Configure"), " →"]
            })
          ]
        })
      })
    ]
  });
}

// ============================================================================
// Main Digital Flagship (`Hh` — `#/`) — 6-Act Enriched High-Jewelry Experience
// ============================================================================
function Hh({ onNavigateSection }) {
  const featuredJournals = [JOURNAL_ARTICLES[0], JOURNAL_ARTICLES[1], JOURNAL_ARTICLES[3]];

  return i.jsxs(i.Fragment, {
    children: [
      // Act I · Ultra-HD 3000px Film-Grain Campaign Hero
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
                  "은은한 필름 그레인과 노을빛 아래 슬림 플랫 브러시드 로즈골드와 새틴 실버 SAI Ring을 착용한 두 사람의 손",
                  "High-resolution film portrait of a couple wearing slim flat-brushed Rose Gold and Satin Silver SAI Rings"
                ),
                fetchPriority: "high"
              })
            ]
          }),
          i.jsx("div", { className: "maison-hero-scrim", "aria-hidden": "true" }),
          i.jsxs("div", {
            className: "maison-hero-content",
            children: [
              i.jsx("span", { className: "maison-eyebrow hero-eyebrow", children: "THE COUPLE EDITION · SCREENLESS FINE WEARABLE" }),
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
                  "화면도 알림 소음도 없이, 두 사람의 수면과 걸음, 실시간 심박과 호흡을 조용히 이어주는 2.6g 플랫 브러시드 커플링.",
                  "A screenless 2.6g flat-brushed couple ring that quietly links your rest, stride, live pulse, and breath."
                )
              }),
              i.jsxs("div", {
                className: "maison-hero-links",
                children: [
                  i.jsxs("a", {
                    className: "maison-underline-cta light",
                    href: "#/shop",
                    children: [T("제품 상세 및 페어 구성하기", "Explore & Configure the Pair"), i.jsx("span", { "aria-hidden": "true", children: "→" })]
                  }),
                  i.jsx("button", {
                    type: "button",
                    className: "maison-quiet-scroll",
                    onClick: () => onNavigateSection("the-object"),
                    children: T("오브제 철학 살펴보기", "Discover the Object")
                  })
                ]
              })
            ]
          })
        ]
      }),

      // Act II · The Screenless Flat Object (`#the-object`)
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
                    i.jsx("span", { className: "maison-eyebrow bronze", children: "I · THE SCREENLESS FLAT OBJECT" }),
                    i.jsxs("h2", {
                      className: "maison-h2 light-ink",
                      children: [
                        T("화면도, 불빛도 비워낸", "Zero screens. Zero glare."),
                        i.jsx("br", {}),
                        T("단정한 7.5mm 플랫 조형.", "Pure 7.5mm flat craft.")
                      ]
                    })
                  ]
                }),
                i.jsx("p", {
                  className: "maison-lead light-muted",
                  children: T(
                    "마주 앉은 저녁 식탁의 시선을 빼앗는 디스플레이도, 대화를 끊는 알림 불빛도 두지 않았습니다. 평평하고 곧게 뻗은 7.5mm 플랫 브러시드 실루엣 안쪽에 두 사람의 생체 리듬을 읽는 정밀 광학 센서를 보이지 않게 수납했습니다.",
                    "No glowing wrist screens to interrupt dinner, no buzzing alerts. Inside a crisp, flat 7.5mm hairline-brushed band sits an invisible palmar bio-optical suite."
                  )
                })
              ]
            }),

            i.jsx("div", {
              className: "object-cad-monolith",
              children: i.jsx("img", {
                src: `${Fe}maison-cad-trio-obsidian.webp?v=${ASSET_VER}`,
                alt: T("블랙 현무암 위에 놓인 플랫 표면의 새틴 실버, 브러시드 로즈골드, 샴페인 골드 SAI Ring", "Flat-surface Satin Silver, Brushed Rose Gold, and Champagne Gold SAI Rings on honed basalt"),
                loading: "lazy"
              })
            }),

            // 3 Signature Finishes Cutout Row on Obsidian Stage
            i.jsx("div", {
              className: "home-finish-trio",
              children: ir.map((c) =>
                i.jsxs(
                  "a",
                  {
                    href: "#/shop",
                    className: "hft-card",
                    children: [
                      i.jsx("img", { src: rr(c), alt: ee(c), loading: "lazy" }),
                      i.jsxs("div", {
                        children: [
                          i.jsx("strong", { children: ee(c) }),
                          i.jsx("p", { children: eeFinishNote(c) })
                        ]
                      })
                    ]
                  },
                  c
                )
              )
            }),

            i.jsx("div", {
              className: "object-pillars",
              children: [
                ["7.5 mm", T("기교 없는 직선형 플랫 브러시드 표면", "Straight flat hairline-brushed band")],
                ["2.5 mm", T("인접 손가락에 걸림 없는 초슬림 두께", "Ultra-slim low-profile comfort")],
                ["2.6 g", T("수면 중에도 착용을 잊는 초경량 밸런스", "Featherlight 24/7 balance")],
                ["5 ATM", T("일상 세안과 샤워, 수영까지 그대로 착용", "Water-resistant up to 50m")]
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

      // Act III · Apart & Together Editorial Lookbook + Daily Rhythm Ledger (`#story`)
      i.jsxs("section", {
        id: "story",
        className: "maison-section ecru-surface lookbook-section",
        children: [
          i.jsxs("div", {
            className: "maison-section-head split-head",
            children: [
              i.jsxs("div", {
                children: [
                  i.jsx("span", { className: "maison-eyebrow bronze", children: "II · APART & TOGETHER" }),
                  i.jsxs("h2", {
                    className: "maison-h2",
                    children: [
                      T("각자의 공간에서 여는 평일,", "Weekdays in our own spaces,"),
                      i.jsx("br", {}),
                      T("마주 걸으며 포개어지는 주말.", "weekends woven side by side.")
                    ]
                  })
                ]
              }),
              i.jsx("p", {
                className: "maison-lead",
                children: T(
                  "따로 잠들고 각자의 일터로 향하는 바쁜 평일에는 고요한 배려의 기척으로, 오랜만에 만나 산책하고 운동하는 날에는 함께 뛴 심박과 발걸음의 기록으로 두 사람의 시간을 잇습니다.",
                  "Across separate weekday mornings and evening rooms, to weekend walks and outdoor runs side by side — SAI bridges the space between two lives."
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
                      alt: T("아침 창가 리넨 위에 놓인 한 사람의 손과 슬림 플랫 로즈골드 SAI Ring", "Solo hand in morning window light wearing a slim flat Brushed Rose Gold SAI Ring"),
                      loading: "lazy"
                    })
                  }),
                  i.jsxs("figcaption", {
                    className: "lp-caption",
                    children: [
                      i.jsx("span", { className: "lp-roman", children: "CHAPTER I · 07:20 MORNING IN ONE'S OWN ROOM" }),
                      i.jsx("strong", { children: T("따로 잠든 밤 너머, 묻지 않아도 헤아리는 아침", "Morning empathy across separate rooms") }),
                      i.jsx("p", {
                        children: T(
                          "각자의 방에 아침 빛이 스밀 때, 간밤에 상대가 깊게 잠들었는지 혹은 뒤척였는지 조용히 전해져 하루의 첫 인사가 더 다정해집니다.",
                          "Quietly see how peacefully your partner rested in their own space, turning overnight sleep into morning consideration."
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
                      alt: T("새틴 실버와 브러시드 로즈골드 플랫 SAI Ring을 각각 착용하고 가볍게 포개어진 두 손", "Two hands wearing flat Satin Silver and Brushed Rose Gold SAI Rings"),
                      loading: "lazy"
                    })
                  }),
                  i.jsxs("figcaption", {
                    className: "lp-caption",
                    children: [
                      i.jsx("span", { className: "lp-roman", children: "CHAPTER II · 15:00 RENDEZVOUS & SHARED STRIDE" }),
                      i.jsx("strong", { children: T("오랜만에 맞춘 발걸음과 함께하는 데이트 · 운동", "Walks, dates, and outdoor runs together") }),
                      i.jsx("p", {
                        children: T(
                          "함께 걷는 오후의 산책과 나란히 달리는 러닝에서는 두 사람의 이동 경로와 심박 흐름이 한 장의 추억 카드로 달력에 남습니다.",
                          "On walk dates and runs together, your shared route, steps, and dual pulse become an enduring keepsake."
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
                  alt: T("저녁 창가 그림자 아래 플랫 새틴 실버 SAI Ring을 착용한 남성의 손 흑백 필름 화보", "Monochrome film study of a man's hand by an evening window wearing a flat Satin Silver SAI Ring"),
                  loading: "lazy"
                })
              }),
              i.jsxs("div", {
                className: "nocturne-editorial-note",
                children: [
                  i.jsx("span", { className: "lp-roman", children: "CHAPTER III · 23:10 QUIET EVENING APART" }),
                  i.jsxs("h3", {
                    children: [
                      T("헤어진 뒤,", "After parting ways,"),
                      i.jsx("br", {}),
                      T("각자의 방으로 돌아온 밤.", "calm in our own rooms.")
                    ]
                  }),
                  i.jsx("p", {
                    children: T(
                      "인사를 나누고 각자의 집으로 돌아온 늦은 저녁. 긴 문장 대신 20초의 실시간 심박 파형으로 온기를 전하고, 잠들기 전 멀리서도 들숨 4초·날숨 6초 같은 호흡으로 하루의 긴장을 내려놓습니다.",
                      "Back in separate apartments at night, send 20 seconds of live pulse or settle into one 4s–6s breath before sleep."
                    )
                  }),
                  i.jsxs("button", {
                    type: "button",
                    className: "maison-underline-cta ink",
                    onClick: () => onNavigateSection("features"),
                    children: [T("실제 앱 구동 모션 살펴보기", "Watch the Live App Flows"), i.jsx("span", { "aria-hidden": "true", children: "↓" })]
                  })
                ]
              })
            ]
          })
        ]
      }),

      // Act IV · Quiet Intelligence (`#features` — 60fps v18 Native App Motion Stage)
      i.jsx("section", {
        id: "features",
        className: "maison-obsidian-band app-theater-band",
        children: i.jsxs("div", {
          className: "maison-section",
          children: [
            i.jsx(AppFeatureCards, {}),
            i.jsx("div", {
              className: "app-principles-strip",
              children: [
                [
                  T("선택적 항목 공유 원칙", "Privacy by Choice"),
                  T("수면 · 걸음 · 심박 중 내가 직접 켠 기록만 연인에게 열리며 언제든 개별 제어가 가능합니다.", "Only metrics you explicitly toggle on are visible to your partner.")
                ],
                [
                  T("가짜 보간 없는 정직한 차트", "Honest Biometric Charts"),
                  T("반지를 잠시 빼둔 시간대는 임의의 선으로 메우지 않고 깨끗한 여백으로 남겨 신뢰를 지킵니다.", "Unworn intervals remain cleanly open without fabricated lines.")
                ],
                [
                  T("iOS · Android 교차 호환", "Cross-Platform Pairing"),
                  T("서로 다른 스마트폰 OS를 사용하는 커플도 모든 실시간 심박·호흡·달력 기능을 함께 누립니다.", "Seamless couple sync across both iPhone and Android.")
                ]
              ].map(([pt, pd]) =>
                i.jsxs("div", { className: "aps-col", children: [i.jsx("strong", { children: pt }), i.jsx("p", { children: pd })] }, pt)
              )
            })
          ]
        })
      }),

      // Act V · Research & Brand Stories — Curated from the 20-Essay SAI Journal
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
                    i.jsx("span", { className: "maison-eyebrow bronze", children: "IV · THE SAI JOURNAL · RESEARCH ARCHIVE" }),
                    i.jsxs("h2", {
                      className: "maison-h2",
                      children: [
                        T("관계의 과학과 리서치에서", "Born from empirical couple research,"),
                        i.jsx("br", {}),
                        T("출발한 사이만의 이야기.", "shaped into quiet craft.")
                      ]
                    })
                  ]
                }),
                i.jsxs("div", {
                  className: "home-journal-head-cta",
                  children: [
                    i.jsx("p", {
                      className: "maison-lead",
                      children: T(
                        "자율신경계 생체 동조 연구부터 비동거 커플의 수면 공감, 스크린리스 대화 실험까지 — SAI를 만든 20편의 리서치 에세이를 만나보세요.",
                        "Explore twenty essays on autonomic synchrony, sleep empathy, and screenless intimacy."
                      )
                    }),
                    i.jsxs("a", {
                      href: "#/journal",
                      className: "maison-underline-cta ink",
                      children: [T("저널 아카이브 20편 전체 보기", "Read All 20 Journal Essays"), i.jsx("span", { children: "→" })]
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
                            i.jsxs("span", { children: ["ESSAY NO. ", art.num, " · ", getCatLabel(art.category)] }),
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

      // Act VI · The Couple Edition Invitation (`#edition`)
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
                alt: T("다크 슬레이트 모놀리스 위에 놓인 플랫 표면의 새틴 실버와 브러시드 로즈골드 SAI Ring 페어", "Two flat-brushed SAI Rings on a dark honed slate architectural plinth"),
                loading: "lazy"
              })
            }),
            i.jsxs("div", {
              className: "mpg-copy",
              children: [
                i.jsx("span", { className: "maison-eyebrow bronze", children: "V · THE COUPLE EDITION" }),
                i.jsxs("h2", {
                  className: "maison-h2 light-ink",
                  children: [
                    T("오직 두 사람만을 위한", "Offered exclusively"),
                    i.jsx("br", {}),
                    T("페어 에디션.", "as a pair for two.")
                  ]
                }),
                i.jsx("p", {
                  className: "maison-lead light-muted",
                  children: T(
                    "SAI Ring은 두 사람의 시간을 잇는 한 쌍의 오브제이기에 오직 2개 1세트로만 선보입니다. 각자의 손에 어울리는 플랫 브러시드 마감과 호수(또는 무료 사이징 키트)를 스튜디오에서 자유롭게 조합해 보세요.",
                    "Conceived to link two lives, SAI Ring is presented solely as a 2-Ring Couple Edition with complimentary home sizing support."
                  )
                }),
                i.jsxs("div", {
                  className: "mpg-meta-line",
                  children: [
                    i.jsx("span", { children: T("2 RINGS · 2 CHARGING CASES · FREE SIZING KIT", "2 RINGS · 2 CHARGING CASES · FREE SIZING KIT") }),
                    i.jsx("span", { children: "₩698,000" })
                  ]
                }),
                i.jsxs("a", {
                  href: "#/shop",
                  className: "maison-btn light-outline",
                  children: [T("제품 상세 및 페어 구성하기", "Explore & Configure Pair"), " →"]
                })
              ]
            })
          ]
        })
      })
    ]
  });
}

// ============================================================================
// Client Care FAQ Accordion (`Th`)
// ============================================================================
function Th() {
  const faqs = getFaqs();
  return i.jsxs("section", {
    id: "faq",
    className: "maison-section ecru-surface faq-section",
    children: [
      i.jsxs("div", {
        className: "faq-intro",
        children: [
          i.jsx("span", { className: "maison-eyebrow bronze", children: "CLIENT CARE & FAQ" }),
          i.jsx("h2", { className: "maison-h2", children: T("자주 묻는 질문", "Frequently Asked Questions") }),
          i.jsx("p", {
            className: "faq-intro-sub",
            children: T(
              "주문 전 궁금하신 사이징 방법, 호환성, 프라이버시 원칙을 확인해 보세요.",
              "Answers on home sizing, cross-platform pairing, water resistance, and privacy."
            )
          })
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

// ============================================================================
// Maison Footer (`Nh`)
// ============================================================================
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
              i.jsxs("a", { className: "maison-underline-cta light", href: "#/shop", children: [T("제품 상세 · 비스포크 스튜디오", "Product Detail & Bespoke Studio"), i.jsx("span", { children: "→" })] })
            ]
          }),
          i.jsxs("div", {
            children: [
              i.jsx("h3", { children: "MAISON" }),
              i.jsx("button", { type: "button", onClick: () => home("the-object"), children: T("더 오브제", "The Object") }),
              i.jsx("button", { type: "button", onClick: () => home("story"), children: T("룩북 · 각자와 함께", "Apart & Together") }),
              i.jsx("button", { type: "button", onClick: () => home("features"), children: T("사이 앱 경험", "Quiet Intelligence") }),
              i.jsx("a", { href: "#/journal", children: T("저널 (20편)", "The SAI Journal (20)") })
            ]
          }),
          i.jsxs("div", {
            children: [
              i.jsx("h3", { children: "STUDIO & CARE" }),
              i.jsx("a", { href: "#/shop", children: T("페어 에디션 구성 · 구매", "Configure Couple Edition") }),
              i.jsx("button", { type: "button", onClick: () => showInfo(T("무료 사이징 키트 안내", "Complimentary Sizing Kit"), faqs[1][1]), children: T("무료 사이징 키트 안내", "Complimentary Sizing Kit") }),
              i.jsx("a", { href: "#/mypage", children: T("주문 조회 · 호수 확정", "Orders & Sizing") })
            ]
          }),
          i.jsxs("div", {
            children: [
              i.jsx("h3", { children: "LEGAL" }),
              i.jsx("a", { href: "#/privacy", children: T("개인정보처리방침", "Privacy Policy") }),
              i.jsx("a", { href: "#/terms", children: T("서비스 이용약관", "Terms of Service") })
            ]
          })
        ]
      }),
      i.jsxs("div", {
        className: "footer-bottom",
        children: [
          i.jsx("span", { children: "© 2026 SAI. All rights reserved." }),
          i.jsx("span", { children: T("SEOUL · 한국어", "SEOUL · ENGLISH") })
        ]
      })
    ]
  });
}

// ============================================================================
// Root Application Shell (`Mh`) — Supports Home, Shop PDP, Journal (20), Checkout, MyPage, Legal
// ============================================================================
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

  const isShop = hash.startsWith("#/shop");
  const isJournal = hash.startsWith("#/journal");
  const journalSlug = isJournal && hash.length > "#/journal/".length ? decodeURIComponent(hash.slice("#/journal/".length)) : null;
  const isCheckout = hash.startsWith("#/checkout");
  const isMyPage = hash.startsWith("#/mypage") || hash.startsWith("#/auth");
  const legalKind = hash.startsWith("#/privacy") ? "privacy" : hash.startsWith("#/terms") ? "terms" : null;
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
              i.jsx("button", { type: "button", onClick: () => goHome("the-object"), children: T("더 오브제", "The Ring") }),
              i.jsx("button", { type: "button", onClick: () => goHome("story"), children: T("룩북", "Lookbook") }),
              i.jsx("button", { type: "button", onClick: () => goHome("features"), children: T("앱 경험", "Experience") }),
              i.jsx("a", {
                href: "#/journal",
                className: isJournal ? "active" : "",
                children: T("저널", "Journal")
              }),
              i.jsx("a", {
                href: "#/shop",
                className: isShop ? "active" : "",
                children: T("제품 상세 · 구매", "Couple Edition")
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
                "aria-label": T("마이페이지", "Concierge"),
                children: [
                  T("주문조회", "Account"),
                  activeOrderCount > 0 && i.jsxs("em", { children: [" (", activeOrderCount, ")"] })
                ]
              }),
              i.jsxs("button", {
                type: "button",
                className: "maison-bag-btn",
                "aria-label": T("쇼핑백", "Shopping Bag"),
                onClick: () => setCartOpen(true),
                children: ["Bag", i.jsxs("em", { children: [" (", cartSets, ")"] })]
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
            i.jsxs("button", { type: "button", onClick: () => goHome("the-object"), children: [T("I · 더 오브제", "I · The Ring"), i.jsx("span", { children: "→" })] }),
            i.jsxs("button", { type: "button", onClick: () => goHome("story"), children: [T("II · 룩북 (각자와 함께)", "II · Apart & Together"), i.jsx("span", { children: "→" })] }),
            i.jsxs("button", { type: "button", onClick: () => goHome("features"), children: [T("III · 사이 앱 경험", "III · Quiet Intelligence"), i.jsx("span", { children: "→" })] }),
            i.jsxs("a", { href: "#/journal", onClick: () => setMenuOpen(false), children: [T("IV · 저널 (리서치 에세이 20편)", "IV · The SAI Journal (20 Essays)"), i.jsx("span", { children: "→" })] }),
            i.jsxs("a", { href: "#/shop", onClick: () => setMenuOpen(false), children: [T("제품 상세 · 페어 에디션 구매", "Product Detail · Configure Pair"), i.jsx("span", { children: "→" })] }),
            i.jsxs("a", { href: "#/mypage", onClick: () => setMenuOpen(false), children: [T("주문 조회 및 호수 확정", "Orders & Sizing"), i.jsx("span", { children: "→" })] }),
            i.jsx("button", {
              type: "button",
              className: "language-menu small",
              onClick: () => setLang(lang === "ko" ? "en" : "ko"),
              children: lang === "ko" ? "Switch to English (EN)" : "한국어로 보기 (KR)"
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
            i.jsx("span", { className: "maison-eyebrow bronze", children: "MAISON GUIDE" }),
            i.jsx("h2", { children: infoModal && infoModal.title }),
            i.jsx("p", { children: infoModal && infoModal.text }),
            i.jsx("button", { type: "button", className: "maison-btn primary", onClick: () => setInfoModal(null), children: T("확인", "Close") })
          ]
        })
      })
    ]
  });
}

w6.createRoot(document.getElementById("root")).render(i.jsx(Y6.StrictMode, { children: i.jsx(Mh, {}) }));
