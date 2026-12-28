import Image from 'next/image'

const known=new Set(['classroom','engineering','library','math','programming','science'])
const sizes='(max-width: 639px) calc(100vw - 76px), (max-width: 1023px) calc((100vw - 128px) / 2), 360px'

// Only bundled academic illustrations have prebuilt copies. User-specified
// custom images keep their previous lazy-loading behavior.
export default function AcademicCardImage({src,className}:{src:string;className:string}){
 const name=/^\/images\/academic\/([a-z]+)\.webp$/.exec(src)?.[1]
 if(name&&known.has(name)){
  const path='/images/academic/cards-v1/'+name
  return <img src={path+'-480.webp'} srcSet={path+'-320.webp 320w, '+path+'-480.webp 480w, '+path+'-768.webp 768w'} sizes={sizes} width={800} height={450} loading="lazy" decoding="async" alt="" className={className}/>
 }
 if(src.startsWith('/images/academic/'))return <Image src={src} alt="" width={800} height={450} sizes={sizes} className={className}/>
 return <img src={src} alt="" width={800} height={450} loading="lazy" decoding="async" className={className}/>
}
