export function safeReturnPath(value: string | null | undefined, fallback = '/account') {
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.includes('\\') || /[\u0000-\u001f\u007f]/.test(value)) return fallback
  try {
    const pathname=value.split(/[?#]/,1)[0]
    const decoded=decodeURIComponent(pathname)
    if(decoded.startsWith('//')||decoded.includes('\\')||/[\u0000-\u001f\u007f]/.test(decoded))return fallback
    const url=new URL(value,'https://local.invalid')
    if(url.origin!=='https://local.invalid'||url.pathname.startsWith('//')||decodeURIComponent(url.pathname).startsWith('//'))return fallback
  }catch{return fallback}
  return value
}
