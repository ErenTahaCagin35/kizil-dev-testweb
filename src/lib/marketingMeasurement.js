export const MARKETING_EVENTS = Object.freeze({
  contentCtaClick: 'content_cta_click',
  socialShareCopy: 'social_share_copy',
  documentDownload: 'document_download',
  contactFormStart: 'contact_form_start',
  demoBookingStart: 'demo_booking_start',
  cookiePreferenceSave: 'cookie_preference_save'
})
export function buildCampaignUrl(path, {source='website', medium='content', campaign='phase-8', content}={}) {
  const url = new URL(path, 'https://kizil.dev')
  url.searchParams.set('utm_source', source)
  url.searchParams.set('utm_medium', medium)
  url.searchParams.set('utm_campaign', campaign)
  if (content) url.searchParams.set('utm_content', content)
  return url.pathname + url.search
}
export function createMarketingEvent(name, properties={}) {
  if (!Object.values(MARKETING_EVENTS).includes(name)) throw new Error('Unsupported marketing event')
  return Object.freeze({event:name,properties:Object.freeze({...properties}),occurredAt:new Date().toISOString(),measurementMode:'local-demo-no-provider'})
}
export function emitMarketingEvent(name, properties={}) {
  const event=createMarketingEvent(name,properties)
  if(typeof window!=='undefined'&&typeof window.dispatchEvent==='function'&&typeof CustomEvent!=='undefined') window.dispatchEvent(new CustomEvent('kizil:marketing-event',{detail:event}))
  return event
}
