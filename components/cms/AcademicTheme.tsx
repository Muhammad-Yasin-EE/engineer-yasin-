'use client'
import {useEffect,useState,type ReactNode} from 'react'
import styles from './AcademicTheme.module.css'
const KEY='ey-academic-theme-v1'
export default function AcademicTheme({children}:{children:ReactNode}){
 const [dark,setDark]=useState(false)
 useEffect(()=>{try{setDark(localStorage.getItem(KEY)==='dark')}catch{}},[])
 function toggle(){const next=!dark;setDark(next);try{localStorage.setItem(KEY,next?'dark':'light')}catch{}}
 return <div className={styles.scope} data-mode={dark?'dark':'light'}><div className="mb-4 flex justify-end"><button type="button" aria-pressed={dark} onClick={toggle} className={styles.switcher}>{dark?'Light mode':'Dark mode'}</button></div>{children}</div>
}
