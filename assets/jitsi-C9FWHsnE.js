import{K as o}from"./index-CdiIkBCR.js";/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=o("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]),c="meet.jit.si";function r(n=void 0){return(n??"").trim().replace(/^https?:\/\//,"").replace(/\/+$/,"")||c}function f(n,t,a={}){const i=n.replace(/[^A-Za-z0-9_-]/g,""),e=[];t&&e.push(`userInfo.displayName=${encodeURIComponent(JSON.stringify(t))}`),a.skipPrejoin&&e.push("config.prejoinPageEnabled=false");const s=e.length?`#${e.join("&")}`:"";return`https://${a.domain??r()}/${i}${s}`}export{d as S,f as j};
