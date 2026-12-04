import { useEffect, useState } from 'react'
import heroVideo from '../assets/hero-video.mp4'
import heroVideoMobile from '../assets/hero-video-mobile.mp4'
const mobileQuery='(max-width: 47.99rem)'
const reducedQuery='(prefers-reduced-motion: reduce)'
export function useVideoMode(){
 const [mode,setMode]=useState(null)
 useEffect(()=>{
  const mobile=window.matchMedia(mobileQuery),reduced=window.matchMedia(reducedQuery)
  const update=()=>setMode(reduced.matches?null:mobile.matches?'mobile':'desktop')
  update();mobile.addEventListener('change',update);reduced.addEventListener('change',update)
  return ()=>{mobile.removeEventListener('change',update);reduced.removeEventListener('change',update)}
 },[])
 return mode
}
function MovingBackground({mode}){
 const [playing,setPlaying]=useState(false)
 return <video className={playing?'is-playing':''} autoPlay muted playsInline loop preload="metadata"
  poster={mode==='mobile'?'/hero-poster-mobile.webp':'/hero-poster.webp'} src={mode==='mobile'?heroVideoMobile:heroVideo}
  onPlaying={()=>setPlaying(true)} onError={()=>setPlaying(false)}/>
}
export function VideoBackground({mode,stopped}){
 return <div className="video-stage" aria-hidden="true">
  <div className="video-wrap">
   <picture className="video-poster"><source media={mobileQuery} srcSet="/hero-poster-mobile.webp"/><img src="/hero-poster.webp" alt="" fetchPriority="high"/></picture>
   {mode&&!stopped&&<MovingBackground key={mode} mode={mode}/>}
  </div>
  <div className="video-wash"/>
 </div>
}
