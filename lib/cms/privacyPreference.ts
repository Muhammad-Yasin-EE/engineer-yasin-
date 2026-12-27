export const ANALYTICS_KEY='ey-academic-analytics-v1'
export const ANALYTICS_CHANGE='ey-analytics-preference-change'
// Analytics starts disabled; a global browser privacy signal overrides consent.
export function analyticsAllowed(value:string|null,doNotTrack?:string|null,globalPrivacyControl?:boolean){
 return value==='allow'&&doNotTrack!=='1'&&globalPrivacyControl!==true
}
