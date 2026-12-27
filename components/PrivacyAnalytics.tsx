'use client'
import LearningAnalytics from './cms/LearningAnalytics'
import {useAnalyticsPreference} from './cms/useAnalyticsPreference'
// Send only the existing aggregate academic counters, with explicit browser consent.
// No URL, account identifiers, third-party analytics scripts or recruitment metrics.
export default function PrivacyAnalytics(){
 const {allowed}=useAnalyticsPreference()
 return allowed?<LearningAnalytics/>:null
}
