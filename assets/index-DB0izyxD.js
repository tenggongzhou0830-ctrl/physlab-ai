(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function y0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Pu={exports:{}},Oo={},Nu={exports:{}},yt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zp;function V_(){if(Zp)return yt;Zp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),v=Symbol.iterator;function _(U){return U===null||typeof U!="object"?null:(U=v&&U[v]||U["@@iterator"],typeof U=="function"?U:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function M(U,Q,Ce){this.props=U,this.context=Q,this.refs=w,this.updater=Ce||y}M.prototype.isReactComponent={},M.prototype.setState=function(U,Q){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,Q,"setState")},M.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function x(){}x.prototype=M.prototype;function D(U,Q,Ce){this.props=U,this.context=Q,this.refs=w,this.updater=Ce||y}var N=D.prototype=new x;N.constructor=D,E(N,M.prototype),N.isPureReactComponent=!0;var b=Array.isArray,H=Object.prototype.hasOwnProperty,I={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function G(U,Q,Ce){var J,fe={},Me=null,_e=null;if(Q!=null)for(J in Q.ref!==void 0&&(_e=Q.ref),Q.key!==void 0&&(Me=""+Q.key),Q)H.call(Q,J)&&!k.hasOwnProperty(J)&&(fe[J]=Q[J]);var we=arguments.length-2;if(we===1)fe.children=Ce;else if(1<we){for(var Pe=Array(we),Ie=0;Ie<we;Ie++)Pe[Ie]=arguments[Ie+2];fe.children=Pe}if(U&&U.defaultProps)for(J in we=U.defaultProps,we)fe[J]===void 0&&(fe[J]=we[J]);return{$$typeof:s,type:U,key:Me,ref:_e,props:fe,_owner:I.current}}function P(U,Q){return{$$typeof:s,type:U.type,key:Q,ref:U.ref,props:U.props,_owner:U._owner}}function R(U){return typeof U=="object"&&U!==null&&U.$$typeof===s}function O(U){var Q={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(Ce){return Q[Ce]})}var ie=/\/+/g;function K(U,Q){return typeof U=="object"&&U!==null&&U.key!=null?O(""+U.key):Q.toString(36)}function le(U,Q,Ce,J,fe){var Me=typeof U;(Me==="undefined"||Me==="boolean")&&(U=null);var _e=!1;if(U===null)_e=!0;else switch(Me){case"string":case"number":_e=!0;break;case"object":switch(U.$$typeof){case s:case e:_e=!0}}if(_e)return _e=U,fe=fe(_e),U=J===""?"."+K(_e,0):J,b(fe)?(Ce="",U!=null&&(Ce=U.replace(ie,"$&/")+"/"),le(fe,Q,Ce,"",function(Ie){return Ie})):fe!=null&&(R(fe)&&(fe=P(fe,Ce+(!fe.key||_e&&_e.key===fe.key?"":(""+fe.key).replace(ie,"$&/")+"/")+U)),Q.push(fe)),1;if(_e=0,J=J===""?".":J+":",b(U))for(var we=0;we<U.length;we++){Me=U[we];var Pe=J+K(Me,we);_e+=le(Me,Q,Ce,Pe,fe)}else if(Pe=_(U),typeof Pe=="function")for(U=Pe.call(U),we=0;!(Me=U.next()).done;)Me=Me.value,Pe=J+K(Me,we++),_e+=le(Me,Q,Ce,Pe,fe);else if(Me==="object")throw Q=String(U),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return _e}function ue(U,Q,Ce){if(U==null)return U;var J=[],fe=0;return le(U,J,"","",function(Me){return Q.call(Ce,Me,fe++)}),J}function ae(U){if(U._status===-1){var Q=U._result;Q=Q(),Q.then(function(Ce){(U._status===0||U._status===-1)&&(U._status=1,U._result=Ce)},function(Ce){(U._status===0||U._status===-1)&&(U._status=2,U._result=Ce)}),U._status===-1&&(U._status=0,U._result=Q)}if(U._status===1)return U._result.default;throw U._result}var he={current:null},z={transition:null},ce={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:z,ReactCurrentOwner:I};function te(){throw Error("act(...) is not supported in production builds of React.")}return yt.Children={map:ue,forEach:function(U,Q,Ce){ue(U,function(){Q.apply(this,arguments)},Ce)},count:function(U){var Q=0;return ue(U,function(){Q++}),Q},toArray:function(U){return ue(U,function(Q){return Q})||[]},only:function(U){if(!R(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},yt.Component=M,yt.Fragment=t,yt.Profiler=a,yt.PureComponent=D,yt.StrictMode=r,yt.Suspense=f,yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ce,yt.act=te,yt.cloneElement=function(U,Q,Ce){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var J=E({},U.props),fe=U.key,Me=U.ref,_e=U._owner;if(Q!=null){if(Q.ref!==void 0&&(Me=Q.ref,_e=I.current),Q.key!==void 0&&(fe=""+Q.key),U.type&&U.type.defaultProps)var we=U.type.defaultProps;for(Pe in Q)H.call(Q,Pe)&&!k.hasOwnProperty(Pe)&&(J[Pe]=Q[Pe]===void 0&&we!==void 0?we[Pe]:Q[Pe])}var Pe=arguments.length-2;if(Pe===1)J.children=Ce;else if(1<Pe){we=Array(Pe);for(var Ie=0;Ie<Pe;Ie++)we[Ie]=arguments[Ie+2];J.children=we}return{$$typeof:s,type:U.type,key:fe,ref:Me,props:J,_owner:_e}},yt.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:l,_context:U},U.Consumer=U},yt.createElement=G,yt.createFactory=function(U){var Q=G.bind(null,U);return Q.type=U,Q},yt.createRef=function(){return{current:null}},yt.forwardRef=function(U){return{$$typeof:d,render:U}},yt.isValidElement=R,yt.lazy=function(U){return{$$typeof:m,_payload:{_status:-1,_result:U},_init:ae}},yt.memo=function(U,Q){return{$$typeof:p,type:U,compare:Q===void 0?null:Q}},yt.startTransition=function(U){var Q=z.transition;z.transition={};try{U()}finally{z.transition=Q}},yt.unstable_act=te,yt.useCallback=function(U,Q){return he.current.useCallback(U,Q)},yt.useContext=function(U){return he.current.useContext(U)},yt.useDebugValue=function(){},yt.useDeferredValue=function(U){return he.current.useDeferredValue(U)},yt.useEffect=function(U,Q){return he.current.useEffect(U,Q)},yt.useId=function(){return he.current.useId()},yt.useImperativeHandle=function(U,Q,Ce){return he.current.useImperativeHandle(U,Q,Ce)},yt.useInsertionEffect=function(U,Q){return he.current.useInsertionEffect(U,Q)},yt.useLayoutEffect=function(U,Q){return he.current.useLayoutEffect(U,Q)},yt.useMemo=function(U,Q){return he.current.useMemo(U,Q)},yt.useReducer=function(U,Q,Ce){return he.current.useReducer(U,Q,Ce)},yt.useRef=function(U){return he.current.useRef(U)},yt.useState=function(U){return he.current.useState(U)},yt.useSyncExternalStore=function(U,Q,Ce){return he.current.useSyncExternalStore(U,Q,Ce)},yt.useTransition=function(){return he.current.useTransition()},yt.version="18.3.1",yt}var Qp;function rh(){return Qp||(Qp=1,Nu.exports=V_()),Nu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp;function G_(){if(Jp)return Oo;Jp=1;var s=rh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,f,p){var m,v={},_=null,y=null;p!==void 0&&(_=""+p),f.key!==void 0&&(_=""+f.key),f.ref!==void 0&&(y=f.ref);for(m in f)r.call(f,m)&&!l.hasOwnProperty(m)&&(v[m]=f[m]);if(d&&d.defaultProps)for(m in f=d.defaultProps,f)v[m]===void 0&&(v[m]=f[m]);return{$$typeof:e,type:d,key:_,ref:y,props:v,_owner:a.current}}return Oo.Fragment=t,Oo.jsx=u,Oo.jsxs=u,Oo}var em;function j_(){return em||(em=1,Pu.exports=G_()),Pu.exports}var S=j_(),He=rh();const W_=y0(He);var al={},Lu={exports:{}},Fn={},Du={exports:{}},Iu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tm;function X_(){return tm||(tm=1,(function(s){function e(z,ce){var te=z.length;z.push(ce);e:for(;0<te;){var U=te-1>>>1,Q=z[U];if(0<a(Q,ce))z[U]=ce,z[te]=Q,te=U;else break e}}function t(z){return z.length===0?null:z[0]}function r(z){if(z.length===0)return null;var ce=z[0],te=z.pop();if(te!==ce){z[0]=te;e:for(var U=0,Q=z.length,Ce=Q>>>1;U<Ce;){var J=2*(U+1)-1,fe=z[J],Me=J+1,_e=z[Me];if(0>a(fe,te))Me<Q&&0>a(_e,fe)?(z[U]=_e,z[Me]=te,U=Me):(z[U]=fe,z[J]=te,U=J);else if(Me<Q&&0>a(_e,te))z[U]=_e,z[Me]=te,U=Me;else break e}}return ce}function a(z,ce){var te=z.sortIndex-ce.sortIndex;return te!==0?te:z.id-ce.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var f=[],p=[],m=1,v=null,_=3,y=!1,E=!1,w=!1,M=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(z){for(var ce=t(p);ce!==null;){if(ce.callback===null)r(p);else if(ce.startTime<=z)r(p),ce.sortIndex=ce.expirationTime,e(f,ce);else break;ce=t(p)}}function b(z){if(w=!1,N(z),!E)if(t(f)!==null)E=!0,ae(H);else{var ce=t(p);ce!==null&&he(b,ce.startTime-z)}}function H(z,ce){E=!1,w&&(w=!1,x(G),G=-1),y=!0;var te=_;try{for(N(ce),v=t(f);v!==null&&(!(v.expirationTime>ce)||z&&!O());){var U=v.callback;if(typeof U=="function"){v.callback=null,_=v.priorityLevel;var Q=U(v.expirationTime<=ce);ce=s.unstable_now(),typeof Q=="function"?v.callback=Q:v===t(f)&&r(f),N(ce)}else r(f);v=t(f)}if(v!==null)var Ce=!0;else{var J=t(p);J!==null&&he(b,J.startTime-ce),Ce=!1}return Ce}finally{v=null,_=te,y=!1}}var I=!1,k=null,G=-1,P=5,R=-1;function O(){return!(s.unstable_now()-R<P)}function ie(){if(k!==null){var z=s.unstable_now();R=z;var ce=!0;try{ce=k(!0,z)}finally{ce?K():(I=!1,k=null)}}else I=!1}var K;if(typeof D=="function")K=function(){D(ie)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,ue=le.port2;le.port1.onmessage=ie,K=function(){ue.postMessage(null)}}else K=function(){M(ie,0)};function ae(z){k=z,I||(I=!0,K())}function he(z,ce){G=M(function(){z(s.unstable_now())},ce)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(z){z.callback=null},s.unstable_continueExecution=function(){E||y||(E=!0,ae(H))},s.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<z?Math.floor(1e3/z):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(z){switch(_){case 1:case 2:case 3:var ce=3;break;default:ce=_}var te=_;_=ce;try{return z()}finally{_=te}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(z,ce){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var te=_;_=z;try{return ce()}finally{_=te}},s.unstable_scheduleCallback=function(z,ce,te){var U=s.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?U+te:U):te=U,z){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=te+Q,z={id:m++,callback:ce,priorityLevel:z,startTime:te,expirationTime:Q,sortIndex:-1},te>U?(z.sortIndex=te,e(p,z),t(f)===null&&z===t(p)&&(w?(x(G),G=-1):w=!0,he(b,te-U))):(z.sortIndex=Q,e(f,z),E||y||(E=!0,ae(H))),z},s.unstable_shouldYield=O,s.unstable_wrapCallback=function(z){var ce=_;return function(){var te=_;_=ce;try{return z.apply(this,arguments)}finally{_=te}}}})(Iu)),Iu}var nm;function Y_(){return nm||(nm=1,Du.exports=X_()),Du.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im;function $_(){if(im)return Fn;im=1;var s=rh(),e=Y_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},v={};function _(n){return f.call(v,n)?!0:f.call(m,n)?!1:p.test(n)?v[n]=!0:(m[n]=!0,!1)}function y(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,o,c){if(i===null||typeof i>"u"||y(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,c,h,g,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=g,this.removeEmptyString=T}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];M[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function D(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(x,D);M[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(x,D);M[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(x,D);M[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,o,c){var h=M.hasOwnProperty(i)?M[i]:null;(h!==null?h.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,h,c)&&(o=null),c||h===null?_(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):h.mustUseProperty?n[h.propertyName]=o===null?h.type===3?!1:"":o:(i=h.attributeName,c=h.attributeNamespace,o===null?n.removeAttribute(i):(h=h.type,o=h===3||h===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var b=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,H=Symbol.for("react.element"),I=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),O=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),ue=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),z=Symbol.iterator;function ce(n){return n===null||typeof n!="object"?null:(n=z&&n[z]||n["@@iterator"],typeof n=="function"?n:null)}var te=Object.assign,U;function Q(n){if(U===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);U=i&&i[1]||""}return`
`+U+n}var Ce=!1;function J(n,i){if(!n||Ce)return"";Ce=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var c=re}Reflect.construct(n,[],i)}else{try{i.call()}catch(re){c=re}n.call(i.prototype)}else{try{throw Error()}catch(re){c=re}n()}}catch(re){if(re&&c&&typeof re.stack=="string"){for(var h=re.stack.split(`
`),g=c.stack.split(`
`),T=h.length-1,F=g.length-1;1<=T&&0<=F&&h[T]!==g[F];)F--;for(;1<=T&&0<=F;T--,F--)if(h[T]!==g[F]){if(T!==1||F!==1)do if(T--,F--,0>F||h[T]!==g[F]){var B=`
`+h[T].replace(" at new "," at ");return n.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",n.displayName)),B}while(1<=T&&0<=F);break}}}finally{Ce=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?Q(n):""}function fe(n){switch(n.tag){case 5:return Q(n.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function Me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case k:return"Fragment";case I:return"Portal";case P:return"Profiler";case G:return"StrictMode";case K:return"Suspense";case le:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case O:return(n.displayName||"Context")+".Consumer";case R:return(n._context.displayName||"Context")+".Provider";case ie:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ue:return i=n.displayName||null,i!==null?i:Me(n.type)||"Memo";case ae:i=n._payload,n=n._init;try{return Me(n(i))}catch{}}return null}function _e(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===G?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function we(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Pe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ie(n){var i=Pe(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var h=o.get,g=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(T){c=""+T,g.call(this,T)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function $(n){n._valueTracker||(n._valueTracker=Ie(n))}function ge(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Pe(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function Ue(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function V(n,i){var o=i.checked;return te({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function ft(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=we(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function et(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function it(n,i){et(n,i);var o=we(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Mt(n,i.type,o):i.hasOwnProperty("defaultValue")&&Mt(n,i.type,we(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Fe(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Mt(n,i,o){(i!=="number"||Ue(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Xe=Array.isArray;function L(n,i,o,c){if(n=n.options,i){i={};for(var h=0;h<o.length;h++)i["$"+o[h]]=!0;for(o=0;o<n.length;o++)h=i.hasOwnProperty("$"+n[o].value),n[o].selected!==h&&(n[o].selected=h),h&&c&&(n[o].defaultSelected=!0)}else{for(o=""+we(o),i=null,h=0;h<n.length;h++){if(n[h].value===o){n[h].selected=!0,c&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return te({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ne(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Xe(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:we(o)}}function pe(n,i){var o=we(i.value),c=we(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function ve(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function me(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ye(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?me(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ne,Be=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,h){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ne=Ne||document.createElement("div"),Ne.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ne.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function xt(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Te={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ge=["Webkit","ms","Moz","O"];Object.keys(Te).forEach(function(n){Ge.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Te[i]=Te[n]})});function rt(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Te.hasOwnProperty(n)&&Te[n]?(""+i).trim():i+"px"}function ot(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,h=rt(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,h):n[o]=h}}var je=te({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function vt(n,i){if(i){if(je[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function dt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nt=null;function X(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Le=null,de=null,xe=null;function Oe(n){if(n=Eo(n)){if(typeof Le!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Sa(i),Le(n.stateNode,n.type,i))}}function ke(n){de?xe?xe.push(n):xe=[n]:de=n}function ht(){if(de){var n=de,i=xe;if(xe=de=null,Oe(n),i)for(n=0;n<i.length;n++)Oe(i[n])}}function zt(n,i){return n(i)}function Zt(){}var wt=!1;function Cn(n,i,o){if(wt)return n(i,o);wt=!0;try{return zt(n,i,o)}finally{wt=!1,(de!==null||xe!==null)&&(Zt(),ht())}}function Sn(n,i){var o=n.stateNode;if(o===null)return null;var c=Sa(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var os=!1;if(d)try{var Ki={};Object.defineProperty(Ki,"passive",{get:function(){os=!0}}),window.addEventListener("test",Ki,Ki),window.removeEventListener("test",Ki,Ki)}catch{os=!1}function Ri(n,i,o,c,h,g,T,F,B){var re=Array.prototype.slice.call(arguments,3);try{i.apply(o,re)}catch(Se){this.onError(Se)}}var Ci=!1,Pr=null,Nr=!1,Zi=null,na={onError:function(n){Ci=!0,Pr=n}};function as(n,i,o,c,h,g,T,F,B){Ci=!1,Pr=null,Ri.apply(na,arguments)}function ia(n,i,o,c,h,g,T,F,B){if(as.apply(this,arguments),Ci){if(Ci){var re=Pr;Ci=!1,Pr=null}else throw Error(t(198));Nr||(Nr=!0,Zi=re)}}function vi(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function ra(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function sa(n){if(vi(n)!==n)throw Error(t(188))}function Ql(n){var i=n.alternate;if(!i){if(i=vi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var h=o.return;if(h===null)break;var g=h.alternate;if(g===null){if(c=h.return,c!==null){o=c;continue}break}if(h.child===g.child){for(g=h.child;g;){if(g===o)return sa(h),n;if(g===c)return sa(h),i;g=g.sibling}throw Error(t(188))}if(o.return!==c.return)o=h,c=g;else{for(var T=!1,F=h.child;F;){if(F===o){T=!0,o=h,c=g;break}if(F===c){T=!0,c=h,o=g;break}F=F.sibling}if(!T){for(F=g.child;F;){if(F===o){T=!0,o=g,c=h;break}if(F===c){T=!0,c=g,o=h;break}F=F.sibling}if(!T)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function C(n){return n=Ql(n),n!==null?Y(n):null}function Y(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Y(n);if(i!==null)return i;n=n.sibling}return null}var se=e.unstable_scheduleCallback,oe=e.unstable_cancelCallback,q=e.unstable_shouldYield,Re=e.unstable_requestPaint,be=e.unstable_now,Ke=e.unstable_getCurrentPriorityLevel,$e=e.unstable_ImmediatePriority,at=e.unstable_UserBlockingPriority,ut=e.unstable_NormalPriority,Ze=e.unstable_LowPriority,Et=e.unstable_IdlePriority,Pt=null,St=null;function pn(n){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Pt,n,void 0,(n.current.flags&128)===128)}catch{}}var pt=Math.clz32?Math.clz32:Rt,Je=Math.log,ri=Math.LN2;function Rt(n){return n>>>=0,n===0?32:31-(Je(n)/ri|0)|0}var mn=64,si=4194304;function Qt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function yi(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,h=n.suspendedLanes,g=n.pingedLanes,T=o&268435455;if(T!==0){var F=T&~h;F!==0?c=Qt(F):(g&=T,g!==0&&(c=Qt(g)))}else T=o&~h,T!==0?c=Qt(T):g!==0&&(c=Qt(g));if(c===0)return 0;if(i!==0&&i!==c&&(i&h)===0&&(h=c&-c,g=i&-i,h>=g||h===16&&(g&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-pt(i),h=1<<o,c|=n[o],i&=~h;return c}function Ft(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $n(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,h=n.expirationTimes,g=n.pendingLanes;0<g;){var T=31-pt(g),F=1<<T,B=h[T];B===-1?((F&o)===0||(F&c)!==0)&&(h[T]=Ft(F,i)):B<=i&&(n.expiredLanes|=F),g&=~F}}function Pi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function En(){var n=mn;return mn<<=1,(mn&4194240)===0&&(mn=64),n}function qn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Pn(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-pt(i),n[i]=o}function oa(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var h=31-pt(o),g=1<<h;i[h]=0,c[h]=-1,n[h]=-1,o&=~g}}function Jl(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-pt(o),h=1<<c;h&i|n[c]&i&&(n[c]|=i),o&=~h}}var Lt=0;function Rh(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ch,ec,Ph,Nh,Lh,tc=!1,aa=[],Qi=null,Ji=null,er=null,oo=new Map,ao=new Map,tr=[],ug="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Dh(n,i){switch(n){case"focusin":case"focusout":Qi=null;break;case"dragenter":case"dragleave":Ji=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":oo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ao.delete(i.pointerId)}}function lo(n,i,o,c,h,g){return n===null||n.nativeEvent!==g?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:g,targetContainers:[h]},i!==null&&(i=Eo(i),i!==null&&ec(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function dg(n,i,o,c,h){switch(i){case"focusin":return Qi=lo(Qi,n,i,o,c,h),!0;case"dragenter":return Ji=lo(Ji,n,i,o,c,h),!0;case"mouseover":return er=lo(er,n,i,o,c,h),!0;case"pointerover":var g=h.pointerId;return oo.set(g,lo(oo.get(g)||null,n,i,o,c,h)),!0;case"gotpointercapture":return g=h.pointerId,ao.set(g,lo(ao.get(g)||null,n,i,o,c,h)),!0}return!1}function Ih(n){var i=Lr(n.target);if(i!==null){var o=vi(i);if(o!==null){if(i=o.tag,i===13){if(i=ra(o),i!==null){n.blockedOn=i,Lh(n.priority,function(){Ph(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function la(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=ic(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);Nt=c,o.target.dispatchEvent(c),Nt=null}else return i=Eo(o),i!==null&&ec(i),n.blockedOn=o,!1;i.shift()}return!0}function Uh(n,i,o){la(n)&&o.delete(i)}function hg(){tc=!1,Qi!==null&&la(Qi)&&(Qi=null),Ji!==null&&la(Ji)&&(Ji=null),er!==null&&la(er)&&(er=null),oo.forEach(Uh),ao.forEach(Uh)}function co(n,i){n.blockedOn===i&&(n.blockedOn=null,tc||(tc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,hg)))}function uo(n){function i(h){return co(h,n)}if(0<aa.length){co(aa[0],n);for(var o=1;o<aa.length;o++){var c=aa[o];c.blockedOn===n&&(c.blockedOn=null)}}for(Qi!==null&&co(Qi,n),Ji!==null&&co(Ji,n),er!==null&&co(er,n),oo.forEach(i),ao.forEach(i),o=0;o<tr.length;o++)c=tr[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<tr.length&&(o=tr[0],o.blockedOn===null);)Ih(o),o.blockedOn===null&&tr.shift()}var ls=b.ReactCurrentBatchConfig,ca=!0;function fg(n,i,o,c){var h=Lt,g=ls.transition;ls.transition=null;try{Lt=1,nc(n,i,o,c)}finally{Lt=h,ls.transition=g}}function pg(n,i,o,c){var h=Lt,g=ls.transition;ls.transition=null;try{Lt=4,nc(n,i,o,c)}finally{Lt=h,ls.transition=g}}function nc(n,i,o,c){if(ca){var h=ic(n,i,o,c);if(h===null)yc(n,i,c,ua,o),Dh(n,c);else if(dg(h,n,i,o,c))c.stopPropagation();else if(Dh(n,c),i&4&&-1<ug.indexOf(n)){for(;h!==null;){var g=Eo(h);if(g!==null&&Ch(g),g=ic(n,i,o,c),g===null&&yc(n,i,c,ua,o),g===h)break;h=g}h!==null&&c.stopPropagation()}else yc(n,i,c,null,o)}}var ua=null;function ic(n,i,o,c){if(ua=null,n=X(c),n=Lr(n),n!==null)if(i=vi(n),i===null)n=null;else if(o=i.tag,o===13){if(n=ra(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return ua=n,null}function Fh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ke()){case $e:return 1;case at:return 4;case ut:case Ze:return 16;case Et:return 536870912;default:return 16}default:return 16}}var nr=null,rc=null,da=null;function kh(){if(da)return da;var n,i=rc,o=i.length,c,h="value"in nr?nr.value:nr.textContent,g=h.length;for(n=0;n<o&&i[n]===h[n];n++);var T=o-n;for(c=1;c<=T&&i[o-c]===h[g-c];c++);return da=h.slice(n,1<c?1-c:void 0)}function ha(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function fa(){return!0}function Oh(){return!1}function Vn(n){function i(o,c,h,g,T){this._reactName=o,this._targetInst=h,this.type=c,this.nativeEvent=g,this.target=T,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(o=n[F],this[F]=o?o(g):g[F]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?fa:Oh,this.isPropagationStopped=Oh,this}return te(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=fa)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=fa)},persist:function(){},isPersistent:fa}),i}var cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sc=Vn(cs),ho=te({},cs,{view:0,detail:0}),mg=Vn(ho),oc,ac,fo,pa=te({},ho,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==fo&&(fo&&n.type==="mousemove"?(oc=n.screenX-fo.screenX,ac=n.screenY-fo.screenY):ac=oc=0,fo=n),oc)},movementY:function(n){return"movementY"in n?n.movementY:ac}}),zh=Vn(pa),gg=te({},pa,{dataTransfer:0}),_g=Vn(gg),xg=te({},ho,{relatedTarget:0}),lc=Vn(xg),vg=te({},cs,{animationName:0,elapsedTime:0,pseudoElement:0}),yg=Vn(vg),Mg=te({},cs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Sg=Vn(Mg),Eg=te({},cs,{data:0}),Bh=Vn(Eg),wg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Tg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ag(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=bg[n])?!!i[n]:!1}function cc(){return Ag}var Rg=te({},ho,{key:function(n){if(n.key){var i=wg[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=ha(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Tg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cc,charCode:function(n){return n.type==="keypress"?ha(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ha(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Cg=Vn(Rg),Pg=te({},pa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hh=Vn(Pg),Ng=te({},ho,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cc}),Lg=Vn(Ng),Dg=te({},cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ig=Vn(Dg),Ug=te({},pa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Fg=Vn(Ug),kg=[9,13,27,32],uc=d&&"CompositionEvent"in window,po=null;d&&"documentMode"in document&&(po=document.documentMode);var Og=d&&"TextEvent"in window&&!po,Vh=d&&(!uc||po&&8<po&&11>=po),Gh=" ",jh=!1;function Wh(n,i){switch(n){case"keyup":return kg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var us=!1;function zg(n,i){switch(n){case"compositionend":return Xh(i);case"keypress":return i.which!==32?null:(jh=!0,Gh);case"textInput":return n=i.data,n===Gh&&jh?null:n;default:return null}}function Bg(n,i){if(us)return n==="compositionend"||!uc&&Wh(n,i)?(n=kh(),da=rc=nr=null,us=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Vh&&i.locale!=="ko"?null:i.data;default:return null}}var Hg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Hg[n.type]:i==="textarea"}function $h(n,i,o,c){ke(c),i=va(i,"onChange"),0<i.length&&(o=new sc("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var mo=null,go=null;function Vg(n){ff(n,0)}function ma(n){var i=ms(n);if(ge(i))return n}function Gg(n,i){if(n==="change")return i}var qh=!1;if(d){var dc;if(d){var hc="oninput"in document;if(!hc){var Kh=document.createElement("div");Kh.setAttribute("oninput","return;"),hc=typeof Kh.oninput=="function"}dc=hc}else dc=!1;qh=dc&&(!document.documentMode||9<document.documentMode)}function Zh(){mo&&(mo.detachEvent("onpropertychange",Qh),go=mo=null)}function Qh(n){if(n.propertyName==="value"&&ma(go)){var i=[];$h(i,go,n,X(n)),Cn(Vg,i)}}function jg(n,i,o){n==="focusin"?(Zh(),mo=i,go=o,mo.attachEvent("onpropertychange",Qh)):n==="focusout"&&Zh()}function Wg(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ma(go)}function Xg(n,i){if(n==="click")return ma(i)}function Yg(n,i){if(n==="input"||n==="change")return ma(i)}function $g(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var oi=typeof Object.is=="function"?Object.is:$g;function _o(n,i){if(oi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var h=o[c];if(!f.call(i,h)||!oi(n[h],i[h]))return!1}return!0}function Jh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ef(n,i){var o=Jh(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Jh(o)}}function tf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?tf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function nf(){for(var n=window,i=Ue();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=Ue(n.document)}return i}function fc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function qg(n){var i=nf(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&tf(o.ownerDocument.documentElement,o)){if(c!==null&&fc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=o.textContent.length,g=Math.min(c.start,h);c=c.end===void 0?g:Math.min(c.end,h),!n.extend&&g>c&&(h=c,c=g,g=h),h=ef(o,g);var T=ef(o,c);h&&T&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),g>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Kg=d&&"documentMode"in document&&11>=document.documentMode,ds=null,pc=null,xo=null,mc=!1;function rf(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;mc||ds==null||ds!==Ue(c)||(c=ds,"selectionStart"in c&&fc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),xo&&_o(xo,c)||(xo=c,c=va(pc,"onSelect"),0<c.length&&(i=new sc("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=ds)))}function ga(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var hs={animationend:ga("Animation","AnimationEnd"),animationiteration:ga("Animation","AnimationIteration"),animationstart:ga("Animation","AnimationStart"),transitionend:ga("Transition","TransitionEnd")},gc={},sf={};d&&(sf=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function _a(n){if(gc[n])return gc[n];if(!hs[n])return n;var i=hs[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in sf)return gc[n]=i[o];return n}var of=_a("animationend"),af=_a("animationiteration"),lf=_a("animationstart"),cf=_a("transitionend"),uf=new Map,df="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ir(n,i){uf.set(n,i),l(i,[n])}for(var _c=0;_c<df.length;_c++){var xc=df[_c],Zg=xc.toLowerCase(),Qg=xc[0].toUpperCase()+xc.slice(1);ir(Zg,"on"+Qg)}ir(of,"onAnimationEnd"),ir(af,"onAnimationIteration"),ir(lf,"onAnimationStart"),ir("dblclick","onDoubleClick"),ir("focusin","onFocus"),ir("focusout","onBlur"),ir(cf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Jg=new Set("cancel close invalid load scroll toggle".split(" ").concat(vo));function hf(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,ia(c,i,void 0,n),n.currentTarget=null}function ff(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],h=c.event;c=c.listeners;e:{var g=void 0;if(i)for(var T=c.length-1;0<=T;T--){var F=c[T],B=F.instance,re=F.currentTarget;if(F=F.listener,B!==g&&h.isPropagationStopped())break e;hf(h,F,re),g=B}else for(T=0;T<c.length;T++){if(F=c[T],B=F.instance,re=F.currentTarget,F=F.listener,B!==g&&h.isPropagationStopped())break e;hf(h,F,re),g=B}}}if(Nr)throw n=Zi,Nr=!1,Zi=null,n}function Bt(n,i){var o=i[bc];o===void 0&&(o=i[bc]=new Set);var c=n+"__bubble";o.has(c)||(pf(i,n,2,!1),o.add(c))}function vc(n,i,o){var c=0;i&&(c|=4),pf(o,n,c,i)}var xa="_reactListening"+Math.random().toString(36).slice(2);function yo(n){if(!n[xa]){n[xa]=!0,r.forEach(function(o){o!=="selectionchange"&&(Jg.has(o)||vc(o,!1,n),vc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[xa]||(i[xa]=!0,vc("selectionchange",!1,i))}}function pf(n,i,o,c){switch(Fh(i)){case 1:var h=fg;break;case 4:h=pg;break;default:h=nc}o=h.bind(null,i,o,n),h=void 0,!os||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?n.addEventListener(i,o,{capture:!0,passive:h}):n.addEventListener(i,o,!0):h!==void 0?n.addEventListener(i,o,{passive:h}):n.addEventListener(i,o,!1)}function yc(n,i,o,c,h){var g=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var F=c.stateNode.containerInfo;if(F===h||F.nodeType===8&&F.parentNode===h)break;if(T===4)for(T=c.return;T!==null;){var B=T.tag;if((B===3||B===4)&&(B=T.stateNode.containerInfo,B===h||B.nodeType===8&&B.parentNode===h))return;T=T.return}for(;F!==null;){if(T=Lr(F),T===null)return;if(B=T.tag,B===5||B===6){c=g=T;continue e}F=F.parentNode}}c=c.return}Cn(function(){var re=g,Se=X(o),Ee=[];e:{var ye=uf.get(n);if(ye!==void 0){var ze=sc,We=n;switch(n){case"keypress":if(ha(o)===0)break e;case"keydown":case"keyup":ze=Cg;break;case"focusin":We="focus",ze=lc;break;case"focusout":We="blur",ze=lc;break;case"beforeblur":case"afterblur":ze=lc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ze=zh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ze=_g;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ze=Lg;break;case of:case af:case lf:ze=yg;break;case cf:ze=Ig;break;case"scroll":ze=mg;break;case"wheel":ze=Fg;break;case"copy":case"cut":case"paste":ze=Sg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ze=Hh}var qe=(i&4)!==0,Yt=!qe&&n==="scroll",Z=qe?ye!==null?ye+"Capture":null:ye;qe=[];for(var j=re,ee;j!==null;){ee=j;var Ae=ee.stateNode;if(ee.tag===5&&Ae!==null&&(ee=Ae,Z!==null&&(Ae=Sn(j,Z),Ae!=null&&qe.push(Mo(j,Ae,ee)))),Yt)break;j=j.return}0<qe.length&&(ye=new ze(ye,We,null,o,Se),Ee.push({event:ye,listeners:qe}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",ze=n==="mouseout"||n==="pointerout",ye&&o!==Nt&&(We=o.relatedTarget||o.fromElement)&&(Lr(We)||We[Ni]))break e;if((ze||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,ze?(We=o.relatedTarget||o.toElement,ze=re,We=We?Lr(We):null,We!==null&&(Yt=vi(We),We!==Yt||We.tag!==5&&We.tag!==6)&&(We=null)):(ze=null,We=re),ze!==We)){if(qe=zh,Ae="onMouseLeave",Z="onMouseEnter",j="mouse",(n==="pointerout"||n==="pointerover")&&(qe=Hh,Ae="onPointerLeave",Z="onPointerEnter",j="pointer"),Yt=ze==null?ye:ms(ze),ee=We==null?ye:ms(We),ye=new qe(Ae,j+"leave",ze,o,Se),ye.target=Yt,ye.relatedTarget=ee,Ae=null,Lr(Se)===re&&(qe=new qe(Z,j+"enter",We,o,Se),qe.target=ee,qe.relatedTarget=Yt,Ae=qe),Yt=Ae,ze&&We)t:{for(qe=ze,Z=We,j=0,ee=qe;ee;ee=fs(ee))j++;for(ee=0,Ae=Z;Ae;Ae=fs(Ae))ee++;for(;0<j-ee;)qe=fs(qe),j--;for(;0<ee-j;)Z=fs(Z),ee--;for(;j--;){if(qe===Z||Z!==null&&qe===Z.alternate)break t;qe=fs(qe),Z=fs(Z)}qe=null}else qe=null;ze!==null&&mf(Ee,ye,ze,qe,!1),We!==null&&Yt!==null&&mf(Ee,Yt,We,qe,!0)}}e:{if(ye=re?ms(re):window,ze=ye.nodeName&&ye.nodeName.toLowerCase(),ze==="select"||ze==="input"&&ye.type==="file")var Qe=Gg;else if(Yh(ye))if(qh)Qe=Yg;else{Qe=Wg;var tt=jg}else(ze=ye.nodeName)&&ze.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(Qe=Xg);if(Qe&&(Qe=Qe(n,re))){$h(Ee,Qe,o,Se);break e}tt&&tt(n,ye,re),n==="focusout"&&(tt=ye._wrapperState)&&tt.controlled&&ye.type==="number"&&Mt(ye,"number",ye.value)}switch(tt=re?ms(re):window,n){case"focusin":(Yh(tt)||tt.contentEditable==="true")&&(ds=tt,pc=re,xo=null);break;case"focusout":xo=pc=ds=null;break;case"mousedown":mc=!0;break;case"contextmenu":case"mouseup":case"dragend":mc=!1,rf(Ee,o,Se);break;case"selectionchange":if(Kg)break;case"keydown":case"keyup":rf(Ee,o,Se)}var nt;if(uc)e:{switch(n){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else us?Wh(n,o)&&(lt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(lt="onCompositionStart");lt&&(Vh&&o.locale!=="ko"&&(us||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&us&&(nt=kh()):(nr=Se,rc="value"in nr?nr.value:nr.textContent,us=!0)),tt=va(re,lt),0<tt.length&&(lt=new Bh(lt,n,null,o,Se),Ee.push({event:lt,listeners:tt}),nt?lt.data=nt:(nt=Xh(o),nt!==null&&(lt.data=nt)))),(nt=Og?zg(n,o):Bg(n,o))&&(re=va(re,"onBeforeInput"),0<re.length&&(Se=new Bh("onBeforeInput","beforeinput",null,o,Se),Ee.push({event:Se,listeners:re}),Se.data=nt))}ff(Ee,i)})}function Mo(n,i,o){return{instance:n,listener:i,currentTarget:o}}function va(n,i){for(var o=i+"Capture",c=[];n!==null;){var h=n,g=h.stateNode;h.tag===5&&g!==null&&(h=g,g=Sn(n,o),g!=null&&c.unshift(Mo(n,g,h)),g=Sn(n,i),g!=null&&c.push(Mo(n,g,h))),n=n.return}return c}function fs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function mf(n,i,o,c,h){for(var g=i._reactName,T=[];o!==null&&o!==c;){var F=o,B=F.alternate,re=F.stateNode;if(B!==null&&B===c)break;F.tag===5&&re!==null&&(F=re,h?(B=Sn(o,g),B!=null&&T.unshift(Mo(o,B,F))):h||(B=Sn(o,g),B!=null&&T.push(Mo(o,B,F)))),o=o.return}T.length!==0&&n.push({event:i,listeners:T})}var e_=/\r\n?/g,t_=/\u0000|\uFFFD/g;function gf(n){return(typeof n=="string"?n:""+n).replace(e_,`
`).replace(t_,"")}function ya(n,i,o){if(i=gf(i),gf(n)!==i&&o)throw Error(t(425))}function Ma(){}var Mc=null,Sc=null;function Ec(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var wc=typeof setTimeout=="function"?setTimeout:void 0,n_=typeof clearTimeout=="function"?clearTimeout:void 0,_f=typeof Promise=="function"?Promise:void 0,i_=typeof queueMicrotask=="function"?queueMicrotask:typeof _f<"u"?function(n){return _f.resolve(null).then(n).catch(r_)}:wc;function r_(n){setTimeout(function(){throw n})}function Tc(n,i){var o=i,c=0;do{var h=o.nextSibling;if(n.removeChild(o),h&&h.nodeType===8)if(o=h.data,o==="/$"){if(c===0){n.removeChild(h),uo(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=h}while(o);uo(i)}function rr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function xf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var ps=Math.random().toString(36).slice(2),Mi="__reactFiber$"+ps,So="__reactProps$"+ps,Ni="__reactContainer$"+ps,bc="__reactEvents$"+ps,s_="__reactListeners$"+ps,o_="__reactHandles$"+ps;function Lr(n){var i=n[Mi];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Ni]||o[Mi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=xf(n);n!==null;){if(o=n[Mi])return o;n=xf(n)}return i}n=o,o=n.parentNode}return null}function Eo(n){return n=n[Mi]||n[Ni],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ms(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Sa(n){return n[So]||null}var Ac=[],gs=-1;function sr(n){return{current:n}}function Ht(n){0>gs||(n.current=Ac[gs],Ac[gs]=null,gs--)}function Ot(n,i){gs++,Ac[gs]=n.current,n.current=i}var or={},gn=sr(or),Nn=sr(!1),Dr=or;function _s(n,i){var o=n.type.contextTypes;if(!o)return or;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var h={},g;for(g in o)h[g]=i[g];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function Ln(n){return n=n.childContextTypes,n!=null}function Ea(){Ht(Nn),Ht(gn)}function vf(n,i,o){if(gn.current!==or)throw Error(t(168));Ot(gn,i),Ot(Nn,o)}function yf(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var h in c)if(!(h in i))throw Error(t(108,_e(n)||"Unknown",h));return te({},o,c)}function wa(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||or,Dr=gn.current,Ot(gn,n),Ot(Nn,Nn.current),!0}function Mf(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=yf(n,i,Dr),c.__reactInternalMemoizedMergedChildContext=n,Ht(Nn),Ht(gn),Ot(gn,n)):Ht(Nn),Ot(Nn,o)}var Li=null,Ta=!1,Rc=!1;function Sf(n){Li===null?Li=[n]:Li.push(n)}function a_(n){Ta=!0,Sf(n)}function ar(){if(!Rc&&Li!==null){Rc=!0;var n=0,i=Lt;try{var o=Li;for(Lt=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}Li=null,Ta=!1}catch(h){throw Li!==null&&(Li=Li.slice(n+1)),se($e,ar),h}finally{Lt=i,Rc=!1}}return null}var xs=[],vs=0,ba=null,Aa=0,Kn=[],Zn=0,Ir=null,Di=1,Ii="";function Ur(n,i){xs[vs++]=Aa,xs[vs++]=ba,ba=n,Aa=i}function Ef(n,i,o){Kn[Zn++]=Di,Kn[Zn++]=Ii,Kn[Zn++]=Ir,Ir=n;var c=Di;n=Ii;var h=32-pt(c)-1;c&=~(1<<h),o+=1;var g=32-pt(i)+h;if(30<g){var T=h-h%5;g=(c&(1<<T)-1).toString(32),c>>=T,h-=T,Di=1<<32-pt(i)+h|o<<h|c,Ii=g+n}else Di=1<<g|o<<h|c,Ii=n}function Cc(n){n.return!==null&&(Ur(n,1),Ef(n,1,0))}function Pc(n){for(;n===ba;)ba=xs[--vs],xs[vs]=null,Aa=xs[--vs],xs[vs]=null;for(;n===Ir;)Ir=Kn[--Zn],Kn[Zn]=null,Ii=Kn[--Zn],Kn[Zn]=null,Di=Kn[--Zn],Kn[Zn]=null}var Gn=null,jn=null,Gt=!1,ai=null;function wf(n,i){var o=ti(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Tf(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Gn=n,jn=rr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Gn=n,jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Ir!==null?{id:Di,overflow:Ii}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=ti(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Gn=n,jn=null,!0):!1;default:return!1}}function Nc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Lc(n){if(Gt){var i=jn;if(i){var o=i;if(!Tf(n,i)){if(Nc(n))throw Error(t(418));i=rr(o.nextSibling);var c=Gn;i&&Tf(n,i)?wf(c,o):(n.flags=n.flags&-4097|2,Gt=!1,Gn=n)}}else{if(Nc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Gt=!1,Gn=n}}}function bf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Gn=n}function Ra(n){if(n!==Gn)return!1;if(!Gt)return bf(n),Gt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Ec(n.type,n.memoizedProps)),i&&(i=jn)){if(Nc(n))throw Af(),Error(t(418));for(;i;)wf(n,i),i=rr(i.nextSibling)}if(bf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){jn=rr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}jn=null}}else jn=Gn?rr(n.stateNode.nextSibling):null;return!0}function Af(){for(var n=jn;n;)n=rr(n.nextSibling)}function ys(){jn=Gn=null,Gt=!1}function Dc(n){ai===null?ai=[n]:ai.push(n)}var l_=b.ReactCurrentBatchConfig;function wo(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var h=c,g=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===g?i.ref:(i=function(T){var F=h.refs;T===null?delete F[g]:F[g]=T},i._stringRef=g,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Ca(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Rf(n){var i=n._init;return i(n._payload)}function Cf(n){function i(Z,j){if(n){var ee=Z.deletions;ee===null?(Z.deletions=[j],Z.flags|=16):ee.push(j)}}function o(Z,j){if(!n)return null;for(;j!==null;)i(Z,j),j=j.sibling;return null}function c(Z,j){for(Z=new Map;j!==null;)j.key!==null?Z.set(j.key,j):Z.set(j.index,j),j=j.sibling;return Z}function h(Z,j){return Z=mr(Z,j),Z.index=0,Z.sibling=null,Z}function g(Z,j,ee){return Z.index=ee,n?(ee=Z.alternate,ee!==null?(ee=ee.index,ee<j?(Z.flags|=2,j):ee):(Z.flags|=2,j)):(Z.flags|=1048576,j)}function T(Z){return n&&Z.alternate===null&&(Z.flags|=2),Z}function F(Z,j,ee,Ae){return j===null||j.tag!==6?(j=wu(ee,Z.mode,Ae),j.return=Z,j):(j=h(j,ee),j.return=Z,j)}function B(Z,j,ee,Ae){var Qe=ee.type;return Qe===k?Se(Z,j,ee.props.children,Ae,ee.key):j!==null&&(j.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ae&&Rf(Qe)===j.type)?(Ae=h(j,ee.props),Ae.ref=wo(Z,j,ee),Ae.return=Z,Ae):(Ae=Ja(ee.type,ee.key,ee.props,null,Z.mode,Ae),Ae.ref=wo(Z,j,ee),Ae.return=Z,Ae)}function re(Z,j,ee,Ae){return j===null||j.tag!==4||j.stateNode.containerInfo!==ee.containerInfo||j.stateNode.implementation!==ee.implementation?(j=Tu(ee,Z.mode,Ae),j.return=Z,j):(j=h(j,ee.children||[]),j.return=Z,j)}function Se(Z,j,ee,Ae,Qe){return j===null||j.tag!==7?(j=Gr(ee,Z.mode,Ae,Qe),j.return=Z,j):(j=h(j,ee),j.return=Z,j)}function Ee(Z,j,ee){if(typeof j=="string"&&j!==""||typeof j=="number")return j=wu(""+j,Z.mode,ee),j.return=Z,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case H:return ee=Ja(j.type,j.key,j.props,null,Z.mode,ee),ee.ref=wo(Z,null,j),ee.return=Z,ee;case I:return j=Tu(j,Z.mode,ee),j.return=Z,j;case ae:var Ae=j._init;return Ee(Z,Ae(j._payload),ee)}if(Xe(j)||ce(j))return j=Gr(j,Z.mode,ee,null),j.return=Z,j;Ca(Z,j)}return null}function ye(Z,j,ee,Ae){var Qe=j!==null?j.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return Qe!==null?null:F(Z,j,""+ee,Ae);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case H:return ee.key===Qe?B(Z,j,ee,Ae):null;case I:return ee.key===Qe?re(Z,j,ee,Ae):null;case ae:return Qe=ee._init,ye(Z,j,Qe(ee._payload),Ae)}if(Xe(ee)||ce(ee))return Qe!==null?null:Se(Z,j,ee,Ae,null);Ca(Z,ee)}return null}function ze(Z,j,ee,Ae,Qe){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Z=Z.get(ee)||null,F(j,Z,""+Ae,Qe);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case H:return Z=Z.get(Ae.key===null?ee:Ae.key)||null,B(j,Z,Ae,Qe);case I:return Z=Z.get(Ae.key===null?ee:Ae.key)||null,re(j,Z,Ae,Qe);case ae:var tt=Ae._init;return ze(Z,j,ee,tt(Ae._payload),Qe)}if(Xe(Ae)||ce(Ae))return Z=Z.get(ee)||null,Se(j,Z,Ae,Qe,null);Ca(j,Ae)}return null}function We(Z,j,ee,Ae){for(var Qe=null,tt=null,nt=j,lt=j=0,ln=null;nt!==null&&lt<ee.length;lt++){nt.index>lt?(ln=nt,nt=null):ln=nt.sibling;var Ct=ye(Z,nt,ee[lt],Ae);if(Ct===null){nt===null&&(nt=ln);break}n&&nt&&Ct.alternate===null&&i(Z,nt),j=g(Ct,j,lt),tt===null?Qe=Ct:tt.sibling=Ct,tt=Ct,nt=ln}if(lt===ee.length)return o(Z,nt),Gt&&Ur(Z,lt),Qe;if(nt===null){for(;lt<ee.length;lt++)nt=Ee(Z,ee[lt],Ae),nt!==null&&(j=g(nt,j,lt),tt===null?Qe=nt:tt.sibling=nt,tt=nt);return Gt&&Ur(Z,lt),Qe}for(nt=c(Z,nt);lt<ee.length;lt++)ln=ze(nt,Z,lt,ee[lt],Ae),ln!==null&&(n&&ln.alternate!==null&&nt.delete(ln.key===null?lt:ln.key),j=g(ln,j,lt),tt===null?Qe=ln:tt.sibling=ln,tt=ln);return n&&nt.forEach(function(gr){return i(Z,gr)}),Gt&&Ur(Z,lt),Qe}function qe(Z,j,ee,Ae){var Qe=ce(ee);if(typeof Qe!="function")throw Error(t(150));if(ee=Qe.call(ee),ee==null)throw Error(t(151));for(var tt=Qe=null,nt=j,lt=j=0,ln=null,Ct=ee.next();nt!==null&&!Ct.done;lt++,Ct=ee.next()){nt.index>lt?(ln=nt,nt=null):ln=nt.sibling;var gr=ye(Z,nt,Ct.value,Ae);if(gr===null){nt===null&&(nt=ln);break}n&&nt&&gr.alternate===null&&i(Z,nt),j=g(gr,j,lt),tt===null?Qe=gr:tt.sibling=gr,tt=gr,nt=ln}if(Ct.done)return o(Z,nt),Gt&&Ur(Z,lt),Qe;if(nt===null){for(;!Ct.done;lt++,Ct=ee.next())Ct=Ee(Z,Ct.value,Ae),Ct!==null&&(j=g(Ct,j,lt),tt===null?Qe=Ct:tt.sibling=Ct,tt=Ct);return Gt&&Ur(Z,lt),Qe}for(nt=c(Z,nt);!Ct.done;lt++,Ct=ee.next())Ct=ze(nt,Z,lt,Ct.value,Ae),Ct!==null&&(n&&Ct.alternate!==null&&nt.delete(Ct.key===null?lt:Ct.key),j=g(Ct,j,lt),tt===null?Qe=Ct:tt.sibling=Ct,tt=Ct);return n&&nt.forEach(function(H_){return i(Z,H_)}),Gt&&Ur(Z,lt),Qe}function Yt(Z,j,ee,Ae){if(typeof ee=="object"&&ee!==null&&ee.type===k&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case H:e:{for(var Qe=ee.key,tt=j;tt!==null;){if(tt.key===Qe){if(Qe=ee.type,Qe===k){if(tt.tag===7){o(Z,tt.sibling),j=h(tt,ee.props.children),j.return=Z,Z=j;break e}}else if(tt.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===ae&&Rf(Qe)===tt.type){o(Z,tt.sibling),j=h(tt,ee.props),j.ref=wo(Z,tt,ee),j.return=Z,Z=j;break e}o(Z,tt);break}else i(Z,tt);tt=tt.sibling}ee.type===k?(j=Gr(ee.props.children,Z.mode,Ae,ee.key),j.return=Z,Z=j):(Ae=Ja(ee.type,ee.key,ee.props,null,Z.mode,Ae),Ae.ref=wo(Z,j,ee),Ae.return=Z,Z=Ae)}return T(Z);case I:e:{for(tt=ee.key;j!==null;){if(j.key===tt)if(j.tag===4&&j.stateNode.containerInfo===ee.containerInfo&&j.stateNode.implementation===ee.implementation){o(Z,j.sibling),j=h(j,ee.children||[]),j.return=Z,Z=j;break e}else{o(Z,j);break}else i(Z,j);j=j.sibling}j=Tu(ee,Z.mode,Ae),j.return=Z,Z=j}return T(Z);case ae:return tt=ee._init,Yt(Z,j,tt(ee._payload),Ae)}if(Xe(ee))return We(Z,j,ee,Ae);if(ce(ee))return qe(Z,j,ee,Ae);Ca(Z,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,j!==null&&j.tag===6?(o(Z,j.sibling),j=h(j,ee),j.return=Z,Z=j):(o(Z,j),j=wu(ee,Z.mode,Ae),j.return=Z,Z=j),T(Z)):o(Z,j)}return Yt}var Ms=Cf(!0),Pf=Cf(!1),Pa=sr(null),Na=null,Ss=null,Ic=null;function Uc(){Ic=Ss=Na=null}function Fc(n){var i=Pa.current;Ht(Pa),n._currentValue=i}function kc(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function Es(n,i){Na=n,Ic=Ss=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Dn=!0),n.firstContext=null)}function Qn(n){var i=n._currentValue;if(Ic!==n)if(n={context:n,memoizedValue:i,next:null},Ss===null){if(Na===null)throw Error(t(308));Ss=n,Na.dependencies={lanes:0,firstContext:n}}else Ss=Ss.next=n;return i}var Fr=null;function Oc(n){Fr===null?Fr=[n]:Fr.push(n)}function Nf(n,i,o,c){var h=i.interleaved;return h===null?(o.next=o,Oc(i)):(o.next=h.next,h.next=o),i.interleaved=o,Ui(n,c)}function Ui(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var lr=!1;function zc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lf(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Fi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function cr(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,Ui(n,o)}return h=c.interleaved,h===null?(i.next=i,Oc(c)):(i.next=h.next,h.next=i),c.interleaved=i,Ui(n,o)}function La(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Jl(n,o)}}function Df(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var h=null,g=null;if(o=o.firstBaseUpdate,o!==null){do{var T={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};g===null?h=g=T:g=g.next=T,o=o.next}while(o!==null);g===null?h=g=i:g=g.next=i}else h=g=i;o={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:g,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function Da(n,i,o,c){var h=n.updateQueue;lr=!1;var g=h.firstBaseUpdate,T=h.lastBaseUpdate,F=h.shared.pending;if(F!==null){h.shared.pending=null;var B=F,re=B.next;B.next=null,T===null?g=re:T.next=re,T=B;var Se=n.alternate;Se!==null&&(Se=Se.updateQueue,F=Se.lastBaseUpdate,F!==T&&(F===null?Se.firstBaseUpdate=re:F.next=re,Se.lastBaseUpdate=B))}if(g!==null){var Ee=h.baseState;T=0,Se=re=B=null,F=g;do{var ye=F.lane,ze=F.eventTime;if((c&ye)===ye){Se!==null&&(Se=Se.next={eventTime:ze,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var We=n,qe=F;switch(ye=i,ze=o,qe.tag){case 1:if(We=qe.payload,typeof We=="function"){Ee=We.call(ze,Ee,ye);break e}Ee=We;break e;case 3:We.flags=We.flags&-65537|128;case 0:if(We=qe.payload,ye=typeof We=="function"?We.call(ze,Ee,ye):We,ye==null)break e;Ee=te({},Ee,ye);break e;case 2:lr=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,ye=h.effects,ye===null?h.effects=[F]:ye.push(F))}else ze={eventTime:ze,lane:ye,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Se===null?(re=Se=ze,B=Ee):Se=Se.next=ze,T|=ye;if(F=F.next,F===null){if(F=h.shared.pending,F===null)break;ye=F,F=ye.next,ye.next=null,h.lastBaseUpdate=ye,h.shared.pending=null}}while(!0);if(Se===null&&(B=Ee),h.baseState=B,h.firstBaseUpdate=re,h.lastBaseUpdate=Se,i=h.shared.interleaved,i!==null){h=i;do T|=h.lane,h=h.next;while(h!==i)}else g===null&&(h.shared.lanes=0);zr|=T,n.lanes=T,n.memoizedState=Ee}}function If(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],h=c.callback;if(h!==null){if(c.callback=null,c=o,typeof h!="function")throw Error(t(191,h));h.call(c)}}}var To={},Si=sr(To),bo=sr(To),Ao=sr(To);function kr(n){if(n===To)throw Error(t(174));return n}function Bc(n,i){switch(Ot(Ao,i),Ot(bo,n),Ot(Si,To),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ye(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ye(i,n)}Ht(Si),Ot(Si,i)}function ws(){Ht(Si),Ht(bo),Ht(Ao)}function Uf(n){kr(Ao.current);var i=kr(Si.current),o=Ye(i,n.type);i!==o&&(Ot(bo,n),Ot(Si,o))}function Hc(n){bo.current===n&&(Ht(Si),Ht(bo))}var jt=sr(0);function Ia(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Vc=[];function Gc(){for(var n=0;n<Vc.length;n++)Vc[n]._workInProgressVersionPrimary=null;Vc.length=0}var Ua=b.ReactCurrentDispatcher,jc=b.ReactCurrentBatchConfig,Or=0,Wt=null,Jt=null,on=null,Fa=!1,Ro=!1,Co=0,c_=0;function _n(){throw Error(t(321))}function Wc(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!oi(n[o],i[o]))return!1;return!0}function Xc(n,i,o,c,h,g){if(Or=g,Wt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ua.current=n===null||n.memoizedState===null?f_:p_,n=o(c,h),Ro){g=0;do{if(Ro=!1,Co=0,25<=g)throw Error(t(301));g+=1,on=Jt=null,i.updateQueue=null,Ua.current=m_,n=o(c,h)}while(Ro)}if(Ua.current=za,i=Jt!==null&&Jt.next!==null,Or=0,on=Jt=Wt=null,Fa=!1,i)throw Error(t(300));return n}function Yc(){var n=Co!==0;return Co=0,n}function Ei(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?Wt.memoizedState=on=n:on=on.next=n,on}function Jn(){if(Jt===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=Jt.next;var i=on===null?Wt.memoizedState:on.next;if(i!==null)on=i,Jt=n;else{if(n===null)throw Error(t(310));Jt=n,n={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},on===null?Wt.memoizedState=on=n:on=on.next=n}return on}function Po(n,i){return typeof i=="function"?i(n):i}function $c(n){var i=Jn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=Jt,h=c.baseQueue,g=o.pending;if(g!==null){if(h!==null){var T=h.next;h.next=g.next,g.next=T}c.baseQueue=h=g,o.pending=null}if(h!==null){g=h.next,c=c.baseState;var F=T=null,B=null,re=g;do{var Se=re.lane;if((Or&Se)===Se)B!==null&&(B=B.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),c=re.hasEagerState?re.eagerState:n(c,re.action);else{var Ee={lane:Se,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};B===null?(F=B=Ee,T=c):B=B.next=Ee,Wt.lanes|=Se,zr|=Se}re=re.next}while(re!==null&&re!==g);B===null?T=c:B.next=F,oi(c,i.memoizedState)||(Dn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=B,o.lastRenderedState=c}if(n=o.interleaved,n!==null){h=n;do g=h.lane,Wt.lanes|=g,zr|=g,h=h.next;while(h!==n)}else h===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function qc(n){var i=Jn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,h=o.pending,g=i.memoizedState;if(h!==null){o.pending=null;var T=h=h.next;do g=n(g,T.action),T=T.next;while(T!==h);oi(g,i.memoizedState)||(Dn=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),o.lastRenderedState=g}return[g,c]}function Ff(){}function kf(n,i){var o=Wt,c=Jn(),h=i(),g=!oi(c.memoizedState,h);if(g&&(c.memoizedState=h,Dn=!0),c=c.queue,Kc(Bf.bind(null,o,c,n),[n]),c.getSnapshot!==i||g||on!==null&&on.memoizedState.tag&1){if(o.flags|=2048,No(9,zf.bind(null,o,c,h,i),void 0,null),an===null)throw Error(t(349));(Or&30)!==0||Of(o,i,h)}return h}function Of(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function zf(n,i,o,c){i.value=o,i.getSnapshot=c,Hf(i)&&Vf(n)}function Bf(n,i,o){return o(function(){Hf(i)&&Vf(n)})}function Hf(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!oi(n,o)}catch{return!0}}function Vf(n){var i=Ui(n,1);i!==null&&di(i,n,1,-1)}function Gf(n){var i=Ei();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:n},i.queue=n,n=n.dispatch=h_.bind(null,Wt,n),[i.memoizedState,n]}function No(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function jf(){return Jn().memoizedState}function ka(n,i,o,c){var h=Ei();Wt.flags|=n,h.memoizedState=No(1|i,o,void 0,c===void 0?null:c)}function Oa(n,i,o,c){var h=Jn();c=c===void 0?null:c;var g=void 0;if(Jt!==null){var T=Jt.memoizedState;if(g=T.destroy,c!==null&&Wc(c,T.deps)){h.memoizedState=No(i,o,g,c);return}}Wt.flags|=n,h.memoizedState=No(1|i,o,g,c)}function Wf(n,i){return ka(8390656,8,n,i)}function Kc(n,i){return Oa(2048,8,n,i)}function Xf(n,i){return Oa(4,2,n,i)}function Yf(n,i){return Oa(4,4,n,i)}function $f(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function qf(n,i,o){return o=o!=null?o.concat([n]):null,Oa(4,4,$f.bind(null,i,n),o)}function Zc(){}function Kf(n,i){var o=Jn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Wc(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function Zf(n,i){var o=Jn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Wc(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function Qf(n,i,o){return(Or&21)===0?(n.baseState&&(n.baseState=!1,Dn=!0),n.memoizedState=o):(oi(o,i)||(o=En(),Wt.lanes|=o,zr|=o,n.baseState=!0),i)}function u_(n,i){var o=Lt;Lt=o!==0&&4>o?o:4,n(!0);var c=jc.transition;jc.transition={};try{n(!1),i()}finally{Lt=o,jc.transition=c}}function Jf(){return Jn().memoizedState}function d_(n,i,o){var c=fr(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},ep(n))tp(i,o);else if(o=Nf(n,i,o,c),o!==null){var h=Tn();di(o,n,c,h),np(o,i,c)}}function h_(n,i,o){var c=fr(n),h={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(ep(n))tp(i,h);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var T=i.lastRenderedState,F=g(T,o);if(h.hasEagerState=!0,h.eagerState=F,oi(F,T)){var B=i.interleaved;B===null?(h.next=h,Oc(i)):(h.next=B.next,B.next=h),i.interleaved=h;return}}catch{}finally{}o=Nf(n,i,h,c),o!==null&&(h=Tn(),di(o,n,c,h),np(o,i,c))}}function ep(n){var i=n.alternate;return n===Wt||i!==null&&i===Wt}function tp(n,i){Ro=Fa=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function np(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Jl(n,o)}}var za={readContext:Qn,useCallback:_n,useContext:_n,useEffect:_n,useImperativeHandle:_n,useInsertionEffect:_n,useLayoutEffect:_n,useMemo:_n,useReducer:_n,useRef:_n,useState:_n,useDebugValue:_n,useDeferredValue:_n,useTransition:_n,useMutableSource:_n,useSyncExternalStore:_n,useId:_n,unstable_isNewReconciler:!1},f_={readContext:Qn,useCallback:function(n,i){return Ei().memoizedState=[n,i===void 0?null:i],n},useContext:Qn,useEffect:Wf,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,ka(4194308,4,$f.bind(null,i,n),o)},useLayoutEffect:function(n,i){return ka(4194308,4,n,i)},useInsertionEffect:function(n,i){return ka(4,2,n,i)},useMemo:function(n,i){var o=Ei();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=Ei();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=d_.bind(null,Wt,n),[c.memoizedState,n]},useRef:function(n){var i=Ei();return n={current:n},i.memoizedState=n},useState:Gf,useDebugValue:Zc,useDeferredValue:function(n){return Ei().memoizedState=n},useTransition:function(){var n=Gf(!1),i=n[0];return n=u_.bind(null,n[1]),Ei().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=Wt,h=Ei();if(Gt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),an===null)throw Error(t(349));(Or&30)!==0||Of(c,i,o)}h.memoizedState=o;var g={value:o,getSnapshot:i};return h.queue=g,Wf(Bf.bind(null,c,g,n),[n]),c.flags|=2048,No(9,zf.bind(null,c,g,o,i),void 0,null),o},useId:function(){var n=Ei(),i=an.identifierPrefix;if(Gt){var o=Ii,c=Di;o=(c&~(1<<32-pt(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Co++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=c_++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},p_={readContext:Qn,useCallback:Kf,useContext:Qn,useEffect:Kc,useImperativeHandle:qf,useInsertionEffect:Xf,useLayoutEffect:Yf,useMemo:Zf,useReducer:$c,useRef:jf,useState:function(){return $c(Po)},useDebugValue:Zc,useDeferredValue:function(n){var i=Jn();return Qf(i,Jt.memoizedState,n)},useTransition:function(){var n=$c(Po)[0],i=Jn().memoizedState;return[n,i]},useMutableSource:Ff,useSyncExternalStore:kf,useId:Jf,unstable_isNewReconciler:!1},m_={readContext:Qn,useCallback:Kf,useContext:Qn,useEffect:Kc,useImperativeHandle:qf,useInsertionEffect:Xf,useLayoutEffect:Yf,useMemo:Zf,useReducer:qc,useRef:jf,useState:function(){return qc(Po)},useDebugValue:Zc,useDeferredValue:function(n){var i=Jn();return Jt===null?i.memoizedState=n:Qf(i,Jt.memoizedState,n)},useTransition:function(){var n=qc(Po)[0],i=Jn().memoizedState;return[n,i]},useMutableSource:Ff,useSyncExternalStore:kf,useId:Jf,unstable_isNewReconciler:!1};function li(n,i){if(n&&n.defaultProps){i=te({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function Qc(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:te({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Ba={isMounted:function(n){return(n=n._reactInternals)?vi(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=Tn(),h=fr(n),g=Fi(c,h);g.payload=i,o!=null&&(g.callback=o),i=cr(n,g,h),i!==null&&(di(i,n,h,c),La(i,n,h))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=Tn(),h=fr(n),g=Fi(c,h);g.tag=1,g.payload=i,o!=null&&(g.callback=o),i=cr(n,g,h),i!==null&&(di(i,n,h,c),La(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Tn(),c=fr(n),h=Fi(o,c);h.tag=2,i!=null&&(h.callback=i),i=cr(n,h,c),i!==null&&(di(i,n,c,o),La(i,n,c))}};function ip(n,i,o,c,h,g,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,g,T):i.prototype&&i.prototype.isPureReactComponent?!_o(o,c)||!_o(h,g):!0}function rp(n,i,o){var c=!1,h=or,g=i.contextType;return typeof g=="object"&&g!==null?g=Qn(g):(h=Ln(i)?Dr:gn.current,c=i.contextTypes,g=(c=c!=null)?_s(n,h):or),i=new i(o,g),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ba,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=g),i}function sp(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&Ba.enqueueReplaceState(i,i.state,null)}function Jc(n,i,o,c){var h=n.stateNode;h.props=o,h.state=n.memoizedState,h.refs={},zc(n);var g=i.contextType;typeof g=="object"&&g!==null?h.context=Qn(g):(g=Ln(i)?Dr:gn.current,h.context=_s(n,g)),h.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Qc(n,i,g,o),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Ba.enqueueReplaceState(h,h.state,null),Da(n,o,h,c),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function Ts(n,i){try{var o="",c=i;do o+=fe(c),c=c.return;while(c);var h=o}catch(g){h=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:i,stack:h,digest:null}}function eu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function tu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var g_=typeof WeakMap=="function"?WeakMap:Map;function op(n,i,o){o=Fi(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){Ya||(Ya=!0,gu=c),tu(n,i)},o}function ap(n,i,o){o=Fi(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var h=i.value;o.payload=function(){return c(h)},o.callback=function(){tu(n,i)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(o.callback=function(){tu(n,i),typeof c!="function"&&(dr===null?dr=new Set([this]):dr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),o}function lp(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new g_;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(o)||(h.add(o),n=P_.bind(null,n,i,o),i.then(n,n))}function cp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function up(n,i,o,c,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Fi(-1,1),i.tag=2,cr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var __=b.ReactCurrentOwner,Dn=!1;function wn(n,i,o,c){i.child=n===null?Pf(i,null,o,c):Ms(i,n.child,o,c)}function dp(n,i,o,c,h){o=o.render;var g=i.ref;return Es(i,h),c=Xc(n,i,o,c,g,h),o=Yc(),n!==null&&!Dn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,ki(n,i,h)):(Gt&&o&&Cc(i),i.flags|=1,wn(n,i,c,h),i.child)}function hp(n,i,o,c,h){if(n===null){var g=o.type;return typeof g=="function"&&!Eu(g)&&g.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=g,fp(n,i,g,c,h)):(n=Ja(o.type,null,c,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(g=n.child,(n.lanes&h)===0){var T=g.memoizedProps;if(o=o.compare,o=o!==null?o:_o,o(T,c)&&n.ref===i.ref)return ki(n,i,h)}return i.flags|=1,n=mr(g,c),n.ref=i.ref,n.return=i,i.child=n}function fp(n,i,o,c,h){if(n!==null){var g=n.memoizedProps;if(_o(g,c)&&n.ref===i.ref)if(Dn=!1,i.pendingProps=c=g,(n.lanes&h)!==0)(n.flags&131072)!==0&&(Dn=!0);else return i.lanes=n.lanes,ki(n,i,h)}return nu(n,i,o,c,h)}function pp(n,i,o){var c=i.pendingProps,h=c.children,g=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(As,Wn),Wn|=o;else{if((o&1073741824)===0)return n=g!==null?g.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(As,Wn),Wn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=g!==null?g.baseLanes:o,Ot(As,Wn),Wn|=c}else g!==null?(c=g.baseLanes|o,i.memoizedState=null):c=o,Ot(As,Wn),Wn|=c;return wn(n,i,h,o),i.child}function mp(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function nu(n,i,o,c,h){var g=Ln(o)?Dr:gn.current;return g=_s(i,g),Es(i,h),o=Xc(n,i,o,c,g,h),c=Yc(),n!==null&&!Dn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,ki(n,i,h)):(Gt&&c&&Cc(i),i.flags|=1,wn(n,i,o,h),i.child)}function gp(n,i,o,c,h){if(Ln(o)){var g=!0;wa(i)}else g=!1;if(Es(i,h),i.stateNode===null)Va(n,i),rp(i,o,c),Jc(i,o,c,h),c=!0;else if(n===null){var T=i.stateNode,F=i.memoizedProps;T.props=F;var B=T.context,re=o.contextType;typeof re=="object"&&re!==null?re=Qn(re):(re=Ln(o)?Dr:gn.current,re=_s(i,re));var Se=o.getDerivedStateFromProps,Ee=typeof Se=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ee||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==c||B!==re)&&sp(i,T,c,re),lr=!1;var ye=i.memoizedState;T.state=ye,Da(i,c,T,h),B=i.memoizedState,F!==c||ye!==B||Nn.current||lr?(typeof Se=="function"&&(Qc(i,o,Se,c),B=i.memoizedState),(F=lr||ip(i,o,F,c,ye,B,re))?(Ee||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=B),T.props=c,T.state=B,T.context=re,c=F):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,Lf(n,i),F=i.memoizedProps,re=i.type===i.elementType?F:li(i.type,F),T.props=re,Ee=i.pendingProps,ye=T.context,B=o.contextType,typeof B=="object"&&B!==null?B=Qn(B):(B=Ln(o)?Dr:gn.current,B=_s(i,B));var ze=o.getDerivedStateFromProps;(Se=typeof ze=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==Ee||ye!==B)&&sp(i,T,c,B),lr=!1,ye=i.memoizedState,T.state=ye,Da(i,c,T,h);var We=i.memoizedState;F!==Ee||ye!==We||Nn.current||lr?(typeof ze=="function"&&(Qc(i,o,ze,c),We=i.memoizedState),(re=lr||ip(i,o,re,c,ye,We,B)||!1)?(Se||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,We,B),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,We,B)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=We),T.props=c,T.state=We,T.context=B,c=re):(typeof T.componentDidUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),c=!1)}return iu(n,i,o,c,g,h)}function iu(n,i,o,c,h,g){mp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return h&&Mf(i,o,!1),ki(n,i,g);c=i.stateNode,__.current=i;var F=T&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Ms(i,n.child,null,g),i.child=Ms(i,null,F,g)):wn(n,i,F,g),i.memoizedState=c.state,h&&Mf(i,o,!0),i.child}function _p(n){var i=n.stateNode;i.pendingContext?vf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&vf(n,i.context,!1),Bc(n,i.containerInfo)}function xp(n,i,o,c,h){return ys(),Dc(h),i.flags|=256,wn(n,i,o,c),i.child}var ru={dehydrated:null,treeContext:null,retryLane:0};function su(n){return{baseLanes:n,cachePool:null,transitions:null}}function vp(n,i,o){var c=i.pendingProps,h=jt.current,g=!1,T=(i.flags&128)!==0,F;if((F=T)||(F=n!==null&&n.memoizedState===null?!1:(h&2)!==0),F?(g=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),Ot(jt,h&1),n===null)return Lc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,g?(c=i.mode,g=i.child,T={mode:"hidden",children:T},(c&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=T):g=el(T,c,0,null),n=Gr(n,c,o,null),g.return=i,n.return=i,g.sibling=n,i.child=g,i.child.memoizedState=su(o),i.memoizedState=ru,n):ou(i,T));if(h=n.memoizedState,h!==null&&(F=h.dehydrated,F!==null))return x_(n,i,T,c,F,h,o);if(g){g=c.fallback,T=i.mode,h=n.child,F=h.sibling;var B={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==h?(c=i.child,c.childLanes=0,c.pendingProps=B,i.deletions=null):(c=mr(h,B),c.subtreeFlags=h.subtreeFlags&14680064),F!==null?g=mr(F,g):(g=Gr(g,T,o,null),g.flags|=2),g.return=i,c.return=i,c.sibling=g,i.child=c,c=g,g=i.child,T=n.child.memoizedState,T=T===null?su(o):{baseLanes:T.baseLanes|o,cachePool:null,transitions:T.transitions},g.memoizedState=T,g.childLanes=n.childLanes&~o,i.memoizedState=ru,c}return g=n.child,n=g.sibling,c=mr(g,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function ou(n,i){return i=el({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Ha(n,i,o,c){return c!==null&&Dc(c),Ms(i,n.child,null,o),n=ou(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function x_(n,i,o,c,h,g,T){if(o)return i.flags&256?(i.flags&=-257,c=eu(Error(t(422))),Ha(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(g=c.fallback,h=i.mode,c=el({mode:"visible",children:c.children},h,0,null),g=Gr(g,h,T,null),g.flags|=2,c.return=i,g.return=i,c.sibling=g,i.child=c,(i.mode&1)!==0&&Ms(i,n.child,null,T),i.child.memoizedState=su(T),i.memoizedState=ru,g);if((i.mode&1)===0)return Ha(n,i,T,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var F=c.dgst;return c=F,g=Error(t(419)),c=eu(g,c,void 0),Ha(n,i,T,c)}if(F=(T&n.childLanes)!==0,Dn||F){if(c=an,c!==null){switch(T&-T){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|T))!==0?0:h,h!==0&&h!==g.retryLane&&(g.retryLane=h,Ui(n,h),di(c,n,h,-1))}return Su(),c=eu(Error(t(421))),Ha(n,i,T,c)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=N_.bind(null,n),h._reactRetry=i,null):(n=g.treeContext,jn=rr(h.nextSibling),Gn=i,Gt=!0,ai=null,n!==null&&(Kn[Zn++]=Di,Kn[Zn++]=Ii,Kn[Zn++]=Ir,Di=n.id,Ii=n.overflow,Ir=i),i=ou(i,c.children),i.flags|=4096,i)}function yp(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),kc(n.return,i,o)}function au(n,i,o,c,h){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:h}:(g.isBackwards=i,g.rendering=null,g.renderingStartTime=0,g.last=c,g.tail=o,g.tailMode=h)}function Mp(n,i,o){var c=i.pendingProps,h=c.revealOrder,g=c.tail;if(wn(n,i,c.children,o),c=jt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&yp(n,o,i);else if(n.tag===19)yp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ot(jt,c),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(o=i.child,h=null;o!==null;)n=o.alternate,n!==null&&Ia(n)===null&&(h=o),o=o.sibling;o=h,o===null?(h=i.child,i.child=null):(h=o.sibling,o.sibling=null),au(i,!1,h,o,g);break;case"backwards":for(o=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&Ia(n)===null){i.child=h;break}n=h.sibling,h.sibling=o,o=h,h=n}au(i,!0,o,null,g);break;case"together":au(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Va(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function ki(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),zr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=mr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=mr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function v_(n,i,o){switch(i.tag){case 3:_p(i),ys();break;case 5:Uf(i);break;case 1:Ln(i.type)&&wa(i);break;case 4:Bc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,h=i.memoizedProps.value;Ot(Pa,c._currentValue),c._currentValue=h;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ot(jt,jt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?vp(n,i,o):(Ot(jt,jt.current&1),n=ki(n,i,o),n!==null?n.sibling:null);Ot(jt,jt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Mp(n,i,o);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Ot(jt,jt.current),c)break;return null;case 22:case 23:return i.lanes=0,pp(n,i,o)}return ki(n,i,o)}var Sp,lu,Ep,wp;Sp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},lu=function(){},Ep=function(n,i,o,c){var h=n.memoizedProps;if(h!==c){n=i.stateNode,kr(Si.current);var g=null;switch(o){case"input":h=V(n,h),c=V(n,c),g=[];break;case"select":h=te({},h,{value:void 0}),c=te({},c,{value:void 0}),g=[];break;case"textarea":h=A(n,h),c=A(n,c),g=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Ma)}vt(o,c);var T;o=null;for(re in h)if(!c.hasOwnProperty(re)&&h.hasOwnProperty(re)&&h[re]!=null)if(re==="style"){var F=h[re];for(T in F)F.hasOwnProperty(T)&&(o||(o={}),o[T]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(a.hasOwnProperty(re)?g||(g=[]):(g=g||[]).push(re,null));for(re in c){var B=c[re];if(F=h!=null?h[re]:void 0,c.hasOwnProperty(re)&&B!==F&&(B!=null||F!=null))if(re==="style")if(F){for(T in F)!F.hasOwnProperty(T)||B&&B.hasOwnProperty(T)||(o||(o={}),o[T]="");for(T in B)B.hasOwnProperty(T)&&F[T]!==B[T]&&(o||(o={}),o[T]=B[T])}else o||(g||(g=[]),g.push(re,o)),o=B;else re==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,F=F?F.__html:void 0,B!=null&&F!==B&&(g=g||[]).push(re,B)):re==="children"?typeof B!="string"&&typeof B!="number"||(g=g||[]).push(re,""+B):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(a.hasOwnProperty(re)?(B!=null&&re==="onScroll"&&Bt("scroll",n),g||F===B||(g=[])):(g=g||[]).push(re,B))}o&&(g=g||[]).push("style",o);var re=g;(i.updateQueue=re)&&(i.flags|=4)}},wp=function(n,i,o,c){o!==c&&(i.flags|=4)};function Lo(n,i){if(!Gt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function xn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var h=n.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function y_(n,i,o){var c=i.pendingProps;switch(Pc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xn(i),null;case 1:return Ln(i.type)&&Ea(),xn(i),null;case 3:return c=i.stateNode,ws(),Ht(Nn),Ht(gn),Gc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Ra(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ai!==null&&(vu(ai),ai=null))),lu(n,i),xn(i),null;case 5:Hc(i);var h=kr(Ao.current);if(o=i.type,n!==null&&i.stateNode!=null)Ep(n,i,o,c,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return xn(i),null}if(n=kr(Si.current),Ra(i)){c=i.stateNode,o=i.type;var g=i.memoizedProps;switch(c[Mi]=i,c[So]=g,n=(i.mode&1)!==0,o){case"dialog":Bt("cancel",c),Bt("close",c);break;case"iframe":case"object":case"embed":Bt("load",c);break;case"video":case"audio":for(h=0;h<vo.length;h++)Bt(vo[h],c);break;case"source":Bt("error",c);break;case"img":case"image":case"link":Bt("error",c),Bt("load",c);break;case"details":Bt("toggle",c);break;case"input":ft(c,g),Bt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!g.multiple},Bt("invalid",c);break;case"textarea":ne(c,g),Bt("invalid",c)}vt(o,g),h=null;for(var T in g)if(g.hasOwnProperty(T)){var F=g[T];T==="children"?typeof F=="string"?c.textContent!==F&&(g.suppressHydrationWarning!==!0&&ya(c.textContent,F,n),h=["children",F]):typeof F=="number"&&c.textContent!==""+F&&(g.suppressHydrationWarning!==!0&&ya(c.textContent,F,n),h=["children",""+F]):a.hasOwnProperty(T)&&F!=null&&T==="onScroll"&&Bt("scroll",c)}switch(o){case"input":$(c),Fe(c,g,!0);break;case"textarea":$(c),ve(c);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(c.onclick=Ma)}c=h,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=me(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(o,{is:c.is}):(n=T.createElement(o),o==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,o),n[Mi]=i,n[So]=c,Sp(n,i,!1,!1),i.stateNode=n;e:{switch(T=dt(o,c),o){case"dialog":Bt("cancel",n),Bt("close",n),h=c;break;case"iframe":case"object":case"embed":Bt("load",n),h=c;break;case"video":case"audio":for(h=0;h<vo.length;h++)Bt(vo[h],n);h=c;break;case"source":Bt("error",n),h=c;break;case"img":case"image":case"link":Bt("error",n),Bt("load",n),h=c;break;case"details":Bt("toggle",n),h=c;break;case"input":ft(n,c),h=V(n,c),Bt("invalid",n);break;case"option":h=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},h=te({},c,{value:void 0}),Bt("invalid",n);break;case"textarea":ne(n,c),h=A(n,c),Bt("invalid",n);break;default:h=c}vt(o,h),F=h;for(g in F)if(F.hasOwnProperty(g)){var B=F[g];g==="style"?ot(n,B):g==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,B!=null&&Be(n,B)):g==="children"?typeof B=="string"?(o!=="textarea"||B!=="")&&xt(n,B):typeof B=="number"&&xt(n,""+B):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(a.hasOwnProperty(g)?B!=null&&g==="onScroll"&&Bt("scroll",n):B!=null&&N(n,g,B,T))}switch(o){case"input":$(n),Fe(n,c,!1);break;case"textarea":$(n),ve(n);break;case"option":c.value!=null&&n.setAttribute("value",""+we(c.value));break;case"select":n.multiple=!!c.multiple,g=c.value,g!=null?L(n,!!c.multiple,g,!1):c.defaultValue!=null&&L(n,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=Ma)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return xn(i),null;case 6:if(n&&i.stateNode!=null)wp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=kr(Ao.current),kr(Si.current),Ra(i)){if(c=i.stateNode,o=i.memoizedProps,c[Mi]=i,(g=c.nodeValue!==o)&&(n=Gn,n!==null))switch(n.tag){case 3:ya(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ya(c.nodeValue,o,(n.mode&1)!==0)}g&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Mi]=i,i.stateNode=c}return xn(i),null;case 13:if(Ht(jt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Gt&&jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Af(),ys(),i.flags|=98560,g=!1;else if(g=Ra(i),c!==null&&c.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[Mi]=i}else ys(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;xn(i),g=!1}else ai!==null&&(vu(ai),ai=null),g=!0;if(!g)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(jt.current&1)!==0?en===0&&(en=3):Su())),i.updateQueue!==null&&(i.flags|=4),xn(i),null);case 4:return ws(),lu(n,i),n===null&&yo(i.stateNode.containerInfo),xn(i),null;case 10:return Fc(i.type._context),xn(i),null;case 17:return Ln(i.type)&&Ea(),xn(i),null;case 19:if(Ht(jt),g=i.memoizedState,g===null)return xn(i),null;if(c=(i.flags&128)!==0,T=g.rendering,T===null)if(c)Lo(g,!1);else{if(en!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Ia(n),T!==null){for(i.flags|=128,Lo(g,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)g=o,n=c,g.flags&=14680066,T=g.alternate,T===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=T.childLanes,g.lanes=T.lanes,g.child=T.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=T.memoizedProps,g.memoizedState=T.memoizedState,g.updateQueue=T.updateQueue,g.type=T.type,n=T.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Ot(jt,jt.current&1|2),i.child}n=n.sibling}g.tail!==null&&be()>Rs&&(i.flags|=128,c=!0,Lo(g,!1),i.lanes=4194304)}else{if(!c)if(n=Ia(T),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Lo(g,!0),g.tail===null&&g.tailMode==="hidden"&&!T.alternate&&!Gt)return xn(i),null}else 2*be()-g.renderingStartTime>Rs&&o!==1073741824&&(i.flags|=128,c=!0,Lo(g,!1),i.lanes=4194304);g.isBackwards?(T.sibling=i.child,i.child=T):(o=g.last,o!==null?o.sibling=T:i.child=T,g.last=T)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=be(),i.sibling=null,o=jt.current,Ot(jt,c?o&1|2:o&1),i):(xn(i),null);case 22:case 23:return Mu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Wn&1073741824)!==0&&(xn(i),i.subtreeFlags&6&&(i.flags|=8192)):xn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function M_(n,i){switch(Pc(i),i.tag){case 1:return Ln(i.type)&&Ea(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ws(),Ht(Nn),Ht(gn),Gc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Hc(i),null;case 13:if(Ht(jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ys()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ht(jt),null;case 4:return ws(),null;case 10:return Fc(i.type._context),null;case 22:case 23:return Mu(),null;case 24:return null;default:return null}}var Ga=!1,vn=!1,S_=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function bs(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Xt(n,i,c)}else o.current=null}function cu(n,i,o){try{o()}catch(c){Xt(n,i,c)}}var Tp=!1;function E_(n,i){if(Mc=ca,n=nf(),fc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var h=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{o.nodeType,g.nodeType}catch{o=null;break e}var T=0,F=-1,B=-1,re=0,Se=0,Ee=n,ye=null;t:for(;;){for(var ze;Ee!==o||h!==0&&Ee.nodeType!==3||(F=T+h),Ee!==g||c!==0&&Ee.nodeType!==3||(B=T+c),Ee.nodeType===3&&(T+=Ee.nodeValue.length),(ze=Ee.firstChild)!==null;)ye=Ee,Ee=ze;for(;;){if(Ee===n)break t;if(ye===o&&++re===h&&(F=T),ye===g&&++Se===c&&(B=T),(ze=Ee.nextSibling)!==null)break;Ee=ye,ye=Ee.parentNode}Ee=ze}o=F===-1||B===-1?null:{start:F,end:B}}else o=null}o=o||{start:0,end:0}}else o=null;for(Sc={focusedElem:n,selectionRange:o},ca=!1,Ve=i;Ve!==null;)if(i=Ve,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ve=n;else for(;Ve!==null;){i=Ve;try{var We=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(We!==null){var qe=We.memoizedProps,Yt=We.memoizedState,Z=i.stateNode,j=Z.getSnapshotBeforeUpdate(i.elementType===i.type?qe:li(i.type,qe),Yt);Z.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Xt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ve=n;break}Ve=i.return}return We=Tp,Tp=!1,We}function Do(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&n)===n){var g=h.destroy;h.destroy=void 0,g!==void 0&&cu(i,o,g)}h=h.next}while(h!==c)}}function ja(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function uu(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function bp(n){var i=n.alternate;i!==null&&(n.alternate=null,bp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Mi],delete i[So],delete i[bc],delete i[s_],delete i[o_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Ap(n){return n.tag===5||n.tag===3||n.tag===4}function Rp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Ap(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function du(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=Ma));else if(c!==4&&(n=n.child,n!==null))for(du(n,i,o),n=n.sibling;n!==null;)du(n,i,o),n=n.sibling}function hu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(hu(n,i,o),n=n.sibling;n!==null;)hu(n,i,o),n=n.sibling}var hn=null,ci=!1;function ur(n,i,o){for(o=o.child;o!==null;)Cp(n,i,o),o=o.sibling}function Cp(n,i,o){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Pt,o)}catch{}switch(o.tag){case 5:vn||bs(o,i);case 6:var c=hn,h=ci;hn=null,ur(n,i,o),hn=c,ci=h,hn!==null&&(ci?(n=hn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):hn.removeChild(o.stateNode));break;case 18:hn!==null&&(ci?(n=hn,o=o.stateNode,n.nodeType===8?Tc(n.parentNode,o):n.nodeType===1&&Tc(n,o),uo(n)):Tc(hn,o.stateNode));break;case 4:c=hn,h=ci,hn=o.stateNode.containerInfo,ci=!0,ur(n,i,o),hn=c,ci=h;break;case 0:case 11:case 14:case 15:if(!vn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var g=h,T=g.destroy;g=g.tag,T!==void 0&&((g&2)!==0||(g&4)!==0)&&cu(o,i,T),h=h.next}while(h!==c)}ur(n,i,o);break;case 1:if(!vn&&(bs(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(F){Xt(o,i,F)}ur(n,i,o);break;case 21:ur(n,i,o);break;case 22:o.mode&1?(vn=(c=vn)||o.memoizedState!==null,ur(n,i,o),vn=c):ur(n,i,o);break;default:ur(n,i,o)}}function Pp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new S_),i.forEach(function(c){var h=L_.bind(null,n,c);o.has(c)||(o.add(c),c.then(h,h))})}}function ui(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var h=o[c];try{var g=n,T=i,F=T;e:for(;F!==null;){switch(F.tag){case 5:hn=F.stateNode,ci=!1;break e;case 3:hn=F.stateNode.containerInfo,ci=!0;break e;case 4:hn=F.stateNode.containerInfo,ci=!0;break e}F=F.return}if(hn===null)throw Error(t(160));Cp(g,T,h),hn=null,ci=!1;var B=h.alternate;B!==null&&(B.return=null),h.return=null}catch(re){Xt(h,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Np(i,n),i=i.sibling}function Np(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ui(i,n),wi(n),c&4){try{Do(3,n,n.return),ja(3,n)}catch(qe){Xt(n,n.return,qe)}try{Do(5,n,n.return)}catch(qe){Xt(n,n.return,qe)}}break;case 1:ui(i,n),wi(n),c&512&&o!==null&&bs(o,o.return);break;case 5:if(ui(i,n),wi(n),c&512&&o!==null&&bs(o,o.return),n.flags&32){var h=n.stateNode;try{xt(h,"")}catch(qe){Xt(n,n.return,qe)}}if(c&4&&(h=n.stateNode,h!=null)){var g=n.memoizedProps,T=o!==null?o.memoizedProps:g,F=n.type,B=n.updateQueue;if(n.updateQueue=null,B!==null)try{F==="input"&&g.type==="radio"&&g.name!=null&&et(h,g),dt(F,T);var re=dt(F,g);for(T=0;T<B.length;T+=2){var Se=B[T],Ee=B[T+1];Se==="style"?ot(h,Ee):Se==="dangerouslySetInnerHTML"?Be(h,Ee):Se==="children"?xt(h,Ee):N(h,Se,Ee,re)}switch(F){case"input":it(h,g);break;case"textarea":pe(h,g);break;case"select":var ye=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!g.multiple;var ze=g.value;ze!=null?L(h,!!g.multiple,ze,!1):ye!==!!g.multiple&&(g.defaultValue!=null?L(h,!!g.multiple,g.defaultValue,!0):L(h,!!g.multiple,g.multiple?[]:"",!1))}h[So]=g}catch(qe){Xt(n,n.return,qe)}}break;case 6:if(ui(i,n),wi(n),c&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,g=n.memoizedProps;try{h.nodeValue=g}catch(qe){Xt(n,n.return,qe)}}break;case 3:if(ui(i,n),wi(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{uo(i.containerInfo)}catch(qe){Xt(n,n.return,qe)}break;case 4:ui(i,n),wi(n);break;case 13:ui(i,n),wi(n),h=n.child,h.flags&8192&&(g=h.memoizedState!==null,h.stateNode.isHidden=g,!g||h.alternate!==null&&h.alternate.memoizedState!==null||(mu=be())),c&4&&Pp(n);break;case 22:if(Se=o!==null&&o.memoizedState!==null,n.mode&1?(vn=(re=vn)||Se,ui(i,n),vn=re):ui(i,n),wi(n),c&8192){if(re=n.memoizedState!==null,(n.stateNode.isHidden=re)&&!Se&&(n.mode&1)!==0)for(Ve=n,Se=n.child;Se!==null;){for(Ee=Ve=Se;Ve!==null;){switch(ye=Ve,ze=ye.child,ye.tag){case 0:case 11:case 14:case 15:Do(4,ye,ye.return);break;case 1:bs(ye,ye.return);var We=ye.stateNode;if(typeof We.componentWillUnmount=="function"){c=ye,o=ye.return;try{i=c,We.props=i.memoizedProps,We.state=i.memoizedState,We.componentWillUnmount()}catch(qe){Xt(c,o,qe)}}break;case 5:bs(ye,ye.return);break;case 22:if(ye.memoizedState!==null){Ip(Ee);continue}}ze!==null?(ze.return=ye,Ve=ze):Ip(Ee)}Se=Se.sibling}e:for(Se=null,Ee=n;;){if(Ee.tag===5){if(Se===null){Se=Ee;try{h=Ee.stateNode,re?(g=h.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(F=Ee.stateNode,B=Ee.memoizedProps.style,T=B!=null&&B.hasOwnProperty("display")?B.display:null,F.style.display=rt("display",T))}catch(qe){Xt(n,n.return,qe)}}}else if(Ee.tag===6){if(Se===null)try{Ee.stateNode.nodeValue=re?"":Ee.memoizedProps}catch(qe){Xt(n,n.return,qe)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;Se===Ee&&(Se=null),Ee=Ee.return}Se===Ee&&(Se=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:ui(i,n),wi(n),c&4&&Pp(n);break;case 21:break;default:ui(i,n),wi(n)}}function wi(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(Ap(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(xt(h,""),c.flags&=-33);var g=Rp(n);hu(n,g,h);break;case 3:case 4:var T=c.stateNode.containerInfo,F=Rp(n);du(n,F,T);break;default:throw Error(t(161))}}catch(B){Xt(n,n.return,B)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function w_(n,i,o){Ve=n,Lp(n)}function Lp(n,i,o){for(var c=(n.mode&1)!==0;Ve!==null;){var h=Ve,g=h.child;if(h.tag===22&&c){var T=h.memoizedState!==null||Ga;if(!T){var F=h.alternate,B=F!==null&&F.memoizedState!==null||vn;F=Ga;var re=vn;if(Ga=T,(vn=B)&&!re)for(Ve=h;Ve!==null;)T=Ve,B=T.child,T.tag===22&&T.memoizedState!==null?Up(h):B!==null?(B.return=T,Ve=B):Up(h);for(;g!==null;)Ve=g,Lp(g),g=g.sibling;Ve=h,Ga=F,vn=re}Dp(n)}else(h.subtreeFlags&8772)!==0&&g!==null?(g.return=h,Ve=g):Dp(n)}}function Dp(n){for(;Ve!==null;){var i=Ve;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:vn||ja(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!vn)if(o===null)c.componentDidMount();else{var h=i.elementType===i.type?o.memoizedProps:li(i.type,o.memoizedProps);c.componentDidUpdate(h,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var g=i.updateQueue;g!==null&&If(i,g,c);break;case 3:var T=i.updateQueue;if(T!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}If(i,T,o)}break;case 5:var F=i.stateNode;if(o===null&&i.flags&4){o=F;var B=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":B.autoFocus&&o.focus();break;case"img":B.src&&(o.src=B.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var Se=re.memoizedState;if(Se!==null){var Ee=Se.dehydrated;Ee!==null&&uo(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}vn||i.flags&512&&uu(i)}catch(ye){Xt(i,i.return,ye)}}if(i===n){Ve=null;break}if(o=i.sibling,o!==null){o.return=i.return,Ve=o;break}Ve=i.return}}function Ip(n){for(;Ve!==null;){var i=Ve;if(i===n){Ve=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Ve=o;break}Ve=i.return}}function Up(n){for(;Ve!==null;){var i=Ve;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{ja(4,i)}catch(B){Xt(i,o,B)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var h=i.return;try{c.componentDidMount()}catch(B){Xt(i,h,B)}}var g=i.return;try{uu(i)}catch(B){Xt(i,g,B)}break;case 5:var T=i.return;try{uu(i)}catch(B){Xt(i,T,B)}}}catch(B){Xt(i,i.return,B)}if(i===n){Ve=null;break}var F=i.sibling;if(F!==null){F.return=i.return,Ve=F;break}Ve=i.return}}var T_=Math.ceil,Wa=b.ReactCurrentDispatcher,fu=b.ReactCurrentOwner,ei=b.ReactCurrentBatchConfig,Tt=0,an=null,qt=null,fn=0,Wn=0,As=sr(0),en=0,Io=null,zr=0,Xa=0,pu=0,Uo=null,In=null,mu=0,Rs=1/0,Oi=null,Ya=!1,gu=null,dr=null,$a=!1,hr=null,qa=0,Fo=0,_u=null,Ka=-1,Za=0;function Tn(){return(Tt&6)!==0?be():Ka!==-1?Ka:Ka=be()}function fr(n){return(n.mode&1)===0?1:(Tt&2)!==0&&fn!==0?fn&-fn:l_.transition!==null?(Za===0&&(Za=En()),Za):(n=Lt,n!==0||(n=window.event,n=n===void 0?16:Fh(n.type)),n)}function di(n,i,o,c){if(50<Fo)throw Fo=0,_u=null,Error(t(185));Pn(n,o,c),((Tt&2)===0||n!==an)&&(n===an&&((Tt&2)===0&&(Xa|=o),en===4&&pr(n,fn)),Un(n,c),o===1&&Tt===0&&(i.mode&1)===0&&(Rs=be()+500,Ta&&ar()))}function Un(n,i){var o=n.callbackNode;$n(n,i);var c=yi(n,n===an?fn:0);if(c===0)o!==null&&oe(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&oe(o),i===1)n.tag===0?a_(kp.bind(null,n)):Sf(kp.bind(null,n)),i_(function(){(Tt&6)===0&&ar()}),o=null;else{switch(Rh(c)){case 1:o=$e;break;case 4:o=at;break;case 16:o=ut;break;case 536870912:o=Et;break;default:o=ut}o=Wp(o,Fp.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Fp(n,i){if(Ka=-1,Za=0,(Tt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Cs()&&n.callbackNode!==o)return null;var c=yi(n,n===an?fn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Qa(n,c);else{i=c;var h=Tt;Tt|=2;var g=zp();(an!==n||fn!==i)&&(Oi=null,Rs=be()+500,Hr(n,i));do try{R_();break}catch(F){Op(n,F)}while(!0);Uc(),Wa.current=g,Tt=h,qt!==null?i=0:(an=null,fn=0,i=en)}if(i!==0){if(i===2&&(h=Pi(n),h!==0&&(c=h,i=xu(n,h))),i===1)throw o=Io,Hr(n,0),pr(n,c),Un(n,be()),o;if(i===6)pr(n,c);else{if(h=n.current.alternate,(c&30)===0&&!b_(h)&&(i=Qa(n,c),i===2&&(g=Pi(n),g!==0&&(c=g,i=xu(n,g))),i===1))throw o=Io,Hr(n,0),pr(n,c),Un(n,be()),o;switch(n.finishedWork=h,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Vr(n,In,Oi);break;case 3:if(pr(n,c),(c&130023424)===c&&(i=mu+500-be(),10<i)){if(yi(n,0)!==0)break;if(h=n.suspendedLanes,(h&c)!==c){Tn(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=wc(Vr.bind(null,n,In,Oi),i);break}Vr(n,In,Oi);break;case 4:if(pr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,h=-1;0<c;){var T=31-pt(c);g=1<<T,T=i[T],T>h&&(h=T),c&=~g}if(c=h,c=be()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*T_(c/1960))-c,10<c){n.timeoutHandle=wc(Vr.bind(null,n,In,Oi),c);break}Vr(n,In,Oi);break;case 5:Vr(n,In,Oi);break;default:throw Error(t(329))}}}return Un(n,be()),n.callbackNode===o?Fp.bind(null,n):null}function xu(n,i){var o=Uo;return n.current.memoizedState.isDehydrated&&(Hr(n,i).flags|=256),n=Qa(n,i),n!==2&&(i=In,In=o,i!==null&&vu(i)),n}function vu(n){In===null?In=n:In.push.apply(In,n)}function b_(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var h=o[c],g=h.getSnapshot;h=h.value;try{if(!oi(g(),h))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function pr(n,i){for(i&=~pu,i&=~Xa,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-pt(i),c=1<<o;n[o]=-1,i&=~c}}function kp(n){if((Tt&6)!==0)throw Error(t(327));Cs();var i=yi(n,0);if((i&1)===0)return Un(n,be()),null;var o=Qa(n,i);if(n.tag!==0&&o===2){var c=Pi(n);c!==0&&(i=c,o=xu(n,c))}if(o===1)throw o=Io,Hr(n,0),pr(n,i),Un(n,be()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Vr(n,In,Oi),Un(n,be()),null}function yu(n,i){var o=Tt;Tt|=1;try{return n(i)}finally{Tt=o,Tt===0&&(Rs=be()+500,Ta&&ar())}}function Br(n){hr!==null&&hr.tag===0&&(Tt&6)===0&&Cs();var i=Tt;Tt|=1;var o=ei.transition,c=Lt;try{if(ei.transition=null,Lt=1,n)return n()}finally{Lt=c,ei.transition=o,Tt=i,(Tt&6)===0&&ar()}}function Mu(){Wn=As.current,Ht(As)}function Hr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,n_(o)),qt!==null)for(o=qt.return;o!==null;){var c=o;switch(Pc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ea();break;case 3:ws(),Ht(Nn),Ht(gn),Gc();break;case 5:Hc(c);break;case 4:ws();break;case 13:Ht(jt);break;case 19:Ht(jt);break;case 10:Fc(c.type._context);break;case 22:case 23:Mu()}o=o.return}if(an=n,qt=n=mr(n.current,null),fn=Wn=i,en=0,Io=null,pu=Xa=zr=0,In=Uo=null,Fr!==null){for(i=0;i<Fr.length;i++)if(o=Fr[i],c=o.interleaved,c!==null){o.interleaved=null;var h=c.next,g=o.pending;if(g!==null){var T=g.next;g.next=h,c.next=T}o.pending=c}Fr=null}return n}function Op(n,i){do{var o=qt;try{if(Uc(),Ua.current=za,Fa){for(var c=Wt.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}Fa=!1}if(Or=0,on=Jt=Wt=null,Ro=!1,Co=0,fu.current=null,o===null||o.return===null){en=1,Io=i,qt=null;break}e:{var g=n,T=o.return,F=o,B=i;if(i=fn,F.flags|=32768,B!==null&&typeof B=="object"&&typeof B.then=="function"){var re=B,Se=F,Ee=Se.tag;if((Se.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var ze=cp(T);if(ze!==null){ze.flags&=-257,up(ze,T,F,g,i),ze.mode&1&&lp(g,re,i),i=ze,B=re;var We=i.updateQueue;if(We===null){var qe=new Set;qe.add(B),i.updateQueue=qe}else We.add(B);break e}else{if((i&1)===0){lp(g,re,i),Su();break e}B=Error(t(426))}}else if(Gt&&F.mode&1){var Yt=cp(T);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),up(Yt,T,F,g,i),Dc(Ts(B,F));break e}}g=B=Ts(B,F),en!==4&&(en=2),Uo===null?Uo=[g]:Uo.push(g),g=T;do{switch(g.tag){case 3:g.flags|=65536,i&=-i,g.lanes|=i;var Z=op(g,B,i);Df(g,Z);break e;case 1:F=B;var j=g.type,ee=g.stateNode;if((g.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(dr===null||!dr.has(ee)))){g.flags|=65536,i&=-i,g.lanes|=i;var Ae=ap(g,F,i);Df(g,Ae);break e}}g=g.return}while(g!==null)}Hp(o)}catch(Qe){i=Qe,qt===o&&o!==null&&(qt=o=o.return);continue}break}while(!0)}function zp(){var n=Wa.current;return Wa.current=za,n===null?za:n}function Su(){(en===0||en===3||en===2)&&(en=4),an===null||(zr&268435455)===0&&(Xa&268435455)===0||pr(an,fn)}function Qa(n,i){var o=Tt;Tt|=2;var c=zp();(an!==n||fn!==i)&&(Oi=null,Hr(n,i));do try{A_();break}catch(h){Op(n,h)}while(!0);if(Uc(),Tt=o,Wa.current=c,qt!==null)throw Error(t(261));return an=null,fn=0,en}function A_(){for(;qt!==null;)Bp(qt)}function R_(){for(;qt!==null&&!q();)Bp(qt)}function Bp(n){var i=jp(n.alternate,n,Wn);n.memoizedProps=n.pendingProps,i===null?Hp(n):qt=i,fu.current=null}function Hp(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=y_(o,i,Wn),o!==null){qt=o;return}}else{if(o=M_(o,i),o!==null){o.flags&=32767,qt=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{en=6,qt=null;return}}if(i=i.sibling,i!==null){qt=i;return}qt=i=n}while(i!==null);en===0&&(en=5)}function Vr(n,i,o){var c=Lt,h=ei.transition;try{ei.transition=null,Lt=1,C_(n,i,o,c)}finally{ei.transition=h,Lt=c}return null}function C_(n,i,o,c){do Cs();while(hr!==null);if((Tt&6)!==0)throw Error(t(327));o=n.finishedWork;var h=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=o.lanes|o.childLanes;if(oa(n,g),n===an&&(qt=an=null,fn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||$a||($a=!0,Wp(ut,function(){return Cs(),null})),g=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||g){g=ei.transition,ei.transition=null;var T=Lt;Lt=1;var F=Tt;Tt|=4,fu.current=null,E_(n,o),Np(o,n),qg(Sc),ca=!!Mc,Sc=Mc=null,n.current=o,w_(o),Re(),Tt=F,Lt=T,ei.transition=g}else n.current=o;if($a&&($a=!1,hr=n,qa=h),g=n.pendingLanes,g===0&&(dr=null),pn(o.stateNode),Un(n,be()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)h=i[o],c(h.value,{componentStack:h.stack,digest:h.digest});if(Ya)throw Ya=!1,n=gu,gu=null,n;return(qa&1)!==0&&n.tag!==0&&Cs(),g=n.pendingLanes,(g&1)!==0?n===_u?Fo++:(Fo=0,_u=n):Fo=0,ar(),null}function Cs(){if(hr!==null){var n=Rh(qa),i=ei.transition,o=Lt;try{if(ei.transition=null,Lt=16>n?16:n,hr===null)var c=!1;else{if(n=hr,hr=null,qa=0,(Tt&6)!==0)throw Error(t(331));var h=Tt;for(Tt|=4,Ve=n.current;Ve!==null;){var g=Ve,T=g.child;if((Ve.flags&16)!==0){var F=g.deletions;if(F!==null){for(var B=0;B<F.length;B++){var re=F[B];for(Ve=re;Ve!==null;){var Se=Ve;switch(Se.tag){case 0:case 11:case 15:Do(8,Se,g)}var Ee=Se.child;if(Ee!==null)Ee.return=Se,Ve=Ee;else for(;Ve!==null;){Se=Ve;var ye=Se.sibling,ze=Se.return;if(bp(Se),Se===re){Ve=null;break}if(ye!==null){ye.return=ze,Ve=ye;break}Ve=ze}}}var We=g.alternate;if(We!==null){var qe=We.child;if(qe!==null){We.child=null;do{var Yt=qe.sibling;qe.sibling=null,qe=Yt}while(qe!==null)}}Ve=g}}if((g.subtreeFlags&2064)!==0&&T!==null)T.return=g,Ve=T;else e:for(;Ve!==null;){if(g=Ve,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:Do(9,g,g.return)}var Z=g.sibling;if(Z!==null){Z.return=g.return,Ve=Z;break e}Ve=g.return}}var j=n.current;for(Ve=j;Ve!==null;){T=Ve;var ee=T.child;if((T.subtreeFlags&2064)!==0&&ee!==null)ee.return=T,Ve=ee;else e:for(T=j;Ve!==null;){if(F=Ve,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:ja(9,F)}}catch(Qe){Xt(F,F.return,Qe)}if(F===T){Ve=null;break e}var Ae=F.sibling;if(Ae!==null){Ae.return=F.return,Ve=Ae;break e}Ve=F.return}}if(Tt=h,ar(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Pt,n)}catch{}c=!0}return c}finally{Lt=o,ei.transition=i}}return!1}function Vp(n,i,o){i=Ts(o,i),i=op(n,i,1),n=cr(n,i,1),i=Tn(),n!==null&&(Pn(n,1,i),Un(n,i))}function Xt(n,i,o){if(n.tag===3)Vp(n,n,o);else for(;i!==null;){if(i.tag===3){Vp(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(dr===null||!dr.has(c))){n=Ts(o,n),n=ap(i,n,1),i=cr(i,n,1),n=Tn(),i!==null&&(Pn(i,1,n),Un(i,n));break}}i=i.return}}function P_(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=Tn(),n.pingedLanes|=n.suspendedLanes&o,an===n&&(fn&o)===o&&(en===4||en===3&&(fn&130023424)===fn&&500>be()-mu?Hr(n,0):pu|=o),Un(n,i)}function Gp(n,i){i===0&&((n.mode&1)===0?i=1:(i=si,si<<=1,(si&130023424)===0&&(si=4194304)));var o=Tn();n=Ui(n,i),n!==null&&(Pn(n,i,o),Un(n,o))}function N_(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),Gp(n,o)}function L_(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,h=n.memoizedState;h!==null&&(o=h.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Gp(n,o)}var jp;jp=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Nn.current)Dn=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return Dn=!1,v_(n,i,o);Dn=(n.flags&131072)!==0}else Dn=!1,Gt&&(i.flags&1048576)!==0&&Ef(i,Aa,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Va(n,i),n=i.pendingProps;var h=_s(i,gn.current);Es(i,o),h=Xc(null,i,c,n,h,o);var g=Yc();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Ln(c)?(g=!0,wa(i)):g=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,zc(i),h.updater=Ba,i.stateNode=h,h._reactInternals=i,Jc(i,c,n,o),i=iu(null,i,c,!0,g,o)):(i.tag=0,Gt&&g&&Cc(i),wn(null,i,h,o),i=i.child),i;case 16:c=i.elementType;e:{switch(Va(n,i),n=i.pendingProps,h=c._init,c=h(c._payload),i.type=c,h=i.tag=I_(c),n=li(c,n),h){case 0:i=nu(null,i,c,n,o);break e;case 1:i=gp(null,i,c,n,o);break e;case 11:i=dp(null,i,c,n,o);break e;case 14:i=hp(null,i,c,li(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:li(c,h),nu(n,i,c,h,o);case 1:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:li(c,h),gp(n,i,c,h,o);case 3:e:{if(_p(i),n===null)throw Error(t(387));c=i.pendingProps,g=i.memoizedState,h=g.element,Lf(n,i),Da(i,c,null,o);var T=i.memoizedState;if(c=T.element,g.isDehydrated)if(g={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){h=Ts(Error(t(423)),i),i=xp(n,i,c,o,h);break e}else if(c!==h){h=Ts(Error(t(424)),i),i=xp(n,i,c,o,h);break e}else for(jn=rr(i.stateNode.containerInfo.firstChild),Gn=i,Gt=!0,ai=null,o=Pf(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(ys(),c===h){i=ki(n,i,o);break e}wn(n,i,c,o)}i=i.child}return i;case 5:return Uf(i),n===null&&Lc(i),c=i.type,h=i.pendingProps,g=n!==null?n.memoizedProps:null,T=h.children,Ec(c,h)?T=null:g!==null&&Ec(c,g)&&(i.flags|=32),mp(n,i),wn(n,i,T,o),i.child;case 6:return n===null&&Lc(i),null;case 13:return vp(n,i,o);case 4:return Bc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ms(i,null,c,o):wn(n,i,c,o),i.child;case 11:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:li(c,h),dp(n,i,c,h,o);case 7:return wn(n,i,i.pendingProps,o),i.child;case 8:return wn(n,i,i.pendingProps.children,o),i.child;case 12:return wn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,h=i.pendingProps,g=i.memoizedProps,T=h.value,Ot(Pa,c._currentValue),c._currentValue=T,g!==null)if(oi(g.value,T)){if(g.children===h.children&&!Nn.current){i=ki(n,i,o);break e}}else for(g=i.child,g!==null&&(g.return=i);g!==null;){var F=g.dependencies;if(F!==null){T=g.child;for(var B=F.firstContext;B!==null;){if(B.context===c){if(g.tag===1){B=Fi(-1,o&-o),B.tag=2;var re=g.updateQueue;if(re!==null){re=re.shared;var Se=re.pending;Se===null?B.next=B:(B.next=Se.next,Se.next=B),re.pending=B}}g.lanes|=o,B=g.alternate,B!==null&&(B.lanes|=o),kc(g.return,o,i),F.lanes|=o;break}B=B.next}}else if(g.tag===10)T=g.type===i.type?null:g.child;else if(g.tag===18){if(T=g.return,T===null)throw Error(t(341));T.lanes|=o,F=T.alternate,F!==null&&(F.lanes|=o),kc(T,o,i),T=g.sibling}else T=g.child;if(T!==null)T.return=g;else for(T=g;T!==null;){if(T===i){T=null;break}if(g=T.sibling,g!==null){g.return=T.return,T=g;break}T=T.return}g=T}wn(n,i,h.children,o),i=i.child}return i;case 9:return h=i.type,c=i.pendingProps.children,Es(i,o),h=Qn(h),c=c(h),i.flags|=1,wn(n,i,c,o),i.child;case 14:return c=i.type,h=li(c,i.pendingProps),h=li(c.type,h),hp(n,i,c,h,o);case 15:return fp(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:li(c,h),Va(n,i),i.tag=1,Ln(c)?(n=!0,wa(i)):n=!1,Es(i,o),rp(i,c,h),Jc(i,c,h,o),iu(null,i,c,!0,n,o);case 19:return Mp(n,i,o);case 22:return pp(n,i,o)}throw Error(t(156,i.tag))};function Wp(n,i){return se(n,i)}function D_(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(n,i,o,c){return new D_(n,i,o,c)}function Eu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function I_(n){if(typeof n=="function")return Eu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ie)return 11;if(n===ue)return 14}return 2}function mr(n,i){var o=n.alternate;return o===null?(o=ti(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function Ja(n,i,o,c,h,g){var T=2;if(c=n,typeof n=="function")Eu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case k:return Gr(o.children,h,g,i);case G:T=8,h|=8;break;case P:return n=ti(12,o,i,h|2),n.elementType=P,n.lanes=g,n;case K:return n=ti(13,o,i,h),n.elementType=K,n.lanes=g,n;case le:return n=ti(19,o,i,h),n.elementType=le,n.lanes=g,n;case he:return el(o,h,g,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case R:T=10;break e;case O:T=9;break e;case ie:T=11;break e;case ue:T=14;break e;case ae:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ti(T,o,i,h),i.elementType=n,i.type=c,i.lanes=g,i}function Gr(n,i,o,c){return n=ti(7,n,c,i),n.lanes=o,n}function el(n,i,o,c){return n=ti(22,n,c,i),n.elementType=he,n.lanes=o,n.stateNode={isHidden:!1},n}function wu(n,i,o){return n=ti(6,n,null,i),n.lanes=o,n}function Tu(n,i,o){return i=ti(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function U_(n,i,o,c,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qn(0),this.expirationTimes=qn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qn(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function bu(n,i,o,c,h,g,T,F,B){return n=new U_(n,i,o,F,B),i===1?(i=1,g===!0&&(i|=8)):i=0,g=ti(3,null,null,i),n.current=g,g.stateNode=n,g.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},zc(g),n}function F_(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function Xp(n){if(!n)return or;n=n._reactInternals;e:{if(vi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Ln(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Ln(o))return yf(n,o,i)}return i}function Yp(n,i,o,c,h,g,T,F,B){return n=bu(o,c,!0,n,h,g,T,F,B),n.context=Xp(null),o=n.current,c=Tn(),h=fr(o),g=Fi(c,h),g.callback=i??null,cr(o,g,h),n.current.lanes=h,Pn(n,h,c),Un(n,c),n}function tl(n,i,o,c){var h=i.current,g=Tn(),T=fr(h);return o=Xp(o),i.context===null?i.context=o:i.pendingContext=o,i=Fi(g,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=cr(h,i,T),n!==null&&(di(n,h,T,g),La(n,h,T)),T}function nl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function $p(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Au(n,i){$p(n,i),(n=n.alternate)&&$p(n,i)}function k_(){return null}var qp=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ru(n){this._internalRoot=n}il.prototype.render=Ru.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));tl(n,i,null,null)},il.prototype.unmount=Ru.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Br(function(){tl(null,n,null,null)}),i[Ni]=null}};function il(n){this._internalRoot=n}il.prototype.unstable_scheduleHydration=function(n){if(n){var i=Nh();n={blockedOn:null,target:n,priority:i};for(var o=0;o<tr.length&&i!==0&&i<tr[o].priority;o++);tr.splice(o,0,n),o===0&&Ih(n)}};function Cu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function rl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Kp(){}function O_(n,i,o,c,h){if(h){if(typeof c=="function"){var g=c;c=function(){var re=nl(T);g.call(re)}}var T=Yp(i,c,n,0,null,!1,!1,"",Kp);return n._reactRootContainer=T,n[Ni]=T.current,yo(n.nodeType===8?n.parentNode:n),Br(),T}for(;h=n.lastChild;)n.removeChild(h);if(typeof c=="function"){var F=c;c=function(){var re=nl(B);F.call(re)}}var B=bu(n,0,!1,null,null,!1,!1,"",Kp);return n._reactRootContainer=B,n[Ni]=B.current,yo(n.nodeType===8?n.parentNode:n),Br(function(){tl(i,B,o,c)}),B}function sl(n,i,o,c,h){var g=o._reactRootContainer;if(g){var T=g;if(typeof h=="function"){var F=h;h=function(){var B=nl(T);F.call(B)}}tl(i,T,n,h)}else T=O_(o,i,n,h,c);return nl(T)}Ch=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=Qt(i.pendingLanes);o!==0&&(Jl(i,o|1),Un(i,be()),(Tt&6)===0&&(Rs=be()+500,ar()))}break;case 13:Br(function(){var c=Ui(n,1);if(c!==null){var h=Tn();di(c,n,1,h)}}),Au(n,1)}},ec=function(n){if(n.tag===13){var i=Ui(n,134217728);if(i!==null){var o=Tn();di(i,n,134217728,o)}Au(n,134217728)}},Ph=function(n){if(n.tag===13){var i=fr(n),o=Ui(n,i);if(o!==null){var c=Tn();di(o,n,i,c)}Au(n,i)}},Nh=function(){return Lt},Lh=function(n,i){var o=Lt;try{return Lt=n,i()}finally{Lt=o}},Le=function(n,i,o){switch(i){case"input":if(it(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var h=Sa(c);if(!h)throw Error(t(90));ge(c),it(c,h)}}}break;case"textarea":pe(n,o);break;case"select":i=o.value,i!=null&&L(n,!!o.multiple,i,!1)}},zt=yu,Zt=Br;var z_={usingClientEntryPoint:!1,Events:[Eo,ms,Sa,ke,ht,yu]},ko={findFiberByHostInstance:Lr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},B_={bundleType:ko.bundleType,version:ko.version,rendererPackageName:ko.rendererPackageName,rendererConfig:ko.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=C(n),n===null?null:n.stateNode},findFiberByHostInstance:ko.findFiberByHostInstance||k_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ol=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ol.isDisabled&&ol.supportsFiber)try{Pt=ol.inject(B_),St=ol}catch{}}return Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=z_,Fn.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Cu(i))throw Error(t(200));return F_(n,i,null,o)},Fn.createRoot=function(n,i){if(!Cu(n))throw Error(t(299));var o=!1,c="",h=qp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=bu(n,1,!1,null,null,o,!1,c,h),n[Ni]=i.current,yo(n.nodeType===8?n.parentNode:n),new Ru(i)},Fn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=C(i),n=n===null?null:n.stateNode,n},Fn.flushSync=function(n){return Br(n)},Fn.hydrate=function(n,i,o){if(!rl(i))throw Error(t(200));return sl(null,n,i,!0,o)},Fn.hydrateRoot=function(n,i,o){if(!Cu(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,h=!1,g="",T=qp;if(o!=null&&(o.unstable_strictMode===!0&&(h=!0),o.identifierPrefix!==void 0&&(g=o.identifierPrefix),o.onRecoverableError!==void 0&&(T=o.onRecoverableError)),i=Yp(i,null,n,1,o??null,h,!1,g,T),n[Ni]=i.current,yo(n),c)for(n=0;n<c.length;n++)o=c[n],h=o._getVersion,h=h(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,h]:i.mutableSourceEagerHydrationData.push(o,h);return new il(i)},Fn.render=function(n,i,o){if(!rl(i))throw Error(t(200));return sl(null,n,i,!1,o)},Fn.unmountComponentAtNode=function(n){if(!rl(n))throw Error(t(40));return n._reactRootContainer?(Br(function(){sl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ni]=null})}),!0):!1},Fn.unstable_batchedUpdates=yu,Fn.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!rl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return sl(n,i,o,!1,c)},Fn.version="18.3.1-next-f1338f8080-20240426",Fn}var rm;function q_(){if(rm)return Lu.exports;rm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Lu.exports=$_(),Lu.exports}var sm;function K_(){if(sm)return al;sm=1;var s=q_();return al.createRoot=s.createRoot,al.hydrateRoot=s.hydrateRoot,al}var Z_=K_();const Q_=y0(Z_);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),M0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ex={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=He.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:u,...d},f)=>He.createElement("svg",{ref:f,...ex,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:M0("lucide",a),...d},[...u.map(([p,m])=>He.createElement(p,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const At=(s,e)=>{const t=He.forwardRef(({className:r,...a},l)=>He.createElement(tx,{ref:l,iconNode:e,className:M0(`lucide-${J_(s)}`,r),...a}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nx=At("Atom",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",key:"1l2ple"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",key:"1wam0m"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S0=At("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ix=At("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rx=At("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E0=At("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sx=At("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ox=At("Cloud",[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ax=At("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lx=At("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cx=At("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ux=At("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=At("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hx=At("Magnet",[["path",{d:"m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15",key:"1i3lhw"}],["path",{d:"m5 8 4 4",key:"j6kj7e"}],["path",{d:"m12 15 4 4",key:"lnac28"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fx=At("MicOff",[["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}],["path",{d:"M18.89 13.23A7.12 7.12 0 0 0 19 12v-2",key:"80xlxr"}],["path",{d:"M5 10v2a7 7 0 0 0 12 5",key:"p2k8kg"}],["path",{d:"M15 9.34V5a3 3 0 0 0-5.68-1.33",key:"1gzdoj"}],["path",{d:"M9 9v3a3 3 0 0 0 5.12 2.12",key:"r2i35w"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const px=At("Mic",[["path",{d:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",key:"131961"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mx=At("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gx=At("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=At("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _x=At("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=At("Repeat",[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uu=At("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vx=At("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yx=At("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sh=At("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=At("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fu=At("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w0=At("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T0=At("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sx=At("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=At("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wx=At("WandSparkles",[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=At("Wifi",[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oh=At("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function bx(s,e,t,r,a){const l=(m,v)=>({dTheta:v,dOmega:-(r/t)*Math.sin(m)-a*v}),u=l(s.theta,s.omega),d=l(s.theta+.5*e*u.dTheta,s.omega+.5*e*u.dOmega),f=l(s.theta+.5*e*d.dTheta,s.omega+.5*e*d.dOmega),p=l(s.theta+e*f.dTheta,s.omega+e*f.dOmega);return{theta:s.theta+e/6*(u.dTheta+2*d.dTheta+2*f.dTheta+p.dTheta),omega:s.omega+e/6*(u.dOmega+2*d.dOmega+2*f.dOmega+p.dOmega)}}function Ax(s,e,t,r,a){const l=2*Math.PI*Math.sqrt(s/t),u=e*Math.PI/180,d=Math.sin(u/2),f=1+.25*d*d+9/64*Math.pow(d,4)+25/256*Math.pow(d,6),p=1+.125*r*r*(s/t),m=l*f*p,v=(Math.random()-.5)*.032,_=m*a+v,y=_/a,E=y*y,w=4*Math.PI*Math.PI*s/E;return{totalTime:Number(_.toFixed(4)),period:Number(y.toFixed(5)),tSquared:Number(E.toFixed(5)),gSingle:Number(w.toFixed(4))}}function Dl(s,e){const t=Math.min(s.length,e.length);if(t<2)return null;const r=s.reduce((_,y)=>_+y,0)/t,a=e.reduce((_,y)=>_+y,0)/t;let l=0,u=0;for(let _=0;_<t;_++)l+=(s[_]-r)*(e[_]-a),u+=(s[_]-r)**2;const d=u===0?0:l/u,f=a-d*r;let p=0,m=0;for(let _=0;_<t;_++){const y=d*s[_]+f;p+=(e[_]-y)**2,m+=(e[_]-a)**2}const v=m===0?1:Math.max(0,1-p/m);return{slope:d,intercept:f,r2:v}}const Ko={"n-GaAs":{label:"n-GaAs (砷化镓)",carrierType:"电子 (n 型)",rH:-.0032,thicknessM:5e-4,offsetResistanceOhm:.36},"p-Si":{label:"p-Si (硼掺杂硅)",carrierType:"空穴 (p 型)",rH:.0014,thicknessM:5e-4,offsetResistanceOhm:.28},"n-InSb":{label:"n-InSb (锑化铟)",carrierType:"电子 (n 型)",rH:-.0065,thicknessM:5e-4,offsetResistanceOhm:.42}};function $o(s){return Number((.42*s*(1-.03*s)).toFixed(4))}function js(s,e,t,r,a,l=!0){const u=Ko[s],d=e/1e3*r,f=$o(t)*a,p=u.rH/u.thicknessM*d*f*1e3,m=u.offsetResistanceOhm*d*1e3,v=.24*f,_=.11*f,y=l?(Math.random()-.5)*.04:0;return Number((p+m+v+_+y).toFixed(3))}function Rx(s,e,t){const r=js(s,e,t,1,1),a=js(s,e,t,1,-1),l=js(s,e,t,-1,-1),u=js(s,e,t,-1,1),d=Number(((r-a+l-u)/4).toFixed(3));return{u1:r,u2:a,u3:l,u4:u,uH:d}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ah="170",Ys={ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cx=0,am=1,Px=2,b0=1,A0=2,ji=3,Rr=0,Bn=1,Wi=2,br=0,$s=1,lm=2,cm=3,um=4,Nx=5,Zr=100,Lx=101,Dx=102,Ix=103,Ux=104,Fx=200,kx=201,Ox=202,zx=203,_d=204,xd=205,Bx=206,Hx=207,Vx=208,Gx=209,jx=210,Wx=211,Xx=212,Yx=213,$x=214,vd=0,yd=1,Md=2,Zs=3,Sd=4,Ed=5,wd=6,Td=7,R0=0,qx=1,Kx=2,Ar=0,Zx=1,Qx=2,Jx=3,ev=4,tv=5,nv=6,iv=7,C0=300,Qs=301,Js=302,bd=303,Ad=304,Xl=306,Rd=1e3,Jr=1001,Cd=1002,_i=1003,rv=1004,ll=1005,bi=1006,ku=1007,es=1008,qi=1009,P0=1010,N0=1011,Zo=1012,lh=1013,ts=1014,Xi=1015,Jo=1016,ch=1017,uh=1018,eo=1020,L0=35902,D0=1021,I0=1022,gi=1023,U0=1024,F0=1025,qs=1026,to=1027,k0=1028,dh=1029,O0=1030,hh=1031,fh=1033,Il=33776,Ul=33777,Fl=33778,kl=33779,Pd=35840,Nd=35841,Ld=35842,Dd=35843,Id=36196,Ud=37492,Fd=37496,kd=37808,Od=37809,zd=37810,Bd=37811,Hd=37812,Vd=37813,Gd=37814,jd=37815,Wd=37816,Xd=37817,Yd=37818,$d=37819,qd=37820,Kd=37821,Ol=36492,Zd=36494,Qd=36495,z0=36283,Jd=36284,eh=36285,th=36286,sv=3200,ov=3201,B0=0,av=1,wr="",ii="srgb",io="srgb-linear",Yl="linear",Dt="srgb",Ps=7680,dm=519,lv=512,cv=513,uv=514,H0=515,dv=516,hv=517,fv=518,pv=519,hm=35044,fm="300 es",Yi=2e3,Hl=2001;class ss{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zl=Math.PI/180,nh=180/Math.PI;function ea(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(yn[s&255]+yn[s>>8&255]+yn[s>>16&255]+yn[s>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[r&255]+yn[r>>8&255]+yn[r>>16&255]+yn[r>>24&255]).toLowerCase()}function un(s,e,t){return Math.max(e,Math.min(t,s))}function mv(s,e){return(s%e+e)%e}function Ou(s,e,t){return(1-t)*s+t*e}function zo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function kn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const gv={DEG2RAD:zl};class ct{constructor(e=0,t=0){ct.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(un(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mt{constructor(e,t,r,a,l,u,d,f,p){mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,p)}set(e,t,r,a,l,u,d,f,p){const m=this.elements;return m[0]=e,m[1]=a,m[2]=d,m[3]=t,m[4]=l,m[5]=f,m[6]=r,m[7]=u,m[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[3],f=r[6],p=r[1],m=r[4],v=r[7],_=r[2],y=r[5],E=r[8],w=a[0],M=a[3],x=a[6],D=a[1],N=a[4],b=a[7],H=a[2],I=a[5],k=a[8];return l[0]=u*w+d*D+f*H,l[3]=u*M+d*N+f*I,l[6]=u*x+d*b+f*k,l[1]=p*w+m*D+v*H,l[4]=p*M+m*N+v*I,l[7]=p*x+m*b+v*k,l[2]=_*w+y*D+E*H,l[5]=_*M+y*N+E*I,l[8]=_*x+y*b+E*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8];return t*u*m-t*d*p-r*l*m+r*d*f+a*l*p-a*u*f}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],v=m*u-d*p,_=d*f-m*l,y=p*l-u*f,E=t*v+r*_+a*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=v*w,e[1]=(a*p-m*r)*w,e[2]=(d*r-a*u)*w,e[3]=_*w,e[4]=(m*t-a*f)*w,e[5]=(a*l-d*t)*w,e[6]=y*w,e[7]=(r*f-p*t)*w,e[8]=(u*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,d){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*u+p*d)+u+e,-a*p,a*f,-a*(-p*u+f*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(zu.makeScale(e,t)),this}rotate(e){return this.premultiply(zu.makeRotation(-e)),this}translate(e,t){return this.premultiply(zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zu=new mt;function V0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Vl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _v(){const s=Vl("canvas");return s.style.display="block",s}const pm={};function Xo(s){s in pm||(pm[s]=!0,console.warn(s))}function xv(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function vv(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const bt={enabled:!0,workingColorSpace:io,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Dt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Dt&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wr?Yl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function $i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const mm=[.64,.33,.3,.6,.15,.06],gm=[.2126,.7152,.0722],_m=[.3127,.329],xm=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vm=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);bt.define({[io]:{primaries:mm,whitePoint:_m,transfer:Yl,toXYZ:xm,fromXYZ:vm,luminanceCoefficients:gm,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:mm,whitePoint:_m,transfer:Dt,toXYZ:xm,fromXYZ:vm,luminanceCoefficients:gm,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}});let Ns;class Mv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ns===void 0&&(Ns=Vl("canvas")),Ns.width=e.width,Ns.height=e.height;const r=Ns.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=$i(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor($i(t[r]/255)*255):t[r]=$i(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sv=0;class G0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=ea(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(Bu(a[u].image)):l.push(Bu(a[u]))}else l=Bu(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function Bu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ev=0;class Hn extends ss{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,r=Jr,a=Jr,l=bi,u=es,d=gi,f=qi,p=Hn.DEFAULT_ANISOTROPY,m=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=ea(),this.name="",this.source=new G0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==C0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rd:e.x=e.x-Math.floor(e.x);break;case Jr:e.x=e.x<0?0:1;break;case Cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rd:e.y=e.y-Math.floor(e.y);break;case Jr:e.y=e.y<0?0:1;break;case Cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=C0;Hn.DEFAULT_ANISOTROPY=1;class Ut{constructor(e=0,t=0,r=0,a=1){Ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const f=e.elements,p=f[0],m=f[4],v=f[8],_=f[1],y=f[5],E=f[9],w=f[2],M=f[6],x=f[10];if(Math.abs(m-_)<.01&&Math.abs(v-w)<.01&&Math.abs(E-M)<.01){if(Math.abs(m+_)<.1&&Math.abs(v+w)<.1&&Math.abs(E+M)<.1&&Math.abs(p+y+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(p+1)/2,b=(y+1)/2,H=(x+1)/2,I=(m+_)/4,k=(v+w)/4,G=(E+M)/4;return N>b&&N>H?N<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(N),a=I/r,l=k/r):b>H?b<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(b),r=I/a,l=G/a):H<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(H),r=k/l,a=G/l),this.set(r,a,l,t),this}let D=Math.sqrt((M-E)*(M-E)+(v-w)*(v-w)+(_-m)*(_-m));return Math.abs(D)<.001&&(D=1),this.x=(M-E)/D,this.y=(v-w)/D,this.z=(_-m)/D,this.w=Math.acos((p+y+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wv extends ss{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Hn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new G0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ns extends wv{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class j0 extends Hn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=_i,this.minFilter=_i,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tv extends Hn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=_i,this.minFilter=_i,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,d){let f=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];const _=l[u+0],y=l[u+1],E=l[u+2],w=l[u+3];if(d===0){e[t+0]=f,e[t+1]=p,e[t+2]=m,e[t+3]=v;return}if(d===1){e[t+0]=_,e[t+1]=y,e[t+2]=E,e[t+3]=w;return}if(v!==w||f!==_||p!==y||m!==E){let M=1-d;const x=f*_+p*y+m*E+v*w,D=x>=0?1:-1,N=1-x*x;if(N>Number.EPSILON){const H=Math.sqrt(N),I=Math.atan2(H,x*D);M=Math.sin(M*I)/H,d=Math.sin(d*I)/H}const b=d*D;if(f=f*M+_*b,p=p*M+y*b,m=m*M+E*b,v=v*M+w*b,M===1-d){const H=1/Math.sqrt(f*f+p*p+m*m+v*v);f*=H,p*=H,m*=H,v*=H}}e[t]=f,e[t+1]=p,e[t+2]=m,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,a,l,u){const d=r[a],f=r[a+1],p=r[a+2],m=r[a+3],v=l[u],_=l[u+1],y=l[u+2],E=l[u+3];return e[t]=d*E+m*v+f*y-p*_,e[t+1]=f*E+m*_+p*v-d*y,e[t+2]=p*E+m*y+d*_-f*v,e[t+3]=m*E-d*v-f*_-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,f=Math.sin,p=d(r/2),m=d(a/2),v=d(l/2),_=f(r/2),y=f(a/2),E=f(l/2);switch(u){case"XYZ":this._x=_*m*v+p*y*E,this._y=p*y*v-_*m*E,this._z=p*m*E+_*y*v,this._w=p*m*v-_*y*E;break;case"YXZ":this._x=_*m*v+p*y*E,this._y=p*y*v-_*m*E,this._z=p*m*E-_*y*v,this._w=p*m*v+_*y*E;break;case"ZXY":this._x=_*m*v-p*y*E,this._y=p*y*v+_*m*E,this._z=p*m*E+_*y*v,this._w=p*m*v-_*y*E;break;case"ZYX":this._x=_*m*v-p*y*E,this._y=p*y*v+_*m*E,this._z=p*m*E-_*y*v,this._w=p*m*v+_*y*E;break;case"YZX":this._x=_*m*v+p*y*E,this._y=p*y*v+_*m*E,this._z=p*m*E-_*y*v,this._w=p*m*v-_*y*E;break;case"XZY":this._x=_*m*v-p*y*E,this._y=p*y*v-_*m*E,this._z=p*m*E+_*y*v,this._w=p*m*v+_*y*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],d=t[5],f=t[9],p=t[2],m=t[6],v=t[10],_=r+d+v;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(m-f)*y,this._y=(l-p)*y,this._z=(u-a)*y}else if(r>d&&r>v){const y=2*Math.sqrt(1+r-d-v);this._w=(m-f)/y,this._x=.25*y,this._y=(a+u)/y,this._z=(l+p)/y}else if(d>v){const y=2*Math.sqrt(1+d-r-v);this._w=(l-p)/y,this._x=(a+u)/y,this._y=.25*y,this._z=(f+m)/y}else{const y=2*Math.sqrt(1+v-r-d);this._w=(u-a)/y,this._x=(l+p)/y,this._y=(f+m)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,d=t._x,f=t._y,p=t._z,m=t._w;return this._x=r*m+u*d+a*p-l*f,this._y=a*m+u*f+l*d-r*p,this._z=l*m+u*p+r*f-a*d,this._w=u*m-r*d-a*f-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const f=1-d*d;if(f<=Number.EPSILON){const y=1-t;return this._w=y*u+t*this._w,this._x=y*r+t*this._x,this._y=y*a+t*this._y,this._z=y*l+t*this._z,this.normalize(),this}const p=Math.sqrt(f),m=Math.atan2(p,d),v=Math.sin((1-t)*m)/p,_=Math.sin(t*m)/p;return this._w=u*v+this._w*_,this._x=r*v+this._x*_,this._y=a*v+this._y*_,this._z=l*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,r=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ym.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ym.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,d=e.z,f=e.w,p=2*(u*a-d*r),m=2*(d*t-l*a),v=2*(l*r-u*t);return this.x=t+f*p+u*v-d*m,this.y=r+f*m+d*p-l*v,this.z=a+f*v+l*m-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,d=t.y,f=t.z;return this.x=a*f-l*d,this.y=l*u-r*f,this.z=r*d-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Hu.copy(this).projectOnVector(e),this.sub(Hu)}reflect(e){return this.sub(Hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(un(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hu=new W,ym=new is;class ta{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,hi):hi.fromBufferAttribute(l,u),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),cl.copy(r.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),ul.subVectors(this.max,Bo),Ls.subVectors(e.a,Bo),Ds.subVectors(e.b,Bo),Is.subVectors(e.c,Bo),_r.subVectors(Ds,Ls),xr.subVectors(Is,Ds),jr.subVectors(Ls,Is);let t=[0,-_r.z,_r.y,0,-xr.z,xr.y,0,-jr.z,jr.y,_r.z,0,-_r.x,xr.z,0,-xr.x,jr.z,0,-jr.x,-_r.y,_r.x,0,-xr.y,xr.x,0,-jr.y,jr.x,0];return!Vu(t,Ls,Ds,Is,ul)||(t=[1,0,0,0,1,0,0,0,1],!Vu(t,Ls,Ds,Is,ul))?!1:(dl.crossVectors(_r,xr),t=[dl.x,dl.y,dl.z],Vu(t,Ls,Ds,Is,ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const zi=[new W,new W,new W,new W,new W,new W,new W,new W],hi=new W,cl=new ta,Ls=new W,Ds=new W,Is=new W,_r=new W,xr=new W,jr=new W,Bo=new W,ul=new W,dl=new W,Wr=new W;function Vu(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){Wr.fromArray(s,l);const d=a.x*Math.abs(Wr.x)+a.y*Math.abs(Wr.y)+a.z*Math.abs(Wr.z),f=e.dot(Wr),p=t.dot(Wr),m=r.dot(Wr);if(Math.max(-Math.max(f,p,m),Math.min(f,p,m))>d)return!1}return!0}const bv=new ta,Ho=new W,Gu=new W;class $l{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):bv.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);const t=Ho.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Ho,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(Gu)),this.expandByPoint(Ho.copy(e.center).sub(Gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bi=new W,ju=new W,hl=new W,vr=new W,Wu=new W,fl=new W,Xu=new W;class ph{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){ju.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(ju);const l=e.distanceTo(t)*.5,u=-this.direction.dot(hl),d=vr.dot(this.direction),f=-vr.dot(hl),p=vr.lengthSq(),m=Math.abs(1-u*u);let v,_,y,E;if(m>0)if(v=u*f-d,_=u*d-f,E=l*m,v>=0)if(_>=-E)if(_<=E){const w=1/m;v*=w,_*=w,y=v*(v+u*_+2*d)+_*(u*v+_+2*f)+p}else _=l,v=Math.max(0,-(u*_+d)),y=-v*v+_*(_+2*f)+p;else _=-l,v=Math.max(0,-(u*_+d)),y=-v*v+_*(_+2*f)+p;else _<=-E?(v=Math.max(0,-(-u*l+d)),_=v>0?-l:Math.min(Math.max(-l,-f),l),y=-v*v+_*(_+2*f)+p):_<=E?(v=0,_=Math.min(Math.max(-l,-f),l),y=_*(_+2*f)+p):(v=Math.max(0,-(u*l+d)),_=v>0?l:Math.min(Math.max(-l,-f),l),y=-v*v+_*(_+2*f)+p);else _=u>0?-l:l,v=Math.max(0,-(u*_+d)),y=-v*v+_*(_+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,v),a&&a.copy(ju).addScaledVector(hl,_),y}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);const r=Bi.dot(this.direction),a=Bi.dot(Bi)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=r-u,f=r+u;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,d,f;const p=1/this.direction.x,m=1/this.direction.y,v=1/this.direction.z,_=this.origin;return p>=0?(r=(e.min.x-_.x)*p,a=(e.max.x-_.x)*p):(r=(e.max.x-_.x)*p,a=(e.min.x-_.x)*p),m>=0?(l=(e.min.y-_.y)*m,u=(e.max.y-_.y)*m):(l=(e.max.y-_.y)*m,u=(e.min.y-_.y)*m),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),v>=0?(d=(e.min.z-_.z)*v,f=(e.max.z-_.z)*v):(d=(e.max.z-_.z)*v,f=(e.min.z-_.z)*v),r>f||d>a)||((d>r||r!==r)&&(r=d),(f<a||a!==a)&&(a=f),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,r,a,l){Wu.subVectors(t,e),fl.subVectors(r,e),Xu.crossVectors(Wu,fl);let u=this.direction.dot(Xu),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;vr.subVectors(this.origin,e);const f=d*this.direction.dot(fl.crossVectors(vr,fl));if(f<0)return null;const p=d*this.direction.dot(Wu.cross(vr));if(p<0||f+p>u)return null;const m=-d*vr.dot(Xu);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(e,t,r,a,l,u,d,f,p,m,v,_,y,E,w,M){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,p,m,v,_,y,E,w,M)}set(e,t,r,a,l,u,d,f,p,m,v,_,y,E,w,M){const x=this.elements;return x[0]=e,x[4]=t,x[8]=r,x[12]=a,x[1]=l,x[5]=u,x[9]=d,x[13]=f,x[2]=p,x[6]=m,x[10]=v,x[14]=_,x[3]=y,x[7]=E,x[11]=w,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/Us.setFromMatrixColumn(e,0).length(),l=1/Us.setFromMatrixColumn(e,1).length(),u=1/Us.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),f=Math.cos(a),p=Math.sin(a),m=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const _=u*m,y=u*v,E=d*m,w=d*v;t[0]=f*m,t[4]=-f*v,t[8]=p,t[1]=y+E*p,t[5]=_-w*p,t[9]=-d*f,t[2]=w-_*p,t[6]=E+y*p,t[10]=u*f}else if(e.order==="YXZ"){const _=f*m,y=f*v,E=p*m,w=p*v;t[0]=_+w*d,t[4]=E*d-y,t[8]=u*p,t[1]=u*v,t[5]=u*m,t[9]=-d,t[2]=y*d-E,t[6]=w+_*d,t[10]=u*f}else if(e.order==="ZXY"){const _=f*m,y=f*v,E=p*m,w=p*v;t[0]=_-w*d,t[4]=-u*v,t[8]=E+y*d,t[1]=y+E*d,t[5]=u*m,t[9]=w-_*d,t[2]=-u*p,t[6]=d,t[10]=u*f}else if(e.order==="ZYX"){const _=u*m,y=u*v,E=d*m,w=d*v;t[0]=f*m,t[4]=E*p-y,t[8]=_*p+w,t[1]=f*v,t[5]=w*p+_,t[9]=y*p-E,t[2]=-p,t[6]=d*f,t[10]=u*f}else if(e.order==="YZX"){const _=u*f,y=u*p,E=d*f,w=d*p;t[0]=f*m,t[4]=w-_*v,t[8]=E*v+y,t[1]=v,t[5]=u*m,t[9]=-d*m,t[2]=-p*m,t[6]=y*v+E,t[10]=_-w*v}else if(e.order==="XZY"){const _=u*f,y=u*p,E=d*f,w=d*p;t[0]=f*m,t[4]=-v,t[8]=p*m,t[1]=_*v+w,t[5]=u*m,t[9]=y*v-E,t[2]=E*v-y,t[6]=d*m,t[10]=w*v+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Av,e,Rv)}lookAt(e,t,r){const a=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),yr.crossVectors(r,Xn),yr.lengthSq()===0&&(Math.abs(r.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),yr.crossVectors(r,Xn)),yr.normalize(),pl.crossVectors(Xn,yr),a[0]=yr.x,a[4]=pl.x,a[8]=Xn.x,a[1]=yr.y,a[5]=pl.y,a[9]=Xn.y,a[2]=yr.z,a[6]=pl.z,a[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[4],f=r[8],p=r[12],m=r[1],v=r[5],_=r[9],y=r[13],E=r[2],w=r[6],M=r[10],x=r[14],D=r[3],N=r[7],b=r[11],H=r[15],I=a[0],k=a[4],G=a[8],P=a[12],R=a[1],O=a[5],ie=a[9],K=a[13],le=a[2],ue=a[6],ae=a[10],he=a[14],z=a[3],ce=a[7],te=a[11],U=a[15];return l[0]=u*I+d*R+f*le+p*z,l[4]=u*k+d*O+f*ue+p*ce,l[8]=u*G+d*ie+f*ae+p*te,l[12]=u*P+d*K+f*he+p*U,l[1]=m*I+v*R+_*le+y*z,l[5]=m*k+v*O+_*ue+y*ce,l[9]=m*G+v*ie+_*ae+y*te,l[13]=m*P+v*K+_*he+y*U,l[2]=E*I+w*R+M*le+x*z,l[6]=E*k+w*O+M*ue+x*ce,l[10]=E*G+w*ie+M*ae+x*te,l[14]=E*P+w*K+M*he+x*U,l[3]=D*I+N*R+b*le+H*z,l[7]=D*k+N*O+b*ue+H*ce,l[11]=D*G+N*ie+b*ae+H*te,l[15]=D*P+N*K+b*he+H*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],d=e[5],f=e[9],p=e[13],m=e[2],v=e[6],_=e[10],y=e[14],E=e[3],w=e[7],M=e[11],x=e[15];return E*(+l*f*v-a*p*v-l*d*_+r*p*_+a*d*y-r*f*y)+w*(+t*f*y-t*p*_+l*u*_-a*u*y+a*p*m-l*f*m)+M*(+t*p*v-t*d*y-l*u*v+r*u*y+l*d*m-r*p*m)+x*(-a*d*m-t*f*v+t*d*_+a*u*v-r*u*_+r*f*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],m=e[8],v=e[9],_=e[10],y=e[11],E=e[12],w=e[13],M=e[14],x=e[15],D=v*M*p-w*_*p+w*f*y-d*M*y-v*f*x+d*_*x,N=E*_*p-m*M*p-E*f*y+u*M*y+m*f*x-u*_*x,b=m*w*p-E*v*p+E*d*y-u*w*y-m*d*x+u*v*x,H=E*v*f-m*w*f-E*d*_+u*w*_+m*d*M-u*v*M,I=t*D+r*N+a*b+l*H;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/I;return e[0]=D*k,e[1]=(w*_*l-v*M*l-w*a*y+r*M*y+v*a*x-r*_*x)*k,e[2]=(d*M*l-w*f*l+w*a*p-r*M*p-d*a*x+r*f*x)*k,e[3]=(v*f*l-d*_*l-v*a*p+r*_*p+d*a*y-r*f*y)*k,e[4]=N*k,e[5]=(m*M*l-E*_*l+E*a*y-t*M*y-m*a*x+t*_*x)*k,e[6]=(E*f*l-u*M*l-E*a*p+t*M*p+u*a*x-t*f*x)*k,e[7]=(u*_*l-m*f*l+m*a*p-t*_*p-u*a*y+t*f*y)*k,e[8]=b*k,e[9]=(E*v*l-m*w*l-E*r*y+t*w*y+m*r*x-t*v*x)*k,e[10]=(u*w*l-E*d*l+E*r*p-t*w*p-u*r*x+t*d*x)*k,e[11]=(m*d*l-u*v*l-m*r*p+t*v*p+u*r*y-t*d*y)*k,e[12]=H*k,e[13]=(m*w*a-E*v*a+E*r*_-t*w*_-m*r*M+t*v*M)*k,e[14]=(E*d*a-u*w*a-E*r*f+t*w*f+u*r*M-t*d*M)*k,e[15]=(u*v*a-m*d*a+m*r*f-t*v*f-u*r*_+t*d*_)*k,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,d=e.y,f=e.z,p=l*u,m=l*d;return this.set(p*u+r,p*d-a*f,p*f+a*d,0,p*d+a*f,m*d+r,m*f-a*u,0,p*f-a*d,m*f+a*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,d=t._z,f=t._w,p=l+l,m=u+u,v=d+d,_=l*p,y=l*m,E=l*v,w=u*m,M=u*v,x=d*v,D=f*p,N=f*m,b=f*v,H=r.x,I=r.y,k=r.z;return a[0]=(1-(w+x))*H,a[1]=(y+b)*H,a[2]=(E-N)*H,a[3]=0,a[4]=(y-b)*I,a[5]=(1-(_+x))*I,a[6]=(M+D)*I,a[7]=0,a[8]=(E+N)*k,a[9]=(M-D)*k,a[10]=(1-(_+w))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=Us.set(a[0],a[1],a[2]).length();const u=Us.set(a[4],a[5],a[6]).length(),d=Us.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],fi.copy(this);const p=1/l,m=1/u,v=1/d;return fi.elements[0]*=p,fi.elements[1]*=p,fi.elements[2]*=p,fi.elements[4]*=m,fi.elements[5]*=m,fi.elements[6]*=m,fi.elements[8]*=v,fi.elements[9]*=v,fi.elements[10]*=v,t.setFromRotationMatrix(fi),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,a,l,u,d=Yi){const f=this.elements,p=2*l/(t-e),m=2*l/(r-a),v=(t+e)/(t-e),_=(r+a)/(r-a);let y,E;if(d===Yi)y=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(d===Hl)y=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=p,f[4]=0,f[8]=v,f[12]=0,f[1]=0,f[5]=m,f[9]=_,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=E,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,a,l,u,d=Yi){const f=this.elements,p=1/(t-e),m=1/(r-a),v=1/(u-l),_=(t+e)*p,y=(r+a)*m;let E,w;if(d===Yi)E=(u+l)*v,w=-2*v;else if(d===Hl)E=l*v,w=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=2*p,f[4]=0,f[8]=0,f[12]=-_,f[1]=0,f[5]=2*m,f[9]=0,f[13]=-y,f[2]=0,f[6]=0,f[10]=w,f[14]=-E,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Us=new W,fi=new Vt,Av=new W(0,0,0),Rv=new W(1,1,1),yr=new W,pl=new W,Xn=new W,Mm=new Vt,Sm=new is;class Ai{constructor(e=0,t=0,r=0,a=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],f=a[1],p=a[5],m=a[9],v=a[2],_=a[6],y=a[10];switch(t){case"XYZ":this._y=Math.asin(un(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,y),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-un(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(un(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,y),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-un(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(un(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,p),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-m,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Mm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sm.setFromEuler(this),this.setFromQuaternion(Sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class W0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cv=0;const Em=new W,Fs=new is,Hi=new Vt,ml=new W,Vo=new W,Pv=new W,Nv=new is,wm=new W(1,0,0),Tm=new W(0,1,0),bm=new W(0,0,1),Am={type:"added"},Lv={type:"removed"},ks={type:"childadded",child:null},Yu={type:"childremoved",child:null};class dn extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new W,t=new Ai,r=new is,a=new W(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Vt},normalMatrix:{value:new mt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new W0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(wm,e)}rotateY(e){return this.rotateOnAxis(Tm,e)}rotateZ(e){return this.rotateOnAxis(bm,e)}translateOnAxis(e,t){return Em.copy(e).applyQuaternion(this.quaternion),this.position.add(Em.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wm,e)}translateY(e){return this.translateOnAxis(Tm,e)}translateZ(e){return this.translateOnAxis(bm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?ml.copy(e):ml.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Vo,ml,this.up):Hi.lookAt(ml,Vo,this.up),this.quaternion.setFromRotationMatrix(Hi),a&&(Hi.extractRotation(a.matrixWorld),Fs.setFromRotationMatrix(Hi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Am),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lv),Yu.child=e,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Am),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,Pv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Nv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let p=0,m=f.length;p<m;p++){const v=f[p];l(e.shapes,v)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,p=this.material.length;f<p;f++)d.push(l(e.materials,this.material[f]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];a.animations.push(l(e.animations,f))}}if(t){const d=u(e.geometries),f=u(e.materials),p=u(e.textures),m=u(e.images),v=u(e.shapes),_=u(e.skeletons),y=u(e.animations),E=u(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),m.length>0&&(r.images=m),v.length>0&&(r.shapes=v),_.length>0&&(r.skeletons=_),y.length>0&&(r.animations=y),E.length>0&&(r.nodes=E)}return r.object=a,r;function u(d){const f=[];for(const p in d){const m=d[p];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}dn.DEFAULT_UP=new W(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pi=new W,Vi=new W,$u=new W,Gi=new W,Os=new W,zs=new W,Rm=new W,qu=new W,Ku=new W,Zu=new W,Qu=new Ut,Ju=new Ut,ed=new Ut;class mi{constructor(e=new W,t=new W,r=new W){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),pi.subVectors(e,t),a.cross(pi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){pi.subVectors(a,t),Vi.subVectors(r,t),$u.subVectors(e,t);const u=pi.dot(pi),d=pi.dot(Vi),f=pi.dot($u),p=Vi.dot(Vi),m=Vi.dot($u),v=u*p-d*d;if(v===0)return l.set(0,0,0),null;const _=1/v,y=(p*f-d*m)*_,E=(u*m-d*f)*_;return l.set(1-y-E,E,y)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,r,a,l,u,d,f){return this.getBarycoord(e,t,r,a,Gi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,Gi.x),f.addScaledVector(u,Gi.y),f.addScaledVector(d,Gi.z),f)}static getInterpolatedAttribute(e,t,r,a,l,u){return Qu.setScalar(0),Ju.setScalar(0),ed.setScalar(0),Qu.fromBufferAttribute(e,t),Ju.fromBufferAttribute(e,r),ed.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(Qu,l.x),u.addScaledVector(Ju,l.y),u.addScaledVector(ed,l.z),u}static isFrontFacing(e,t,r,a){return pi.subVectors(r,t),Vi.subVectors(e,t),pi.cross(Vi).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),pi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return mi.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,d;Os.subVectors(a,r),zs.subVectors(l,r),qu.subVectors(e,r);const f=Os.dot(qu),p=zs.dot(qu);if(f<=0&&p<=0)return t.copy(r);Ku.subVectors(e,a);const m=Os.dot(Ku),v=zs.dot(Ku);if(m>=0&&v<=m)return t.copy(a);const _=f*v-m*p;if(_<=0&&f>=0&&m<=0)return u=f/(f-m),t.copy(r).addScaledVector(Os,u);Zu.subVectors(e,l);const y=Os.dot(Zu),E=zs.dot(Zu);if(E>=0&&y<=E)return t.copy(l);const w=y*p-f*E;if(w<=0&&p>=0&&E<=0)return d=p/(p-E),t.copy(r).addScaledVector(zs,d);const M=m*E-y*v;if(M<=0&&v-m>=0&&y-E>=0)return Rm.subVectors(l,a),d=(v-m)/(v-m+(y-E)),t.copy(a).addScaledVector(Rm,d);const x=1/(M+w+_);return u=w*x,d=_*x,t.copy(r).addScaledVector(Os,u).addScaledVector(zs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const X0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},gl={h:0,s:0,l:0};function td(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class gt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=bt.workingColorSpace){return this.r=e,this.g=t,this.b=r,bt.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=bt.workingColorSpace){if(e=mv(e,1),t=un(t,0,1),r=un(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=td(u,l,e+1/3),this.g=td(u,l,e),this.b=td(u,l,e-1/3)}return bt.toWorkingColorSpace(this,a),this}setStyle(e,t=ii){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ii){const r=X0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return bt.fromWorkingColorSpace(Mn.copy(this),e),Math.round(un(Mn.r*255,0,255))*65536+Math.round(un(Mn.g*255,0,255))*256+Math.round(un(Mn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.fromWorkingColorSpace(Mn.copy(this),t);const r=Mn.r,a=Mn.g,l=Mn.b,u=Math.max(r,a,l),d=Math.min(r,a,l);let f,p;const m=(d+u)/2;if(d===u)f=0,p=0;else{const v=u-d;switch(p=m<=.5?v/(u+d):v/(2-u-d),u){case r:f=(a-l)/v+(a<l?6:0);break;case a:f=(l-r)/v+2;break;case l:f=(r-a)/v+4;break}f/=6}return e.h=f,e.s=p,e.l=m,e}getRGB(e,t=bt.workingColorSpace){return bt.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=ii){bt.fromWorkingColorSpace(Mn.copy(this),e);const t=Mn.r,r=Mn.g,a=Mn.b;return e!==ii?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(gl);const r=Ou(Mr.h,gl.h,t),a=Ou(Mr.s,gl.s,t),l=Ou(Mr.l,gl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new gt;gt.NAMES=X0;let Dv=0;class ro extends ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=ea(),this.name="",this.blending=$s,this.side=Rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_d,this.blendDst=xd,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(r.blending=this.blending),this.side!==Rr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==_d&&(r.blendSrc=this.blendSrc),this.blendDst!==xd&&(r.blendDst=this.blendDst),this.blendEquation!==Zr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const d in l){const f=l[d];delete f.metadata,u.push(f)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rs extends ro{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=R0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kt=new W,_l=new ct;class xi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=hm,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=zo(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=kn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zo(t,this.array)),t}setX(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zo(t,this.array)),t}setY(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zo(t,this.array)),t}setW(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),r=kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),r=kn(r,this.array),a=kn(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),r=kn(r,this.array),a=kn(a,this.array),l=kn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hm&&(e.usage=this.usage),e}}class Y0 extends xi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class $0 extends xi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class $t extends xi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Iv=0;const ni=new Vt,nd=new dn,Bs=new W,Yn=new ta,Go=new ta,cn=new W;class Rn extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(V0(e)?$0:Y0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new mt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,r){return ni.makeTranslation(e,t,r),this.applyMatrix4(ni),this}scale(e,t,r){return ni.makeScale(e,t,r),this.applyMatrix4(ni),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new $t(r,3))}else{for(let r=0,a=t.count;r<a;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ta);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Yn.setFromBufferAttribute(l),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $l);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const r=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Go.setFromBufferAttribute(d),this.morphTargetsRelative?(cn.addVectors(Yn.min,Go.min),Yn.expandByPoint(cn),cn.addVectors(Yn.max,Go.max),Yn.expandByPoint(cn)):(Yn.expandByPoint(Go.min),Yn.expandByPoint(Go.max))}Yn.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)cn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(cn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],f=this.morphTargetsRelative;for(let p=0,m=d.count;p<m;p++)cn.fromBufferAttribute(d,p),f&&(Bs.fromBufferAttribute(e,p),cn.add(Bs)),a=Math.max(a,r.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xi(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],f=[];for(let G=0;G<r.count;G++)d[G]=new W,f[G]=new W;const p=new W,m=new W,v=new W,_=new ct,y=new ct,E=new ct,w=new W,M=new W;function x(G,P,R){p.fromBufferAttribute(r,G),m.fromBufferAttribute(r,P),v.fromBufferAttribute(r,R),_.fromBufferAttribute(l,G),y.fromBufferAttribute(l,P),E.fromBufferAttribute(l,R),m.sub(p),v.sub(p),y.sub(_),E.sub(_);const O=1/(y.x*E.y-E.x*y.y);isFinite(O)&&(w.copy(m).multiplyScalar(E.y).addScaledVector(v,-y.y).multiplyScalar(O),M.copy(v).multiplyScalar(y.x).addScaledVector(m,-E.x).multiplyScalar(O),d[G].add(w),d[P].add(w),d[R].add(w),f[G].add(M),f[P].add(M),f[R].add(M))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let G=0,P=D.length;G<P;++G){const R=D[G],O=R.start,ie=R.count;for(let K=O,le=O+ie;K<le;K+=3)x(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const N=new W,b=new W,H=new W,I=new W;function k(G){H.fromBufferAttribute(a,G),I.copy(H);const P=d[G];N.copy(P),N.sub(H.multiplyScalar(H.dot(P))).normalize(),b.crossVectors(I,P);const O=b.dot(f[G])<0?-1:1;u.setXYZW(G,N.x,N.y,N.z,O)}for(let G=0,P=D.length;G<P;++G){const R=D[G],O=R.start,ie=R.count;for(let K=O,le=O+ie;K<le;K+=3)k(e.getX(K+0)),k(e.getX(K+1)),k(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new xi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let _=0,y=r.count;_<y;_++)r.setXYZ(_,0,0,0);const a=new W,l=new W,u=new W,d=new W,f=new W,p=new W,m=new W,v=new W;if(e)for(let _=0,y=e.count;_<y;_+=3){const E=e.getX(_+0),w=e.getX(_+1),M=e.getX(_+2);a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,M),m.subVectors(u,l),v.subVectors(a,l),m.cross(v),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),d.add(m),f.add(m),p.add(m),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(M,p.x,p.y,p.z)}else for(let _=0,y=t.count;_<y;_+=3)a.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),u.fromBufferAttribute(t,_+2),m.subVectors(u,l),v.subVectors(a,l),m.cross(v),r.setXYZ(_+0,m.x,m.y,m.z),r.setXYZ(_+1,m.x,m.y,m.z),r.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(d,f){const p=d.array,m=d.itemSize,v=d.normalized,_=new p.constructor(f.length*m);let y=0,E=0;for(let w=0,M=f.length;w<M;w++){d.isInterleavedBufferAttribute?y=f[w]*d.data.stride+d.offset:y=f[w]*m;for(let x=0;x<m;x++)_[E++]=p[y++]}return new xi(_,m,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rn,r=this.index.array,a=this.attributes;for(const d in a){const f=a[d],p=e(f,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const f=[],p=l[d];for(let m=0,v=p.length;m<v;m++){const _=p[m],y=e(_,r);f.push(y)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,f=u.length;d<f;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const a={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],m=[];for(let v=0,_=p.length;v<_;v++){const y=p[v];m.push(y.toJSON(e.data))}m.length>0&&(a[f]=m,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const p in a){const m=a[p];this.setAttribute(p,m.clone(t))}const l=e.morphAttributes;for(const p in l){const m=[],v=l[p];for(let _=0,y=v.length;_<y;_++)m.push(v[_].clone(t));this.morphAttributes[p]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,m=u.length;p<m;p++){const v=u[p];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cm=new Vt,Xr=new ph,xl=new $l,Pm=new W,vl=new W,yl=new W,Ml=new W,id=new W,Sl=new W,Nm=new W,El=new W;class st extends dn{constructor(e=new Rn,t=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){Sl.set(0,0,0);for(let f=0,p=l.length;f<p;f++){const m=d[f],v=l[f];m!==0&&(id.fromBufferAttribute(v,e),u?Sl.addScaledVector(id,m):Sl.addScaledVector(id.sub(t),m))}t.add(Sl)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),xl.copy(r.boundingSphere),xl.applyMatrix4(l),Xr.copy(e.ray).recast(e.near),!(xl.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(xl,Pm)===null||Xr.origin.distanceToSquared(Pm)>(e.far-e.near)**2))&&(Cm.copy(l).invert(),Xr.copy(e.ray).applyMatrix4(Cm),!(r.boundingBox!==null&&Xr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,d=l.index,f=l.attributes.position,p=l.attributes.uv,m=l.attributes.uv1,v=l.attributes.normal,_=l.groups,y=l.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,w=_.length;E<w;E++){const M=_[E],x=u[M.materialIndex],D=Math.max(M.start,y.start),N=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let b=D,H=N;b<H;b+=3){const I=d.getX(b),k=d.getX(b+1),G=d.getX(b+2);a=wl(this,x,e,r,p,m,v,I,k,G),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const E=Math.max(0,y.start),w=Math.min(d.count,y.start+y.count);for(let M=E,x=w;M<x;M+=3){const D=d.getX(M),N=d.getX(M+1),b=d.getX(M+2);a=wl(this,u,e,r,p,m,v,D,N,b),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}else if(f!==void 0)if(Array.isArray(u))for(let E=0,w=_.length;E<w;E++){const M=_[E],x=u[M.materialIndex],D=Math.max(M.start,y.start),N=Math.min(f.count,Math.min(M.start+M.count,y.start+y.count));for(let b=D,H=N;b<H;b+=3){const I=b,k=b+1,G=b+2;a=wl(this,x,e,r,p,m,v,I,k,G),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const E=Math.max(0,y.start),w=Math.min(f.count,y.start+y.count);for(let M=E,x=w;M<x;M+=3){const D=M,N=M+1,b=M+2;a=wl(this,u,e,r,p,m,v,D,N,b),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}}}function Uv(s,e,t,r,a,l,u,d){let f;if(e.side===Bn?f=r.intersectTriangle(u,l,a,!0,d):f=r.intersectTriangle(a,l,u,e.side===Rr,d),f===null)return null;El.copy(d),El.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(El);return p<t.near||p>t.far?null:{distance:p,point:El.clone(),object:s}}function wl(s,e,t,r,a,l,u,d,f,p){s.getVertexPosition(d,vl),s.getVertexPosition(f,yl),s.getVertexPosition(p,Ml);const m=Uv(s,e,t,r,vl,yl,Ml,Nm);if(m){const v=new W;mi.getBarycoord(Nm,vl,yl,Ml,v),a&&(m.uv=mi.getInterpolatedAttribute(a,d,f,p,v,new ct)),l&&(m.uv1=mi.getInterpolatedAttribute(l,d,f,p,v,new ct)),u&&(m.normal=mi.getInterpolatedAttribute(u,d,f,p,v,new W),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const _={a:d,b:f,c:p,normal:new W,materialIndex:0};mi.getNormal(vl,yl,Ml,_.normal),m.face=_,m.barycoord=v}return m}class kt extends Rn{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const f=[],p=[],m=[],v=[];let _=0,y=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,a,u,2),E("x","z","y",1,-1,e,r,-t,a,u,3),E("x","y","z",1,-1,e,t,r,a,l,4),E("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(v,2));function E(w,M,x,D,N,b,H,I,k,G,P){const R=b/k,O=H/G,ie=b/2,K=H/2,le=I/2,ue=k+1,ae=G+1;let he=0,z=0;const ce=new W;for(let te=0;te<ae;te++){const U=te*O-K;for(let Q=0;Q<ue;Q++){const Ce=Q*R-ie;ce[w]=Ce*D,ce[M]=U*N,ce[x]=le,p.push(ce.x,ce.y,ce.z),ce[w]=0,ce[M]=0,ce[x]=I>0?1:-1,m.push(ce.x,ce.y,ce.z),v.push(Q/k),v.push(1-te/G),he+=1}}for(let te=0;te<G;te++)for(let U=0;U<k;U++){const Q=_+U+ue*te,Ce=_+U+ue*(te+1),J=_+(U+1)+ue*(te+1),fe=_+(U+1)+ue*te;f.push(Q,Ce,fe),f.push(Ce,J,fe),z+=6}d.addGroup(y,z,P),y+=z,_+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function no(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function bn(s){const e={};for(let t=0;t<s.length;t++){const r=no(s[t]);for(const a in r)e[a]=r[a]}return e}function Fv(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function q0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}const kv={clone:no,merge:bn};var Ov=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Cr extends ro{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ov,this.fragmentShader=zv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=Fv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class K0 extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Sr=new W,Lm=new ct,Dm=new ct;class An extends K0{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=nh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nh*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,t){return this.getViewBounds(e,Lm,Dm),t.subVectors(Dm,Lm)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zl*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,p=u.fullHeight;l+=u.offsetX*a/f,t-=u.offsetY*r/p,a*=u.width/f,r*=u.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hs=-90,Vs=1;class Bv extends dn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new An(Hs,Vs,e,t);a.layers=this.layers,this.add(a);const l=new An(Hs,Vs,e,t);l.layers=this.layers,this.add(l);const u=new An(Hs,Vs,e,t);u.layers=this.layers,this.add(u);const d=new An(Hs,Vs,e,t);d.layers=this.layers,this.add(d);const f=new An(Hs,Vs,e,t);f.layers=this.layers,this.add(f);const p=new An(Hs,Vs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,d,f]=t;for(const p of t)this.remove(p);if(e===Yi)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Hl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,f,p,m]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,u),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,f),e.setRenderTarget(r,4,a),e.render(t,p),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(t,m),e.setRenderTarget(v,_,y),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Z0 extends Hn{constructor(e,t,r,a,l,u,d,f,p,m){e=e!==void 0?e:[],t=t!==void 0?t:Qs,super(e,t,r,a,l,u,d,f,p,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hv extends ns{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new Z0(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new kt(5,5,5),l=new Cr({name:"CubemapFromEquirect",uniforms:no(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Bn,blending:br});l.uniforms.tEquirect.value=t;const u=new st(a,l),d=t.minFilter;return t.minFilter===es&&(t.minFilter=bi),new Bv(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}const rd=new W,Vv=new W,Gv=new mt;class Er{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=rd.subVectors(r,t).cross(Vv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(rd),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Gv.getNormalMatrix(e),a=this.coplanarPoint(rd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yr=new $l,Tl=new W;class mh{constructor(e=new Er,t=new Er,r=new Er,a=new Er,l=new Er,u=new Er){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Yi){const r=this.planes,a=e.elements,l=a[0],u=a[1],d=a[2],f=a[3],p=a[4],m=a[5],v=a[6],_=a[7],y=a[8],E=a[9],w=a[10],M=a[11],x=a[12],D=a[13],N=a[14],b=a[15];if(r[0].setComponents(f-l,_-p,M-y,b-x).normalize(),r[1].setComponents(f+l,_+p,M+y,b+x).normalize(),r[2].setComponents(f+u,_+m,M+E,b+D).normalize(),r[3].setComponents(f-u,_-m,M-E,b-D).normalize(),r[4].setComponents(f-d,_-v,M-w,b-N).normalize(),t===Yi)r[5].setComponents(f+d,_+v,M+w,b+N).normalize();else if(t===Hl)r[5].setComponents(d,v,w,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){return Yr.center.set(0,0,0),Yr.radius=.7071067811865476,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(Tl.x=a.normal.x>0?e.max.x:e.min.x,Tl.y=a.normal.y>0?e.max.y:e.min.y,Tl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Q0(){let s=null,e=!1,t=null,r=null;function a(l,u){t(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function jv(s){const e=new WeakMap;function t(d,f){const p=d.array,m=d.usage,v=p.byteLength,_=s.createBuffer();s.bindBuffer(f,_),s.bufferData(f,p,m),d.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,f,p){const m=f.array,v=f.updateRanges;if(s.bindBuffer(p,d),v.length===0)s.bufferSubData(p,0,m);else{v.sort((y,E)=>y.start-E.start);let _=0;for(let y=1;y<v.length;y++){const E=v[_],w=v[y];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++_,v[_]=w)}v.length=_+1;for(let y=0,E=v.length;y<E;y++){const w=v[y];s.bufferSubData(p,w.start*m.BYTES_PER_ELEMENT,m,w.start,w.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(s.deleteBuffer(f.buffer),e.delete(d))}function u(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const m=e.get(d);(!m||m.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,f));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,f),p.version=d.version}}return{get:a,remove:l,update:u}}class ql extends Rn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,d=Math.floor(r),f=Math.floor(a),p=d+1,m=f+1,v=e/d,_=t/f,y=[],E=[],w=[],M=[];for(let x=0;x<m;x++){const D=x*_-u;for(let N=0;N<p;N++){const b=N*v-l;E.push(b,-D,0),w.push(0,0,1),M.push(N/d),M.push(1-x/f)}}for(let x=0;x<f;x++)for(let D=0;D<d;D++){const N=D+p*x,b=D+p*(x+1),H=D+1+p*(x+1),I=D+1+p*x;y.push(N,b,I),y.push(b,H,I)}this.setIndex(y),this.setAttribute("position",new $t(E,3)),this.setAttribute("normal",new $t(w,3)),this.setAttribute("uv",new $t(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ql(e.width,e.height,e.widthSegments,e.heightSegments)}}var Wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$v=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ey=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ty=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ry=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,py=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,my=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_y=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,My="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ey=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ty=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,by=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ay=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ny=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ly=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ky=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,By=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$y=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ky=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,eM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,aM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_M=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,AM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,RM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,CM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,PM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,LM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,IM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,OM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,BM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,HM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,GM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,WM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ZM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,QM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,JM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,s1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,c1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,d1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,h1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,m1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,v1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,S1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,E1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_t={alphahash_fragment:Wv,alphahash_pars_fragment:Xv,alphamap_fragment:Yv,alphamap_pars_fragment:$v,alphatest_fragment:qv,alphatest_pars_fragment:Kv,aomap_fragment:Zv,aomap_pars_fragment:Qv,batching_pars_vertex:Jv,batching_vertex:ey,begin_vertex:ty,beginnormal_vertex:ny,bsdfs:iy,iridescence_fragment:ry,bumpmap_pars_fragment:sy,clipping_planes_fragment:oy,clipping_planes_pars_fragment:ay,clipping_planes_pars_vertex:ly,clipping_planes_vertex:cy,color_fragment:uy,color_pars_fragment:dy,color_pars_vertex:hy,color_vertex:fy,common:py,cube_uv_reflection_fragment:my,defaultnormal_vertex:gy,displacementmap_pars_vertex:_y,displacementmap_vertex:xy,emissivemap_fragment:vy,emissivemap_pars_fragment:yy,colorspace_fragment:My,colorspace_pars_fragment:Sy,envmap_fragment:Ey,envmap_common_pars_fragment:wy,envmap_pars_fragment:Ty,envmap_pars_vertex:by,envmap_physical_pars_fragment:ky,envmap_vertex:Ay,fog_vertex:Ry,fog_pars_vertex:Cy,fog_fragment:Py,fog_pars_fragment:Ny,gradientmap_pars_fragment:Ly,lightmap_pars_fragment:Dy,lights_lambert_fragment:Iy,lights_lambert_pars_fragment:Uy,lights_pars_begin:Fy,lights_toon_fragment:Oy,lights_toon_pars_fragment:zy,lights_phong_fragment:By,lights_phong_pars_fragment:Hy,lights_physical_fragment:Vy,lights_physical_pars_fragment:Gy,lights_fragment_begin:jy,lights_fragment_maps:Wy,lights_fragment_end:Xy,logdepthbuf_fragment:Yy,logdepthbuf_pars_fragment:$y,logdepthbuf_pars_vertex:qy,logdepthbuf_vertex:Ky,map_fragment:Zy,map_pars_fragment:Qy,map_particle_fragment:Jy,map_particle_pars_fragment:eM,metalnessmap_fragment:tM,metalnessmap_pars_fragment:nM,morphinstance_vertex:iM,morphcolor_vertex:rM,morphnormal_vertex:sM,morphtarget_pars_vertex:oM,morphtarget_vertex:aM,normal_fragment_begin:lM,normal_fragment_maps:cM,normal_pars_fragment:uM,normal_pars_vertex:dM,normal_vertex:hM,normalmap_pars_fragment:fM,clearcoat_normal_fragment_begin:pM,clearcoat_normal_fragment_maps:mM,clearcoat_pars_fragment:gM,iridescence_pars_fragment:_M,opaque_fragment:xM,packing:vM,premultiplied_alpha_fragment:yM,project_vertex:MM,dithering_fragment:SM,dithering_pars_fragment:EM,roughnessmap_fragment:wM,roughnessmap_pars_fragment:TM,shadowmap_pars_fragment:bM,shadowmap_pars_vertex:AM,shadowmap_vertex:RM,shadowmask_pars_fragment:CM,skinbase_vertex:PM,skinning_pars_vertex:NM,skinning_vertex:LM,skinnormal_vertex:DM,specularmap_fragment:IM,specularmap_pars_fragment:UM,tonemapping_fragment:FM,tonemapping_pars_fragment:kM,transmission_fragment:OM,transmission_pars_fragment:zM,uv_pars_fragment:BM,uv_pars_vertex:HM,uv_vertex:VM,worldpos_vertex:GM,background_vert:jM,background_frag:WM,backgroundCube_vert:XM,backgroundCube_frag:YM,cube_vert:$M,cube_frag:qM,depth_vert:KM,depth_frag:ZM,distanceRGBA_vert:QM,distanceRGBA_frag:JM,equirect_vert:e1,equirect_frag:t1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:r1,meshbasic_frag:s1,meshlambert_vert:o1,meshlambert_frag:a1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:u1,meshnormal_frag:d1,meshphong_vert:h1,meshphong_frag:f1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:_1,points_vert:x1,points_frag:v1,shadow_vert:y1,shadow_frag:M1,sprite_vert:S1,sprite_frag:E1},De={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Ti={basic:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new gt(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:bn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:bn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new gt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:bn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:bn([De.points,De.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:bn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:bn([De.common,De.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:bn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:bn([De.sprite,De.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:bn([De.common,De.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:bn([De.lights,De.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ti.physical={uniforms:bn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const bl={r:0,b:0,g:0},$r=new Ai,w1=new Vt;function T1(s,e,t,r,a,l,u){const d=new gt(0);let f=l===!0?0:1,p,m,v=null,_=0,y=null;function E(D){let N=D.isScene===!0?D.background:null;return N&&N.isTexture&&(N=(D.backgroundBlurriness>0?t:e).get(N)),N}function w(D){let N=!1;const b=E(D);b===null?x(d,f):b&&b.isColor&&(x(b,1),N=!0);const H=s.xr.getEnvironmentBlendMode();H==="additive"?r.buffers.color.setClear(0,0,0,1,u):H==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(D,N){const b=E(N);b&&(b.isCubeTexture||b.mapping===Xl)?(m===void 0&&(m=new st(new kt(1,1,1),new Cr({name:"BackgroundCubeMaterial",uniforms:no(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(H,I,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),$r.copy(N.backgroundRotation),$r.x*=-1,$r.y*=-1,$r.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),m.material.uniforms.envMap.value=b,m.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(w1.makeRotationFromEuler($r)),m.material.toneMapped=bt.getTransfer(b.colorSpace)!==Dt,(v!==b||_!==b.version||y!==s.toneMapping)&&(m.material.needsUpdate=!0,v=b,_=b.version,y=s.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):b&&b.isTexture&&(p===void 0&&(p=new st(new ql(2,2),new Cr({name:"BackgroundMaterial",uniforms:no(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=b,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=bt.getTransfer(b.colorSpace)!==Dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),p.material.uniforms.uvTransform.value.copy(b.matrix),(v!==b||_!==b.version||y!==s.toneMapping)&&(p.material.needsUpdate=!0,v=b,_=b.version,y=s.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function x(D,N){D.getRGB(bl,q0(s)),r.buffers.color.setClear(bl.r,bl.g,bl.b,N,u)}return{getClearColor:function(){return d},setClearColor:function(D,N=1){d.set(D),f=N,x(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(D){f=D,x(d,f)},render:w,addToRenderList:M}}function b1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=_(null);let l=a,u=!1;function d(R,O,ie,K,le){let ue=!1;const ae=v(K,ie,O);l!==ae&&(l=ae,p(l.object)),ue=y(R,K,ie,le),ue&&E(R,K,ie,le),le!==null&&e.update(le,s.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,b(R,O,ie,K),le!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function f(){return s.createVertexArray()}function p(R){return s.bindVertexArray(R)}function m(R){return s.deleteVertexArray(R)}function v(R,O,ie){const K=ie.wireframe===!0;let le=r[R.id];le===void 0&&(le={},r[R.id]=le);let ue=le[O.id];ue===void 0&&(ue={},le[O.id]=ue);let ae=ue[K];return ae===void 0&&(ae=_(f()),ue[K]=ae),ae}function _(R){const O=[],ie=[],K=[];for(let le=0;le<t;le++)O[le]=0,ie[le]=0,K[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:ie,attributeDivisors:K,object:R,attributes:{},index:null}}function y(R,O,ie,K){const le=l.attributes,ue=O.attributes;let ae=0;const he=ie.getAttributes();for(const z in he)if(he[z].location>=0){const te=le[z];let U=ue[z];if(U===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(U=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(U=R.instanceColor)),te===void 0||te.attribute!==U||U&&te.data!==U.data)return!0;ae++}return l.attributesNum!==ae||l.index!==K}function E(R,O,ie,K){const le={},ue=O.attributes;let ae=0;const he=ie.getAttributes();for(const z in he)if(he[z].location>=0){let te=ue[z];te===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));const U={};U.attribute=te,te&&te.data&&(U.data=te.data),le[z]=U,ae++}l.attributes=le,l.attributesNum=ae,l.index=K}function w(){const R=l.newAttributes;for(let O=0,ie=R.length;O<ie;O++)R[O]=0}function M(R){x(R,0)}function x(R,O){const ie=l.newAttributes,K=l.enabledAttributes,le=l.attributeDivisors;ie[R]=1,K[R]===0&&(s.enableVertexAttribArray(R),K[R]=1),le[R]!==O&&(s.vertexAttribDivisor(R,O),le[R]=O)}function D(){const R=l.newAttributes,O=l.enabledAttributes;for(let ie=0,K=O.length;ie<K;ie++)O[ie]!==R[ie]&&(s.disableVertexAttribArray(ie),O[ie]=0)}function N(R,O,ie,K,le,ue,ae){ae===!0?s.vertexAttribIPointer(R,O,ie,le,ue):s.vertexAttribPointer(R,O,ie,K,le,ue)}function b(R,O,ie,K){w();const le=K.attributes,ue=ie.getAttributes(),ae=O.defaultAttributeValues;for(const he in ue){const z=ue[he];if(z.location>=0){let ce=le[he];if(ce===void 0&&(he==="instanceMatrix"&&R.instanceMatrix&&(ce=R.instanceMatrix),he==="instanceColor"&&R.instanceColor&&(ce=R.instanceColor)),ce!==void 0){const te=ce.normalized,U=ce.itemSize,Q=e.get(ce);if(Q===void 0)continue;const Ce=Q.buffer,J=Q.type,fe=Q.bytesPerElement,Me=J===s.INT||J===s.UNSIGNED_INT||ce.gpuType===lh;if(ce.isInterleavedBufferAttribute){const _e=ce.data,we=_e.stride,Pe=ce.offset;if(_e.isInstancedInterleavedBuffer){for(let Ie=0;Ie<z.locationSize;Ie++)x(z.location+Ie,_e.meshPerAttribute);R.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ie=0;Ie<z.locationSize;Ie++)M(z.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let Ie=0;Ie<z.locationSize;Ie++)N(z.location+Ie,U/z.locationSize,J,te,we*fe,(Pe+U/z.locationSize*Ie)*fe,Me)}else{if(ce.isInstancedBufferAttribute){for(let _e=0;_e<z.locationSize;_e++)x(z.location+_e,ce.meshPerAttribute);R.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let _e=0;_e<z.locationSize;_e++)M(z.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let _e=0;_e<z.locationSize;_e++)N(z.location+_e,U/z.locationSize,J,te,U*fe,U/z.locationSize*_e*fe,Me)}}else if(ae!==void 0){const te=ae[he];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(z.location,te);break;case 3:s.vertexAttrib3fv(z.location,te);break;case 4:s.vertexAttrib4fv(z.location,te);break;default:s.vertexAttrib1fv(z.location,te)}}}}D()}function H(){G();for(const R in r){const O=r[R];for(const ie in O){const K=O[ie];for(const le in K)m(K[le].object),delete K[le];delete O[ie]}delete r[R]}}function I(R){if(r[R.id]===void 0)return;const O=r[R.id];for(const ie in O){const K=O[ie];for(const le in K)m(K[le].object),delete K[le];delete O[ie]}delete r[R.id]}function k(R){for(const O in r){const ie=r[O];if(ie[R.id]===void 0)continue;const K=ie[R.id];for(const le in K)m(K[le].object),delete K[le];delete ie[R.id]}}function G(){P(),u=!0,l!==a&&(l=a,p(l.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:G,resetDefaultState:P,dispose:H,releaseStatesOfGeometry:I,releaseStatesOfProgram:k,initAttributes:w,enableAttribute:M,disableUnusedAttributes:D}}function A1(s,e,t){let r;function a(p){r=p}function l(p,m){s.drawArrays(r,p,m),t.update(m,r,1)}function u(p,m,v){v!==0&&(s.drawArraysInstanced(r,p,m,v),t.update(m,r,v))}function d(p,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,m,0,v);let y=0;for(let E=0;E<v;E++)y+=m[E];t.update(y,r,1)}function f(p,m,v,_){if(v===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let E=0;E<p.length;E++)u(p[E],m[E],_[E]);else{y.multiDrawArraysInstancedWEBGL(r,p,0,m,0,_,0,v);let E=0;for(let w=0;w<v;w++)E+=m[w]*_[w];t.update(E,r,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function R1(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(k){return!(k!==gi&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(k){const G=k===Jo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==qi&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Xi&&!G)}function f(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const m=f(p);m!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",m,"instead."),p=m);const v=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),D=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),H=E>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:v,reverseDepthBuffer:_,maxTextures:y,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:D,maxVaryings:N,maxFragmentUniforms:b,vertexTextures:H,maxSamples:I}}function C1(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new Er,d=new mt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const y=v.length!==0||_||r!==0||a;return a=_,r=v.length,y},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,_){t=m(v,_,0)},this.setState=function(v,_,y){const E=v.clippingPlanes,w=v.clipIntersection,M=v.clipShadows,x=s.get(v);if(!a||E===null||E.length===0||l&&!M)l?m(null):p();else{const D=l?0:r,N=D*4;let b=x.clippingState||null;f.value=b,b=m(E,_,N,y);for(let H=0;H!==N;++H)b[H]=t[H];x.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=D}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(v,_,y,E){const w=v!==null?v.length:0;let M=null;if(w!==0){if(M=f.value,E!==!0||M===null){const x=y+w*4,D=_.matrixWorldInverse;d.getNormalMatrix(D),(M===null||M.length<x)&&(M=new Float32Array(x));for(let N=0,b=y;N!==w;++N,b+=4)u.copy(v[N]).applyMatrix4(D,d),u.normal.toArray(M,b),M[b+3]=u.constant}f.value=M,f.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,M}}function P1(s){let e=new WeakMap;function t(u,d){return d===bd?u.mapping=Qs:d===Ad&&(u.mapping=Js),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===bd||d===Ad)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const p=new Hv(f.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",a),t(p.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class J0 extends K0{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=a+t,f=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,d-=m*this.view.offsetY,f=d-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Xs=4,Im=[.125,.215,.35,.446,.526,.582],Qr=20,sd=new J0,Um=new gt;let od=null,ad=0,ld=0,cd=!1;const Kr=(1+Math.sqrt(5))/2,Gs=1/Kr,Fm=[new W(-Kr,Gs,0),new W(Kr,Gs,0),new W(-Gs,0,Kr),new W(Gs,0,Kr),new W(0,Kr,-Gs),new W(0,Kr,Gs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class km{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){od=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(od,ad,ld),this._renderer.xr.enabled=cd,e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),od=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:Jo,format:gi,colorSpace:io,depthBuffer:!1},a=Om(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Om(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N1(l)),this._blurMaterial=L1(l,e,t)}return a}_compileMaterial(e){const t=new st(this._lodPlanes[0],e);this._renderer.compile(t,sd)}_sceneToCubeUV(e,t,r,a){const d=new An(90,1,t,r),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,v=m.autoClear,_=m.toneMapping;m.getClearColor(Um),m.toneMapping=Ar,m.autoClear=!1;const y=new rs({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),E=new st(new kt,y);let w=!1;const M=e.background;M?M.isColor&&(y.color.copy(M),e.background=null,w=!0):(y.color.copy(Um),w=!0);for(let x=0;x<6;x++){const D=x%3;D===0?(d.up.set(0,f[x],0),d.lookAt(p[x],0,0)):D===1?(d.up.set(0,0,f[x]),d.lookAt(0,p[x],0)):(d.up.set(0,f[x],0),d.lookAt(0,0,p[x]));const N=this._cubeSize;Al(a,D*N,x>2?N:0,N,N),m.setRenderTarget(a),w&&m.render(E,d),m.render(e,d)}E.geometry.dispose(),E.material.dispose(),m.toneMapping=_,m.autoClear=v,e.background=M}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===Qs||e.mapping===Js;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zm());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new st(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const f=this._cubeSize;Al(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,sd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=Fm[(a-l-1)%Fm.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,u,d){const f=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,v=new st(this._lodPlanes[a],p),_=p.uniforms,y=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*Qr-1),w=l/E,M=isFinite(l)?1+Math.floor(m*w):Qr;M>Qr&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Qr}`);const x=[];let D=0;for(let k=0;k<Qr;++k){const G=k/w,P=Math.exp(-G*G/2);x.push(P),k===0?D+=P:k<M&&(D+=2*P)}for(let k=0;k<x.length;k++)x[k]=x[k]/D;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=x,_.latitudinal.value=u==="latitudinal",d&&(_.poleAxis.value=d);const{_lodMax:N}=this;_.dTheta.value=E,_.mipInt.value=N-r;const b=this._sizeLods[a],H=3*b*(a>N-Xs?a-N+Xs:0),I=4*(this._cubeSize-b);Al(t,H,I,3*b,2*b),f.setRenderTarget(t),f.render(v,sd)}}function N1(s){const e=[],t=[],r=[];let a=s;const l=s-Xs+1+Im.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);t.push(d);let f=1/d;u>s-Xs?f=Im[u-s+Xs-1]:u===0&&(f=0),r.push(f);const p=1/(d-2),m=-p,v=1+p,_=[m,m,v,m,v,v,m,m,v,v,m,v],y=6,E=6,w=3,M=2,x=1,D=new Float32Array(w*E*y),N=new Float32Array(M*E*y),b=new Float32Array(x*E*y);for(let I=0;I<y;I++){const k=I%3*2/3-1,G=I>2?0:-1,P=[k,G,0,k+2/3,G,0,k+2/3,G+1,0,k,G,0,k+2/3,G+1,0,k,G+1,0];D.set(P,w*E*I),N.set(_,M*E*I);const R=[I,I,I,I,I,I];b.set(R,x*E*I)}const H=new Rn;H.setAttribute("position",new xi(D,w)),H.setAttribute("uv",new xi(N,M)),H.setAttribute("faceIndex",new xi(b,x)),e.push(H),a>Xs&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Om(s,e,t){const r=new ns(s,e,t);return r.texture.mapping=Xl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Al(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function L1(s,e,t){const r=new Float32Array(Qr),a=new W(0,1,0);return new Cr({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function zm(){return new Cr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function Bm(){return new Cr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function gh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function D1(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const f=d.mapping,p=f===bd||f===Ad,m=f===Qs||f===Js;if(p||m){let v=e.get(d);const _=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return t===null&&(t=new km(s)),v=p?t.fromEquirectangular(d,v):t.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const y=d.image;return p&&y&&y.height>0||m&&y&&a(y)?(t===null&&(t=new km(s)),v=p?t.fromEquirectangular(d):t.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",l),v.texture):null}}}return d}function a(d){let f=0;const p=6;for(let m=0;m<p;m++)d[m]!==void 0&&f++;return f===p}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function I1(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Xo("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function U1(s,e,t,r){const a={},l=new WeakMap;function u(v){const _=v.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);for(const E in _.morphAttributes){const w=_.morphAttributes[E];for(let M=0,x=w.length;M<x;M++)e.remove(w[M])}_.removeEventListener("dispose",u),delete a[_.id];const y=l.get(_);y&&(e.remove(y),l.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function d(v,_){return a[_.id]===!0||(_.addEventListener("dispose",u),a[_.id]=!0,t.memory.geometries++),_}function f(v){const _=v.attributes;for(const E in _)e.update(_[E],s.ARRAY_BUFFER);const y=v.morphAttributes;for(const E in y){const w=y[E];for(let M=0,x=w.length;M<x;M++)e.update(w[M],s.ARRAY_BUFFER)}}function p(v){const _=[],y=v.index,E=v.attributes.position;let w=0;if(y!==null){const D=y.array;w=y.version;for(let N=0,b=D.length;N<b;N+=3){const H=D[N+0],I=D[N+1],k=D[N+2];_.push(H,I,I,k,k,H)}}else if(E!==void 0){const D=E.array;w=E.version;for(let N=0,b=D.length/3-1;N<b;N+=3){const H=N+0,I=N+1,k=N+2;_.push(H,I,I,k,k,H)}}else return;const M=new(V0(_)?$0:Y0)(_,1);M.version=w;const x=l.get(v);x&&e.remove(x),l.set(v,M)}function m(v){const _=l.get(v);if(_){const y=v.index;y!==null&&_.version<y.version&&p(v)}else p(v);return l.get(v)}return{get:d,update:f,getWireframeAttribute:m}}function F1(s,e,t){let r;function a(_){r=_}let l,u;function d(_){l=_.type,u=_.bytesPerElement}function f(_,y){s.drawElements(r,y,l,_*u),t.update(y,r,1)}function p(_,y,E){E!==0&&(s.drawElementsInstanced(r,y,l,_*u,E),t.update(y,r,E))}function m(_,y,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,l,_,0,E);let M=0;for(let x=0;x<E;x++)M+=y[x];t.update(M,r,1)}function v(_,y,E,w){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<_.length;x++)p(_[x]/u,y[x],w[x]);else{M.multiDrawElementsInstancedWEBGL(r,y,0,l,_,0,w,0,E);let x=0;for(let D=0;D<E;D++)x+=y[D]*w[D];t.update(x,r,1)}}this.setMode=a,this.setIndex=d,this.render=f,this.renderInstances=p,this.renderMultiDraw=m,this.renderMultiDrawInstances=v}function k1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function O1(s,e,t){const r=new WeakMap,a=new Ut;function l(u,d,f){const p=u.morphTargetInfluences,m=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=m!==void 0?m.length:0;let _=r.get(d);if(_===void 0||_.count!==v){let R=function(){G.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var y=R;_!==void 0&&_.texture.dispose();const E=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],D=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let b=0;E===!0&&(b=1),w===!0&&(b=2),M===!0&&(b=3);let H=d.attributes.position.count*b,I=1;H>e.maxTextureSize&&(I=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const k=new Float32Array(H*I*4*v),G=new j0(k,H,I,v);G.type=Xi,G.needsUpdate=!0;const P=b*4;for(let O=0;O<v;O++){const ie=x[O],K=D[O],le=N[O],ue=H*I*4*O;for(let ae=0;ae<ie.count;ae++){const he=ae*P;E===!0&&(a.fromBufferAttribute(ie,ae),k[ue+he+0]=a.x,k[ue+he+1]=a.y,k[ue+he+2]=a.z,k[ue+he+3]=0),w===!0&&(a.fromBufferAttribute(K,ae),k[ue+he+4]=a.x,k[ue+he+5]=a.y,k[ue+he+6]=a.z,k[ue+he+7]=0),M===!0&&(a.fromBufferAttribute(le,ae),k[ue+he+8]=a.x,k[ue+he+9]=a.y,k[ue+he+10]=a.z,k[ue+he+11]=le.itemSize===4?a.w:1)}}_={count:v,texture:G,size:new ct(H,I)},r.set(d,_),d.addEventListener("dispose",R)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let E=0;for(let M=0;M<p.length;M++)E+=p[M];const w=d.morphTargetsRelative?1:1-E;f.getUniforms().setValue(s,"morphTargetBaseInfluence",w),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:l}}function z1(s,e,t,r){let a=new WeakMap;function l(f){const p=r.render.frame,m=f.geometry,v=e.get(f,m);if(a.get(v)!==p&&(e.update(v),a.set(v,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),a.get(f)!==p&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),a.set(f,p))),f.isSkinnedMesh){const _=f.skeleton;a.get(_)!==p&&(_.update(),a.set(_,p))}return v}function u(){a=new WeakMap}function d(f){const p=f.target;p.removeEventListener("dispose",d),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}class eg extends Hn{constructor(e,t,r,a,l,u,d,f,p,m=qs){if(m!==qs&&m!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===qs&&(r=ts),r===void 0&&m===to&&(r=eo),super(null,a,l,u,d,f,m,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:_i,this.minFilter=f!==void 0?f:_i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const tg=new Hn,Hm=new eg(1,1),ng=new j0,ig=new Tv,rg=new Z0,Vm=[],Gm=[],jm=new Float32Array(16),Wm=new Float32Array(9),Xm=new Float32Array(4);function so(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=Vm[a];if(l===void 0&&(l=new Float32Array(a),Vm[a]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function rn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function sn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Kl(s,e){let t=Gm[e];t===void 0&&(t=new Int32Array(e),Gm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function B1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function H1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2fv(this.addr,e),sn(t,e)}}function V1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;s.uniform3fv(this.addr,e),sn(t,e)}}function G1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4fv(this.addr,e),sn(t,e)}}function j1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;Xm.set(r),s.uniformMatrix2fv(this.addr,!1,Xm),sn(t,r)}}function W1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;Wm.set(r),s.uniformMatrix3fv(this.addr,!1,Wm),sn(t,r)}}function X1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(rn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,r))return;jm.set(r),s.uniformMatrix4fv(this.addr,!1,jm),sn(t,r)}}function Y1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2iv(this.addr,e),sn(t,e)}}function q1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3iv(this.addr,e),sn(t,e)}}function K1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4iv(this.addr,e),sn(t,e)}}function Z1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Q1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;s.uniform2uiv(this.addr,e),sn(t,e)}}function J1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;s.uniform3uiv(this.addr,e),sn(t,e)}}function eS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;s.uniform4uiv(this.addr,e),sn(t,e)}}function tS(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(Hm.compareFunction=H0,l=Hm):l=tg,t.setTexture2D(e||l,a)}function nS(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||ig,a)}function iS(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||rg,a)}function rS(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||ng,a)}function sS(s){switch(s){case 5126:return B1;case 35664:return H1;case 35665:return V1;case 35666:return G1;case 35674:return j1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return Y1;case 35667:case 35671:return $1;case 35668:case 35672:return q1;case 35669:case 35673:return K1;case 5125:return Z1;case 36294:return Q1;case 36295:return J1;case 36296:return eS;case 35678:case 36198:case 36298:case 36306:case 35682:return tS;case 35679:case 36299:case 36307:return nS;case 35680:case 36300:case 36308:case 36293:return iS;case 36289:case 36303:case 36311:case 36292:return rS}}function oS(s,e){s.uniform1fv(this.addr,e)}function aS(s,e){const t=so(e,this.size,2);s.uniform2fv(this.addr,t)}function lS(s,e){const t=so(e,this.size,3);s.uniform3fv(this.addr,t)}function cS(s,e){const t=so(e,this.size,4);s.uniform4fv(this.addr,t)}function uS(s,e){const t=so(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function dS(s,e){const t=so(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function hS(s,e){const t=so(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function fS(s,e){s.uniform1iv(this.addr,e)}function pS(s,e){s.uniform2iv(this.addr,e)}function mS(s,e){s.uniform3iv(this.addr,e)}function gS(s,e){s.uniform4iv(this.addr,e)}function _S(s,e){s.uniform1uiv(this.addr,e)}function xS(s,e){s.uniform2uiv(this.addr,e)}function vS(s,e){s.uniform3uiv(this.addr,e)}function yS(s,e){s.uniform4uiv(this.addr,e)}function MS(s,e,t){const r=this.cache,a=e.length,l=Kl(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||tg,l[u])}function SS(s,e,t){const r=this.cache,a=e.length,l=Kl(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||ig,l[u])}function ES(s,e,t){const r=this.cache,a=e.length,l=Kl(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||rg,l[u])}function wS(s,e,t){const r=this.cache,a=e.length,l=Kl(t,a);rn(r,l)||(s.uniform1iv(this.addr,l),sn(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||ng,l[u])}function TS(s){switch(s){case 5126:return oS;case 35664:return aS;case 35665:return lS;case 35666:return cS;case 35674:return uS;case 35675:return dS;case 35676:return hS;case 5124:case 35670:return fS;case 35667:case 35671:return pS;case 35668:case 35672:return mS;case 35669:case 35673:return gS;case 5125:return _S;case 36294:return xS;case 36295:return vS;case 36296:return yS;case 35678:case 36198:case 36298:case 36306:case 35682:return MS;case 35679:case 36299:case 36307:return SS;case 35680:case 36300:case 36308:case 36293:return ES;case 36289:case 36303:case 36311:case 36292:return wS}}class bS{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=sS(t.type)}}class AS{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=TS(t.type)}}class RS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const ud=/(\w+)(\])?(\[|\.)?/g;function Ym(s,e){s.seq.push(e),s.map[e.id]=e}function CS(s,e,t){const r=s.name,a=r.length;for(ud.lastIndex=0;;){const l=ud.exec(r),u=ud.lastIndex;let d=l[1];const f=l[2]==="]",p=l[3];if(f&&(d=d|0),p===void 0||p==="["&&u+2===a){Ym(t,p===void 0?new bS(d,s,e):new AS(d,s,e));break}else{let v=t.map[d];v===void 0&&(v=new RS(d),Ym(t,v)),t=v}}}class Bl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);CS(l,u,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const d=t[l],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function $m(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const PS=37297;let NS=0;function LS(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const qm=new mt;function DS(s){bt._getMatrix(qm,bt.workingColorSpace,s);const e=`mat3( ${qm.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(s)){case Yl:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Km(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+LS(s.getShaderSource(e),u)}else return a}function IS(s,e){const t=DS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function US(s,e){let t;switch(e){case Zx:t="Linear";break;case Qx:t="Reinhard";break;case Jx:t="Cineon";break;case ev:t="ACESFilmic";break;case nv:t="AgX";break;case iv:t="Neutral";break;case tv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rl=new W;function FS(){bt.getLuminanceCoefficients(Rl);const s=Rl.x.toFixed(4),e=Rl.y.toFixed(4),t=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function OS(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function zS(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function Yo(s){return s!==""}function Zm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const BS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(s){return s.replace(BS,VS)}const HS=new Map;function VS(s,e){let t=_t[e];if(t===void 0){const r=HS.get(e);if(r!==void 0)t=_t[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return ih(t)}const GS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jm(s){return s.replace(GS,jS)}function jS(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function e0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function WS(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===b0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===A0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function XS(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qs:case Js:e="ENVMAP_TYPE_CUBE";break;case Xl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function YS(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Js:e="ENVMAP_MODE_REFRACTION";break}return e}function $S(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case R0:e="ENVMAP_BLENDING_MULTIPLY";break;case qx:e="ENVMAP_BLENDING_MIX";break;case Kx:e="ENVMAP_BLENDING_ADD";break}return e}function qS(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function KS(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const f=WS(t),p=XS(t),m=YS(t),v=$S(t),_=qS(t),y=kS(t),E=OS(l),w=a.createProgram();let M,x,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Yo).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Yo).join(`
`),x.length>0&&(x+=`
`)):(M=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),x=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ar?"#define TONE_MAPPING":"",t.toneMapping!==Ar?_t.tonemapping_pars_fragment:"",t.toneMapping!==Ar?US("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,IS("linearToOutputTexel",t.outputColorSpace),FS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),u=ih(u),u=Zm(u,t),u=Qm(u,t),d=ih(d),d=Zm(d,t),d=Qm(d,t),u=Jm(u),d=Jm(d),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===fm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const N=D+M+u,b=D+x+d,H=$m(a,a.VERTEX_SHADER,N),I=$m(a,a.FRAGMENT_SHADER,b);a.attachShader(w,H),a.attachShader(w,I),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function k(O){if(s.debug.checkShaderErrors){const ie=a.getProgramInfoLog(w).trim(),K=a.getShaderInfoLog(H).trim(),le=a.getShaderInfoLog(I).trim();let ue=!0,ae=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(ue=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,H,I);else{const he=Km(a,H,"vertex"),z=Km(a,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+ie+`
`+he+`
`+z)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(K===""||le==="")&&(ae=!1);ae&&(O.diagnostics={runnable:ue,programLog:ie,vertexShader:{log:K,prefix:M},fragmentShader:{log:le,prefix:x}})}a.deleteShader(H),a.deleteShader(I),G=new Bl(a,w),P=zS(a,w)}let G;this.getUniforms=function(){return G===void 0&&k(this),G};let P;this.getAttributes=function(){return P===void 0&&k(this),P};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(w,PS)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NS++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=H,this.fragmentShader=I,this}let ZS=0;class QS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new JS(e),t.set(e,r)),r}}class JS{constructor(e){this.id=ZS++,this.code=e,this.usedTimes=0}}function eE(s,e,t,r,a,l,u){const d=new W0,f=new QS,p=new Set,m=[],v=a.logarithmicDepthBuffer,_=a.vertexTextures;let y=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(P){return p.add(P),P===0?"uv":`uv${P}`}function M(P,R,O,ie,K){const le=ie.fog,ue=K.geometry,ae=P.isMeshStandardMaterial?ie.environment:null,he=(P.isMeshStandardMaterial?t:e).get(P.envMap||ae),z=he&&he.mapping===Xl?he.image.height:null,ce=E[P.type];P.precision!==null&&(y=a.getMaxPrecision(P.precision),y!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",y,"instead."));const te=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,U=te!==void 0?te.length:0;let Q=0;ue.morphAttributes.position!==void 0&&(Q=1),ue.morphAttributes.normal!==void 0&&(Q=2),ue.morphAttributes.color!==void 0&&(Q=3);let Ce,J,fe,Me;if(ce){const wt=Ti[ce];Ce=wt.vertexShader,J=wt.fragmentShader}else Ce=P.vertexShader,J=P.fragmentShader,f.update(P),fe=f.getVertexShaderID(P),Me=f.getFragmentShaderID(P);const _e=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),Pe=K.isInstancedMesh===!0,Ie=K.isBatchedMesh===!0,$=!!P.map,ge=!!P.matcap,Ue=!!he,V=!!P.aoMap,ft=!!P.lightMap,et=!!P.bumpMap,it=!!P.normalMap,Fe=!!P.displacementMap,Mt=!!P.emissiveMap,Xe=!!P.metalnessMap,L=!!P.roughnessMap,A=P.anisotropy>0,ne=P.clearcoat>0,pe=P.dispersion>0,ve=P.iridescence>0,me=P.sheen>0,Ye=P.transmission>0,Ne=A&&!!P.anisotropyMap,Be=ne&&!!P.clearcoatMap,xt=ne&&!!P.clearcoatNormalMap,Te=ne&&!!P.clearcoatRoughnessMap,Ge=ve&&!!P.iridescenceMap,rt=ve&&!!P.iridescenceThicknessMap,ot=me&&!!P.sheenColorMap,je=me&&!!P.sheenRoughnessMap,vt=!!P.specularMap,dt=!!P.specularColorMap,Nt=!!P.specularIntensityMap,X=Ye&&!!P.transmissionMap,Le=Ye&&!!P.thicknessMap,de=!!P.gradientMap,xe=!!P.alphaMap,Oe=P.alphaTest>0,ke=!!P.alphaHash,ht=!!P.extensions;let zt=Ar;P.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(zt=s.toneMapping);const Zt={shaderID:ce,shaderType:P.type,shaderName:P.name,vertexShader:Ce,fragmentShader:J,defines:P.defines,customVertexShaderID:fe,customFragmentShaderID:Me,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:y,batching:Ie,batchingColor:Ie&&K._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&K.instanceColor!==null,instancingMorph:Pe&&K.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:io,alphaToCoverage:!!P.alphaToCoverage,map:$,matcap:ge,envMap:Ue,envMapMode:Ue&&he.mapping,envMapCubeUVHeight:z,aoMap:V,lightMap:ft,bumpMap:et,normalMap:it,displacementMap:_&&Fe,emissiveMap:Mt,normalMapObjectSpace:it&&P.normalMapType===av,normalMapTangentSpace:it&&P.normalMapType===B0,metalnessMap:Xe,roughnessMap:L,anisotropy:A,anisotropyMap:Ne,clearcoat:ne,clearcoatMap:Be,clearcoatNormalMap:xt,clearcoatRoughnessMap:Te,dispersion:pe,iridescence:ve,iridescenceMap:Ge,iridescenceThicknessMap:rt,sheen:me,sheenColorMap:ot,sheenRoughnessMap:je,specularMap:vt,specularColorMap:dt,specularIntensityMap:Nt,transmission:Ye,transmissionMap:X,thicknessMap:Le,gradientMap:de,opaque:P.transparent===!1&&P.blending===$s&&P.alphaToCoverage===!1,alphaMap:xe,alphaTest:Oe,alphaHash:ke,combine:P.combine,mapUv:$&&w(P.map.channel),aoMapUv:V&&w(P.aoMap.channel),lightMapUv:ft&&w(P.lightMap.channel),bumpMapUv:et&&w(P.bumpMap.channel),normalMapUv:it&&w(P.normalMap.channel),displacementMapUv:Fe&&w(P.displacementMap.channel),emissiveMapUv:Mt&&w(P.emissiveMap.channel),metalnessMapUv:Xe&&w(P.metalnessMap.channel),roughnessMapUv:L&&w(P.roughnessMap.channel),anisotropyMapUv:Ne&&w(P.anisotropyMap.channel),clearcoatMapUv:Be&&w(P.clearcoatMap.channel),clearcoatNormalMapUv:xt&&w(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&w(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&w(P.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&w(P.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&w(P.sheenColorMap.channel),sheenRoughnessMapUv:je&&w(P.sheenRoughnessMap.channel),specularMapUv:vt&&w(P.specularMap.channel),specularColorMapUv:dt&&w(P.specularColorMap.channel),specularIntensityMapUv:Nt&&w(P.specularIntensityMap.channel),transmissionMapUv:X&&w(P.transmissionMap.channel),thicknessMapUv:Le&&w(P.thicknessMap.channel),alphaMapUv:xe&&w(P.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(it||A),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ue.attributes.uv&&($||xe),fog:!!le,useFog:P.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:we,skinning:K.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:Q,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:zt,decodeVideoTexture:$&&P.map.isVideoTexture===!0&&bt.getTransfer(P.map.colorSpace)===Dt,decodeVideoTextureEmissive:Mt&&P.emissiveMap.isVideoTexture===!0&&bt.getTransfer(P.emissiveMap.colorSpace)===Dt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Wi,flipSided:P.side===Bn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ht&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&P.extensions.multiDraw===!0||Ie)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Zt.vertexUv1s=p.has(1),Zt.vertexUv2s=p.has(2),Zt.vertexUv3s=p.has(3),p.clear(),Zt}function x(P){const R=[];if(P.shaderID?R.push(P.shaderID):(R.push(P.customVertexShaderID),R.push(P.customFragmentShaderID)),P.defines!==void 0)for(const O in P.defines)R.push(O),R.push(P.defines[O]);return P.isRawShaderMaterial===!1&&(D(R,P),N(R,P),R.push(s.outputColorSpace)),R.push(P.customProgramCacheKey),R.join()}function D(P,R){P.push(R.precision),P.push(R.outputColorSpace),P.push(R.envMapMode),P.push(R.envMapCubeUVHeight),P.push(R.mapUv),P.push(R.alphaMapUv),P.push(R.lightMapUv),P.push(R.aoMapUv),P.push(R.bumpMapUv),P.push(R.normalMapUv),P.push(R.displacementMapUv),P.push(R.emissiveMapUv),P.push(R.metalnessMapUv),P.push(R.roughnessMapUv),P.push(R.anisotropyMapUv),P.push(R.clearcoatMapUv),P.push(R.clearcoatNormalMapUv),P.push(R.clearcoatRoughnessMapUv),P.push(R.iridescenceMapUv),P.push(R.iridescenceThicknessMapUv),P.push(R.sheenColorMapUv),P.push(R.sheenRoughnessMapUv),P.push(R.specularMapUv),P.push(R.specularColorMapUv),P.push(R.specularIntensityMapUv),P.push(R.transmissionMapUv),P.push(R.thicknessMapUv),P.push(R.combine),P.push(R.fogExp2),P.push(R.sizeAttenuation),P.push(R.morphTargetsCount),P.push(R.morphAttributeCount),P.push(R.numDirLights),P.push(R.numPointLights),P.push(R.numSpotLights),P.push(R.numSpotLightMaps),P.push(R.numHemiLights),P.push(R.numRectAreaLights),P.push(R.numDirLightShadows),P.push(R.numPointLightShadows),P.push(R.numSpotLightShadows),P.push(R.numSpotLightShadowsWithMaps),P.push(R.numLightProbes),P.push(R.shadowMapType),P.push(R.toneMapping),P.push(R.numClippingPlanes),P.push(R.numClipIntersection),P.push(R.depthPacking)}function N(P,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),P.push(d.mask)}function b(P){const R=E[P.type];let O;if(R){const ie=Ti[R];O=kv.clone(ie.uniforms)}else O=P.uniforms;return O}function H(P,R){let O;for(let ie=0,K=m.length;ie<K;ie++){const le=m[ie];if(le.cacheKey===R){O=le,++O.usedTimes;break}}return O===void 0&&(O=new KS(s,R,P,l),m.push(O)),O}function I(P){if(--P.usedTimes===0){const R=m.indexOf(P);m[R]=m[m.length-1],m.pop(),P.destroy()}}function k(P){f.remove(P)}function G(){f.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:b,acquireProgram:H,releaseProgram:I,releaseShaderCache:k,programs:m,dispose:G}}function tE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,f){s.get(u)[d]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function nE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function t0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function n0(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(v,_,y,E,w,M){let x=s[e];return x===void 0?(x={id:v.id,object:v,geometry:_,material:y,groupOrder:E,renderOrder:v.renderOrder,z:w,group:M},s[e]=x):(x.id=v.id,x.object=v,x.geometry=_,x.material=y,x.groupOrder=E,x.renderOrder=v.renderOrder,x.z=w,x.group=M),e++,x}function d(v,_,y,E,w,M){const x=u(v,_,y,E,w,M);y.transmission>0?r.push(x):y.transparent===!0?a.push(x):t.push(x)}function f(v,_,y,E,w,M){const x=u(v,_,y,E,w,M);y.transmission>0?r.unshift(x):y.transparent===!0?a.unshift(x):t.unshift(x)}function p(v,_){t.length>1&&t.sort(v||nE),r.length>1&&r.sort(_||t0),a.length>1&&a.sort(_||t0)}function m(){for(let v=e,_=s.length;v<_;v++){const y=s[v];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:f,finish:m,sort:p}}function iE(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new n0,s.set(r,[u])):a>=l.length?(u=new n0,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function rE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new gt};break;case"SpotLight":t={position:new W,direction:new W,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new W,halfWidth:new W,halfHeight:new W};break}return s[e.id]=t,t}}}function sE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let oE=0;function aE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function lE(s){const e=new rE,t=sE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new W);const a=new W,l=new Vt,u=new Vt;function d(p){let m=0,v=0,_=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let y=0,E=0,w=0,M=0,x=0,D=0,N=0,b=0,H=0,I=0,k=0;p.sort(aE);for(let P=0,R=p.length;P<R;P++){const O=p[P],ie=O.color,K=O.intensity,le=O.distance,ue=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)m+=ie.r*K,v+=ie.g*K,_+=ie.b*K;else if(O.isLightProbe){for(let ae=0;ae<9;ae++)r.probe[ae].addScaledVector(O.sh.coefficients[ae],K);k++}else if(O.isDirectionalLight){const ae=e.get(O);if(ae.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const he=O.shadow,z=t.get(O);z.shadowIntensity=he.intensity,z.shadowBias=he.bias,z.shadowNormalBias=he.normalBias,z.shadowRadius=he.radius,z.shadowMapSize=he.mapSize,r.directionalShadow[y]=z,r.directionalShadowMap[y]=ue,r.directionalShadowMatrix[y]=O.shadow.matrix,D++}r.directional[y]=ae,y++}else if(O.isSpotLight){const ae=e.get(O);ae.position.setFromMatrixPosition(O.matrixWorld),ae.color.copy(ie).multiplyScalar(K),ae.distance=le,ae.coneCos=Math.cos(O.angle),ae.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ae.decay=O.decay,r.spot[w]=ae;const he=O.shadow;if(O.map&&(r.spotLightMap[H]=O.map,H++,he.updateMatrices(O),O.castShadow&&I++),r.spotLightMatrix[w]=he.matrix,O.castShadow){const z=t.get(O);z.shadowIntensity=he.intensity,z.shadowBias=he.bias,z.shadowNormalBias=he.normalBias,z.shadowRadius=he.radius,z.shadowMapSize=he.mapSize,r.spotShadow[w]=z,r.spotShadowMap[w]=ue,b++}w++}else if(O.isRectAreaLight){const ae=e.get(O);ae.color.copy(ie).multiplyScalar(K),ae.halfWidth.set(O.width*.5,0,0),ae.halfHeight.set(0,O.height*.5,0),r.rectArea[M]=ae,M++}else if(O.isPointLight){const ae=e.get(O);if(ae.color.copy(O.color).multiplyScalar(O.intensity),ae.distance=O.distance,ae.decay=O.decay,O.castShadow){const he=O.shadow,z=t.get(O);z.shadowIntensity=he.intensity,z.shadowBias=he.bias,z.shadowNormalBias=he.normalBias,z.shadowRadius=he.radius,z.shadowMapSize=he.mapSize,z.shadowCameraNear=he.camera.near,z.shadowCameraFar=he.camera.far,r.pointShadow[E]=z,r.pointShadowMap[E]=ue,r.pointShadowMatrix[E]=O.shadow.matrix,N++}r.point[E]=ae,E++}else if(O.isHemisphereLight){const ae=e.get(O);ae.skyColor.copy(O.color).multiplyScalar(K),ae.groundColor.copy(O.groundColor).multiplyScalar(K),r.hemi[x]=ae,x++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=v,r.ambient[2]=_;const G=r.hash;(G.directionalLength!==y||G.pointLength!==E||G.spotLength!==w||G.rectAreaLength!==M||G.hemiLength!==x||G.numDirectionalShadows!==D||G.numPointShadows!==N||G.numSpotShadows!==b||G.numSpotMaps!==H||G.numLightProbes!==k)&&(r.directional.length=y,r.spot.length=w,r.rectArea.length=M,r.point.length=E,r.hemi.length=x,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=D,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=b+H-I,r.spotLightMap.length=H,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=k,G.directionalLength=y,G.pointLength=E,G.spotLength=w,G.rectAreaLength=M,G.hemiLength=x,G.numDirectionalShadows=D,G.numPointShadows=N,G.numSpotShadows=b,G.numSpotMaps=H,G.numLightProbes=k,r.version=oE++)}function f(p,m){let v=0,_=0,y=0,E=0,w=0;const M=m.matrixWorldInverse;for(let x=0,D=p.length;x<D;x++){const N=p[x];if(N.isDirectionalLight){const b=r.directional[v];b.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(M),v++}else if(N.isSpotLight){const b=r.spot[y];b.position.setFromMatrixPosition(N.matrixWorld),b.position.applyMatrix4(M),b.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(M),y++}else if(N.isRectAreaLight){const b=r.rectArea[E];b.position.setFromMatrixPosition(N.matrixWorld),b.position.applyMatrix4(M),u.identity(),l.copy(N.matrixWorld),l.premultiply(M),u.extractRotation(l),b.halfWidth.set(N.width*.5,0,0),b.halfHeight.set(0,N.height*.5,0),b.halfWidth.applyMatrix4(u),b.halfHeight.applyMatrix4(u),E++}else if(N.isPointLight){const b=r.point[_];b.position.setFromMatrixPosition(N.matrixWorld),b.position.applyMatrix4(M),_++}else if(N.isHemisphereLight){const b=r.hemi[w];b.direction.setFromMatrixPosition(N.matrixWorld),b.direction.transformDirection(M),w++}}}return{setup:d,setupView:f,state:r}}function i0(s){const e=new lE(s),t=[],r=[];function a(m){p.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function u(m){r.push(m)}function d(){e.setup(t)}function f(m){e.setupView(t,m)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:p,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:u}}function cE(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new i0(s),e.set(a,[d])):l>=u.length?(d=new i0(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class uE extends ro{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dE extends ro{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const hE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function pE(s,e,t){let r=new mh;const a=new ct,l=new ct,u=new Ut,d=new uE({depthPacking:ov}),f=new dE,p={},m=t.maxTextureSize,v={[Rr]:Bn,[Bn]:Rr,[Wi]:Wi},_=new Cr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:hE,fragmentShader:fE}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const E=new Rn;E.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new st(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=b0;let x=this.type;this.render=function(I,k,G){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;const P=s.getRenderTarget(),R=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),ie=s.state;ie.setBlending(br),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const K=x!==ji&&this.type===ji,le=x===ji&&this.type!==ji;for(let ue=0,ae=I.length;ue<ae;ue++){const he=I[ue],z=he.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);const ce=z.getFrameExtents();if(a.multiply(ce),l.copy(z.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(l.x=Math.floor(m/ce.x),a.x=l.x*ce.x,z.mapSize.x=l.x),a.y>m&&(l.y=Math.floor(m/ce.y),a.y=l.y*ce.y,z.mapSize.y=l.y)),z.map===null||K===!0||le===!0){const U=this.type!==ji?{minFilter:_i,magFilter:_i}:{};z.map!==null&&z.map.dispose(),z.map=new ns(a.x,a.y,U),z.map.texture.name=he.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const te=z.getViewportCount();for(let U=0;U<te;U++){const Q=z.getViewport(U);u.set(l.x*Q.x,l.y*Q.y,l.x*Q.z,l.y*Q.w),ie.viewport(u),z.updateMatrices(he,U),r=z.getFrustum(),b(k,G,z.camera,he,this.type)}z.isPointLightShadow!==!0&&this.type===ji&&D(z,G),z.needsUpdate=!1}x=this.type,M.needsUpdate=!1,s.setRenderTarget(P,R,O)};function D(I,k){const G=e.update(w);_.defines.VSM_SAMPLES!==I.blurSamples&&(_.defines.VSM_SAMPLES=I.blurSamples,y.defines.VSM_SAMPLES=I.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ns(a.x,a.y)),_.uniforms.shadow_pass.value=I.map.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(k,null,G,_,w,null),y.uniforms.shadow_pass.value=I.mapPass.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(k,null,G,y,w,null)}function N(I,k,G,P){let R=null;const O=G.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)R=O;else if(R=G.isPointLight===!0?f:d,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const ie=R.uuid,K=k.uuid;let le=p[ie];le===void 0&&(le={},p[ie]=le);let ue=le[K];ue===void 0&&(ue=R.clone(),le[K]=ue,k.addEventListener("dispose",H)),R=ue}if(R.visible=k.visible,R.wireframe=k.wireframe,P===ji?R.side=k.shadowSide!==null?k.shadowSide:k.side:R.side=k.shadowSide!==null?k.shadowSide:v[k.side],R.alphaMap=k.alphaMap,R.alphaTest=k.alphaTest,R.map=k.map,R.clipShadows=k.clipShadows,R.clippingPlanes=k.clippingPlanes,R.clipIntersection=k.clipIntersection,R.displacementMap=k.displacementMap,R.displacementScale=k.displacementScale,R.displacementBias=k.displacementBias,R.wireframeLinewidth=k.wireframeLinewidth,R.linewidth=k.linewidth,G.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ie=s.properties.get(R);ie.light=G}return R}function b(I,k,G,P,R){if(I.visible===!1)return;if(I.layers.test(k.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&R===ji)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,I.matrixWorld);const K=e.update(I),le=I.material;if(Array.isArray(le)){const ue=K.groups;for(let ae=0,he=ue.length;ae<he;ae++){const z=ue[ae],ce=le[z.materialIndex];if(ce&&ce.visible){const te=N(I,ce,P,R);I.onBeforeShadow(s,I,k,G,K,te,z),s.renderBufferDirect(G,null,K,te,I,z),I.onAfterShadow(s,I,k,G,K,te,z)}}}else if(le.visible){const ue=N(I,le,P,R);I.onBeforeShadow(s,I,k,G,K,ue,null),s.renderBufferDirect(G,null,K,ue,I,null),I.onAfterShadow(s,I,k,G,K,ue,null)}}const ie=I.children;for(let K=0,le=ie.length;K<le;K++)b(ie[K],k,G,P,R)}function H(I){I.target.removeEventListener("dispose",H);for(const G in p){const P=p[G],R=I.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}const mE={[vd]:yd,[Md]:wd,[Sd]:Td,[Zs]:Ed,[yd]:vd,[wd]:Md,[Td]:Sd,[Ed]:Zs};function gE(s,e){function t(){let X=!1;const Le=new Ut;let de=null;const xe=new Ut(0,0,0,0);return{setMask:function(Oe){de!==Oe&&!X&&(s.colorMask(Oe,Oe,Oe,Oe),de=Oe)},setLocked:function(Oe){X=Oe},setClear:function(Oe,ke,ht,zt,Zt){Zt===!0&&(Oe*=zt,ke*=zt,ht*=zt),Le.set(Oe,ke,ht,zt),xe.equals(Le)===!1&&(s.clearColor(Oe,ke,ht,zt),xe.copy(Le))},reset:function(){X=!1,de=null,xe.set(-1,0,0,0)}}}function r(){let X=!1,Le=!1,de=null,xe=null,Oe=null;return{setReversed:function(ke){if(Le!==ke){const ht=e.get("EXT_clip_control");Le?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);const zt=Oe;Oe=null,this.setClear(zt)}Le=ke},getReversed:function(){return Le},setTest:function(ke){ke?_e(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(ke){de!==ke&&!X&&(s.depthMask(ke),de=ke)},setFunc:function(ke){if(Le&&(ke=mE[ke]),xe!==ke){switch(ke){case vd:s.depthFunc(s.NEVER);break;case yd:s.depthFunc(s.ALWAYS);break;case Md:s.depthFunc(s.LESS);break;case Zs:s.depthFunc(s.LEQUAL);break;case Sd:s.depthFunc(s.EQUAL);break;case Ed:s.depthFunc(s.GEQUAL);break;case wd:s.depthFunc(s.GREATER);break;case Td:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=ke}},setLocked:function(ke){X=ke},setClear:function(ke){Oe!==ke&&(Le&&(ke=1-ke),s.clearDepth(ke),Oe=ke)},reset:function(){X=!1,de=null,xe=null,Oe=null,Le=!1}}}function a(){let X=!1,Le=null,de=null,xe=null,Oe=null,ke=null,ht=null,zt=null,Zt=null;return{setTest:function(wt){X||(wt?_e(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(wt){Le!==wt&&!X&&(s.stencilMask(wt),Le=wt)},setFunc:function(wt,Cn,Sn){(de!==wt||xe!==Cn||Oe!==Sn)&&(s.stencilFunc(wt,Cn,Sn),de=wt,xe=Cn,Oe=Sn)},setOp:function(wt,Cn,Sn){(ke!==wt||ht!==Cn||zt!==Sn)&&(s.stencilOp(wt,Cn,Sn),ke=wt,ht=Cn,zt=Sn)},setLocked:function(wt){X=wt},setClear:function(wt){Zt!==wt&&(s.clearStencil(wt),Zt=wt)},reset:function(){X=!1,Le=null,de=null,xe=null,Oe=null,ke=null,ht=null,zt=null,Zt=null}}}const l=new t,u=new r,d=new a,f=new WeakMap,p=new WeakMap;let m={},v={},_=new WeakMap,y=[],E=null,w=!1,M=null,x=null,D=null,N=null,b=null,H=null,I=null,k=new gt(0,0,0),G=0,P=!1,R=null,O=null,ie=null,K=null,le=null;const ue=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,he=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(z)[1]),ae=he>=1):z.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),ae=he>=2);let ce=null,te={};const U=s.getParameter(s.SCISSOR_BOX),Q=s.getParameter(s.VIEWPORT),Ce=new Ut().fromArray(U),J=new Ut().fromArray(Q);function fe(X,Le,de,xe){const Oe=new Uint8Array(4),ke=s.createTexture();s.bindTexture(X,ke),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ht=0;ht<de;ht++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Le,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,Oe):s.texImage2D(Le+ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Oe);return ke}const Me={};Me[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Me[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Me[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),_e(s.DEPTH_TEST),u.setFunc(Zs),et(!1),it(am),_e(s.CULL_FACE),V(br);function _e(X){m[X]!==!0&&(s.enable(X),m[X]=!0)}function we(X){m[X]!==!1&&(s.disable(X),m[X]=!1)}function Pe(X,Le){return v[X]!==Le?(s.bindFramebuffer(X,Le),v[X]=Le,X===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Le),X===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Le),!0):!1}function Ie(X,Le){let de=y,xe=!1;if(X){de=_.get(Le),de===void 0&&(de=[],_.set(Le,de));const Oe=X.textures;if(de.length!==Oe.length||de[0]!==s.COLOR_ATTACHMENT0){for(let ke=0,ht=Oe.length;ke<ht;ke++)de[ke]=s.COLOR_ATTACHMENT0+ke;de.length=Oe.length,xe=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,xe=!0);xe&&s.drawBuffers(de)}function $(X){return E!==X?(s.useProgram(X),E=X,!0):!1}const ge={[Zr]:s.FUNC_ADD,[Lx]:s.FUNC_SUBTRACT,[Dx]:s.FUNC_REVERSE_SUBTRACT};ge[Ix]=s.MIN,ge[Ux]=s.MAX;const Ue={[Fx]:s.ZERO,[kx]:s.ONE,[Ox]:s.SRC_COLOR,[_d]:s.SRC_ALPHA,[jx]:s.SRC_ALPHA_SATURATE,[Vx]:s.DST_COLOR,[Bx]:s.DST_ALPHA,[zx]:s.ONE_MINUS_SRC_COLOR,[xd]:s.ONE_MINUS_SRC_ALPHA,[Gx]:s.ONE_MINUS_DST_COLOR,[Hx]:s.ONE_MINUS_DST_ALPHA,[Wx]:s.CONSTANT_COLOR,[Xx]:s.ONE_MINUS_CONSTANT_COLOR,[Yx]:s.CONSTANT_ALPHA,[$x]:s.ONE_MINUS_CONSTANT_ALPHA};function V(X,Le,de,xe,Oe,ke,ht,zt,Zt,wt){if(X===br){w===!0&&(we(s.BLEND),w=!1);return}if(w===!1&&(_e(s.BLEND),w=!0),X!==Nx){if(X!==M||wt!==P){if((x!==Zr||b!==Zr)&&(s.blendEquation(s.FUNC_ADD),x=Zr,b=Zr),wt)switch(X){case $s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lm:s.blendFunc(s.ONE,s.ONE);break;case cm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case um:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case $s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case cm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case um:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}D=null,N=null,H=null,I=null,k.set(0,0,0),G=0,M=X,P=wt}return}Oe=Oe||Le,ke=ke||de,ht=ht||xe,(Le!==x||Oe!==b)&&(s.blendEquationSeparate(ge[Le],ge[Oe]),x=Le,b=Oe),(de!==D||xe!==N||ke!==H||ht!==I)&&(s.blendFuncSeparate(Ue[de],Ue[xe],Ue[ke],Ue[ht]),D=de,N=xe,H=ke,I=ht),(zt.equals(k)===!1||Zt!==G)&&(s.blendColor(zt.r,zt.g,zt.b,Zt),k.copy(zt),G=Zt),M=X,P=!1}function ft(X,Le){X.side===Wi?we(s.CULL_FACE):_e(s.CULL_FACE);let de=X.side===Bn;Le&&(de=!de),et(de),X.blending===$s&&X.transparent===!1?V(br):V(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),u.setFunc(X.depthFunc),u.setTest(X.depthTest),u.setMask(X.depthWrite),l.setMask(X.colorWrite);const xe=X.stencilWrite;d.setTest(xe),xe&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Mt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(X){R!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),R=X)}function it(X){X!==Cx?(_e(s.CULL_FACE),X!==O&&(X===am?s.cullFace(s.BACK):X===Px?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),O=X}function Fe(X){X!==ie&&(ae&&s.lineWidth(X),ie=X)}function Mt(X,Le,de){X?(_e(s.POLYGON_OFFSET_FILL),(K!==Le||le!==de)&&(s.polygonOffset(Le,de),K=Le,le=de)):we(s.POLYGON_OFFSET_FILL)}function Xe(X){X?_e(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function L(X){X===void 0&&(X=s.TEXTURE0+ue-1),ce!==X&&(s.activeTexture(X),ce=X)}function A(X,Le,de){de===void 0&&(ce===null?de=s.TEXTURE0+ue-1:de=ce);let xe=te[de];xe===void 0&&(xe={type:void 0,texture:void 0},te[de]=xe),(xe.type!==X||xe.texture!==Le)&&(ce!==de&&(s.activeTexture(de),ce=de),s.bindTexture(X,Le||Me[X]),xe.type=X,xe.texture=Le)}function ne(){const X=te[ce];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function pe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ye(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ge(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(X){Ce.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Ce.copy(X))}function je(X){J.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function vt(X,Le){let de=p.get(Le);de===void 0&&(de=new WeakMap,p.set(Le,de));let xe=de.get(X);xe===void 0&&(xe=s.getUniformBlockIndex(Le,X.name),de.set(X,xe))}function dt(X,Le){const xe=p.get(Le).get(X);f.get(Le)!==xe&&(s.uniformBlockBinding(Le,xe,X.__bindingPointIndex),f.set(Le,xe))}function Nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},ce=null,te={},v={},_=new WeakMap,y=[],E=null,w=!1,M=null,x=null,D=null,N=null,b=null,H=null,I=null,k=new gt(0,0,0),G=0,P=!1,R=null,O=null,ie=null,K=null,le=null,Ce.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:_e,disable:we,bindFramebuffer:Pe,drawBuffers:Ie,useProgram:$,setBlending:V,setMaterial:ft,setFlipSided:et,setCullFace:it,setLineWidth:Fe,setPolygonOffset:Mt,setScissorTest:Xe,activeTexture:L,bindTexture:A,unbindTexture:ne,compressedTexImage2D:pe,compressedTexImage3D:ve,texImage2D:Ge,texImage3D:rt,updateUBOMapping:vt,uniformBlockBinding:dt,texStorage2D:xt,texStorage3D:Te,texSubImage2D:me,texSubImage3D:Ye,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Be,scissor:ot,viewport:je,reset:Nt}}function r0(s,e,t,r){const a=_E(r);switch(t){case D0:return s*e;case U0:return s*e;case F0:return s*e*2;case k0:return s*e/a.components*a.byteLength;case dh:return s*e/a.components*a.byteLength;case O0:return s*e*2/a.components*a.byteLength;case hh:return s*e*2/a.components*a.byteLength;case I0:return s*e*3/a.components*a.byteLength;case gi:return s*e*4/a.components*a.byteLength;case fh:return s*e*4/a.components*a.byteLength;case Il:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fl:case kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nd:case Dd:return Math.max(s,16)*Math.max(e,8)/4;case Pd:case Ld:return Math.max(s,8)*Math.max(e,8)/2;case Id:case Ud:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Od:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case zd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case jd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case $d:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case qd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Kd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Zd:case Qd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case z0:case Jd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case eh:case th:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _E(s){switch(s){case qi:case P0:return{byteLength:1,components:1};case Zo:case N0:case Jo:return{byteLength:2,components:1};case ch:case uh:return{byteLength:2,components:4};case ts:case lh:case Xi:return{byteLength:4,components:1};case L0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function xE(s,e,t,r,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ct,m=new WeakMap;let v;const _=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,A){return y?new OffscreenCanvas(L,A):Vl("canvas")}function w(L,A,ne){let pe=1;const ve=Xe(L);if((ve.width>ne||ve.height>ne)&&(pe=ne/Math.max(ve.width,ve.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const me=Math.floor(pe*ve.width),Ye=Math.floor(pe*ve.height);v===void 0&&(v=E(me,Ye));const Ne=A?E(me,Ye):v;return Ne.width=me,Ne.height=Ye,Ne.getContext("2d").drawImage(L,0,0,me,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+me+"x"+Ye+")."),Ne}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),L;return L}function M(L){return L.generateMipmaps}function x(L){s.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(L,A,ne,pe,ve=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me=A;if(A===s.RED&&(ne===s.FLOAT&&(me=s.R32F),ne===s.HALF_FLOAT&&(me=s.R16F),ne===s.UNSIGNED_BYTE&&(me=s.R8)),A===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(me=s.R8UI),ne===s.UNSIGNED_SHORT&&(me=s.R16UI),ne===s.UNSIGNED_INT&&(me=s.R32UI),ne===s.BYTE&&(me=s.R8I),ne===s.SHORT&&(me=s.R16I),ne===s.INT&&(me=s.R32I)),A===s.RG&&(ne===s.FLOAT&&(me=s.RG32F),ne===s.HALF_FLOAT&&(me=s.RG16F),ne===s.UNSIGNED_BYTE&&(me=s.RG8)),A===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(me=s.RG8UI),ne===s.UNSIGNED_SHORT&&(me=s.RG16UI),ne===s.UNSIGNED_INT&&(me=s.RG32UI),ne===s.BYTE&&(me=s.RG8I),ne===s.SHORT&&(me=s.RG16I),ne===s.INT&&(me=s.RG32I)),A===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(me=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(me=s.RGB16UI),ne===s.UNSIGNED_INT&&(me=s.RGB32UI),ne===s.BYTE&&(me=s.RGB8I),ne===s.SHORT&&(me=s.RGB16I),ne===s.INT&&(me=s.RGB32I)),A===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),ne===s.UNSIGNED_INT&&(me=s.RGBA32UI),ne===s.BYTE&&(me=s.RGBA8I),ne===s.SHORT&&(me=s.RGBA16I),ne===s.INT&&(me=s.RGBA32I)),A===s.RGB&&ne===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),A===s.RGBA){const Ye=ve?Yl:bt.getTransfer(pe);ne===s.FLOAT&&(me=s.RGBA32F),ne===s.HALF_FLOAT&&(me=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(me=Ye===Dt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function b(L,A){let ne;return L?A===null||A===ts||A===eo?ne=s.DEPTH24_STENCIL8:A===Xi?ne=s.DEPTH32F_STENCIL8:A===Zo&&(ne=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ts||A===eo?ne=s.DEPTH_COMPONENT24:A===Xi?ne=s.DEPTH_COMPONENT32F:A===Zo&&(ne=s.DEPTH_COMPONENT16),ne}function H(L,A){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==_i&&L.minFilter!==bi?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function I(L){const A=L.target;A.removeEventListener("dispose",I),G(A),A.isVideoTexture&&m.delete(A)}function k(L){const A=L.target;A.removeEventListener("dispose",k),R(A)}function G(L){const A=r.get(L);if(A.__webglInit===void 0)return;const ne=L.source,pe=_.get(ne);if(pe){const ve=pe[A.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&P(L),Object.keys(pe).length===0&&_.delete(ne)}r.remove(L)}function P(L){const A=r.get(L);s.deleteTexture(A.__webglTexture);const ne=L.source,pe=_.get(ne);delete pe[A.__cacheKey],u.memory.textures--}function R(L){const A=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(A.__webglFramebuffer[pe]))for(let ve=0;ve<A.__webglFramebuffer[pe].length;ve++)s.deleteFramebuffer(A.__webglFramebuffer[pe][ve]);else s.deleteFramebuffer(A.__webglFramebuffer[pe]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[pe])}else{if(Array.isArray(A.__webglFramebuffer))for(let pe=0;pe<A.__webglFramebuffer.length;pe++)s.deleteFramebuffer(A.__webglFramebuffer[pe]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pe=0;pe<A.__webglColorRenderbuffer.length;pe++)A.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[pe]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ne=L.textures;for(let pe=0,ve=ne.length;pe<ve;pe++){const me=r.get(ne[pe]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),u.memory.textures--),r.remove(ne[pe])}r.remove(L)}let O=0;function ie(){O=0}function K(){const L=O;return L>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+a.maxTextures),O+=1,L}function le(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ue(L,A){const ne=r.get(L);if(L.isVideoTexture&&Fe(L),L.isRenderTargetTexture===!1&&L.version>0&&ne.__version!==L.version){const pe=L.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(ne,L,A);return}}t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+A)}function ae(L,A){const ne=r.get(L);if(L.version>0&&ne.__version!==L.version){J(ne,L,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+A)}function he(L,A){const ne=r.get(L);if(L.version>0&&ne.__version!==L.version){J(ne,L,A);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+A)}function z(L,A){const ne=r.get(L);if(L.version>0&&ne.__version!==L.version){fe(ne,L,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+A)}const ce={[Rd]:s.REPEAT,[Jr]:s.CLAMP_TO_EDGE,[Cd]:s.MIRRORED_REPEAT},te={[_i]:s.NEAREST,[rv]:s.NEAREST_MIPMAP_NEAREST,[ll]:s.NEAREST_MIPMAP_LINEAR,[bi]:s.LINEAR,[ku]:s.LINEAR_MIPMAP_NEAREST,[es]:s.LINEAR_MIPMAP_LINEAR},U={[lv]:s.NEVER,[pv]:s.ALWAYS,[cv]:s.LESS,[H0]:s.LEQUAL,[uv]:s.EQUAL,[fv]:s.GEQUAL,[dv]:s.GREATER,[hv]:s.NOTEQUAL};function Q(L,A){if(A.type===Xi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===bi||A.magFilter===ku||A.magFilter===ll||A.magFilter===es||A.minFilter===bi||A.minFilter===ku||A.minFilter===ll||A.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,ce[A.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ce[A.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ce[A.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,te[A.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,te[A.minFilter]),A.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,U[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===_i||A.minFilter!==ll&&A.minFilter!==es||A.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Ce(L,A){let ne=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",I));const pe=A.source;let ve=_.get(pe);ve===void 0&&(ve={},_.set(pe,ve));const me=le(A);if(me!==L.__cacheKey){ve[me]===void 0&&(ve[me]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),ve[me].usedTimes++;const Ye=ve[L.__cacheKey];Ye!==void 0&&(ve[L.__cacheKey].usedTimes--,Ye.usedTimes===0&&P(A)),L.__cacheKey=me,L.__webglTexture=ve[me].texture}return ne}function J(L,A,ne){let pe=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pe=s.TEXTURE_3D);const ve=Ce(L,A),me=A.source;t.bindTexture(pe,L.__webglTexture,s.TEXTURE0+ne);const Ye=r.get(me);if(me.version!==Ye.__version||ve===!0){t.activeTexture(s.TEXTURE0+ne);const Ne=bt.getPrimaries(bt.workingColorSpace),Be=A.colorSpace===wr?null:bt.getPrimaries(A.colorSpace),xt=A.colorSpace===wr||Ne===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Te=w(A.image,!1,a.maxTextureSize);Te=Mt(A,Te);const Ge=l.convert(A.format,A.colorSpace),rt=l.convert(A.type);let ot=N(A.internalFormat,Ge,rt,A.colorSpace,A.isVideoTexture);Q(pe,A);let je;const vt=A.mipmaps,dt=A.isVideoTexture!==!0,Nt=Ye.__version===void 0||ve===!0,X=me.dataReady,Le=H(A,Te);if(A.isDepthTexture)ot=b(A.format===to,A.type),Nt&&(dt?t.texStorage2D(s.TEXTURE_2D,1,ot,Te.width,Te.height):t.texImage2D(s.TEXTURE_2D,0,ot,Te.width,Te.height,0,Ge,rt,null));else if(A.isDataTexture)if(vt.length>0){dt&&Nt&&t.texStorage2D(s.TEXTURE_2D,Le,ot,vt[0].width,vt[0].height);for(let de=0,xe=vt.length;de<xe;de++)je=vt[de],dt?X&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,je.width,je.height,Ge,rt,je.data):t.texImage2D(s.TEXTURE_2D,de,ot,je.width,je.height,0,Ge,rt,je.data);A.generateMipmaps=!1}else dt?(Nt&&t.texStorage2D(s.TEXTURE_2D,Le,ot,Te.width,Te.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te.width,Te.height,Ge,rt,Te.data)):t.texImage2D(s.TEXTURE_2D,0,ot,Te.width,Te.height,0,Ge,rt,Te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){dt&&Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,ot,vt[0].width,vt[0].height,Te.depth);for(let de=0,xe=vt.length;de<xe;de++)if(je=vt[de],A.format!==gi)if(Ge!==null)if(dt){if(X)if(A.layerUpdates.size>0){const Oe=r0(je.width,je.height,A.format,A.type);for(const ke of A.layerUpdates){const ht=je.data.subarray(ke*Oe/je.data.BYTES_PER_ELEMENT,(ke+1)*Oe/je.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,ke,je.width,je.height,1,Ge,ht)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,je.width,je.height,Te.depth,Ge,je.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,ot,je.width,je.height,Te.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,je.width,je.height,Te.depth,Ge,rt,je.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,ot,je.width,je.height,Te.depth,0,Ge,rt,je.data)}else{dt&&Nt&&t.texStorage2D(s.TEXTURE_2D,Le,ot,vt[0].width,vt[0].height);for(let de=0,xe=vt.length;de<xe;de++)je=vt[de],A.format!==gi?Ge!==null?dt?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,je.width,je.height,Ge,je.data):t.compressedTexImage2D(s.TEXTURE_2D,de,ot,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?X&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,je.width,je.height,Ge,rt,je.data):t.texImage2D(s.TEXTURE_2D,de,ot,je.width,je.height,0,Ge,rt,je.data)}else if(A.isDataArrayTexture)if(dt){if(Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,ot,Te.width,Te.height,Te.depth),X)if(A.layerUpdates.size>0){const de=r0(Te.width,Te.height,A.format,A.type);for(const xe of A.layerUpdates){const Oe=Te.data.subarray(xe*de/Te.data.BYTES_PER_ELEMENT,(xe+1)*de/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,Te.width,Te.height,1,Ge,rt,Oe)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Ge,rt,Te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ot,Te.width,Te.height,Te.depth,0,Ge,rt,Te.data);else if(A.isData3DTexture)dt?(Nt&&t.texStorage3D(s.TEXTURE_3D,Le,ot,Te.width,Te.height,Te.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Ge,rt,Te.data)):t.texImage3D(s.TEXTURE_3D,0,ot,Te.width,Te.height,Te.depth,0,Ge,rt,Te.data);else if(A.isFramebufferTexture){if(Nt)if(dt)t.texStorage2D(s.TEXTURE_2D,Le,ot,Te.width,Te.height);else{let de=Te.width,xe=Te.height;for(let Oe=0;Oe<Le;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,ot,de,xe,0,Ge,rt,null),de>>=1,xe>>=1}}else if(vt.length>0){if(dt&&Nt){const de=Xe(vt[0]);t.texStorage2D(s.TEXTURE_2D,Le,ot,de.width,de.height)}for(let de=0,xe=vt.length;de<xe;de++)je=vt[de],dt?X&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Ge,rt,je):t.texImage2D(s.TEXTURE_2D,de,ot,Ge,rt,je);A.generateMipmaps=!1}else if(dt){if(Nt){const de=Xe(Te);t.texStorage2D(s.TEXTURE_2D,Le,ot,de.width,de.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ge,rt,Te)}else t.texImage2D(s.TEXTURE_2D,0,ot,Ge,rt,Te);M(A)&&x(pe),Ye.__version=me.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function fe(L,A,ne){if(A.image.length!==6)return;const pe=Ce(L,A),ve=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+ne);const me=r.get(ve);if(ve.version!==me.__version||pe===!0){t.activeTexture(s.TEXTURE0+ne);const Ye=bt.getPrimaries(bt.workingColorSpace),Ne=A.colorSpace===wr?null:bt.getPrimaries(A.colorSpace),Be=A.colorSpace===wr||Ye===Ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);const xt=A.isCompressedTexture||A.image[0].isCompressedTexture,Te=A.image[0]&&A.image[0].isDataTexture,Ge=[];for(let xe=0;xe<6;xe++)!xt&&!Te?Ge[xe]=w(A.image[xe],!0,a.maxCubemapSize):Ge[xe]=Te?A.image[xe].image:A.image[xe],Ge[xe]=Mt(A,Ge[xe]);const rt=Ge[0],ot=l.convert(A.format,A.colorSpace),je=l.convert(A.type),vt=N(A.internalFormat,ot,je,A.colorSpace),dt=A.isVideoTexture!==!0,Nt=me.__version===void 0||pe===!0,X=ve.dataReady;let Le=H(A,rt);Q(s.TEXTURE_CUBE_MAP,A);let de;if(xt){dt&&Nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,vt,rt.width,rt.height);for(let xe=0;xe<6;xe++){de=Ge[xe].mipmaps;for(let Oe=0;Oe<de.length;Oe++){const ke=de[Oe];A.format!==gi?ot!==null?dt?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,ke.width,ke.height,ot,ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,vt,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,ke.width,ke.height,ot,je,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,vt,ke.width,ke.height,0,ot,je,ke.data)}}}else{if(de=A.mipmaps,dt&&Nt){de.length>0&&Le++;const xe=Xe(Ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,vt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Te){dt?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ge[xe].width,Ge[xe].height,ot,je,Ge[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,vt,Ge[xe].width,Ge[xe].height,0,ot,je,Ge[xe].data);for(let Oe=0;Oe<de.length;Oe++){const ht=de[Oe].image[xe].image;dt?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,ht.width,ht.height,ot,je,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,vt,ht.width,ht.height,0,ot,je,ht.data)}}else{dt?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ot,je,Ge[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,vt,ot,je,Ge[xe]);for(let Oe=0;Oe<de.length;Oe++){const ke=de[Oe];dt?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,ot,je,ke.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,vt,ot,je,ke.image[xe])}}}M(A)&&x(s.TEXTURE_CUBE_MAP),me.__version=ve.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Me(L,A,ne,pe,ve,me){const Ye=l.convert(ne.format,ne.colorSpace),Ne=l.convert(ne.type),Be=N(ne.internalFormat,Ye,Ne,ne.colorSpace),xt=r.get(A),Te=r.get(ne);if(Te.__renderTarget=A,!xt.__hasExternalTextures){const Ge=Math.max(1,A.width>>me),rt=Math.max(1,A.height>>me);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?t.texImage3D(ve,me,Be,Ge,rt,A.depth,0,Ye,Ne,null):t.texImage2D(ve,me,Be,Ge,rt,0,Ye,Ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),it(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,ve,Te.__webglTexture,0,et(A)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,ve,Te.__webglTexture,me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(L,A,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,L),A.depthBuffer){const pe=A.depthTexture,ve=pe&&pe.isDepthTexture?pe.type:null,me=b(A.stencilBuffer,ve),Ye=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=et(A);it(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,me,A.width,A.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,me,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,me,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ye,s.RENDERBUFFER,L)}else{const pe=A.textures;for(let ve=0;ve<pe.length;ve++){const me=pe[ve],Ye=l.convert(me.format,me.colorSpace),Ne=l.convert(me.type),Be=N(me.internalFormat,Ye,Ne,me.colorSpace),xt=et(A);ne&&it(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,Be,A.width,A.height):it(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,Be,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Be,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=r.get(A.depthTexture);pe.__renderTarget=A,(!pe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ue(A.depthTexture,0);const ve=pe.__webglTexture,me=et(A);if(A.depthTexture.format===qs)it(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0);else if(A.depthTexture.format===to)it(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Pe(L){const A=r.get(L),ne=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const pe=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pe){const ve=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pe.removeEventListener("dispose",ve)};pe.addEventListener("dispose",ve),A.__depthDisposeCallback=ve}A.__boundDepthTexture=pe}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");we(A.__webglFramebuffer,L)}else if(ne){A.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[pe]),A.__webglDepthbuffer[pe]===void 0)A.__webglDepthbuffer[pe]=s.createRenderbuffer(),_e(A.__webglDepthbuffer[pe],L,!1);else{const ve=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),_e(A.__webglDepthbuffer,L,!1);else{const pe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,ve)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(L,A,ne){const pe=r.get(L);A!==void 0&&Me(pe.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Pe(L)}function $(L){const A=L.texture,ne=r.get(L),pe=r.get(A);L.addEventListener("dispose",k);const ve=L.textures,me=L.isWebGLCubeRenderTarget===!0,Ye=ve.length>1;if(Ye||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=A.version,u.memory.textures++),me){ne.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer[Ne]=[];for(let Be=0;Be<A.mipmaps.length;Be++)ne.__webglFramebuffer[Ne][Be]=s.createFramebuffer()}else ne.__webglFramebuffer[Ne]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Ne=0;Ne<A.mipmaps.length;Ne++)ne.__webglFramebuffer[Ne]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Ye)for(let Ne=0,Be=ve.length;Ne<Be;Ne++){const xt=r.get(ve[Ne]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),u.memory.textures++)}if(L.samples>0&&it(L)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Ne=0;Ne<ve.length;Ne++){const Be=ve[Ne];ne.__webglColorRenderbuffer[Ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[Ne]);const xt=l.convert(Be.format,Be.colorSpace),Te=l.convert(Be.type),Ge=N(Be.internalFormat,xt,Te,Be.colorSpace,L.isXRRenderTarget===!0),rt=et(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,Ge,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(ne.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),Q(s.TEXTURE_CUBE_MAP,A);for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0)for(let Be=0;Be<A.mipmaps.length;Be++)Me(ne.__webglFramebuffer[Ne][Be],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Be);else Me(ne.__webglFramebuffer[Ne],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);M(A)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Ne=0,Be=ve.length;Ne<Be;Ne++){const xt=ve[Ne],Te=r.get(xt);t.bindTexture(s.TEXTURE_2D,Te.__webglTexture),Q(s.TEXTURE_2D,xt),Me(ne.__webglFramebuffer,L,xt,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,0),M(xt)&&x(s.TEXTURE_2D)}t.unbindTexture()}else{let Ne=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ne=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ne,pe.__webglTexture),Q(Ne,A),A.mipmaps&&A.mipmaps.length>0)for(let Be=0;Be<A.mipmaps.length;Be++)Me(ne.__webglFramebuffer[Be],L,A,s.COLOR_ATTACHMENT0,Ne,Be);else Me(ne.__webglFramebuffer,L,A,s.COLOR_ATTACHMENT0,Ne,0);M(A)&&x(Ne),t.unbindTexture()}L.depthBuffer&&Pe(L)}function ge(L){const A=L.textures;for(let ne=0,pe=A.length;ne<pe;ne++){const ve=A[ne];if(M(ve)){const me=D(L),Ye=r.get(ve).__webglTexture;t.bindTexture(me,Ye),x(me),t.unbindTexture()}}}const Ue=[],V=[];function ft(L){if(L.samples>0){if(it(L)===!1){const A=L.textures,ne=L.width,pe=L.height;let ve=s.COLOR_BUFFER_BIT;const me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ye=r.get(L),Ne=A.length>1;if(Ne)for(let Be=0;Be<A.length;Be++)t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Be=0;Be<A.length;Be++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),Ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ye.__webglColorRenderbuffer[Be]);const xt=r.get(A[Be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xt,0)}s.blitFramebuffer(0,0,ne,pe,0,0,ne,pe,ve,s.NEAREST),f===!0&&(Ue.length=0,V.length=0,Ue.push(s.COLOR_ATTACHMENT0+Be),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ue.push(me),V.push(me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ne)for(let Be=0;Be<A.length;Be++){t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.RENDERBUFFER,Ye.__webglColorRenderbuffer[Be]);const xt=r.get(A[Be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.TEXTURE_2D,xt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&f){const A=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function et(L){return Math.min(a.maxSamples,L.samples)}function it(L){const A=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Fe(L){const A=u.render.frame;m.get(L)!==A&&(m.set(L,A),L.update())}function Mt(L,A){const ne=L.colorSpace,pe=L.format,ve=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ne!==io&&ne!==wr&&(bt.getTransfer(ne)===Dt?(pe!==gi||ve!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),A}function Xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=K,this.resetTextureUnits=ie,this.setTexture2D=ue,this.setTexture2DArray=ae,this.setTexture3D=he,this.setTextureCube=z,this.rebindTextures=Ie,this.setupRenderTarget=$,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=it}function vE(s,e){function t(r,a=wr){let l;const u=bt.getTransfer(a);if(r===qi)return s.UNSIGNED_BYTE;if(r===ch)return s.UNSIGNED_SHORT_4_4_4_4;if(r===uh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===L0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===P0)return s.BYTE;if(r===N0)return s.SHORT;if(r===Zo)return s.UNSIGNED_SHORT;if(r===lh)return s.INT;if(r===ts)return s.UNSIGNED_INT;if(r===Xi)return s.FLOAT;if(r===Jo)return s.HALF_FLOAT;if(r===D0)return s.ALPHA;if(r===I0)return s.RGB;if(r===gi)return s.RGBA;if(r===U0)return s.LUMINANCE;if(r===F0)return s.LUMINANCE_ALPHA;if(r===qs)return s.DEPTH_COMPONENT;if(r===to)return s.DEPTH_STENCIL;if(r===k0)return s.RED;if(r===dh)return s.RED_INTEGER;if(r===O0)return s.RG;if(r===hh)return s.RG_INTEGER;if(r===fh)return s.RGBA_INTEGER;if(r===Il||r===Ul||r===Fl||r===kl)if(u===Dt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Il)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ul)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Fl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===kl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Il)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ul)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Fl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===kl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pd||r===Nd||r===Ld||r===Dd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Pd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ld)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Dd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Id||r===Ud||r===Fd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Id||r===Ud)return u===Dt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Fd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===kd||r===Od||r===zd||r===Bd||r===Hd||r===Vd||r===Gd||r===jd||r===Wd||r===Xd||r===Yd||r===$d||r===qd||r===Kd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===kd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Od)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===zd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Bd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Hd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Gd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===jd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Yd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$d)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===qd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Kd)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ol||r===Zd||r===Qd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Ol)return u===Dt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Zd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Qd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===z0||r===Jd||r===eh||r===th)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Ol)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Jd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===eh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===th)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===eo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class yE extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Tr extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ME={type:"move"};class dd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const d=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const w of e.hand.values()){const M=t.getJointPose(w,r),x=this._getHandJoint(p,w);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const m=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],_=m.position.distanceTo(v.position),y=.02,E=.005;p.inputState.pinching&&_>y+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=y-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(ME)))}return d!==null&&(d.visible=a!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Tr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const SE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class wE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new Hn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Cr({vertexShader:SE,fragmentShader:EE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new ql(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TE extends ss{constructor(e,t){super();const r=this;let a=null,l=1,u=null,d="local-floor",f=1,p=null,m=null,v=null,_=null,y=null,E=null;const w=new wE,M=t.getContextAttributes();let x=null,D=null;const N=[],b=[],H=new ct;let I=null;const k=new An;k.viewport=new Ut;const G=new An;G.viewport=new Ut;const P=[k,G],R=new yE;let O=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=N[J];return fe===void 0&&(fe=new dd,N[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=N[J];return fe===void 0&&(fe=new dd,N[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=N[J];return fe===void 0&&(fe=new dd,N[J]=fe),fe.getHandSpace()};function K(J){const fe=b.indexOf(J.inputSource);if(fe===-1)return;const Me=N[fe];Me!==void 0&&(Me.update(J.inputSource,J.frame,p||u),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function le(){a.removeEventListener("select",K),a.removeEventListener("selectstart",K),a.removeEventListener("selectend",K),a.removeEventListener("squeeze",K),a.removeEventListener("squeezestart",K),a.removeEventListener("squeezeend",K),a.removeEventListener("end",le),a.removeEventListener("inputsourceschange",ue);for(let J=0;J<N.length;J++){const fe=b[J];fe!==null&&(b[J]=null,N[J].disconnect(fe))}O=null,ie=null,w.reset(),e.setRenderTarget(x),y=null,_=null,v=null,a=null,D=null,Ce.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(H.width,H.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(J){p=J},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(J){if(a=J,a!==null){if(x=e.getRenderTarget(),a.addEventListener("select",K),a.addEventListener("selectstart",K),a.addEventListener("selectend",K),a.addEventListener("squeeze",K),a.addEventListener("squeezestart",K),a.addEventListener("squeezeend",K),a.addEventListener("end",le),a.addEventListener("inputsourceschange",ue),M.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(H),a.renderState.layers===void 0){const fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(a,t,fe),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new ns(y.framebufferWidth,y.framebufferHeight,{format:gi,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let fe=null,Me=null,_e=null;M.depth&&(_e=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=M.stencil?to:qs,Me=M.stencil?eo:ts);const we={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};v=new XRWebGLBinding(a,t),_=v.createProjectionLayer(we),a.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),D=new ns(_.textureWidth,_.textureHeight,{format:gi,type:qi,depthTexture:new eg(_.textureWidth,_.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await a.requestReferenceSpace(d),Ce.setContext(a),Ce.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function ue(J){for(let fe=0;fe<J.removed.length;fe++){const Me=J.removed[fe],_e=b.indexOf(Me);_e>=0&&(b[_e]=null,N[_e].disconnect(Me))}for(let fe=0;fe<J.added.length;fe++){const Me=J.added[fe];let _e=b.indexOf(Me);if(_e===-1){for(let Pe=0;Pe<N.length;Pe++)if(Pe>=b.length){b.push(Me),_e=Pe;break}else if(b[Pe]===null){b[Pe]=Me,_e=Pe;break}if(_e===-1)break}const we=N[_e];we&&we.connect(Me)}}const ae=new W,he=new W;function z(J,fe,Me){ae.setFromMatrixPosition(fe.matrixWorld),he.setFromMatrixPosition(Me.matrixWorld);const _e=ae.distanceTo(he),we=fe.projectionMatrix.elements,Pe=Me.projectionMatrix.elements,Ie=we[14]/(we[10]-1),$=we[14]/(we[10]+1),ge=(we[9]+1)/we[5],Ue=(we[9]-1)/we[5],V=(we[8]-1)/we[0],ft=(Pe[8]+1)/Pe[0],et=Ie*V,it=Ie*ft,Fe=_e/(-V+ft),Mt=Fe*-V;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Mt),J.translateZ(Fe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),we[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Xe=Ie+Fe,L=$+Fe,A=et-Mt,ne=it+(_e-Mt),pe=ge*$/L*Xe,ve=Ue*$/L*Xe;J.projectionMatrix.makePerspective(A,ne,pe,ve,Xe,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ce(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(a===null)return;let fe=J.near,Me=J.far;w.texture!==null&&(w.depthNear>0&&(fe=w.depthNear),w.depthFar>0&&(Me=w.depthFar)),R.near=G.near=k.near=fe,R.far=G.far=k.far=Me,(O!==R.near||ie!==R.far)&&(a.updateRenderState({depthNear:R.near,depthFar:R.far}),O=R.near,ie=R.far),k.layers.mask=J.layers.mask|2,G.layers.mask=J.layers.mask|4,R.layers.mask=k.layers.mask|G.layers.mask;const _e=J.parent,we=R.cameras;ce(R,_e);for(let Pe=0;Pe<we.length;Pe++)ce(we[Pe],_e);we.length===2?z(R,k,G):R.projectionMatrix.copy(k.projectionMatrix),te(J,R,_e)};function te(J,fe,Me){Me===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=nh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(_===null&&y===null))return f},this.setFoveation=function(J){f=J,_!==null&&(_.fixedFoveation=J),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=J)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(R)};let U=null;function Q(J,fe){if(m=fe.getViewerPose(p||u),E=fe,m!==null){const Me=m.views;y!==null&&(e.setRenderTargetFramebuffer(D,y.framebuffer),e.setRenderTarget(D));let _e=!1;Me.length!==R.cameras.length&&(R.cameras.length=0,_e=!0);for(let Pe=0;Pe<Me.length;Pe++){const Ie=Me[Pe];let $=null;if(y!==null)$=y.getViewport(Ie);else{const Ue=v.getViewSubImage(_,Ie);$=Ue.viewport,Pe===0&&(e.setRenderTargetTextures(D,Ue.colorTexture,_.ignoreDepthValues?void 0:Ue.depthStencilTexture),e.setRenderTarget(D))}let ge=P[Pe];ge===void 0&&(ge=new An,ge.layers.enable(Pe),ge.viewport=new Ut,P[Pe]=ge),ge.matrix.fromArray(Ie.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Ie.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set($.x,$.y,$.width,$.height),Pe===0&&(R.matrix.copy(ge.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),_e===!0&&R.cameras.push(ge)}const we=a.enabledFeatures;if(we&&we.includes("depth-sensing")){const Pe=v.getDepthInformation(Me[0]);Pe&&Pe.isValid&&Pe.texture&&w.init(e,Pe,a.renderState)}}for(let Me=0;Me<N.length;Me++){const _e=b[Me],we=N[Me];_e!==null&&we!==void 0&&we.update(_e,fe,p||u)}U&&U(J,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),E=null}const Ce=new Q0;Ce.setAnimationLoop(Q),this.setAnimationLoop=function(J){U=J},this.dispose=function(){}}}const qr=new Ai,bE=new Vt;function AE(s,e){function t(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function r(M,x){x.color.getRGB(M.fogColor.value,q0(s)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function a(M,x,D,N,b){x.isMeshBasicMaterial||x.isMeshLambertMaterial?l(M,x):x.isMeshToonMaterial?(l(M,x),v(M,x)):x.isMeshPhongMaterial?(l(M,x),m(M,x)):x.isMeshStandardMaterial?(l(M,x),_(M,x),x.isMeshPhysicalMaterial&&y(M,x,b)):x.isMeshMatcapMaterial?(l(M,x),E(M,x)):x.isMeshDepthMaterial?l(M,x):x.isMeshDistanceMaterial?(l(M,x),w(M,x)):x.isMeshNormalMaterial?l(M,x):x.isLineBasicMaterial?(u(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?f(M,x,D,N):x.isSpriteMaterial?p(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function l(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,t(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,t(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,t(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Bn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,t(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Bn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,t(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,t(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const D=e.get(x),N=D.envMap,b=D.envMapRotation;N&&(M.envMap.value=N,qr.copy(b),qr.x*=-1,qr.y*=-1,qr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),M.envMapRotation.value.setFromMatrix4(bE.makeRotationFromEuler(qr)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,M.aoMapTransform))}function u(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,t(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function f(M,x,D,N){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*D,M.scale.value=N*.5,x.map&&(M.map.value=x.map,t(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,t(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,t(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,t(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function v(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function _(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function y(M,x,D){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Bn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=D.texture,M.transmissionSamplerSize.value.set(D.width,D.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function w(M,x){const D=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(D.matrixWorld),M.nearDistance.value=D.shadow.camera.near,M.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function RE(s,e,t,r){let a={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(D,N){const b=N.program;r.uniformBlockBinding(D,b)}function p(D,N){let b=a[D.id];b===void 0&&(E(D),b=m(D),a[D.id]=b,D.addEventListener("dispose",M));const H=N.program;r.updateUBOMapping(D,H);const I=e.render.frame;l[D.id]!==I&&(_(D),l[D.id]=I)}function m(D){const N=v();D.__bindingPointIndex=N;const b=s.createBuffer(),H=D.__size,I=D.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,H,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,b),b}function v(){for(let D=0;D<d;D++)if(u.indexOf(D)===-1)return u.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(D){const N=a[D.id],b=D.uniforms,H=D.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let I=0,k=b.length;I<k;I++){const G=Array.isArray(b[I])?b[I]:[b[I]];for(let P=0,R=G.length;P<R;P++){const O=G[P];if(y(O,I,P,H)===!0){const ie=O.__offset,K=Array.isArray(O.value)?O.value:[O.value];let le=0;for(let ue=0;ue<K.length;ue++){const ae=K[ue],he=w(ae);typeof ae=="number"||typeof ae=="boolean"?(O.__data[0]=ae,s.bufferSubData(s.UNIFORM_BUFFER,ie+le,O.__data)):ae.isMatrix3?(O.__data[0]=ae.elements[0],O.__data[1]=ae.elements[1],O.__data[2]=ae.elements[2],O.__data[3]=0,O.__data[4]=ae.elements[3],O.__data[5]=ae.elements[4],O.__data[6]=ae.elements[5],O.__data[7]=0,O.__data[8]=ae.elements[6],O.__data[9]=ae.elements[7],O.__data[10]=ae.elements[8],O.__data[11]=0):(ae.toArray(O.__data,le),le+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ie,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(D,N,b,H){const I=D.value,k=N+"_"+b;if(H[k]===void 0)return typeof I=="number"||typeof I=="boolean"?H[k]=I:H[k]=I.clone(),!0;{const G=H[k];if(typeof I=="number"||typeof I=="boolean"){if(G!==I)return H[k]=I,!0}else if(G.equals(I)===!1)return G.copy(I),!0}return!1}function E(D){const N=D.uniforms;let b=0;const H=16;for(let k=0,G=N.length;k<G;k++){const P=Array.isArray(N[k])?N[k]:[N[k]];for(let R=0,O=P.length;R<O;R++){const ie=P[R],K=Array.isArray(ie.value)?ie.value:[ie.value];for(let le=0,ue=K.length;le<ue;le++){const ae=K[le],he=w(ae),z=b%H,ce=z%he.boundary,te=z+ce;b+=ce,te!==0&&H-te<he.storage&&(b+=H-te),ie.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=b,b+=he.storage}}}const I=b%H;return I>0&&(b+=H-I),D.__size=b,D.__cache={},this}function w(D){const N={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(N.boundary=4,N.storage=4):D.isVector2?(N.boundary=8,N.storage=8):D.isVector3||D.isColor?(N.boundary=16,N.storage=12):D.isVector4?(N.boundary=16,N.storage=16):D.isMatrix3?(N.boundary=48,N.storage=48):D.isMatrix4?(N.boundary=64,N.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),N}function M(D){const N=D.target;N.removeEventListener("dispose",M);const b=u.indexOf(N.__bindingPointIndex);u.splice(b,1),s.deleteBuffer(a[N.id]),delete a[N.id],delete l[N.id]}function x(){for(const D in a)s.deleteBuffer(a[D]);u=[],a={},l={}}return{bind:f,update:p,dispose:x}}class _h{constructor(e={}){const{canvas:t=_v(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=u;const E=new Uint32Array(4),w=new Int32Array(4);let M=null,x=null;const D=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ii,this.toneMapping=Ar,this.toneMappingExposure=1;const b=this;let H=!1,I=0,k=0,G=null,P=-1,R=null;const O=new Ut,ie=new Ut;let K=null;const le=new gt(0);let ue=0,ae=t.width,he=t.height,z=1,ce=null,te=null;const U=new Ut(0,0,ae,he),Q=new Ut(0,0,ae,he);let Ce=!1;const J=new mh;let fe=!1,Me=!1;const _e=new Vt,we=new Vt,Pe=new W,Ie=new Ut,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function Ue(){return G===null?z:1}let V=r;function ft(C,Y){return t.getContext(C,Y)}try{const C={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ah}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ke,!1),V===null){const Y="webgl2";if(V=ft(Y,C),V===null)throw ft(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let et,it,Fe,Mt,Xe,L,A,ne,pe,ve,me,Ye,Ne,Be,xt,Te,Ge,rt,ot,je,vt,dt,Nt,X;function Le(){et=new I1(V),et.init(),dt=new vE(V,et),it=new R1(V,et,e,dt),Fe=new gE(V,et),it.reverseDepthBuffer&&_&&Fe.buffers.depth.setReversed(!0),Mt=new k1(V),Xe=new tE,L=new xE(V,et,Fe,Xe,it,dt,Mt),A=new P1(b),ne=new D1(b),pe=new jv(V),Nt=new b1(V,pe),ve=new U1(V,pe,Mt,Nt),me=new z1(V,ve,pe,Mt),ot=new O1(V,it,L),Te=new C1(Xe),Ye=new eE(b,A,ne,et,it,Nt,Te),Ne=new AE(b,Xe),Be=new iE,xt=new cE(et),rt=new T1(b,A,ne,Fe,me,y,f),Ge=new pE(b,me,it),X=new RE(V,Mt,it,Fe),je=new A1(V,et,Mt),vt=new F1(V,et,Mt),Mt.programs=Ye.programs,b.capabilities=it,b.extensions=et,b.properties=Xe,b.renderLists=Be,b.shadowMap=Ge,b.state=Fe,b.info=Mt}Le();const de=new TE(b,V);this.xr=de,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(ae,he,!1))},this.getSize=function(C){return C.set(ae,he)},this.setSize=function(C,Y,se=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=C,he=Y,t.width=Math.floor(C*z),t.height=Math.floor(Y*z),se===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(ae*z,he*z).floor()},this.setDrawingBufferSize=function(C,Y,se){ae=C,he=Y,z=se,t.width=Math.floor(C*se),t.height=Math.floor(Y*se),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(U)},this.setViewport=function(C,Y,se,oe){C.isVector4?U.set(C.x,C.y,C.z,C.w):U.set(C,Y,se,oe),Fe.viewport(O.copy(U).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(Q)},this.setScissor=function(C,Y,se,oe){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,Y,se,oe),Fe.scissor(ie.copy(Q).multiplyScalar(z).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){Fe.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){ce=C},this.setTransparentSort=function(C){te=C},this.getClearColor=function(C){return C.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(C=!0,Y=!0,se=!0){let oe=0;if(C){let q=!1;if(G!==null){const Re=G.texture.format;q=Re===fh||Re===hh||Re===dh}if(q){const Re=G.texture.type,be=Re===qi||Re===ts||Re===Zo||Re===eo||Re===ch||Re===uh,Ke=rt.getClearColor(),$e=rt.getClearAlpha(),at=Ke.r,ut=Ke.g,Ze=Ke.b;be?(E[0]=at,E[1]=ut,E[2]=Ze,E[3]=$e,V.clearBufferuiv(V.COLOR,0,E)):(w[0]=at,w[1]=ut,w[2]=Ze,w[3]=$e,V.clearBufferiv(V.COLOR,0,w))}else oe|=V.COLOR_BUFFER_BIT}Y&&(oe|=V.DEPTH_BUFFER_BIT),se&&(oe|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Be.dispose(),xt.dispose(),Xe.dispose(),A.dispose(),ne.dispose(),me.dispose(),Nt.dispose(),X.dispose(),Ye.dispose(),de.dispose(),de.removeEventListener("sessionstart",os),de.removeEventListener("sessionend",Ki),Ri.stop()};function xe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const C=Mt.autoReset,Y=Ge.enabled,se=Ge.autoUpdate,oe=Ge.needsUpdate,q=Ge.type;Le(),Mt.autoReset=C,Ge.enabled=Y,Ge.autoUpdate=se,Ge.needsUpdate=oe,Ge.type=q}function ke(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ht(C){const Y=C.target;Y.removeEventListener("dispose",ht),zt(Y)}function zt(C){Zt(C),Xe.remove(C)}function Zt(C){const Y=Xe.get(C).programs;Y!==void 0&&(Y.forEach(function(se){Ye.releaseProgram(se)}),C.isShaderMaterial&&Ye.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,se,oe,q,Re){Y===null&&(Y=$);const be=q.isMesh&&q.matrixWorld.determinant()<0,Ke=ra(C,Y,se,oe,q);Fe.setMaterial(oe,be);let $e=se.index,at=1;if(oe.wireframe===!0){if($e=ve.getWireframeAttribute(se),$e===void 0)return;at=2}const ut=se.drawRange,Ze=se.attributes.position;let Et=ut.start*at,Pt=(ut.start+ut.count)*at;Re!==null&&(Et=Math.max(Et,Re.start*at),Pt=Math.min(Pt,(Re.start+Re.count)*at)),$e!==null?(Et=Math.max(Et,0),Pt=Math.min(Pt,$e.count)):Ze!=null&&(Et=Math.max(Et,0),Pt=Math.min(Pt,Ze.count));const St=Pt-Et;if(St<0||St===1/0)return;Nt.setup(q,oe,Ke,se,$e);let pn,pt=je;if($e!==null&&(pn=pe.get($e),pt=vt,pt.setIndex(pn)),q.isMesh)oe.wireframe===!0?(Fe.setLineWidth(oe.wireframeLinewidth*Ue()),pt.setMode(V.LINES)):pt.setMode(V.TRIANGLES);else if(q.isLine){let Je=oe.linewidth;Je===void 0&&(Je=1),Fe.setLineWidth(Je*Ue()),q.isLineSegments?pt.setMode(V.LINES):q.isLineLoop?pt.setMode(V.LINE_LOOP):pt.setMode(V.LINE_STRIP)}else q.isPoints?pt.setMode(V.POINTS):q.isSprite&&pt.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)pt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))pt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Je=q._multiDrawStarts,ri=q._multiDrawCounts,Rt=q._multiDrawCount,mn=$e?pe.get($e).bytesPerElement:1,si=Xe.get(oe).currentProgram.getUniforms();for(let Qt=0;Qt<Rt;Qt++)si.setValue(V,"_gl_DrawID",Qt),pt.render(Je[Qt]/mn,ri[Qt])}else if(q.isInstancedMesh)pt.renderInstances(Et,St,q.count);else if(se.isInstancedBufferGeometry){const Je=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ri=Math.min(se.instanceCount,Je);pt.renderInstances(Et,St,ri)}else pt.render(Et,St)};function wt(C,Y,se){C.transparent===!0&&C.side===Wi&&C.forceSinglePass===!1?(C.side=Bn,C.needsUpdate=!0,as(C,Y,se),C.side=Rr,C.needsUpdate=!0,as(C,Y,se),C.side=Wi):as(C,Y,se)}this.compile=function(C,Y,se=null){se===null&&(se=C),x=xt.get(se),x.init(Y),N.push(x),se.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(x.pushLight(q),q.castShadow&&x.pushShadow(q))}),C!==se&&C.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(x.pushLight(q),q.castShadow&&x.pushShadow(q))}),x.setupLights();const oe=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Re=q.material;if(Re)if(Array.isArray(Re))for(let be=0;be<Re.length;be++){const Ke=Re[be];wt(Ke,se,q),oe.add(Ke)}else wt(Re,se,q),oe.add(Re)}),N.pop(),x=null,oe},this.compileAsync=function(C,Y,se=null){const oe=this.compile(C,Y,se);return new Promise(q=>{function Re(){if(oe.forEach(function(be){Xe.get(be).currentProgram.isReady()&&oe.delete(be)}),oe.size===0){q(C);return}setTimeout(Re,10)}et.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Cn=null;function Sn(C){Cn&&Cn(C)}function os(){Ri.stop()}function Ki(){Ri.start()}const Ri=new Q0;Ri.setAnimationLoop(Sn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(C){Cn=C,de.setAnimationLoop(C),C===null?Ri.stop():Ri.start()},de.addEventListener("sessionstart",os),de.addEventListener("sessionend",Ki),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(Y),Y=de.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,Y,G),x=xt.get(C,N.length),x.init(Y),N.push(x),we.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.setFromProjectionMatrix(we),Me=this.localClippingEnabled,fe=Te.init(this.clippingPlanes,Me),M=Be.get(C,D.length),M.init(),D.push(M),de.enabled===!0&&de.isPresenting===!0){const Re=b.xr.getDepthSensingMesh();Re!==null&&Ci(Re,Y,-1/0,b.sortObjects)}Ci(C,Y,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(ce,te),ge=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ge&&rt.addToRenderList(M,C),this.info.render.frame++,fe===!0&&Te.beginShadows();const se=x.state.shadowsArray;Ge.render(se,C,Y),fe===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=M.opaque,q=M.transmissive;if(x.setupLights(),Y.isArrayCamera){const Re=Y.cameras;if(q.length>0)for(let be=0,Ke=Re.length;be<Ke;be++){const $e=Re[be];Nr(oe,q,C,$e)}ge&&rt.render(C);for(let be=0,Ke=Re.length;be<Ke;be++){const $e=Re[be];Pr(M,C,$e,$e.viewport)}}else q.length>0&&Nr(oe,q,C,Y),ge&&rt.render(C),Pr(M,C,Y);G!==null&&(L.updateMultisampleRenderTarget(G),L.updateRenderTargetMipmap(G)),C.isScene===!0&&C.onAfterRender(b,C,Y),Nt.resetDefaultState(),P=-1,R=null,N.pop(),N.length>0?(x=N[N.length-1],fe===!0&&Te.setGlobalState(b.clippingPlanes,x.state.camera)):x=null,D.pop(),D.length>0?M=D[D.length-1]:M=null};function Ci(C,Y,se,oe){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||J.intersectsSprite(C)){oe&&Ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(we);const be=me.update(C),Ke=C.material;Ke.visible&&M.push(C,be,Ke,se,Ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||J.intersectsObject(C))){const be=me.update(C),Ke=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ie.copy(C.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ie.copy(be.boundingSphere.center)),Ie.applyMatrix4(C.matrixWorld).applyMatrix4(we)),Array.isArray(Ke)){const $e=be.groups;for(let at=0,ut=$e.length;at<ut;at++){const Ze=$e[at],Et=Ke[Ze.materialIndex];Et&&Et.visible&&M.push(C,be,Et,se,Ie.z,Ze)}}else Ke.visible&&M.push(C,be,Ke,se,Ie.z,null)}}const Re=C.children;for(let be=0,Ke=Re.length;be<Ke;be++)Ci(Re[be],Y,se,oe)}function Pr(C,Y,se,oe){const q=C.opaque,Re=C.transmissive,be=C.transparent;x.setupLightsView(se),fe===!0&&Te.setGlobalState(b.clippingPlanes,se),oe&&Fe.viewport(O.copy(oe)),q.length>0&&Zi(q,Y,se),Re.length>0&&Zi(Re,Y,se),be.length>0&&Zi(be,Y,se),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Nr(C,Y,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[oe.id]===void 0&&(x.state.transmissionRenderTarget[oe.id]=new ns(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Jo:qi,minFilter:es,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));const Re=x.state.transmissionRenderTarget[oe.id],be=oe.viewport||O;Re.setSize(be.z,be.w);const Ke=b.getRenderTarget();b.setRenderTarget(Re),b.getClearColor(le),ue=b.getClearAlpha(),ue<1&&b.setClearColor(16777215,.5),b.clear(),ge&&rt.render(se);const $e=b.toneMapping;b.toneMapping=Ar;const at=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),x.setupLightsView(oe),fe===!0&&Te.setGlobalState(b.clippingPlanes,oe),Zi(C,se,oe),L.updateMultisampleRenderTarget(Re),L.updateRenderTargetMipmap(Re),et.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Ze=0,Et=Y.length;Ze<Et;Ze++){const Pt=Y[Ze],St=Pt.object,pn=Pt.geometry,pt=Pt.material,Je=Pt.group;if(pt.side===Wi&&St.layers.test(oe.layers)){const ri=pt.side;pt.side=Bn,pt.needsUpdate=!0,na(St,se,oe,pn,pt,Je),pt.side=ri,pt.needsUpdate=!0,ut=!0}}ut===!0&&(L.updateMultisampleRenderTarget(Re),L.updateRenderTargetMipmap(Re))}b.setRenderTarget(Ke),b.setClearColor(le,ue),at!==void 0&&(oe.viewport=at),b.toneMapping=$e}function Zi(C,Y,se){const oe=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,Re=C.length;q<Re;q++){const be=C[q],Ke=be.object,$e=be.geometry,at=oe===null?be.material:oe,ut=be.group;Ke.layers.test(se.layers)&&na(Ke,Y,se,$e,at,ut)}}function na(C,Y,se,oe,q,Re){C.onBeforeRender(b,Y,se,oe,q,Re),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(b,Y,se,oe,C,Re),q.transparent===!0&&q.side===Wi&&q.forceSinglePass===!1?(q.side=Bn,q.needsUpdate=!0,b.renderBufferDirect(se,Y,oe,q,C,Re),q.side=Rr,q.needsUpdate=!0,b.renderBufferDirect(se,Y,oe,q,C,Re),q.side=Wi):b.renderBufferDirect(se,Y,oe,q,C,Re),C.onAfterRender(b,Y,se,oe,q,Re)}function as(C,Y,se){Y.isScene!==!0&&(Y=$);const oe=Xe.get(C),q=x.state.lights,Re=x.state.shadowsArray,be=q.state.version,Ke=Ye.getParameters(C,q.state,Re,Y,se),$e=Ye.getProgramCacheKey(Ke);let at=oe.programs;oe.environment=C.isMeshStandardMaterial?Y.environment:null,oe.fog=Y.fog,oe.envMap=(C.isMeshStandardMaterial?ne:A).get(C.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,at===void 0&&(C.addEventListener("dispose",ht),at=new Map,oe.programs=at);let ut=at.get($e);if(ut!==void 0){if(oe.currentProgram===ut&&oe.lightsStateVersion===be)return vi(C,Ke),ut}else Ke.uniforms=Ye.getUniforms(C),C.onBeforeCompile(Ke,b),ut=Ye.acquireProgram(Ke,$e),at.set($e,ut),oe.uniforms=Ke.uniforms;const Ze=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=Te.uniform),vi(C,Ke),oe.needsLights=Ql(C),oe.lightsStateVersion=be,oe.needsLights&&(Ze.ambientLightColor.value=q.state.ambient,Ze.lightProbe.value=q.state.probe,Ze.directionalLights.value=q.state.directional,Ze.directionalLightShadows.value=q.state.directionalShadow,Ze.spotLights.value=q.state.spot,Ze.spotLightShadows.value=q.state.spotShadow,Ze.rectAreaLights.value=q.state.rectArea,Ze.ltc_1.value=q.state.rectAreaLTC1,Ze.ltc_2.value=q.state.rectAreaLTC2,Ze.pointLights.value=q.state.point,Ze.pointLightShadows.value=q.state.pointShadow,Ze.hemisphereLights.value=q.state.hemi,Ze.directionalShadowMap.value=q.state.directionalShadowMap,Ze.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ze.spotShadowMap.value=q.state.spotShadowMap,Ze.spotLightMatrix.value=q.state.spotLightMatrix,Ze.spotLightMap.value=q.state.spotLightMap,Ze.pointShadowMap.value=q.state.pointShadowMap,Ze.pointShadowMatrix.value=q.state.pointShadowMatrix),oe.currentProgram=ut,oe.uniformsList=null,ut}function ia(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Bl.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function vi(C,Y){const se=Xe.get(C);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function ra(C,Y,se,oe,q){Y.isScene!==!0&&(Y=$),L.resetTextureUnits();const Re=Y.fog,be=oe.isMeshStandardMaterial?Y.environment:null,Ke=G===null?b.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:io,$e=(oe.isMeshStandardMaterial?ne:A).get(oe.envMap||be),at=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ut=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ze=!!se.morphAttributes.position,Et=!!se.morphAttributes.normal,Pt=!!se.morphAttributes.color;let St=Ar;oe.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(St=b.toneMapping);const pn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,pt=pn!==void 0?pn.length:0,Je=Xe.get(oe),ri=x.state.lights;if(fe===!0&&(Me===!0||C!==R)){const En=C===R&&oe.id===P;Te.setState(oe,C,En)}let Rt=!1;oe.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==ri.state.version||Je.outputColorSpace!==Ke||q.isBatchedMesh&&Je.batching===!1||!q.isBatchedMesh&&Je.batching===!0||q.isBatchedMesh&&Je.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Je.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Je.instancing===!1||!q.isInstancedMesh&&Je.instancing===!0||q.isSkinnedMesh&&Je.skinning===!1||!q.isSkinnedMesh&&Je.skinning===!0||q.isInstancedMesh&&Je.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Je.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Je.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Je.instancingMorph===!1&&q.morphTexture!==null||Je.envMap!==$e||oe.fog===!0&&Je.fog!==Re||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Te.numPlanes||Je.numIntersection!==Te.numIntersection)||Je.vertexAlphas!==at||Je.vertexTangents!==ut||Je.morphTargets!==Ze||Je.morphNormals!==Et||Je.morphColors!==Pt||Je.toneMapping!==St||Je.morphTargetsCount!==pt)&&(Rt=!0):(Rt=!0,Je.__version=oe.version);let mn=Je.currentProgram;Rt===!0&&(mn=as(oe,Y,q));let si=!1,Qt=!1,yi=!1;const Ft=mn.getUniforms(),$n=Je.uniforms;if(Fe.useProgram(mn.program)&&(si=!0,Qt=!0,yi=!0),oe.id!==P&&(P=oe.id,Qt=!0),si||R!==C){Fe.buffers.depth.getReversed()?(_e.copy(C.projectionMatrix),vv(_e),yv(_e),Ft.setValue(V,"projectionMatrix",_e)):Ft.setValue(V,"projectionMatrix",C.projectionMatrix),Ft.setValue(V,"viewMatrix",C.matrixWorldInverse);const qn=Ft.map.cameraPosition;qn!==void 0&&qn.setValue(V,Pe.setFromMatrixPosition(C.matrixWorld)),it.logarithmicDepthBuffer&&Ft.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ft.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,Qt=!0,yi=!0)}if(q.isSkinnedMesh){Ft.setOptional(V,q,"bindMatrix"),Ft.setOptional(V,q,"bindMatrixInverse");const En=q.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ft.setValue(V,"boneTexture",En.boneTexture,L))}q.isBatchedMesh&&(Ft.setOptional(V,q,"batchingTexture"),Ft.setValue(V,"batchingTexture",q._matricesTexture,L),Ft.setOptional(V,q,"batchingIdTexture"),Ft.setValue(V,"batchingIdTexture",q._indirectTexture,L),Ft.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&Ft.setValue(V,"batchingColorTexture",q._colorsTexture,L));const Pi=se.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&ot.update(q,se,mn),(Qt||Je.receiveShadow!==q.receiveShadow)&&(Je.receiveShadow=q.receiveShadow,Ft.setValue(V,"receiveShadow",q.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&($n.envMap.value=$e,$n.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&Y.environment!==null&&($n.envMapIntensity.value=Y.environmentIntensity),Qt&&(Ft.setValue(V,"toneMappingExposure",b.toneMappingExposure),Je.needsLights&&sa($n,yi),Re&&oe.fog===!0&&Ne.refreshFogUniforms($n,Re),Ne.refreshMaterialUniforms($n,oe,z,he,x.state.transmissionRenderTarget[C.id]),Bl.upload(V,ia(Je),$n,L)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Bl.upload(V,ia(Je),$n,L),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ft.setValue(V,"center",q.center),Ft.setValue(V,"modelViewMatrix",q.modelViewMatrix),Ft.setValue(V,"normalMatrix",q.normalMatrix),Ft.setValue(V,"modelMatrix",q.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const En=oe.uniformsGroups;for(let qn=0,Pn=En.length;qn<Pn;qn++){const oa=En[qn];X.update(oa,mn),X.bind(oa,mn)}}return mn}function sa(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Ql(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,Y,se){Xe.get(C.texture).__webglTexture=Y,Xe.get(C.depthTexture).__webglTexture=se;const oe=Xe.get(C);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){const se=Xe.get(C);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,se=0){G=C,I=Y,k=se;let oe=!0,q=null,Re=!1,be=!1;if(C){const $e=Xe.get(C);if($e.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(V.FRAMEBUFFER,null),oe=!1;else if($e.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if($e.__hasExternalTextures)L.rebindTextures(C,Xe.get(C.texture).__webglTexture,Xe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ze=C.depthTexture;if($e.__boundDepthTexture!==Ze){if(Ze!==null&&Xe.has(Ze)&&(C.width!==Ze.image.width||C.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const at=C.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(be=!0);const ut=Xe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ut[Y])?q=ut[Y][se]:q=ut[Y],Re=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?q=Xe.get(C).__webglMultisampledFramebuffer:Array.isArray(ut)?q=ut[se]:q=ut,O.copy(C.viewport),ie.copy(C.scissor),K=C.scissorTest}else O.copy(U).multiplyScalar(z).floor(),ie.copy(Q).multiplyScalar(z).floor(),K=Ce;if(Fe.bindFramebuffer(V.FRAMEBUFFER,q)&&oe&&Fe.drawBuffers(C,q),Fe.viewport(O),Fe.scissor(ie),Fe.setScissorTest(K),Re){const $e=Xe.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$e.__webglTexture,se)}else if(be){const $e=Xe.get(C.texture),at=Y||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,$e.__webglTexture,se||0,at)}P=-1},this.readRenderTargetPixels=function(C,Y,se,oe,q,Re,be){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=Xe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ke=Ke[be]),Ke){Fe.bindFramebuffer(V.FRAMEBUFFER,Ke);try{const $e=C.texture,at=$e.format,ut=$e.type;if(!it.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-oe&&se>=0&&se<=C.height-q&&V.readPixels(Y,se,oe,q,dt.convert(at),dt.convert(ut),Re)}finally{const $e=G!==null?Xe.get(G).__webglFramebuffer:null;Fe.bindFramebuffer(V.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,Y,se,oe,q,Re,be){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=Xe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ke=Ke[be]),Ke){const $e=C.texture,at=$e.format,ut=$e.type;if(!it.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-oe&&se>=0&&se<=C.height-q){Fe.bindFramebuffer(V.FRAMEBUFFER,Ke);const Ze=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ze),V.bufferData(V.PIXEL_PACK_BUFFER,Re.byteLength,V.STREAM_READ),V.readPixels(Y,se,oe,q,dt.convert(at),dt.convert(ut),0);const Et=G!==null?Xe.get(G).__webglFramebuffer:null;Fe.bindFramebuffer(V.FRAMEBUFFER,Et);const Pt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await xv(V,Pt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ze),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Re),V.deleteBuffer(Ze),V.deleteSync(Pt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,se=0){C.isTexture!==!0&&(Xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);const oe=Math.pow(2,-se),q=Math.floor(C.image.width*oe),Re=Math.floor(C.image.height*oe),be=Y!==null?Y.x:0,Ke=Y!==null?Y.y:0;L.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,se,0,0,be,Ke,q,Re),Fe.unbindTexture()},this.copyTextureToTexture=function(C,Y,se=null,oe=null,q=0){C.isTexture!==!0&&(Xo("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,C=arguments[1],Y=arguments[2],q=arguments[3]||0,se=null);let Re,be,Ke,$e,at,ut,Ze,Et,Pt;const St=C.isCompressedTexture?C.mipmaps[q]:C.image;se!==null?(Re=se.max.x-se.min.x,be=se.max.y-se.min.y,Ke=se.isBox3?se.max.z-se.min.z:1,$e=se.min.x,at=se.min.y,ut=se.isBox3?se.min.z:0):(Re=St.width,be=St.height,Ke=St.depth||1,$e=0,at=0,ut=0),oe!==null?(Ze=oe.x,Et=oe.y,Pt=oe.z):(Ze=0,Et=0,Pt=0);const pn=dt.convert(Y.format),pt=dt.convert(Y.type);let Je;Y.isData3DTexture?(L.setTexture3D(Y,0),Je=V.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(L.setTexture2DArray(Y,0),Je=V.TEXTURE_2D_ARRAY):(L.setTexture2D(Y,0),Je=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment);const ri=V.getParameter(V.UNPACK_ROW_LENGTH),Rt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),mn=V.getParameter(V.UNPACK_SKIP_PIXELS),si=V.getParameter(V.UNPACK_SKIP_ROWS),Qt=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,St.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,St.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,$e),V.pixelStorei(V.UNPACK_SKIP_ROWS,at),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ut);const yi=C.isDataArrayTexture||C.isData3DTexture,Ft=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const $n=Xe.get(C),Pi=Xe.get(Y),En=Xe.get($n.__renderTarget),qn=Xe.get(Pi.__renderTarget);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,En.__webglFramebuffer),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Pn=0;Pn<Ke;Pn++)yi&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xe.get(C).__webglTexture,q,ut+Pn),C.isDepthTexture?(Ft&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xe.get(Y).__webglTexture,q,Pt+Pn),V.blitFramebuffer($e,at,Re,be,Ze,Et,Re,be,V.DEPTH_BUFFER_BIT,V.NEAREST)):Ft?V.copyTexSubImage3D(Je,q,Ze,Et,Pt+Pn,$e,at,Re,be):V.copyTexSubImage2D(Je,q,Ze,Et,Pt+Pn,$e,at,Re,be);Fe.bindFramebuffer(V.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ft?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Je,q,Ze,Et,Pt,Re,be,Ke,pn,pt,St.data):Y.isCompressedArrayTexture?V.compressedTexSubImage3D(Je,q,Ze,Et,Pt,Re,be,Ke,pn,St.data):V.texSubImage3D(Je,q,Ze,Et,Pt,Re,be,Ke,pn,pt,St):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,q,Ze,Et,Re,be,pn,pt,St.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,q,Ze,Et,St.width,St.height,pn,St.data):V.texSubImage2D(V.TEXTURE_2D,q,Ze,Et,Re,be,pn,pt,St);V.pixelStorei(V.UNPACK_ROW_LENGTH,ri),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Rt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,mn),V.pixelStorei(V.UNPACK_SKIP_ROWS,si),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Qt),q===0&&Y.generateMipmaps&&V.generateMipmap(Je),Fe.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,se=null,oe=null,q=0){return C.isTexture!==!0&&(Xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,C=arguments[2],Y=arguments[3],q=arguments[4]||0),Xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,se,oe,q)},this.initRenderTarget=function(C){Xe.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Fe.unbindTexture()},this.resetState=function(){I=0,k=0,G=null,Fe.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}class xh{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new gt(e),this.near=t,this.far=r}clone(){return new xh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class vh extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Qo extends ro{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Gl=new W,jl=new W,s0=new Vt,jo=new ph,Cl=new $l,hd=new W,o0=new W;class Wl extends dn{constructor(e=new Rn,t=new Qo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)Gl.fromBufferAttribute(t,a-1),jl.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=Gl.distanceTo(jl);e.setAttribute("lineDistance",new $t(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Cl.copy(r.boundingSphere),Cl.applyMatrix4(a),Cl.radius+=l,e.ray.intersectsSphere(Cl)===!1)return;s0.copy(a).invert(),jo.copy(e.ray).applyMatrix4(s0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=this.isLineSegments?2:1,m=r.index,_=r.attributes.position;if(m!==null){const y=Math.max(0,u.start),E=Math.min(m.count,u.start+u.count);for(let w=y,M=E-1;w<M;w+=p){const x=m.getX(w),D=m.getX(w+1),N=Pl(this,e,jo,f,x,D);N&&t.push(N)}if(this.isLineLoop){const w=m.getX(E-1),M=m.getX(y),x=Pl(this,e,jo,f,w,M);x&&t.push(x)}}else{const y=Math.max(0,u.start),E=Math.min(_.count,u.start+u.count);for(let w=y,M=E-1;w<M;w+=p){const x=Pl(this,e,jo,f,w,w+1);x&&t.push(x)}if(this.isLineLoop){const w=Pl(this,e,jo,f,E-1,y);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Pl(s,e,t,r,a,l){const u=s.geometry.attributes.position;if(Gl.fromBufferAttribute(u,a),jl.fromBufferAttribute(u,l),t.distanceSqToSegment(Gl,jl,hd,o0)>r)return;hd.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(hd);if(!(f<e.near||f>e.far))return{distance:f,point:o0.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const a0=new W,l0=new W;class CE extends Wl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let a=0,l=t.count;a<l;a+=2)a0.fromBufferAttribute(t,a),l0.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+a0.distanceTo(l0);e.setAttribute("lineDistance",new $t(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class PE{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let a=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let d=0,f=l-1,p;for(;d<=f;)if(a=Math.floor(d+(f-d)/2),p=r[a]-u,p<0)d=a+1;else if(p>0)f=a-1;else{f=a;break}if(a=f,r[a]===u)return a/(l-1);const m=r[a],_=r[a+1]-m,y=(u-m)/_;return(a+y)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const u=this.getPoint(a),d=this.getPoint(l),f=t||(u.isVector2?new ct:new W);return f.copy(d).sub(u).normalize(),f}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new W,a=[],l=[],u=[],d=new W,f=new Vt;for(let y=0;y<=e;y++){const E=y/e;a[y]=this.getTangentAt(E,new W)}l[0]=new W,u[0]=new W;let p=Number.MAX_VALUE;const m=Math.abs(a[0].x),v=Math.abs(a[0].y),_=Math.abs(a[0].z);m<=p&&(p=m,r.set(1,0,0)),v<=p&&(p=v,r.set(0,1,0)),_<=p&&r.set(0,0,1),d.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],d),u[0].crossVectors(a[0],l[0]);for(let y=1;y<=e;y++){if(l[y]=l[y-1].clone(),u[y]=u[y-1].clone(),d.crossVectors(a[y-1],a[y]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(un(a[y-1].dot(a[y]),-1,1));l[y].applyMatrix4(f.makeRotationAxis(d,E))}u[y].crossVectors(a[y],l[y])}if(t===!0){let y=Math.acos(un(l[0].dot(l[e]),-1,1));y/=e,a[0].dot(d.crossVectors(l[0],l[e]))>0&&(y=-y);for(let E=1;E<=e;E++)l[E].applyMatrix4(f.makeRotationAxis(a[E],y*E)),u[E].crossVectors(a[E],l[E])}return{tangents:a,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class NE extends PE{constructor(e=0,t=0,r=1,a=1,l=0,u=Math.PI*2,d=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=d,this.aRotation=f}getPoint(e,t=new ct){const r=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(u?l=0:l=a),this.aClockwise===!0&&!u&&(l===a?l=-a:l=l-a);const d=this.aStartAngle+e*l;let f=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const m=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=f-this.aX,y=p-this.aY;f=_*m-y*v+this.aX,p=_*v+y*m+this.aY}return r.set(f,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yh extends Rn{constructor(e=1,t=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:a},t=Math.max(3,t);const l=[],u=[],d=[],f=[],p=new W,m=new ct;u.push(0,0,0),d.push(0,0,1),f.push(.5,.5);for(let v=0,_=3;v<=t;v++,_+=3){const y=r+v/t*a;p.x=e*Math.cos(y),p.y=e*Math.sin(y),u.push(p.x,p.y,p.z),d.push(0,0,1),m.x=(u[_]/e+1)/2,m.y=(u[_+1]/e+1)/2,f.push(m.x,m.y)}for(let v=1;v<=t;v++)l.push(v,v+1,0);this.setIndex(l),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class nn extends Rn{constructor(e=1,t=1,r=1,a=32,l=1,u=!1,d=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:f};const p=this;a=Math.floor(a),l=Math.floor(l);const m=[],v=[],_=[],y=[];let E=0;const w=[],M=r/2;let x=0;D(),u===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(m),this.setAttribute("position",new $t(v,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(y,2));function D(){const b=new W,H=new W;let I=0;const k=(t-e)/r;for(let G=0;G<=l;G++){const P=[],R=G/l,O=R*(t-e)+e;for(let ie=0;ie<=a;ie++){const K=ie/a,le=K*f+d,ue=Math.sin(le),ae=Math.cos(le);H.x=O*ue,H.y=-R*r+M,H.z=O*ae,v.push(H.x,H.y,H.z),b.set(ue,k,ae).normalize(),_.push(b.x,b.y,b.z),y.push(K,1-R),P.push(E++)}w.push(P)}for(let G=0;G<a;G++)for(let P=0;P<l;P++){const R=w[P][G],O=w[P+1][G],ie=w[P+1][G+1],K=w[P][G+1];(e>0||P!==0)&&(m.push(R,O,K),I+=3),(t>0||P!==l-1)&&(m.push(O,ie,K),I+=3)}p.addGroup(x,I,0),x+=I}function N(b){const H=E,I=new ct,k=new W;let G=0;const P=b===!0?e:t,R=b===!0?1:-1;for(let ie=1;ie<=a;ie++)v.push(0,M*R,0),_.push(0,R,0),y.push(.5,.5),E++;const O=E;for(let ie=0;ie<=a;ie++){const le=ie/a*f+d,ue=Math.cos(le),ae=Math.sin(le);k.x=P*ae,k.y=M*R,k.z=P*ue,v.push(k.x,k.y,k.z),_.push(0,R,0),I.x=ue*.5+.5,I.y=ae*.5*R+.5,y.push(I.x,I.y),E++}for(let ie=0;ie<a;ie++){const K=H+ie,le=O+ie;b===!0?m.push(le,le+1,K):m.push(le+1,le,K),G+=3}p.addGroup(x,G,b===!0?1:2),x+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zl extends Rn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(u+d,Math.PI);let p=0;const m=[],v=new W,_=new W,y=[],E=[],w=[],M=[];for(let x=0;x<=r;x++){const D=[],N=x/r;let b=0;x===0&&u===0?b=.5/t:x===r&&f===Math.PI&&(b=-.5/t);for(let H=0;H<=t;H++){const I=H/t;v.x=-e*Math.cos(a+I*l)*Math.sin(u+N*d),v.y=e*Math.cos(u+N*d),v.z=e*Math.sin(a+I*l)*Math.sin(u+N*d),E.push(v.x,v.y,v.z),_.copy(v).normalize(),w.push(_.x,_.y,_.z),M.push(I+b,1-N),D.push(p++)}m.push(D)}for(let x=0;x<r;x++)for(let D=0;D<t;D++){const N=m[x][D+1],b=m[x][D],H=m[x+1][D],I=m[x+1][D+1];(x!==0||u>0)&&y.push(N,b,I),(x!==r-1||f<Math.PI)&&y.push(b,H,I)}this.setIndex(y),this.setAttribute("position",new $t(E,3)),this.setAttribute("normal",new $t(w,3)),this.setAttribute("uv",new $t(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class zn extends ro{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=B0,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sg extends zn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return un(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Mh extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const fd=new Vt,c0=new W,u0=new W;class og{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mh,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;c0.setFromMatrixPosition(e.matrixWorld),t.position.copy(c0),u0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(u0),t.updateMatrixWorld(),fd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const d0=new Vt,Wo=new W,pd=new W;class LE extends og{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,a=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),Wo.setFromMatrixPosition(e.matrixWorld),r.position.copy(Wo),pd.copy(r.position),pd.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(pd),r.updateMatrixWorld(),a.makeTranslation(-Wo.x,-Wo.y,-Wo.z),d0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(d0)}}class DE extends Mh{constructor(e,t,r=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new LE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class IE extends og{constructor(){super(new J0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sh extends Mh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new IE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Eh extends Mh{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class h0{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(un(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class wh extends CE{constructor(e=10,t=10,r=4473924,a=8947848){r=new gt(r),a=new gt(a);const l=t/2,u=e/t,d=e/2,f=[],p=[];for(let _=0,y=0,E=-d;_<=t;_++,E+=u){f.push(-d,0,E,d,0,E),f.push(E,0,-d,E,0,d);const w=_===l?r:a;w.toArray(p,y),y+=3,w.toArray(p,y),y+=3,w.toArray(p,y),y+=3,w.toArray(p,y),y+=3}const m=new Rn;m.setAttribute("position",new $t(f,3)),m.setAttribute("color",new $t(p,3));const v=new Qo({vertexColors:!0,toneMapped:!1});super(m,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const f0=new W;let Nl,md;class UE extends dn{constructor(e=new W(0,0,1),t=new W(0,0,0),r=1,a=16776960,l=r*.2,u=l*.2){super(),this.type="ArrowHelper",Nl===void 0&&(Nl=new Rn,Nl.setAttribute("position",new $t([0,0,0,0,1,0],3)),md=new nn(0,.5,1,5,1),md.translate(0,-.5,0)),this.position.copy(t),this.line=new Wl(Nl,new Qo({color:a,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new st(md,new rs({color:a,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(r,l,u)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{f0.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(f0,t)}}setLength(e,t=e*.2,r=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(r,t,r),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class FE extends ss{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ah}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ah);const p0={type:"change"},Th={type:"start"},ag={type:"end"},Ll=new ph,m0=new Er,kE=Math.cos(70*gv.DEG2RAD),tn=new W,On=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gd=1e-6;class bh extends FE{constructor(e,t=null){super(e,t),this.state=It.NONE,this.enabled=!0,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ys.ROTATE,MIDDLE:Ys.DOLLY,RIGHT:Ys.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new is,this._lastTargetPosition=new W,this._quat=new is().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new h0,this._sphericalDelta=new h0,this._scale=1,this._panOffset=new W,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new W,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zE.bind(this),this._onPointerDown=OE.bind(this),this._onPointerUp=BE.bind(this),this._onContextMenu=YE.bind(this),this._onMouseWheel=GE.bind(this),this._onKeyDown=jE.bind(this),this._onTouchStart=WE.bind(this),this._onTouchMove=XE.bind(this),this._onMouseDown=HE.bind(this),this._onMouseMove=VE.bind(this),this._interceptControlDown=$E.bind(this),this._interceptControlUp=qE.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(p0),this.update(),this.state=It.NONE}update(e=null){const t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=On:r>Math.PI&&(r-=On),a<-Math.PI?a+=On:a>Math.PI&&(a-=On),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=tn.length();u=this._clampDistance(d*this._scale);const f=d-u;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const d=new W(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const p=new W(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),u=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Ll.origin.copy(this.object.position),Ll.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ll.direction))<kE?this.object.lookAt(this.target):(m0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ll.intersectPlane(m0,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>gd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gd||this._lastTargetPosition.distanceToSquared(this.target)>gd?(this.dispatchEvent(p0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;tn.copy(a).sub(this.target);let l=tn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=a/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ct,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function OE(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function zE(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function BE(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ag),this.state=It.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function HE(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=It.DOLLY;break;case Ys.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}break;case Ys.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Th)}function VE(s){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function GE(s){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(s.preventDefault(),this.dispatchEvent(Th),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(ag))}function jE(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function WE(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=It.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=It.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Th)}function XE(s){switch(this._trackPointer(s),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=It.NONE}}function YE(s){this.enabled!==!1&&s.preventDefault()}function $E(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qE(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const KE=({state:s})=>{const e=He.useRef(null),t=He.useRef(s);t.current=s;const[r,a]=He.useState({thetaDeg:s.angleDeg,omega:0,photogateActive:!1,ekRatio:0}),l=He.useRef({theta:s.angleDeg*Math.PI/180,omega:0});return He.useEffect(()=>{l.current={theta:s.angleDeg*Math.PI/180,omega:0},a({thetaDeg:s.angleDeg,omega:0,photogateActive:!1,ekRatio:0})},[s.angleDeg,s.length,s.gravity]),He.useEffect(()=>{const u=e.current;if(!u)return;const d=new vh;d.background=new gt("#090e1a"),d.fog=new xh("#090e1a",8,18);const f=new An(42,u.clientWidth/u.clientHeight,.1,50);f.position.set(1.9,1.45,2.75);const p=new _h({antialias:!0});p.setSize(u.clientWidth,u.clientHeight),p.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.shadowMap.enabled=!0,p.shadowMap.type=A0,u.appendChild(p.domElement);const m=new bh(f,p.domElement);m.enableDamping=!0,m.target.set(0,1,0),d.add(new Eh("#94a3b8",.7));const v=new Sh("#e0f2fe",1.6);v.position.set(3,5,4),v.castShadow=!0,v.shadow.mapSize.set(1024,1024),d.add(v);const _=new DE("#38bdf8",1.2,8);_.position.set(-2.2,2,-1.5),d.add(_);const y=new kt(5,.12,3.2),E=new zn({color:"#111827",roughness:.75,metalness:.2}),w=new st(y,E);w.position.y=-.06,w.receiveShadow=!0,d.add(w);const M=new wh(5,20,"#1e3a5f","#17253d");M.position.y=.002,d.add(M);const x=new zn({color:"#1f2937",metalness:.7,roughness:.35}),D=new zn({color:"#cbd5e1",metalness:.9,roughness:.18}),N=new zn({color:"#f59e0b",metalness:.85,roughness:.22}),b=new st(new kt(.9,.06,.6),x);b.position.set(-.35,.03,0),b.castShadow=!0,b.receiveShadow=!0,d.add(b);const H=new st(new nn(.024,.024,2.35,20),D);H.position.set(-.62,1.2,0),H.castShadow=!0,d.add(H);const I=2.28,k=new st(new nn(.018,.018,.72,16),D);k.rotation.z=Math.PI/2,k.position.set(-.28,I,0),k.castShadow=!0,d.add(k);const G=new st(new kt(.09,.09,.09),x);G.position.set(-.62,I,0),d.add(G);const P=new st(new nn(.032,.032,.05,16),N);P.position.set(0,I,0),d.add(P);const O=new NE(0,0,.28,.28,-Math.PI*.75,-Math.PI*.25,!1,0).getPoints(40).map(et=>new W(et.x,I+et.y,.02)),ie=new Rn().setFromPoints(O),K=new Wl(ie,new Qo({color:"#38bdf8",transparent:!0,opacity:.55}));d.add(K);const le=new Tr;le.position.set(0,I,0),d.add(le);const ue=new nn(.005,.005,1,8);ue.translate(0,-.5,0);const ae=new st(ue,new zn({color:"#e2e8f0",metalness:.4,roughness:.4}));le.add(ae);const he=.068,z=new st(new Zl(he,32,32),N);z.castShadow=!0,le.add(z);const ce=new Tr,te=new zn({color:"#0f172a",metalness:.5,roughness:.4}),U=new st(new kt(.22,.05,.04),te);U.position.set(0,0,-.14);const Q=new st(new kt(.04,.05,.24),te);Q.position.set(-.09,0,-.02);const Ce=new st(new kt(.04,.05,.24),te);Ce.position.set(.09,0,-.02);const J=new rs({color:"#ef4444",transparent:!0,opacity:.8}),fe=new st(new nn(.004,.004,.18,8),J);fe.rotation.z=Math.PI/2,fe.position.set(0,0,0),ce.add(U,Q,Ce,fe),d.add(ce);const Me=60,_e=new Float32Array(Me*3),we=new Rn;we.setAttribute("position",new xi(_e,3));const Pe=new Wl(we,new Qo({color:"#38bdf8",transparent:!0,opacity:.45}));d.add(Pe);let Ie=0,$=0,ge=performance.now(),Ue=0;const V=et=>{$=requestAnimationFrame(V);const it=Math.min(.04,(et-ge)/1e3);ge=et;const Fe=t.current,Mt=Math.min(2,Math.max(.3,Fe.length));if(ae.scale.y=Mt,z.position.y=-Mt,ce.position.set(0,I-Mt,0),Fe.running){const ve=it/4;for(let me=0;me<4;me++)l.current=bx(l.current,ve,Mt,Fe.gravity,Fe.damping)}const Xe=l.current.theta;le.rotation.z=Xe;const L=Math.abs(Xe)<.045;J.color.set(L?"#10b981":"#ef4444");const A=Math.sin(Xe)*Mt,ne=I-Math.cos(Xe)*Mt;if(Fe.running){for(let pe=Me-1;pe>0;pe--)_e[pe*3]=_e[(pe-1)*3],_e[pe*3+1]=_e[(pe-1)*3+1],_e[pe*3+2]=_e[(pe-1)*3+2];_e[0]=A,_e[1]=ne,_e[2]=0,Ie=Math.min(Me,Ie+1),we.setDrawRange(0,Ie),we.attributes.position.needsUpdate=!0}if(Ue+=it,Ue>.08){Ue=0;const pe=Fe.angleDeg*Math.PI/180,ve=Math.max(1e-6,1-Math.cos(pe)),me=1-Math.cos(Xe),Ye=Math.max(0,Math.min(1,1-me/ve));a({thetaDeg:Number((Xe*180/Math.PI).toFixed(2)),omega:Number(l.current.omega.toFixed(3)),photogateActive:L,ekRatio:Ye})}m.update(),p.render(d,f)};$=requestAnimationFrame(V);const ft=()=>{u&&(f.aspect=u.clientWidth/u.clientHeight,f.updateProjectionMatrix(),p.setSize(u.clientWidth,u.clientHeight))};return window.addEventListener("resize",ft),()=>{cancelAnimationFrame($),window.removeEventListener("resize",ft),m.dispose(),p.dispose(),p.domElement.parentNode===u&&u.removeChild(p.domElement)}},[]),S.jsxs("div",{className:"relative h-full w-full overflow-hidden rounded-xl border border-slate-800 bg-[#090e1a]",children:[S.jsx("div",{ref:e,className:"h-full w-full"}),S.jsxs("div",{className:"pointer-events-none absolute left-3 top-3 flex flex-wrap gap-2",children:[S.jsxs("div",{className:"rounded-lg border border-slate-700/70 bg-slate-900/85 px-3 py-1.5 backdrop-blur",children:[S.jsx("div",{className:"text-[10px] uppercase tracking-wider text-slate-400",children:"实时摆角 θ"}),S.jsxs("div",{className:"font-mono text-sm font-semibold text-sky-300",children:[r.thetaDeg.toFixed(2),"°"]})]}),S.jsxs("div",{className:"rounded-lg border border-slate-700/70 bg-slate-900/85 px-3 py-1.5 backdrop-blur",children:[S.jsx("div",{className:"text-[10px] uppercase tracking-wider text-slate-400",children:"角速度 ω"}),S.jsxs("div",{className:"font-mono text-sm font-semibold text-slate-200",children:[r.omega.toFixed(3)," rad/s"]})]}),S.jsxs("div",{className:"rounded-lg border border-slate-700/70 bg-slate-900/85 px-3 py-1.5 backdrop-blur",children:[S.jsx("div",{className:"text-[10px] uppercase tracking-wider text-slate-400",children:"红外光电门"}),S.jsx("div",{className:`font-mono text-xs font-semibold ${r.photogateActive?"text-emerald-400":"text-rose-400"}`,children:r.photogateActive?"● 触发过零点":"○ 激光待机"})]})]}),S.jsxs("div",{className:"pointer-events-none absolute bottom-3 left-3 w-52 rounded-lg border border-slate-700/70 bg-slate-900/85 p-2.5 backdrop-blur",children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[10px] text-slate-400",children:[S.jsx("span",{children:"动能 E_k"}),S.jsx("span",{children:"势能 E_p"})]}),S.jsxs("div",{className:"flex h-2 w-full overflow-hidden rounded-full bg-slate-800",children:[S.jsx("div",{className:"bg-sky-400 transition-all duration-75",style:{width:`${r.ekRatio*100}%`}}),S.jsx("div",{className:"bg-amber-400 transition-all duration-75",style:{width:`${(1-r.ekRatio)*100}%`}})]})]}),S.jsx("div",{className:"pointer-events-none absolute bottom-3 right-3 rounded-md bg-slate-900/75 px-2.5 py-1 text-[11px] text-slate-400",children:"左键旋转 · 滚轮缩放 · RK4 非线性求解器"})]})};function lg(s){let e=0,t=0,r=0;return s>=380&&s<440?(e=-(s-440)/60,t=0,r=1):s>=440&&s<490?(e=0,t=(s-440)/50,r=1):s>=490&&s<510?(e=0,t=1,r=-(s-510)/20):s>=510&&s<580?(e=(s-510)/70,t=1,r=0):s>=580&&s<645?(e=1,t=-(s-645)/65,r=0):s>=645&&s<=750&&(e=1,t=0,r=0),[Math.round(e*255),Math.round(t*255),Math.round(r*255)]}function ZE(s){const[e,t,r]=lg(s);return`#${[e,t,r].map(a=>a.toString(16).padStart(2,"0")).join("")}`}function QE(s,e,t,r,a,l,u){const d=s.createImageData(e,t),f=d.data,[p,m,v]=lg(a),_=e*.5,y=t*.5,E=Math.min(_,y),w=45+r,M=a/1e3;for(let x=0;x<t;x++){const D=(x-y)/E;for(let N=0;N<e;N++){const b=(N-_)/E,H=b*b+D*D,I=(x*e+N)*4;if(H>1){f[I]=8,f[I+1]=12,f[I+2]=22,f[I+3]=255;continue}const k=b-l*14,G=D-u*14,R=1-.5*((k*k+G*G)*.045),O=2*w*R,ie=Math.PI*O/M,K=Math.pow(Math.cos(ie),2),le=Math.max(0,1-Math.pow(H,2.2)),ue=K*le;f[I]=Math.round(p*ue+10*(1-ue)),f[I+1]=Math.round(m*ue+14*(1-ue)),f[I+2]=Math.round(v*ue+22*(1-ue)),f[I+3]=255}}s.putImageData(d,0,0),s.strokeStyle="rgba(255, 255, 255, 0.35)",s.lineWidth=1,s.beginPath(),s.moveTo(_-18,y),s.lineTo(_+18,y),s.moveTo(_,y-18),s.lineTo(_,y+18),s.stroke()}const JE=({state:s})=>{const e=He.useRef(null),t=He.useRef(null),r=He.useRef(s);return r.current=s,He.useEffect(()=>{const a=t.current;if(!a)return;const l=a.getContext("2d");l&&QE(l,a.width,a.height,s.mirrorPosUm,s.wavelengthNm,s.tiltX,s.tiltY)},[s.mirrorPosUm,s.wavelengthNm,s.tiltX,s.tiltY]),He.useEffect(()=>{const a=e.current;if(!a)return;const l=new vh;l.background=new gt("#090e1a");const u=new An(42,a.clientWidth/a.clientHeight,.1,50);u.position.set(2.4,2.3,2.7);const d=new _h({antialias:!0});d.setSize(a.clientWidth,a.clientHeight),d.setPixelRatio(Math.min(window.devicePixelRatio,2)),d.shadowMap.enabled=!0,a.appendChild(d.domElement);const f=new bh(u,d.domElement);f.enableDamping=!0,f.target.set(0,.35,0),l.add(new Eh("#94a3b8",.75));const p=new Sh("#f8fafc",1.4);p.position.set(4,6,3),p.castShadow=!0,l.add(p);const m=new st(new kt(4.2,.16,3.2),new zn({color:"#111827",metalness:.55,roughness:.5}));m.position.y=-.08,m.receiveShadow=!0,l.add(m);const v=new wh(4,20,"#1e3a5f","#152238");v.position.y=.003,l.add(v);const _=new zn({color:"#1e293b",metalness:.75,roughness:.3}),y=new zn({color:"#e2e8f0",metalness:.96,roughness:.06}),E=new sg({color:"#bae6fd",transparent:!0,opacity:.38,roughness:.05,metalness:.1}),w=.48,M=new st(new nn(.11,.11,.75,24),_);M.rotation.z=Math.PI/2,M.position.set(-1.55,w,0),l.add(M);const x=new st(new kt(.28,.42,.26),_);x.position.set(-1.55,.21,0),l.add(x);const D=new st(new kt(.03,.46,.46),E);D.position.set(0,w,0),D.rotation.y=Math.PI/4,l.add(D);const N=new st(new nn(.14,.16,.24,20),_);N.position.set(0,.12,0),l.add(N);const b=new st(new kt(.025,.42,.42),E);b.position.set(.45,w,0),b.rotation.y=Math.PI/4,l.add(b);const H=new st(new kt(1.1,.08,.3),_);H.position.set(1.25,.04,0),l.add(H);const I=new Tr;I.position.set(1.25,w,0);const k=new st(new kt(.08,.44,.44),_);k.position.x=.04;const G=new st(new kt(.02,.4,.4),y),P=new st(new nn(.05,.05,.36,16),_);P.position.set(.04,-.26,0),I.add(k,G,P),l.add(I);const R=new st(new nn(.09,.09,.32,24),new zn({color:"#94a3b8",metalness:.85,roughness:.25}));R.rotation.z=Math.PI/2,R.position.set(1.82,.18,0),l.add(R);const O=new Tr;O.position.set(0,w,-1.2);const ie=new st(new kt(.44,.44,.08),_);ie.position.z=-.04;const K=new st(new kt(.4,.4,.02),y),le=new st(new nn(.05,.05,.44,16),_);le.position.set(0,-.26,-.04),O.add(ie,K,le),l.add(O);const ue=new st(new kt(.62,.56,.05),_);ue.position.set(0,w,1.25),l.add(ue);const ae=new st(new nn(.05,.05,.25,16),_);ae.position.set(0,.125,1.25),l.add(ae);const he=new rs({color:"#ff2a2a",transparent:!0,opacity:.85}),z=we=>new st(new nn(.014,.014,we,12),he),ce=z(1.2);ce.rotation.z=Math.PI/2,ce.position.set(-.6,w,0),l.add(ce);const te=z(1.25);te.rotation.z=Math.PI/2,te.position.set(.625,w,0),l.add(te);const U=z(1.2);U.rotation.x=Math.PI/2,U.position.set(0,w,-.6),l.add(U);const Q=z(1.22);Q.rotation.x=Math.PI/2,Q.position.set(0,w,.61),l.add(Q);const Ce=new rs({color:"#ff2a2a"}),J=new st(new yh(.2,32),Ce);J.position.set(0,w,1.22),J.rotation.y=Math.PI,l.add(J);let fe=0;const Me=()=>{fe=requestAnimationFrame(Me);const we=r.current,Pe=ZE(we.wavelengthNm);he.color.set(Pe),Ce.color.set(Pe);const Ie=we.mirrorPosUm%120/120*.28;I.position.x=1.15+Ie,I.rotation.y=we.tiltX*2.5,I.rotation.z=we.tiltY*2.5,R.rotation.x=we.mirrorPosUm*.2,f.update(),d.render(l,u)};fe=requestAnimationFrame(Me);const _e=()=>{a&&(u.aspect=a.clientWidth/a.clientHeight,u.updateProjectionMatrix(),d.setSize(a.clientWidth,a.clientHeight))};return window.addEventListener("resize",_e),()=>{cancelAnimationFrame(fe),window.removeEventListener("resize",_e),f.dispose(),d.dispose(),d.domElement.parentNode===a&&a.removeChild(d.domElement)}},[]),S.jsxs("div",{className:"relative h-full w-full overflow-hidden rounded-xl border border-slate-800 bg-[#090e1a]",children:[S.jsx("div",{ref:e,className:"h-full w-full"}),S.jsxs("div",{className:"absolute right-3 top-3 flex flex-col items-center rounded-xl border border-slate-700/80 bg-slate-950/90 p-2.5 shadow-2xl backdrop-blur",children:[S.jsxs("div",{className:"mb-1.5 flex w-full items-center justify-between text-[11px] font-medium text-slate-300",children:[S.jsx("span",{children:"目镜实时干涉图样"}),S.jsxs("span",{className:"font-mono text-sky-300",children:["λ=",s.wavelengthNm.toFixed(1),"nm"]})]}),S.jsx("canvas",{ref:t,width:184,height:184,className:"rounded-full border-2 border-slate-700 shadow-inner"}),S.jsxs("div",{className:"mt-1.5 flex w-full justify-between font-mono text-[10px] text-slate-400",children:[S.jsxs("span",{children:["d = ",s.mirrorPosUm.toFixed(2)," μm"]}),S.jsxs("span",{children:["ΔN = ",s.totalFringes," 条"]})]})]}),S.jsxs("div",{className:"pointer-events-none absolute left-3 top-3 space-y-1 rounded-lg border border-slate-700/70 bg-slate-900/85 px-3 py-2 text-[11px] text-slate-300 backdrop-blur",children:[S.jsx("div",{className:"font-semibold text-sky-300",children:"迈克尔逊光路台"}),S.jsx("div",{children:"左侧：可调谐单色激光器"}),S.jsx("div",{children:"中央：45° 半反半透镜 G₁ & 补偿板 G₂"}),S.jsx("div",{children:"右侧：精密动镜 M₁（测微鼓轮驱动）"}),S.jsx("div",{children:"后侧：固定反射镜 M₂ · 前侧：观察屏"})]}),S.jsx("div",{className:"pointer-events-none absolute bottom-3 left-3 rounded-md bg-slate-900/75 px-2.5 py-1 text-[11px] text-slate-400",children:"左键旋转视角 · 滚轮缩放 · 实时波动光学光程差渲染"})]})},ew=({state:s})=>{const e=He.useRef(null),t=He.useRef(s);t.current=s;const r=$o(s.magnetCurrentA)*(s.imReversed?-1:1),a=js(s.sampleType,s.workCurrentMa,s.magnetCurrentA,s.isReversed?-1:1,s.imReversed?-1:1,!1),l=Ko[s.sampleType];return He.useEffect(()=>{const u=e.current;if(!u)return;const d=new vh;d.background=new gt("#090e1a");const f=new An(42,u.clientWidth/u.clientHeight,.1,50);f.position.set(2.3,1.75,2.55);const p=new _h({antialias:!0});p.setSize(u.clientWidth,u.clientHeight),p.setPixelRatio(Math.min(window.devicePixelRatio,2)),u.appendChild(p.domElement);const m=new bh(f,p.domElement);m.enableDamping=!0,m.target.set(0,.65,0),d.add(new Eh("#94a3b8",.8));const v=new Sh("#f8fafc",1.4);v.position.set(3,5,4),d.add(v);const _=new wh(5,20,"#1e3a5f","#142034");d.add(_);const y=new zn({color:"#334155",metalness:.78,roughness:.32}),E=new zn({color:"#d97706",metalness:.8,roughness:.28,emissive:"#78350f",emissiveIntensity:.2}),w=new st(new kt(1.8,.24,.65),y);w.position.set(0,.12,0),d.add(w);const M=new st(new kt(.32,1.35,.65),y);M.position.set(-.74,.85,0),d.add(M);const x=new st(new kt(1.5,.26,.65),y);x.position.set(-.15,1.48,0),d.add(x);const D=new st(new nn(.28,.24,.42,24),y);D.position.set(.35,1.18,0),d.add(D);const N=new st(new nn(.24,.28,.36,24),y);N.position.set(.35,.36,0),d.add(N);const b=new st(new nn(.37,.37,.28,28),E);b.position.set(.35,1.24,0),d.add(b);const H=new st(new nn(.37,.37,.24,28),E);H.position.set(.35,.32,0),d.add(H);const I=new st(new kt(.75,.06,.34),new sg({color:"#0ea5e9",transparent:!0,opacity:.48,roughness:.15,metalness:.2}));I.position.set(.35,.74,0),d.add(I);const k=new zn({color:"#facc15",metalness:.9,roughness:.2}),G=new st(new kt(.09,.07,.05),k);G.position.set(.35,.74,.19);const P=new st(new kt(.09,.07,.05),k);P.position.set(.35,.74,-.19),d.add(G,P);const R=[],O=[[-.12,-.1],[.12,-.1],[0,0],[-.12,.1],[.12,.1]];for(const[te,U]of O){const Q=new UE(new W(0,-1,0),new W(.35+te,.96,U),.42,3718648,.1,.055);d.add(Q),R.push(Q)}const ie=26,K=[],le=new Zl(.022,12,12),ue=new rs({color:"#34d399"});for(let te=0;te<ie;te++){const U=new st(le,ue);d.add(U),K.push({mesh:U,u:Math.random(),lane:(Math.random()-.5)*.2})}let ae=0,he=performance.now();const z=te=>{ae=requestAnimationFrame(z);const U=Math.min(.05,(te-he)/1e3);he=te;const Q=t.current,Ce=Ko[Q.sampleType].rH<0;ue.color.set(Ce?"#38bdf8":"#fb7185"),E.emissiveIntensity=.12+Q.magnetCurrentA/1.5*.55;const J=Q.imReversed?new W(0,1,0):new W(0,-1,0),fe=Q.imReversed?.54:.96;R.forEach((Ie,$)=>{Ie.setDirection(J),Ie.position.set(.35+O[$][0],fe,O[$][1]),Ie.setColor(Q.imReversed?16096779:3718648)});const Me=(Q.isReversed?-1:1)*(Ce?-1:1),_e=.25+Q.workCurrentMa/10*.75,we=(Q.isReversed?-1:1)*(Q.imReversed?-1:1)*(Ce?-1:1),Pe=Math.min(.13,Q.magnetCurrentA/1.5*.12);for(const Ie of K){Ie.u+=U*_e*Me,Ie.u>1&&(Ie.u-=1),Ie.u<0&&(Ie.u+=1);const $=.35+(Ie.u-.5)*.7,ge=Me>0?Ie.u:1-Ie.u,Ue=Math.max(-.145,Math.min(.145,Ie.lane+we*Pe*ge));Ie.mesh.position.set($,.74,Ue)}m.update(),p.render(d,f)};ae=requestAnimationFrame(z);const ce=()=>{u&&(f.aspect=u.clientWidth/u.clientHeight,f.updateProjectionMatrix(),p.setSize(u.clientWidth,u.clientHeight))};return window.addEventListener("resize",ce),()=>{cancelAnimationFrame(ae),window.removeEventListener("resize",ce),m.dispose(),p.dispose(),p.domElement.parentNode===u&&u.removeChild(p.domElement)}},[]),S.jsxs("div",{className:"relative h-full w-full overflow-hidden rounded-xl border border-slate-800 bg-[#090e1a]",children:[S.jsx("div",{ref:e,className:"h-full w-full"}),S.jsxs("div",{className:"pointer-events-none absolute left-3 top-3 flex flex-wrap gap-2",children:[S.jsxs("div",{className:"rounded-lg border border-slate-700/70 bg-slate-900/85 px-3 py-1.5 backdrop-blur",children:[S.jsx("div",{className:"text-[10px] uppercase tracking-wider text-slate-400",children:"特斯拉计 B"}),S.jsxs("div",{className:"font-mono text-sm font-semibold text-sky-300",children:[r.toFixed(4)," T"]})]}),S.jsxs("div",{className:"rounded-lg border border-slate-700/70 bg-slate-900/85 px-3 py-1.5 backdrop-blur",children:[S.jsx("div",{className:"text-[10px] uppercase tracking-wider text-slate-400",children:"数字毫伏表 U_测"}),S.jsxs("div",{className:"font-mono text-sm font-semibold text-amber-300",children:[a.toFixed(3)," mV"]})]}),S.jsxs("div",{className:"rounded-lg border border-slate-700/70 bg-slate-900/85 px-3 py-1.5 backdrop-blur",children:[S.jsx("div",{className:"text-[10px] uppercase tracking-wider text-slate-400",children:"多数载流子"}),S.jsx("div",{className:"text-xs font-semibold text-emerald-300",children:l.carrierType})]})]}),S.jsx("div",{className:"pointer-events-none absolute bottom-3 left-3 rounded-md bg-slate-900/75 px-2.5 py-1 text-[11px] text-slate-400",children:"3D 洛伦兹力载流子偏转可视化 · 箭头指示磁感应强度 B 方向"})]})},tw=({title:s,xLabel:e,yLabel:t,points:r,summaryText:a})=>{const v=r.map(b=>b.x),_=r.map(b=>b.y),y=Dl(v,_),E=r.length?Math.min(0,...v):0,w=r.length&&Math.max(...v)*1.12||1,M=r.length?Math.min(0,..._):0,x=r.length&&Math.max(..._)*1.15||1,D=b=>48+(b-E)/(w-E||1)*374,N=b=>176-(b-M)/(x-M||1)*160;return S.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/70 p-3",children:[S.jsxs("div",{className:"mb-1.5 flex items-center justify-between gap-2",children:[S.jsx("div",{className:"text-xs font-semibold text-slate-200",children:s}),y&&S.jsxs("div",{className:"flex items-center gap-2 font-mono text-[11px]",children:[S.jsxs("span",{className:"rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300",children:["R² = ",y.r2.toFixed(5)]}),S.jsxs("span",{className:"text-sky-300",children:["k = ",y.slope.toFixed(4)]})]})]}),S.jsxs("svg",{viewBox:"0 0 440 210",className:"h-44 w-full",children:[[0,.25,.5,.75,1].map(b=>{const H=16+b*160,I=x-b*(x-M);return S.jsxs("g",{children:[S.jsx("line",{x1:48,y1:H,x2:422,y2:H,stroke:"#1e293b",strokeWidth:"1"}),S.jsx("text",{x:42,y:H+3,textAnchor:"end",fontSize:"9",fill:"#64748b",fontFamily:"monospace",children:I.toFixed(2)})]},b)}),S.jsx("line",{x1:48,y1:16,x2:48,y2:176,stroke:"#475569",strokeWidth:"1.2"}),S.jsx("line",{x1:48,y1:176,x2:422,y2:176,stroke:"#475569",strokeWidth:"1.2"}),S.jsx("text",{x:440/2+12,y:204,textAnchor:"middle",fontSize:"10",fill:"#94a3b8",children:e}),S.jsx("text",{x:12,y:210/2,textAnchor:"middle",fontSize:"10",fill:"#94a3b8",transform:`rotate(-90 12 ${210/2})`,children:t}),y&&S.jsx("line",{x1:D(E),y1:N(y.slope*E+y.intercept),x2:D(w),y2:N(y.slope*w+y.intercept),stroke:"#38bdf8",strokeWidth:"2",strokeDasharray:"5 3"}),r.map((b,H)=>S.jsx("g",{children:S.jsx("circle",{cx:D(b.x),cy:N(b.y),r:"4.5",fill:"#10b981",stroke:"#0f172a",strokeWidth:"1.5"})},H)),r.length===0&&S.jsx("text",{x:440/2+12,y:210/2,textAnchor:"middle",fontSize:"12",fill:"#64748b",children:"采集 2 组以上数据后自动生成最小二乘拟合曲线"})]}),a&&S.jsx("div",{className:"mt-1 rounded-lg bg-slate-950/70 px-2.5 py-1.5 font-mono text-[11px] text-sky-200",children:a})]})};function nw(s){const[e,t]=He.useState(!1),[r,a]=He.useState(!1),l=He.useRef(null),u=typeof window<"u"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition),d=He.useCallback(()=>{if(!u)return;if(e&&l.current){l.current.stop(),t(!1);return}const p=window.SpeechRecognition||window.webkitSpeechRecognition,m=new p;m.lang="zh-CN",m.interimResults=!1,m.maxAlternatives=1,m.onstart=()=>t(!0),m.onend=()=>t(!1),m.onerror=()=>t(!1),m.onresult=v=>{var y,E,w;const _=(w=(E=(y=v==null?void 0:v.results)==null?void 0:y[0])==null?void 0:E[0])==null?void 0:w.transcript;_&&s(_)},l.current=m,m.start()},[e,s,u]),f=He.useCallback(p=>{if(!r||typeof window>"u"||!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const m=new SpeechSynthesisUtterance(p.replace(/[*`#>]/g,""));m.lang="zh-CN",m.rate=1.08,window.speechSynthesis.speak(m)},[r]);return{supported:u,listening:e,toggleListening:d,ttsEnabled:r,setTtsEnabled:a,speak:f}}const iw={pendulum:["分析当前误差来源","把摆长调到 1.2 米并开始测量","切换到月球重力环境"],michelson:["为什么会有空程误差？","一键准直光路","实验操作步骤是什么"],hall:["为什么必须四组对称换向？","把工作电流设为 3mA","分析当前误差来源"]},rw=({experimentId:s,alerts:e,tips:t,messages:r,sending:a,onSendMessage:l,onApplyQuickFix:u})=>{const[d,f]=He.useState(""),p=He.useRef(null),m=b=>{f(b),l(b)},{supported:v,listening:_,toggleListening:y,ttsEnabled:E,setTtsEnabled:w,speak:M}=nw(m),x=b=>{b==null||b.preventDefault();const H=d.trim();!H||a||(f(""),l(H))},D=He.useRef(""),N=r[r.length-1];return N&&N.role==="assistant"&&N.id!==D.current&&(D.current=N.id,M(N.content)),S.jsxs("div",{className:"flex h-full flex-col rounded-xl border border-slate-800 bg-slate-900/80",children:[S.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 px-3.5 py-2.5",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("div",{className:"flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-sky-400",children:S.jsx(ix,{className:"h-4 w-4"})}),S.jsxs("div",{children:[S.jsx("div",{className:"text-xs font-bold text-slate-100",children:"AI 实验导师 & 实时纠错哨兵"}),S.jsx("div",{className:"text-[10px] text-slate-400",children:"状态感知 · 误差溯源 · 语音/自然语言控台"})]})]}),S.jsx("button",{onClick:()=>w(!E),title:E?"关闭语音播报":"开启 AI 语音播报",className:`rounded-lg p-1.5 transition ${E?"bg-sky-500/20 text-sky-300":"text-slate-400 hover:bg-slate-800 hover:text-slate-200"}`,children:E?S.jsx(Sx,{className:"h-4 w-4"}):S.jsx(Ex,{className:"h-4 w-4"})})]}),S.jsx("div",{className:"max-h-48 space-y-2 overflow-y-auto border-b border-slate-800/80 bg-slate-950/50 p-3",children:e.length===0?S.jsxs("div",{className:"flex items-start gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-2.5 text-xs text-emerald-200",children:[S.jsx(sh,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"}),S.jsxs("div",{children:[S.jsx("div",{className:"font-semibold",children:"实时物理规范检测通过"}),S.jsx("div",{className:"mt-0.5 text-[11px] text-emerald-100/80",children:t[0]||"当前仪器参数符合大学物理实验规范，请继续采集数据。"})]})]}):e.map(b=>{const H=b.severity==="error",I=b.severity==="warning";return S.jsxs("div",{className:`rounded-lg border p-2.5 text-xs ${H?"border-rose-500/40 bg-rose-500/10 text-rose-100":I?"border-amber-500/35 bg-amber-500/10 text-amber-100":"border-sky-500/30 bg-sky-500/10 text-sky-100"}`,children:[S.jsx("div",{className:"flex items-start justify-between gap-2",children:S.jsxs("div",{className:"flex items-center gap-1.5 font-semibold",children:[H?S.jsx(rx,{className:"h-3.5 w-3.5 shrink-0 text-rose-400"}):I?S.jsx(w0,{className:"h-3.5 w-3.5 shrink-0 text-amber-400"}):S.jsx(ux,{className:"h-3.5 w-3.5 shrink-0 text-sky-400"}),S.jsx("span",{children:b.title})]})}),S.jsx("p",{className:"mt-1 text-[11px] opacity-85",children:b.detail}),b.quickFix&&S.jsxs("button",{onClick:()=>u(b.quickFix.params),className:"mt-2 inline-flex items-center gap-1 rounded-md bg-slate-900/90 px-2 py-1 text-[11px] font-semibold text-sky-300 ring-1 ring-sky-500/40 hover:bg-sky-500/20",children:[S.jsx(wx,{className:"h-3 w-3"})," ",b.quickFix.label]})]},b.id)})}),S.jsxs("div",{className:"flex-1 space-y-2.5 overflow-y-auto p-3",children:[r.map(b=>S.jsxs("div",{className:`flex flex-col ${b.role==="user"?"items-end":"items-start"}`,children:[S.jsxs("div",{className:`max-w-[92%] whitespace-pre-line rounded-xl px-3 py-2 text-xs leading-relaxed ${b.role==="user"?"bg-sky-500 text-slate-950 font-medium":"border border-slate-800 bg-slate-950/90 text-slate-200"}`,children:[b.content,b.actionApplied&&S.jsxs("div",{className:"mt-1.5 rounded-md bg-emerald-500/15 px-2 py-1 font-mono text-[10px] text-emerald-300",children:["⚡ 已自动驱动 3D 仪器：",b.actionApplied]})]}),b.engine&&S.jsx("span",{className:"mt-0.5 px-1 font-mono text-[9px] text-slate-500",children:b.engine})]},b.id)),a&&S.jsx("div",{className:"text-xs text-slate-400 animate-pulse",children:"AI 导师正在结合实验台数据思考..."}),S.jsx("div",{ref:p})]}),S.jsx("div",{className:"flex flex-wrap gap-1.5 border-t border-slate-800/80 px-3 pt-2",children:iw[s].map(b=>S.jsx("button",{onClick:()=>l(b),disabled:a,className:"rounded-full border border-slate-700/80 bg-slate-950 px-2.5 py-1 text-[10px] text-slate-300 hover:border-sky-500/50 hover:text-sky-200",children:b},b))}),S.jsxs("form",{onSubmit:x,className:"flex items-center gap-1.5 p-2.5",children:[v&&S.jsx("button",{type:"button",onClick:y,title:"语音操控与提问",className:`rounded-lg p-2 transition ${_?"bg-rose-500 text-white animate-pulse":"border border-slate-700 bg-slate-950 text-slate-300 hover:border-sky-500 hover:text-sky-300"}`,children:_?S.jsx(fx,{className:"h-4 w-4"}):S.jsx(px,{className:"h-4 w-4"})}),S.jsx("input",{value:d,onChange:b=>f(b.target.value),placeholder:_?"正在聆听语音指令...":"提问误差分析，或指令如“把摆长设为 1.2m”",className:"flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"}),S.jsx("button",{type:"submit",disabled:a||!d.trim(),className:"rounded-lg bg-sky-500 p-2 text-slate-950 hover:bg-sky-400 disabled:opacity-40",children:S.jsx(vx,{className:"h-4 w-4"})})]})]})},sw=({open:s,config:e,onChange:t,onClose:r})=>{const[a,l]=He.useState(!1),[u,d]=He.useState(null),f=async(p=e.ollamaUrl)=>{var m;l(!0);try{const _=await(await fetch(`/api/ai/ollama/models?baseUrl=${encodeURIComponent(p)}`)).json();d(_),_.available&&((m=_.models)==null?void 0:m.length)>0&&!_.models.includes(e.ollamaModel)&&t({...e,ollamaModel:_.models[0]})}catch{d({available:!1,models:[],error:"后端服务未响应"})}finally{l(!1)}};return He.useEffect(()=>{s&&f()},[s]),s?S.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm",children:S.jsxs("div",{className:"w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-2xl",children:[S.jsxs("div",{className:"mb-4 flex items-center justify-between",children:[S.jsxs("div",{children:[S.jsx("h2",{className:"text-base font-bold text-slate-100",children:"AI 引擎配置（本地离线 LLM + 云端双模式）"}),S.jsx("p",{className:"text-xs text-slate-400",children:"支持本地 Ollama 完全离线运行，或云端 OpenAI 兼容接口"})]}),S.jsx("button",{onClick:r,className:"rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white",children:S.jsx(oh,{className:"h-5 w-5"})})]}),S.jsx("div",{className:"mb-4 grid grid-cols-2 gap-2",children:[{id:"auto",label:"智能自动切换 (推荐)",desc:"优先本地 Ollama，自动兜底"},{id:"ollama",label:"本地 Ollama (离线加分)",desc:"完全离线隐私安全"},{id:"cloud",label:"云端 OpenAI 兼容 API",desc:"DeepSeek / Qwen / OpenAI"},{id:"builtin",label:"内置物理推理引擎",desc:"零延迟确定性专家系统"}].map(p=>S.jsxs("button",{onClick:()=>t({...e,provider:p.id}),className:`rounded-xl border p-2.5 text-left transition ${e.provider===p.id?"border-sky-400 bg-sky-500/15 text-sky-100":"border-slate-700/80 bg-slate-950/60 text-slate-300 hover:border-slate-600"}`,children:[S.jsx("div",{className:"text-xs font-semibold",children:p.label}),S.jsx("div",{className:"mt-0.5 text-[10px] text-slate-400",children:p.desc})]},p.id))}),S.jsxs("div",{className:"mb-4 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5",children:[S.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[S.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-semibold text-emerald-300",children:[S.jsx(lx,{className:"h-4 w-4"})," 本地 Ollama 离线大模型配置"]}),S.jsxs("button",{onClick:()=>f(),disabled:a,className:"flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] text-slate-200 hover:bg-slate-700",children:[S.jsx(_x,{className:`h-3 w-3 ${a?"animate-spin":""}`})," 探测本地模型"]})]}),S.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[S.jsxs("div",{children:[S.jsx("label",{className:"mb-1 block text-[11px] text-slate-400",children:"Ollama 地址"}),S.jsx("input",{value:e.ollamaUrl,onChange:p=>t({...e,ollamaUrl:p.target.value}),className:"w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-100"})]}),S.jsxs("div",{children:[S.jsx("label",{className:"mb-1 block text-[11px] text-slate-400",children:"本地模型名称"}),u!=null&&u.models&&u.models.length>0?S.jsx("select",{value:e.ollamaModel,onChange:p=>t({...e,ollamaModel:p.target.value}),className:"w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-100",children:u.models.map(p=>S.jsx("option",{value:p,children:p},p))}):S.jsx("input",{value:e.ollamaModel,onChange:p=>t({...e,ollamaModel:p.target.value}),placeholder:"qwen2.5:7b",className:"w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-100"})]})]}),u&&S.jsx("div",{className:"mt-2 flex items-center gap-1.5 text-[11px]",children:u.available?S.jsxs(S.Fragment,{children:[S.jsx(E0,{className:"h-3.5 w-3.5 text-emerald-400"}),S.jsxs("span",{className:"text-emerald-300",children:["已连接本地 Ollama，发现 ",u.models.length," 个模型"]})]}):S.jsxs(S.Fragment,{children:[S.jsx(sx,{className:"h-3.5 w-3.5 text-amber-400"}),S.jsxs("span",{className:"text-amber-300",children:["未检测到运行中的 Ollama（安装后执行 ",S.jsx("code",{className:"text-sky-300",children:"ollama run qwen2.5:7b"})," 即可离线启用）"]})]})})]}),S.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-950/60 p-3.5",children:[S.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-xs font-semibold text-sky-300",children:[S.jsx(ox,{className:"h-4 w-4"})," 云端 OpenAI 兼容接口（可选）"]}),S.jsxs("div",{className:"space-y-2",children:[S.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[S.jsxs("div",{children:[S.jsx("label",{className:"mb-1 block text-[11px] text-slate-400",children:"API Base URL"}),S.jsx("input",{value:e.cloudBaseUrl,onChange:p=>t({...e,cloudBaseUrl:p.target.value}),className:"w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-100"})]}),S.jsxs("div",{children:[S.jsx("label",{className:"mb-1 block text-[11px] text-slate-400",children:"模型 ID"}),S.jsx("input",{value:e.cloudModel,onChange:p=>t({...e,cloudModel:p.target.value}),className:"w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-100"})]})]}),S.jsxs("div",{children:[S.jsx("label",{className:"mb-1 block text-[11px] text-slate-400",children:"API Key（仅保存在本地浏览器内存）"}),S.jsx("input",{type:"password",value:e.cloudApiKey,onChange:p=>t({...e,cloudApiKey:p.target.value}),placeholder:"sk-...",className:"w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-100"})]})]})]}),S.jsx("div",{className:"mt-4 flex justify-end",children:S.jsx("button",{onClick:r,className:"rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400",children:"保存配置"})})]})}):null},g0={pendulum:"单摆测重力加速度实验",michelson:"迈克尔逊干涉仪测激光波长实验",hall:"霍尔效应测磁场与载流子浓度实验"},ow=({open:s,loading:e,experimentId:t,report:r,records:a,onClose:l})=>{if(!s)return null;const u=()=>{if(!r)return;const d=`# 大学物理虚拟仿真实验报告 — ${g0[t]}

- **生成时间**：${new Date().toLocaleString("zh-CN")}
- **AI 评阅引擎**：${r.engine}
- **综合得分**：**${r.totalScore} / 100**（等级：${r.grade}）

## 一、量化测量结果
- 采集数据组数：${r.metrics.sampleCount} 组
- 实验拟合测量值：${r.metrics.measuredValue!==null?`${r.metrics.measuredValue.toPrecision(5)} ${r.metrics.unit}`:"样本不足"}
- 理论参考值：${r.metrics.theoreticalValue!==null?`${r.metrics.theoreticalValue} ${r.metrics.unit}`:"—"}
- 相对误差：${r.metrics.relativeErrorPct!==null?`${r.metrics.relativeErrorPct}%`:"—"}
- 最小二乘决定系数 R²：${r.metrics.r2!==null?r.metrics.r2:"—"}

## 二、多维度评分明细
${r.dimensions.map(v=>`- **${v.name}**：${v.score} / ${v.max}`).join(`
`)}

## 三、AI 导师综合评语与误差溯源
${r.comment}

## 四、原始实验数据记录
\`\`\`json
${JSON.stringify(a,null,2)}
\`\`\`
`,f=new Blob([d],{type:"text/markdown;charset=utf-8"}),p=URL.createObjectURL(f),m=document.createElement("a");m.href=p,m.download=`物理实验报告_${t}_${Date.now()}.md`,m.click(),URL.revokeObjectURL(p)};return S.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm",children:S.jsxs("div",{className:"max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl",children:[S.jsxs("div",{className:"mb-4 flex items-center justify-between",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx(S0,{className:"h-6 w-6 text-amber-400"}),S.jsxs("div",{children:[S.jsx("h2",{className:"text-base font-bold text-slate-100",children:"AI 智能实验评估与评分报告"}),S.jsx("p",{className:"text-xs text-slate-400",children:g0[t]})]})]}),S.jsx("button",{onClick:l,className:"rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white",children:S.jsx(oh,{className:"h-5 w-5"})})]}),e||!r?S.jsxs("div",{className:"flex flex-col items-center justify-center py-14 text-slate-300",children:[S.jsx(sh,{className:"mb-3 h-8 w-8 animate-pulse text-sky-400"}),S.jsx("p",{className:"text-sm",children:"AI 正在执行最小二乘拟合、不确定度检验与多维度评分..."})]}):S.jsxs("div",{className:"space-y-4",children:[S.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-3",children:[S.jsxs("div",{className:"flex flex-col items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 p-4",children:[S.jsx("div",{className:"text-xs text-sky-300",children:"综合得分"}),S.jsx("div",{className:"mt-1 font-mono text-4xl font-extrabold text-white",children:r.totalScore}),S.jsx("div",{className:"mt-1 rounded-full bg-sky-500/20 px-2.5 py-0.5 text-xs font-semibold text-sky-200",children:r.grade})]}),S.jsxs("div",{className:"col-span-2 grid grid-cols-2 gap-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5",children:[S.jsxs("div",{children:[S.jsx("div",{className:"text-[11px] text-slate-400",children:"拟合测量结果"}),S.jsx("div",{className:"font-mono text-sm font-bold text-emerald-300",children:r.metrics.measuredValue!==null?`${r.metrics.measuredValue.toPrecision(5)} ${r.metrics.unit}`:"数据不足"})]}),S.jsxs("div",{children:[S.jsx("div",{className:"text-[11px] text-slate-400",children:"理论参考值"}),S.jsxs("div",{className:"font-mono text-sm font-semibold text-slate-200",children:[r.metrics.theoreticalValue," ",r.metrics.unit]})]}),S.jsxs("div",{children:[S.jsx("div",{className:"text-[11px] text-slate-400",children:"相对误差"}),S.jsx("div",{className:"font-mono text-sm font-bold text-amber-300",children:r.metrics.relativeErrorPct!==null?`${r.metrics.relativeErrorPct}%`:"—"})]}),S.jsxs("div",{children:[S.jsx("div",{className:"text-[11px] text-slate-400",children:"线性决定系数 R²"}),S.jsx("div",{className:"font-mono text-sm font-bold text-sky-300",children:r.metrics.r2!==null?r.metrics.r2:"—"})]})]})]}),S.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-950/60 p-4",children:[S.jsx("div",{className:"mb-2.5 text-xs font-semibold text-slate-300",children:"评分维度明细"}),S.jsx("div",{className:"space-y-2.5",children:r.dimensions.map(d=>S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-xs",children:[S.jsx("span",{className:"text-slate-300",children:d.name}),S.jsxs("span",{className:"font-mono text-slate-200",children:[d.score," / ",d.max]})]}),S.jsx("div",{className:"h-2 w-full overflow-hidden rounded-full bg-slate-800",children:S.jsx("div",{className:"h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400",style:{width:`${d.score/d.max*100}%`}})})]},d.name))})]}),S.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-950/70 p-4",children:[S.jsxs("div",{className:"mb-1.5 flex items-center justify-between",children:[S.jsx("span",{className:"text-xs font-semibold text-sky-300",children:"AI 导师综合评语与误差溯源"}),S.jsx("span",{className:"rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-400",children:r.engine})]}),S.jsx("p",{className:"whitespace-pre-line text-xs leading-relaxed text-slate-200",children:r.comment})]}),r.alerts.length>0&&S.jsxs("div",{className:"rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5",children:[S.jsxs("div",{className:"mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-amber-300",children:[S.jsx(w0,{className:"h-4 w-4"})," 待修正的操作扣分点"]}),S.jsx("ul",{className:"list-disc space-y-1 pl-4 text-xs text-amber-100/90",children:r.alerts.map(d=>S.jsxs("li",{children:[S.jsx("strong",{children:d.title}),"：",d.suggestion]},d.id))})]}),S.jsxs("div",{className:"flex justify-end gap-2 pt-2",children:[S.jsxs("button",{onClick:u,className:"flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400",children:[S.jsx(cx,{className:"h-4 w-4"})," 导出 Markdown 实验报告"]}),S.jsx("button",{onClick:l,className:"rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700",children:"关闭"})]})]})]})})},aw=({open:s,connected:e,roomId:t,members:r,onJoin:a,onLeave:l,onClose:u})=>{const[d,f]=He.useState(t||"PHY-101"),[p,m]=He.useState("同学A");if(!s)return null;const v=typeof window<"u"&&window.location.hostname!=="localhost"&&window.location.hostname!=="127.0.0.1";return S.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm",children:S.jsxs("div",{className:"w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-2xl",children:[S.jsxs("div",{className:"mb-4 flex items-center justify-between",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx(T0,{className:"h-5 w-5 text-emerald-400"}),S.jsxs("div",{children:[S.jsx("h2",{className:"text-base font-bold text-slate-100",children:"多人实时协作实验室"}),S.jsx("p",{className:"text-xs text-slate-400",children:"基于 WebSocket 实时同步 3D 仪器状态与实验数据表"})]})]}),S.jsx("button",{onClick:u,className:"rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white",children:S.jsx(oh,{className:"h-5 w-5"})})]}),v&&S.jsxs("div",{className:"mb-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-[11px] leading-relaxed text-amber-200",children:["当前运行在静态托管模式（如 GitHub Pages），已完整启用全部 3D 物理仿真、实时 AI 纠错、语音控台与自动评分。如需体验多人 WebSocket 实时协作，请在本地运行 ",S.jsx("code",{className:"text-sky-300",children:"npm run start"})," 后访问。"]}),e&&t?S.jsxs("div",{className:"space-y-3",children:[S.jsxs("div",{className:"rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3",children:[S.jsxs("div",{className:"flex items-center justify-between",children:[S.jsxs("span",{className:"flex items-center gap-1.5 text-xs font-semibold text-emerald-300",children:[S.jsx(Tx,{className:"h-3.5 w-3.5"})," 已加入协作房间：",t]}),S.jsxs("span",{className:"text-[11px] text-slate-300",children:[r.length," 人在线"]})]}),S.jsx("p",{className:"mt-1 text-[11px] text-slate-400",children:"打开另一个浏览器标签页并输入相同房间号，即可实时同屏操作与同步实验数据！"})]}),S.jsxs("div",{className:"space-y-1.5",children:[S.jsx("div",{className:"text-xs font-medium text-slate-400",children:"在线实验成员"}),r.map(_=>S.jsxs("div",{className:"flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs",children:[S.jsx("span",{className:"h-2.5 w-2.5 rounded-full",style:{backgroundColor:_.color}}),S.jsx("span",{className:"font-medium text-slate-200",children:_.name})]},_.id))]}),S.jsxs("div",{className:"flex justify-end gap-2 pt-2",children:[S.jsxs("button",{onClick:l,className:"flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20",children:[S.jsx(dx,{className:"h-3.5 w-3.5"})," 退出房间"]}),S.jsx("button",{onClick:u,className:"rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400",children:"返回实验台"})]})]}):S.jsxs("div",{className:"space-y-3",children:[S.jsxs("div",{children:[S.jsx("label",{className:"mb-1 block text-xs text-slate-400",children:"你的实验员昵称"}),S.jsx("input",{value:p,onChange:_=>m(_.target.value),className:"w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-100"})]}),S.jsxs("div",{children:[S.jsx("label",{className:"mb-1 block text-xs text-slate-400",children:"实验室房间号（相同房间号自动同步）"}),S.jsx("input",{value:d,onChange:_=>f(_.target.value.toUpperCase()),className:"w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-slate-100"})]}),S.jsx("button",{onClick:()=>a(d,p),className:"w-full rounded-xl bg-emerald-500 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400",children:"创建 / 加入实时协作房间"})]})]})})};function lw(s){const e=He.useRef(null),t=He.useRef(s);t.current=s;const[r,a]=He.useState(!1),[l,u]=He.useState(""),[d,f]=He.useState(null),[p,m]=He.useState([]),[v,_]=He.useState(""),y=He.useCallback(()=>{e.current&&(e.current.close(),e.current=null),a(!1),u(""),m([]),f(null)},[]),E=He.useCallback((M,x)=>{y();const D=window.location.protocol==="https:"?"wss:":"ws:",N=new WebSocket(`${D}//${window.location.host}/ws`);e.current=N,N.onopen=()=>{a(!0),N.send(JSON.stringify({type:"JOIN_ROOM",roomId:M.trim().toUpperCase()||"PHY-101",user:{name:x.trim()||`实验员-${Math.floor(100+Math.random()*900)}`}}))},N.onmessage=b=>{try{const H=JSON.parse(b.data);H.type==="ROOM_JOINED"?(u(H.roomId),f(H.self),m(H.members||[]),H.sharedState&&t.current(H.sharedState,H.self)):H.type==="MEMBERS_UPDATE"?(m(H.members||[]),H.notice&&_(H.notice)):H.type==="STATE_SYNC"&&t.current(H.payload,H.from)}catch{}},N.onclose=()=>{a(!1)}},[y]),w=He.useCallback(M=>{e.current&&e.current.readyState===WebSocket.OPEN&&e.current.send(JSON.stringify({type:"SYNC_STATE",payload:M}))},[]);return He.useEffect(()=>()=>y(),[y]),{connected:r,roomId:l,selfMember:d,members:p,notice:v,joinRoom:E,disconnect:y,broadcastState:w}}function qo(s,e){const t=Math.min(s.length,e.length);if(t<2)return{slope:0,intercept:0,r2:0,residuals:[],outlierIndices:[]};const r=s.reduce((E,w)=>E+w,0)/t,a=e.reduce((E,w)=>E+w,0)/t;let l=0,u=0;for(let E=0;E<t;E++)l+=(s[E]-r)*(e[E]-a),u+=(s[E]-r)**2;const d=u===0?0:l/u,f=a-d*r;let p=0,m=0;const v=[];for(let E=0;E<t;E++){const w=d*s[E]+f,M=e[E]-w;v.push(M),p+=M*M,m+=(e[E]-a)**2}const _=m===0?1:Math.max(0,1-p/m),y=[];if(t>=4){const E=Math.sqrt(p/(t-2));E>1e-9&&v.forEach((w,M)=>{Math.abs(w)>2.2*E&&y.push(M)})}return{slope:d,intercept:f,r2:_,residuals:v,outlierIndices:y}}function Ah(s,e={},t=[]){const r=[],a=[];if(s==="pendulum"){const l=Number(e.angleDeg??5),u=Number(e.cyclesToMeasure??30),d=Number(e.length??1),f=Number(e.damping??.005);if(l>10){const p=(.0625*Math.pow(l*Math.PI/180,2)*100).toFixed(2);r.push({id:"pendulum-large-angle",severity:"error",title:`摆角过大 (${l.toFixed(1)}°) — 破坏简谐近似`,detail:`当前初始摆角超过 10°，由椭圆积分展开知周期将系统性偏大约 ${p}%，导致测得重力加速度 g 偏小。`,suggestion:"建议将初始摆角调至 3°~5° 之间再开始计时。",quickFix:{label:"一键调至 4.5°",params:{angleDeg:4.5}}})}else l>5&&r.push({id:"pendulum-moderate-angle",severity:"warning",title:`摆角略偏大 (${l.toFixed(1)}°)`,detail:"教学实验规范通常要求 θ₀ ≤ 5° 以满足 sinθ ≈ θ 小角近似。",suggestion:"可微调至 5° 以内以进一步压缩系统误差。",quickFix:{label:"优化至 4.5°",params:{angleDeg:4.5}}});if(u<10&&r.push({id:"pendulum-low-cycles",severity:"warning",title:`累计测量周期数过少 (N=${u})`,detail:"单次或少量周期计时会被起停延迟与光电门触发抖动放大，偶然误差显著增加。",suggestion:"推荐使用累积法连续测量 20~30 个完整周期后取平均值 T = t / N。",quickFix:{label:"设为 30 周期",params:{cyclesToMeasure:30}}}),d<.45&&r.push({id:"pendulum-short-length",severity:"info",title:"摆长较短，球径与悬点误差权重上升",detail:`当前摆长 L=${d.toFixed(2)} m，相对长度误差 ΔL/L 较大，建议覆盖 0.6 m ~ 1.6 m 区间。`,suggestion:"多取 5 组以上等间距摆长进行 T²-L 线性回归。"}),f>.04&&r.push({id:"pendulum-high-damping",severity:"warning",title:"空气阻尼系数偏高",detail:"高阻尼会使摆幅快速衰减并使有阻尼周期 T_d 略大于无阻尼周期 T₀。",suggestion:"实际实验中应选用密度大、体积小的金属球以减小空气阻力。"}),t.length>=4){const p=t.map(_=>Number(_.length)),m=t.map(_=>Number(_.period)**2),v=qo(p,m);v.outlierIndices.length>0&&r.push({id:"pendulum-outlier",severity:"warning",title:`检测到 ${v.outlierIndices.length} 组离群异常数据`,detail:`第 ${v.outlierIndices.map(_=>_+1).join("、")} 组数据显著偏离 T²-L 回归直线，可能存在大摆角或读数失误。`,suggestion:"建议核查并删除异常点后重新采集。"}),v.r2>.995&&a.push(`当前 T²-L 线性回归决定系数 R² = ${v.r2.toFixed(5)}，线性度极佳！`)}else a.push(`已采集 ${t.length}/5 组数据，建议改变摆长继续采集以完成 T²-L 线性回归。`)}if(s==="michelson"){const l=!!e.hasBacklashError,u=Math.hypot(Number(e.tiltX??0),Number(e.tiltY??0)),d=Number(e.lastDeltaN??0);l&&r.push({id:"michelson-backlash",severity:"error",title:"检测到机械空程（回程误差）！",detail:"刚才中途反转了测微手轮方向，丝杠螺母间存在约 1.2 μm 机械间隙，导致光程差读数与实际动镜位移失配。",suggestion:"实验规范要求全程单向旋转手轮。请点击「单向预紧消除空程」后重新开始计数。",quickFix:{label:"单向预紧消除空程",params:{clearBacklash:!0}}}),u>.035&&r.push({id:"michelson-tilt",severity:"warning",title:"反射镜 M1/M2 不严格垂直 — 等倾圆环偏心",detail:"当前反射镜倾角偏大，干涉图样偏向等厚直条纹，中心吞吐判断困难。",suggestion:"调节微调螺钉使 M1 与 M2 虚像平行，让同心圆环回到视场中央。",quickFix:{label:"自动准直光路",params:{tiltX:0,tiltY:0}}}),t.length>0&&d>0&&d<30&&r.push({id:"michelson-small-n",severity:"info",title:`单组计数条纹数较少 (ΔN=${d})`,detail:"条纹吞吐数过少时，半条纹估读误差会放大波长相对误差。",suggestion:"建议每组累计计数 ΔN = 50 或 100 条条纹后再记录。"}),t.length<4?a.push(`已记录 ${t.length}/4 组干涉位置数据，推荐采集 4~6 组等间距数据并用逐差法求 λ。`):a.push("数据组数已满足逐差法与线性回归要求，可随时生成 AI 评分报告！")}if(s==="hall"){const l=Number(e.workCurrentMa??2),u=!!e.fourWayCompleted;if(l>7.5&&r.push({id:"hall-overcurrent",severity:"warning",title:`工作电流偏高 (I_S = ${l.toFixed(1)} mA)`,detail:"过大工作电流会引起半导体霍尔片焦耳自热，导致载流子浓度漂移并放大不等位电势 U₀。",suggestion:"建议将工作电流控制在 1.0 ~ 6.0 mA 线性安全工作区。",quickFix:{label:"调回 3.0 mA",params:{workCurrentMa:3}}}),u||r.push({id:"hall-parasitic",severity:"warning",title:"尚未执行对称换向测量 — 存在副效应系统误差",detail:"单组电压读数混入了不等位电势 U₀、能斯特效应 U_N 与里纪-勒杜克效应 U_R，直接计算会产生 8%~18% 偏差。",suggestion:"请使用「四组对称换向采集」完成 (+I_S,+I_M), (+I_S,-I_M), (-I_S,+I_M), (-I_S,-I_M) 测量。"}),t.length>=4){const d=t.map(m=>Number(m.workCurrentMa)*Number(m.magneticFieldT)),f=t.map(m=>Math.abs(Number(m.hallVoltageMv))),p=qo(d,f);p.r2<.98?r.push({id:"hall-low-r2",severity:"warning",title:`线性度偏低 (R² = ${p.r2.toFixed(4)})`,detail:"部分数据可能未经过对称换向消除副效应，导致 U_H 与 I_S·B 偏离过原点直线。",suggestion:"确保每组数据均经过四组换向平均。"}):a.push(`霍尔线性拟合优异 (R² = ${p.r2.toFixed(5)})，已成功分离副效应！`)}else a.push(`已采集 ${t.length}/5 组霍尔数据，建议固定 I_M 并梯度改变 I_S 采集 5 组以上。`)}return{alerts:r,tips:a}}function cg(s,e){const t=String(e||"").trim(),r={};if(s==="pendulum"){const a=t.match(/(?:摆长|绳长|长度)[^\d]{0,6}(\d+(?:\.\d+)?)\s*(cm|厘米|m|米)?/i);if(a){let d=parseFloat(a[1]);(a[2]&&/cm|厘米/i.test(a[2])||d>5)&&(d/=100),r.length=Math.min(2,Math.max(.3,Number(d.toFixed(2))))}const l=t.match(/(?:摆角|角度|释放角)[^\d]{0,6}(\d+(?:\.\d+)?)/);l&&(r.angleDeg=Math.min(45,Math.max(1,parseFloat(l[1]))));const u=t.match(/(\d+)\s*(?:个)?周期/);u&&(r.cyclesToMeasure=Math.min(50,Math.max(1,parseInt(u[1],10)))),/月球|moon/i.test(t)?r.gravity=1.62:/火星|mars/i.test(t)?r.gravity=3.71:/地球|北京|标准重力/i.test(t)&&(r.gravity=9.8),/开始|启动|释放|计时|测量/.test(t)&&(r.running=!0),/暂停|停止/.test(t)&&(r.running=!1)}if(s==="michelson"){const a=t.match(/(?:波长|激光)[^\d]{0,6}(\d+(?:\.\d+)?)/);a&&(r.wavelengthNm=Math.min(700,Math.max(400,parseFloat(a[1]))));const l=t.match(/(?:移动|旋转|吞吐|计数)[^\d]{0,6}(\d+)\s*(?:条|环)?/);l&&(r.stepFringes=Math.min(100,Math.max(1,parseInt(l[1],10)))),/准直|居中|调平|归零|同心圆/.test(t)&&(r.tiltX=0,r.tiltY=0),/消除空程|回程|预紧/.test(t)&&(r.clearBacklash=!0)}if(s==="hall"){const a=t.match(/(?:工作电流|样品电流|IS|I_S)[^\d]{0,6}(\d+(?:\.\d+)?)/i);a&&(r.workCurrentMa=Math.min(10,Math.max(.5,parseFloat(a[1]))));const l=t.match(/(?:励磁电流|磁场电流|IM|I_M)[^\d]{0,6}(\d+(?:\.\d+)?)/i);l&&(r.magnetCurrentA=Math.min(1.5,Math.max(.1,parseFloat(l[1])))),/四组|对称换向|消除副效应|自动换向/.test(t)&&(r.runFourWay=!0),/p型|硅|p-Si/i.test(t)?r.sampleType="p-Si":/砷化镓|GaAs/i.test(t)?r.sampleType="n-GaAs":/锑化铟|InSb/i.test(t)&&(r.sampleType="n-InSb")}return Object.keys(r).length>0?{type:"SET_PARAMS",params:r,summary:`已为您自动执行实验台指令：${JSON.stringify(r)}`}:null}function cw(s,e,t,r){const a=Ah(s,t,r),l=cg(s,e);if(l){const f=a.alerts.length>0?`

同时检测到当前实验台提示：**${a.alerts[0].title}**——${a.alerts[0].suggestion}`:`

仪器参数已同步更新，您现在可以观察 3D 实时物理响应并记录数据。`;return{reply:`收到指令！${l.summary}${f}`,action:l}}const u=String(e||"");if(/空程|回程/.test(u))return{reply:"迈克尔逊干涉仪的精密丝杠与螺母之间必然存在微米级机械间隙。如果测微手轮中途反向旋转，前几格刻度仅在消除间隙，动镜 M₁ 实际上并未同步位移，从而引入约 1~2 μm 的系统误差（回程误差）。因此实验规范要求全程单向旋转手轮。",action:null};if(/四组|对称换向|副效应/.test(u))return{reply:"半导体霍尔片在磁场中除了霍尔电势 U_H，还会同时伴生不等位电势 U₀（仅随 I_S 变号）、能斯特效应 U_N 与里纪-勒杜克效应 U_R（仅随 B 变号）。通过测量 (+I_S,+B), (+I_S,-B), (-I_S,-B), (-I_S,+B) 四组电压并计算 U_H = (U₁ - U₂ + U₃ - U₄)/4，可将上述三大副效应精确抵消！",action:null};if(/误差|为什么|偏差|不准|偏大|偏小/.test(u))return a.alerts.length>0?{reply:`基于您当前实验台的实时传感器状态，我定位到以下核心误差来源：

${a.alerts.map((p,m)=>`${m+1}. **${p.title}**：${p.detail}
   → 建议：${p.suggestion}`).join(`
`)}`,action:null}:{reply:"当前仪器参数设置符合规范！若结果仍有微小偏差（<1%），主要源于读数分辨率与环境微小随机扰动，建议增加测量组数至 5~6 组并通过最小二乘回归压低偶然误差。",action:null};if(/步骤|怎么|如何|流程|指导/.test(u))return{reply:`为您整理当前实验标准操作流程：

${{pendulum:`1. 将初始摆角设为 4°~5°（确保简谐近似），测量周期数设为 30；
2. 依次设置 5 组不同摆长（如 0.6m, 0.8m, 1.0m, 1.2m, 1.4m），点击「光电门测 30 周期并记录」；
3. 观察下方 T²-L 线性回归图与拟合重力加速度 g，最后点击「AI 评分与报告」导出完整实验报告。`,michelson:`1. 先确认反射镜 M1/M2 已准直（倾角为 0），视场出现清晰同心圆环；
2. 保持微调手轮单向旋转（切忌反转以免引入空程误差），每正转 +50 条点击一次「记录位置 d」；
3. 采集 4~6 组数据后，查看线性拟合得出的激光波长 λ，并生成 AI 评分报告。`,hall:`1. 设定励磁电流 I_M（如 0.8 A），将工作电流 I_S 保持在 1~6 mA 安全区；
2. 点击「四组对称换向采集」，依次切换 (±I_S, ±I_M) 消去不等位电势、能斯特及里纪-勒杜克副效应；
3. 梯度改变 I_S 采集 5 组数据，由 |U_H| - (I_S·B) 斜率求霍尔系数 R_H 与载流子浓度 n。`}[s]}`,action:null};const d=a.alerts.length>0?`

⚠️ 当前实验台实时预警：**${a.alerts[0].title}**（${a.alerts[0].suggestion}）`:`

✅ 当前仪器状态良好，${a.tips[0]||"可继续采集数据。"}`;return{reply:`我已实时读取您的实验台状态（已记录 ${r.length} 组数据）。您可以直接问我误差分析、实验原理，或者语音/文字对我说“把摆长调到 1.2 米并开始测量”、“一键准直光路”、“执行四组对称换向”。${d}`,action:null}}function uw(s,e={},t=[]){const r=Ah(s,e,t),a=t.length;let l=null,u=null,d="",f=100,p=0,m=0;if(s==="pendulum")if(u=Number(e.gravity??9.8),d="m/s²",a>=2){const b=t.map(k=>Number(k.length)),H=t.map(k=>Number(k.period)**2),I=qo(b,H);p=I.r2,m=I.outlierIndices.length,I.slope>0&&(l=4*Math.PI*Math.PI/I.slope,f=Math.abs(l-u)/u*100)}else a===1&&(l=4*Math.PI*Math.PI*Number(t[0].length)/Number(t[0].period)**2,f=Math.abs(l-u)/u*100);else if(s==="michelson"){if(u=Number(e.wavelengthNm??632.8),d="nm",a>=2){const b=t.map(k=>Number(k.totalFringes)),H=t.map(k=>Number(k.positionUm)*1e3),I=qo(b,H);p=I.r2,m=I.outlierIndices.length,I.slope>0&&(l=2*I.slope,f=Math.abs(l-u)/u*100)}}else if(s==="hall"){const b={"n-GaAs":.0032,"p-Si":.0014,"n-InSb":.0065},H=String(e.sampleType||"n-GaAs");u=b[H]??.0032;const I=5e-4;if(d="m³/C",a>=2){const k=t.map(R=>Number(R.workCurrentMa)/1e3*Number(R.magneticFieldT)),G=t.map(R=>Math.abs(Number(R.hallVoltageMv))/1e3),P=qo(k,G);p=P.r2,m=P.outlierIndices.length,P.slope>0&&(l=P.slope*I,f=Math.abs(l-u)/u*100)}}const v=r.alerts.filter(b=>b.severity==="error").length,_=r.alerts.filter(b=>b.severity==="warning").length,y=Math.max(10,30-v*9-_*4),E=Math.min(25,Math.round(a/5*25));let w=0;l!==null&&(f<=.5?w=30:f<=1.5?w=27:f<=3?w=23:f<=6?w=18:w=12);const M=a>=2?Math.max(0,Math.round(p*15)-m*3):0,x=Math.min(100,y+E+w+M),D=x>=90?"A (优秀)":x>=80?"B+ (良好)":x>=70?"B (中等)":"C (待改进)",N=x>=88?`实验流程规范，采集了 ${a} 组有效数据，最小二乘拟合决定系数 R²=${p.toFixed(4)}，测量相对误差仅 ${f.toFixed(2)}%，充分验证了物理规律。建议在报告中补充仪器分辨力引起的 B 类不确定度合成分析。`:`当前共采集 ${a} 组数据，相对误差为 ${f===100?"待计算":f.toFixed(2)+"%"}。${r.alerts.length>0?`主要扣分点在于：${r.alerts.map(b=>b.title).join("；")}。`:"建议增加至 5 组以上等间距测量数据。"}按 AI 纠错建议优化参数后重新采集，可轻松提升至 90 分以上。`;return{totalScore:x,grade:D,dimensions:[{name:"操作规范度",score:y,max:30},{name:"数据完备度",score:E,max:25},{name:"测量精准度",score:w,max:30},{name:"线性稳定性",score:M,max:15}],metrics:{sampleCount:a,measuredValue:l,theoreticalValue:u,unit:d,relativeErrorPct:l!==null?Number(f.toFixed(3)):null,r2:a>=2?Number(p.toFixed(5)):null,outlierCount:m},alerts:r.alerts,comment:N,engine:"Built-in Physics AI Engine (Browser Native)"}}async function dw(s){var p,m,v,_;const{experimentId:e,message:t,history:r,state:a,records:l,aiConfig:u}=s;if(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")try{const y=await fetch("/api/ai/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});if(y.ok)return await y.json()}catch{}const d=cg(e,t);if((u.provider==="cloud"||u.provider==="auto")&&u.cloudApiKey)try{const y=(u.cloudBaseUrl||"https://api.deepseek.com/v1").replace(/\/+$/,""),E=await fetch(`${y}/chat/completions`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${u.cloudApiKey}`},body:JSON.stringify({model:u.cloudModel||"deepseek-chat",temperature:.4,messages:[{role:"system",content:`你是大学物理 3D 虚拟仿真实验导师。当前实验：${e}，仪器参数：${JSON.stringify(a)}，已采集数据组数：${l.length}。请结合学生当前真实实验状态简明回答（200字以内）。`},...r.slice(-6).map(w=>({role:w.role==="assistant"?"assistant":"user",content:w.content})),{role:"user",content:t}]})});if(E.ok){const w=await E.json(),M=(_=(v=(m=(p=w==null?void 0:w.choices)==null?void 0:p[0])==null?void 0:m.message)==null?void 0:v.content)==null?void 0:_.trim();if(M)return{reply:M,action:d,engine:`Cloud LLM (${u.cloudModel})`}}}catch{}const f=cw(e,t,a,l);return{reply:f.reply,action:f.action,engine:"PhysLab AI Engine (Browser Native)"}}async function hw(s){if(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")try{const e=await fetch("/api/ai/grade",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});if(e.ok)return await e.json()}catch{}return uw(s.experimentId,s.state,s.records)}const _0={length:1,angleDeg:4.5,damping:.005,gravity:9.8,cyclesToMeasure:30,running:!0},x0={wavelengthNm:632.8,mirrorPosUm:0,totalFringes:0,tiltX:0,tiltY:0,lastDirection:0,hasBacklashError:!1,lastDeltaN:0},v0={sampleType:"n-GaAs",workCurrentMa:2,magnetCurrentA:.8,isReversed:!1,imReversed:!1,fourWayCompleted:!1,lastFourWay:null};function fw(){const[s,e]=He.useState("pendulum"),[t,r]=He.useState(_0),[a,l]=He.useState([]),[u,d]=He.useState(x0),[f,p]=He.useState([]),[m,v]=He.useState(v0),[_,y]=He.useState([]),[E,w]=He.useState({provider:"auto",ollamaUrl:"http://127.0.0.1:11434",ollamaModel:"qwen2.5:7b",cloudBaseUrl:"https://api.deepseek.com/v1",cloudApiKey:"",cloudModel:"deepseek-chat"}),[M,x]=He.useState([]),[D,N]=He.useState([]),[b,H]=He.useState([{id:"welcome",role:"assistant",content:`你好！我是 PhysLab AI 物理实验导师。我正实时监测你的 3D 实验台参数与测量数据。
你可以直接操作仪器，或用文字/语音对我说“把摆长调到 1.2 米”、“一键准直光路”、“分析当前误差来源”。`,engine:"PhysLab AI Copilot",timestamp:new Date().toLocaleTimeString("zh-CN")}]),[I,k]=He.useState(!1),[G,P]=He.useState(!1),[R,O]=He.useState(!1),[ie,K]=He.useState(!1),[le,ue]=He.useState(!1),[ae,he]=He.useState(null),z=He.useRef(!1),ce=s==="pendulum"?t:s==="michelson"?u:m,te=s==="pendulum"?a:s==="michelson"?f:_,U=lw($=>{$&&(z.current=!0,$.activeExp&&e($.activeExp),$.pendulum&&r($.pendulum),$.pendulumRecords&&l($.pendulumRecords),$.michelson&&d($.michelson),$.michelsonRecords&&p($.michelsonRecords),$.hall&&v($.hall),$.hallRecords&&y($.hallRecords),setTimeout(()=>{z.current=!1},50))});He.useEffect(()=>{!U.connected||z.current||U.broadcastState({activeExp:s,pendulum:t,pendulumRecords:a,michelson:u,michelsonRecords:f,hall:m,hallRecords:_})},[s,t,a,u,f,m,_,U.connected]),He.useEffect(()=>{const $=Ah(s,ce,te);x($.alerts),N($.tips)},[s,ce,te]);const Q=()=>{const $=Ax(t.length,t.angleDeg,t.gravity,t.damping,t.cyclesToMeasure),ge={id:`${Date.now()}-${Math.random().toString(36).slice(2,6)}`,length:t.length,angleDeg:t.angleDeg,cycles:t.cyclesToMeasure,...$};l(Ue=>[...Ue,ge])},Ce=$=>{d(ge=>{const Ue=$>=0?1:-1,V=ge.lastDirection!==0&&ge.lastDirection!==Ue,ft=V?Ue*1.2:0,et=$*ge.wavelengthNm/2e3,it=(Math.random()-.5)*.04;return{...ge,mirrorPosUm:Number((ge.mirrorPosUm+et+ft+it).toFixed(3)),totalFringes:ge.totalFringes+$,lastDirection:Ue,hasBacklashError:ge.hasBacklashError||V,lastDeltaN:Math.abs($)}})},J=()=>{p($=>{const ge=$[$.length-1],Ue=ge?u.totalFringes-ge.totalFringes:u.totalFringes,V=ge?Number((u.mirrorPosUm-ge.positionUm).toFixed(3)):u.mirrorPosUm,ft=Ue!==0&&$.length>0?Number((2*Math.abs(V)*1e3/Math.abs(Ue)).toFixed(2)):null;return[...$,{id:`${Date.now()}`,totalFringes:u.totalFringes,positionUm:u.mirrorPosUm,deltaN:Ue,deltaDUm:V,lambdaEstNm:ft}]})},fe=He.useCallback($=>{const ge={...m,...$},Ue=Rx(ge.sampleType,ge.workCurrentMa,ge.magnetCurrentA),V=$o(ge.magnetCurrentA);v({...ge,fourWayCompleted:!0,lastFourWay:Ue}),y(ft=>[...ft,{id:`${Date.now()}`,sampleType:ge.sampleType,workCurrentMa:ge.workCurrentMa,magnetCurrentA:ge.magnetCurrentA,magneticFieldT:V,hallVoltageMv:Ue.uH,fourWayVerified:!0}])},[m]),Me=()=>{const $=js(m.sampleType,m.workCurrentMa,m.magnetCurrentA,m.isReversed?-1:1,m.imReversed?-1:1),ge=$o(m.magnetCurrentA);y(Ue=>[...Ue,{id:`${Date.now()}`,sampleType:m.sampleType,workCurrentMa:m.workCurrentMa,magnetCurrentA:m.magnetCurrentA,magneticFieldT:ge,hallVoltageMv:$,fourWayVerified:!1}])},_e=He.useCallback($=>{if(s==="pendulum")r(ge=>({...ge,...typeof $.length=="number"?{length:$.length}:{},...typeof $.angleDeg=="number"?{angleDeg:$.angleDeg}:{},...typeof $.damping=="number"?{damping:$.damping}:{},...typeof $.gravity=="number"?{gravity:$.gravity}:{},...typeof $.cyclesToMeasure=="number"?{cyclesToMeasure:$.cyclesToMeasure}:{},...typeof $.running=="boolean"?{running:$.running}:{}}));else if(s==="michelson")typeof $.stepFringes=="number"&&Ce($.stepFringes),d(ge=>({...ge,...typeof $.wavelengthNm=="number"?{wavelengthNm:$.wavelengthNm}:{},...typeof $.tiltX=="number"?{tiltX:$.tiltX}:{},...typeof $.tiltY=="number"?{tiltY:$.tiltY}:{},...$.clearBacklash?{hasBacklashError:!1,lastDirection:0}:{}}));else if(s==="hall"){const ge={};typeof $.workCurrentMa=="number"&&(ge.workCurrentMa=$.workCurrentMa),typeof $.magnetCurrentA=="number"&&(ge.magnetCurrentA=$.magnetCurrentA),typeof $.isReversed=="boolean"&&(ge.isReversed=$.isReversed),typeof $.imReversed=="boolean"&&(ge.imReversed=$.imReversed),typeof $.sampleType=="string"&&(ge.sampleType=$.sampleType),$.runFourWay?fe(ge):Object.keys(ge).length>0&&v(Ue=>({...Ue,...ge}))}},[s,fe]),we=async $=>{const ge={id:`u-${Date.now()}`,role:"user",content:$,timestamp:new Date().toLocaleTimeString("zh-CN")};H(Ue=>[...Ue,ge]),k(!0);try{const Ue=await dw({experimentId:s,message:$,history:b.slice(-6),state:ce,records:te,aiConfig:E});let V;Ue.action&&Ue.action.type==="SET_PARAMS"&&Ue.action.params&&(_e(Ue.action.params),V=JSON.stringify(Ue.action.params)),H(ft=>[...ft,{id:`a-${Date.now()}`,role:"assistant",content:Ue.reply||"抱歉，未能生成回复。",engine:Ue.engine,actionApplied:V,timestamp:new Date().toLocaleTimeString("zh-CN")}])}catch{H(Ue=>[...Ue,{id:`e-${Date.now()}`,role:"assistant",content:"AI 导师处理请求时发生异常，请重试。",timestamp:new Date().toLocaleTimeString("zh-CN")}])}finally{k(!1)}},Pe=async()=>{K(!0),ue(!0),he(null);try{const $=await hw({experimentId:s,state:ce,records:te,aiConfig:E});he($)}catch{he(null)}finally{ue(!1)}},Ie=He.useMemo(()=>{if(s==="pendulum"){const ft=a.map(Fe=>({x:Fe.length,y:Fe.tSquared})),et=Dl(ft.map(Fe=>Fe.x),ft.map(Fe=>Fe.y)),it=et&&et.slope>0?4*Math.PI*Math.PI/et.slope:null;return{title:"T² - L 最小二乘线性回归",xLabel:"摆长 L (m)",yLabel:"周期平方 T² (s²)",points:ft,summaryText:it?`拟合重力加速度 g = ${it.toFixed(4)} m/s²（理论值 ${t.gravity.toFixed(2)}，相对误差 ${(Math.abs(it-t.gravity)/t.gravity*100).toFixed(2)}%）`:"请采集至少 2 组不同摆长数据以拟合重力加速度 g"}}if(s==="michelson"){const ft=f.map(Fe=>({x:Fe.totalFringes,y:Fe.positionUm})),et=Dl(ft.map(Fe=>Fe.x),ft.map(Fe=>Fe.y)),it=et&&et.slope>0?2*et.slope*1e3:null;return{title:"动镜位移 d - 吞吐条纹数 N 线性回归",xLabel:"累计条纹数 N (条)",yLabel:"动镜位移 d (μm)",points:ft,summaryText:it?`拟合激光波长 λ = ${it.toFixed(2)} nm（真值 ${u.wavelengthNm.toFixed(1)} nm，相对误差 ${(Math.abs(it-u.wavelengthNm)/u.wavelengthNm*100).toFixed(2)}%）`:"请单向旋转手轮并采集至少 2 组位置数据以拟合波长 λ"}}const $=_.map(ft=>({x:Number((ft.workCurrentMa*ft.magneticFieldT).toFixed(4)),y:Math.abs(ft.hallVoltageMv)})),ge=Dl($.map(ft=>ft.x),$.map(ft=>ft.y)),Ue=ge&&ge.slope>0?ge.slope*5e-4:null,V=Ue?1/(Ue*1602e-22):null;return{title:"|U_H| - (I_S · B) 霍尔线性回归",xLabel:"I_S · B (mA·T)",yLabel:"|U_H| (mV)",points:$,summaryText:Ue&&V?`拟合 |R_H| = ${Ue.toExponential(3)} m³/C · 载流子浓度 n = ${V.toExponential(2)} m⁻³`:"请执行四组对称换向并采集多组数据拟合霍尔系数 R_H"}},[s,a,t.gravity,f,u.wavelengthNm,_]);return S.jsxs("div",{className:"lab-grid-bg flex min-h-screen flex-col bg-[#0b101b] text-slate-100",children:[S.jsxs("header",{className:"sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-950/90 px-4 py-2.5 backdrop-blur",children:[S.jsxs("div",{className:"flex items-center gap-2.5",children:[S.jsx("div",{className:"flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-400 text-slate-950 shadow-lg shadow-sky-500/20",children:S.jsx(nx,{className:"h-5 w-5"})}),S.jsxs("div",{children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("h1",{className:"text-sm font-extrabold tracking-tight text-white",children:"PhysLab AI"}),S.jsx("span",{className:"rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300 ring-1 ring-sky-500/30",children:"3D 大学物理虚拟仿真实验平台"})]}),S.jsx("p",{className:"text-[11px] text-slate-400",children:"高精度物理引擎 · 离线/云端双模 AI 导师 · 多人实时协作"})]})]}),S.jsx("nav",{className:"flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1",children:[{id:"pendulum",label:"力学 · 单摆测 g",icon:ax},{id:"michelson",label:"光学 · 迈克尔逊干涉仪",icon:Mx},{id:"hall",label:"电磁 · 霍尔效应",icon:hx}].map($=>{const ge=$.icon,Ue=s===$.id;return S.jsxs("button",{onClick:()=>e($.id),className:`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${Ue?"bg-sky-500 text-slate-950 shadow-sm":"text-slate-300 hover:bg-slate-800 hover:text-white"}`,children:[S.jsx(ge,{className:"h-3.5 w-3.5"}),$.label]},$.id)})}),S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsxs("button",{onClick:()=>O(!0),className:`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${U.connected?"border-emerald-500/50 bg-emerald-500/15 text-emerald-300":"border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-600"}`,children:[S.jsx(T0,{className:"h-3.5 w-3.5"}),U.connected?`协作中 (${U.members.length})`:"多人协作"]}),S.jsxs("button",{onClick:()=>P(!0),className:"flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-500/60 hover:text-sky-200",children:[S.jsx(yx,{className:"h-3.5 w-3.5"}),"AI 引擎 (",E.provider==="ollama"?"Ollama":E.provider==="cloud"?"Cloud":"Auto",")"]}),S.jsxs("button",{onClick:Pe,className:"flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-400 px-3 py-1.5 text-xs font-bold text-slate-950 shadow hover:brightness-110",children:[S.jsx(S0,{className:"h-3.5 w-3.5"}),"AI 评分与报告"]})]})]}),S.jsxs("main",{className:"mx-auto grid w-full max-w-[1680px] flex-1 grid-cols-1 gap-3 p-3 lg:grid-cols-12",children:[S.jsxs("div",{className:"flex flex-col gap-3 lg:col-span-8",children:[S.jsxs("div",{className:"h-[390px] w-full xl:h-[430px]",children:[s==="pendulum"&&S.jsx(KE,{state:t}),s==="michelson"&&S.jsx(JE,{state:u}),s==="hall"&&S.jsx(ew,{state:m})]}),S.jsxs("section",{className:"rounded-xl border border-slate-800 bg-slate-900/80 p-3.5",children:[s==="pendulum"&&S.jsxs("div",{className:"space-y-3",children:[S.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[S.jsx("div",{className:"text-xs font-bold text-sky-300",children:"单摆仪器控制台（支持大摆角非线性与阻尼仿真）"}),S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsxs("button",{onClick:()=>r($=>({...$,running:!$.running})),className:"flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700",children:[t.running?S.jsx(mx,{className:"h-3.5 w-3.5"}):S.jsx(gx,{className:"h-3.5 w-3.5"}),t.running?"暂停摆动":"释放单摆"]}),S.jsxs("button",{onClick:Q,className:"flex items-center gap-1 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400",children:[S.jsx(om,{className:"h-3.5 w-3.5"})," 光电门测 ",t.cyclesToMeasure," 周期并记录"]}),S.jsx("button",{onClick:()=>{r(_0),l([])},className:"rounded-lg border border-slate-700 p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white",title:"重置实验",children:S.jsx(Uu,{className:"h-3.5 w-3.5"})})]})]}),S.jsxs("div",{className:"grid grid-cols-2 gap-3 sm:grid-cols-5",children:[S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[11px]",children:[S.jsx("span",{className:"text-slate-400",children:"摆长 L"}),S.jsxs("span",{className:"font-mono text-sky-300",children:[t.length.toFixed(2)," m"]})]}),S.jsx("input",{type:"range",min:.3,max:2,step:.05,value:t.length,onChange:$=>r(ge=>({...ge,length:parseFloat($.target.value)})),className:"w-full"})]}),S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[11px]",children:[S.jsx("span",{className:"text-slate-400",children:"初始摆角 θ₀"}),S.jsxs("span",{className:`font-mono ${t.angleDeg>10?"text-rose-400":"text-sky-300"}`,children:[t.angleDeg.toFixed(1),"°"]})]}),S.jsx("input",{type:"range",min:1,max:40,step:.5,value:t.angleDeg,onChange:$=>r(ge=>({...ge,angleDeg:parseFloat($.target.value)})),className:"w-full"})]}),S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[11px]",children:[S.jsx("span",{className:"text-slate-400",children:"累计周期 N"}),S.jsxs("span",{className:"font-mono text-sky-300",children:[t.cyclesToMeasure," 次"]})]}),S.jsx("input",{type:"range",min:1,max:50,step:1,value:t.cyclesToMeasure,onChange:$=>r(ge=>({...ge,cyclesToMeasure:parseInt($.target.value,10)})),className:"w-full"})]}),S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[11px]",children:[S.jsx("span",{className:"text-slate-400",children:"空气阻尼 b"}),S.jsx("span",{className:"font-mono text-sky-300",children:t.damping.toFixed(3)})]}),S.jsx("input",{type:"range",min:0,max:.08,step:.005,value:t.damping,onChange:$=>r(ge=>({...ge,damping:parseFloat($.target.value)})),className:"w-full"})]}),S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[11px]",children:[S.jsx("span",{className:"text-slate-400",children:"重力场 g"}),S.jsx("span",{className:"font-mono text-amber-300",children:t.gravity.toFixed(2)})]}),S.jsxs("select",{value:t.gravity,onChange:$=>r(ge=>({...ge,gravity:parseFloat($.target.value)})),className:"w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-[11px] text-slate-200",children:[S.jsx("option",{value:9.8,children:"地球 (9.80 m/s²)"}),S.jsx("option",{value:1.62,children:"月球 (1.62 m/s²)"}),S.jsx("option",{value:3.71,children:"火星 (3.71 m/s²)"})]})]})]})]}),s==="michelson"&&S.jsxs("div",{className:"space-y-3",children:[S.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[S.jsx("div",{className:"text-xs font-bold text-sky-300",children:"迈克尔逊干涉仪测微手轮控制台"}),S.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[S.jsx("button",{onClick:()=>Ce(-10),className:"rounded-lg border border-rose-500/40 bg-rose-500/10 px-2.5 py-1.5 text-xs font-medium text-rose-200 hover:bg-rose-500/20",children:"← 反转 -10 条"}),S.jsx("button",{onClick:()=>Ce(1),className:"rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-100 hover:bg-slate-700",children:"微调 +1 条"}),S.jsx("button",{onClick:()=>Ce(10),className:"rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-100 hover:bg-slate-700",children:"正转 +10 条"}),S.jsx("button",{onClick:()=>Ce(50),className:"rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-sky-400",children:"正转 +50 条 (推荐)"}),S.jsxs("button",{onClick:J,className:"flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400",children:[S.jsx(om,{className:"h-3.5 w-3.5"})," 记录位置 d"]}),S.jsx("button",{onClick:()=>{d(x0),p([])},className:"rounded-lg border border-slate-700 p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white",children:S.jsx(Uu,{className:"h-3.5 w-3.5"})})]})]}),S.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-3",children:[S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[11px]",children:[S.jsx("span",{className:"text-slate-400",children:"激光波长 λ"}),S.jsxs("span",{className:"font-mono text-sky-300",children:[u.wavelengthNm.toFixed(1)," nm"]})]}),S.jsx("input",{type:"range",min:440,max:680,step:.2,value:u.wavelengthNm,onChange:$=>d(ge=>({...ge,wavelengthNm:parseFloat($.target.value)})),className:"w-full"})]}),S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[11px]",children:[S.jsx("span",{className:"text-slate-400",children:"动镜水平倾角 X"}),S.jsxs("span",{className:"font-mono text-sky-300",children:[(u.tiltX*1e3).toFixed(1)," mrad"]})]}),S.jsx("input",{type:"range",min:-.06,max:.06,step:.004,value:u.tiltX,onChange:$=>d(ge=>({...ge,tiltX:parseFloat($.target.value)})),className:"w-full"})]}),S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[11px]",children:[S.jsx("span",{className:"text-slate-400",children:"动镜俯仰倾角 Y"}),S.jsxs("span",{className:"font-mono text-sky-300",children:[(u.tiltY*1e3).toFixed(1)," mrad"]})]}),S.jsx("input",{type:"range",min:-.06,max:.06,step:.004,value:u.tiltY,onChange:$=>d(ge=>({...ge,tiltY:parseFloat($.target.value)})),className:"w-full"})]})]})]}),s==="hall"&&S.jsxs("div",{className:"space-y-3",children:[S.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[S.jsx("div",{className:"text-xs font-bold text-sky-300",children:"霍尔效应恒流源与对称换向控制台"}),S.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[S.jsxs("button",{onClick:()=>v($=>({...$,isReversed:!$.isReversed})),className:`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${m.isReversed?"border-amber-500/50 bg-amber-500/15 text-amber-300":"border-slate-700 bg-slate-800 text-slate-200"}`,children:["I_S 方向：",m.isReversed?"反向 (-)":"正向 (+)"]}),S.jsxs("button",{onClick:()=>v($=>({...$,imReversed:!$.imReversed})),className:`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${m.imReversed?"border-amber-500/50 bg-amber-500/15 text-amber-300":"border-slate-700 bg-slate-800 text-slate-200"}`,children:["B 方向：",m.imReversed?"反向 (-)":"正向 (+)"]}),S.jsx("button",{onClick:Me,className:"rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-slate-700",children:"单组直接记录"}),S.jsxs("button",{onClick:()=>fe(),className:"flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400",children:[S.jsx(xx,{className:"h-3.5 w-3.5"})," 四组对称换向采集 (推荐)"]}),S.jsx("button",{onClick:()=>{v(v0),y([])},className:"rounded-lg border border-slate-700 p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white",children:S.jsx(Uu,{className:"h-3.5 w-3.5"})})]})]}),S.jsxs("div",{className:"grid grid-cols-1 gap-3 sm:grid-cols-3",children:[S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[11px]",children:[S.jsx("span",{className:"text-slate-400",children:"半导体样品"}),S.jsx("span",{className:"text-emerald-300",children:Ko[m.sampleType].carrierType})]}),S.jsx("select",{value:m.sampleType,onChange:$=>v(ge=>({...ge,sampleType:$.target.value})),className:"w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-200",children:Object.entries(Ko).map(([$,ge])=>S.jsx("option",{value:$,children:ge.label},$))})]}),S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[11px]",children:[S.jsx("span",{className:"text-slate-400",children:"工作电流 I_S"}),S.jsxs("span",{className:"font-mono text-sky-300",children:[m.workCurrentMa.toFixed(1)," mA"]})]}),S.jsx("input",{type:"range",min:.5,max:10,step:.5,value:m.workCurrentMa,onChange:$=>v(ge=>({...ge,workCurrentMa:parseFloat($.target.value)})),className:"w-full"})]}),S.jsxs("div",{children:[S.jsxs("div",{className:"mb-1 flex justify-between text-[11px]",children:[S.jsx("span",{className:"text-slate-400",children:"励磁电流 I_M"}),S.jsxs("span",{className:"font-mono text-sky-300",children:[m.magnetCurrentA.toFixed(2)," A (",$o(m.magnetCurrentA)," T)"]})]}),S.jsx("input",{type:"range",min:.1,max:1.5,step:.05,value:m.magnetCurrentA,onChange:$=>v(ge=>({...ge,magnetCurrentA:parseFloat($.target.value)})),className:"w-full"})]})]}),m.lastFourWay&&S.jsxs("div",{className:"flex flex-wrap items-center gap-3 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] text-emerald-200",children:[S.jsx(E0,{className:"h-3.5 w-3.5 text-emerald-400"}),S.jsxs("span",{children:["U₁=",m.lastFourWay.u1,"mV"]}),S.jsxs("span",{children:["U₂=",m.lastFourWay.u2,"mV"]}),S.jsxs("span",{children:["U₃=",m.lastFourWay.u3,"mV"]}),S.jsxs("span",{children:["U₄=",m.lastFourWay.u4,"mV"]}),S.jsxs("span",{className:"font-bold text-white",children:["⇒ 纯霍尔电压 U_H = ",m.lastFourWay.uH," mV"]})]})]})]}),S.jsxs("div",{className:"grid grid-cols-1 gap-3 xl:grid-cols-2",children:[S.jsx(tw,{...Ie}),S.jsxs("div",{className:"flex flex-col rounded-xl border border-slate-800 bg-slate-900/70 p-3",children:[S.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[S.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-semibold text-slate-200",children:[S.jsx(sh,{className:"h-3.5 w-3.5 text-sky-400"}),"实验数据记录表（",te.length," 组）"]}),te.length>0&&S.jsx("button",{onClick:()=>{s==="pendulum"?l([]):s==="michelson"?p([]):y([])},className:"text-[11px] text-rose-400 hover:underline",children:"清空数据"})]}),S.jsx("div",{className:"max-h-52 flex-1 overflow-y-auto",children:te.length===0?S.jsx("div",{className:"flex h-36 items-center justify-center text-xs text-slate-500",children:"暂无实验数据，请调节仪器参数并点击绿色记录按钮"}):s==="pendulum"?S.jsxs("table",{className:"w-full text-left font-mono text-[11px]",children:[S.jsx("thead",{className:"border-b border-slate-800 text-slate-400",children:S.jsxs("tr",{children:[S.jsx("th",{className:"py-1",children:"#"}),S.jsx("th",{children:"L(m)"}),S.jsx("th",{children:"θ₀"}),S.jsx("th",{children:"T(s)"}),S.jsx("th",{children:"T²(s²)"}),S.jsx("th",{children:"g单组"}),S.jsx("th",{})]})}),S.jsx("tbody",{className:"divide-y divide-slate-800/60",children:a.map(($,ge)=>S.jsxs("tr",{className:"hover:bg-slate-800/40",children:[S.jsx("td",{className:"py-1 text-slate-500",children:ge+1}),S.jsx("td",{children:$.length.toFixed(2)}),S.jsxs("td",{className:$.angleDeg>10?"text-rose-400":"",children:[$.angleDeg,"°"]}),S.jsx("td",{children:$.period.toFixed(4)}),S.jsx("td",{className:"text-sky-300",children:$.tSquared.toFixed(4)}),S.jsx("td",{children:$.gSingle.toFixed(3)}),S.jsx("td",{children:S.jsx("button",{onClick:()=>l(Ue=>Ue.filter(V=>V.id!==$.id)),className:"text-slate-500 hover:text-rose-400",children:S.jsx(Fu,{className:"h-3 w-3"})})})]},$.id))})]}):s==="michelson"?S.jsxs("table",{className:"w-full text-left font-mono text-[11px]",children:[S.jsx("thead",{className:"border-b border-slate-800 text-slate-400",children:S.jsxs("tr",{children:[S.jsx("th",{className:"py-1",children:"#"}),S.jsx("th",{children:"总条纹 N"}),S.jsx("th",{children:"位置 d(μm)"}),S.jsx("th",{children:"ΔN"}),S.jsx("th",{children:"λ估算(nm)"}),S.jsx("th",{})]})}),S.jsx("tbody",{className:"divide-y divide-slate-800/60",children:f.map(($,ge)=>S.jsxs("tr",{className:"hover:bg-slate-800/40",children:[S.jsx("td",{className:"py-1 text-slate-500",children:ge+1}),S.jsx("td",{children:$.totalFringes}),S.jsx("td",{className:"text-sky-300",children:$.positionUm.toFixed(3)}),S.jsx("td",{children:$.deltaN}),S.jsx("td",{className:"text-emerald-300",children:$.lambdaEstNm??"基准点"}),S.jsx("td",{children:S.jsx("button",{onClick:()=>p(Ue=>Ue.filter(V=>V.id!==$.id)),className:"text-slate-500 hover:text-rose-400",children:S.jsx(Fu,{className:"h-3 w-3"})})})]},$.id))})]}):S.jsxs("table",{className:"w-full text-left font-mono text-[11px]",children:[S.jsx("thead",{className:"border-b border-slate-800 text-slate-400",children:S.jsxs("tr",{children:[S.jsx("th",{className:"py-1",children:"#"}),S.jsx("th",{children:"I_S(mA)"}),S.jsx("th",{children:"B(T)"}),S.jsx("th",{children:"U_H(mV)"}),S.jsx("th",{children:"换向"}),S.jsx("th",{})]})}),S.jsx("tbody",{className:"divide-y divide-slate-800/60",children:_.map(($,ge)=>S.jsxs("tr",{className:"hover:bg-slate-800/40",children:[S.jsx("td",{className:"py-1 text-slate-500",children:ge+1}),S.jsx("td",{children:$.workCurrentMa.toFixed(1)}),S.jsx("td",{children:$.magneticFieldT.toFixed(3)}),S.jsx("td",{className:"text-sky-300",children:$.hallVoltageMv.toFixed(3)}),S.jsx("td",{className:$.fourWayVerified?"text-emerald-400":"text-amber-400",children:$.fourWayVerified?"4组✓":"单组!"}),S.jsx("td",{children:S.jsx("button",{onClick:()=>y(Ue=>Ue.filter(V=>V.id!==$.id)),className:"text-slate-500 hover:text-rose-400",children:S.jsx(Fu,{className:"h-3 w-3"})})})]},$.id))})]})})]})]})]}),S.jsx("div",{className:"h-[680px] lg:col-span-4 lg:h-[calc(100vh-84px)] lg:sticky lg:top-[68px]",children:S.jsx(rw,{experimentId:s,alerts:M,tips:D,messages:b,sending:I,onSendMessage:we,onApplyQuickFix:_e})})]}),S.jsx(sw,{open:G,config:E,onChange:w,onClose:()=>P(!1)}),S.jsx(aw,{open:R,connected:U.connected,roomId:U.roomId,members:U.members,onJoin:U.joinRoom,onLeave:U.disconnect,onClose:()=>O(!1)}),S.jsx(ow,{open:ie,loading:le,experimentId:s,report:ae,records:te,onClose:()=>K(!1)})]})}Q_.createRoot(document.getElementById("root")).render(S.jsx(W_.StrictMode,{children:S.jsx(fw,{})}));
