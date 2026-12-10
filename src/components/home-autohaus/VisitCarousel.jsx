import {localizable,useSiteCopy} from "../../i18n/react";
import {useEffect,useMemo,useState} from 'react';
import CircularCarousel from './carousel/CircularCarousel';
import './VisitCarousel.css';

function VisitCarousel({items}){
 const {spanish,t}=useSiteCopy();
 const photos=useMemo(()=>spanish?items.map(photo=>({...photo,title:photo.title&&t(photo.title),alt:t(photo.alt)})):items,[items,spanish,t]);
 const [paused,setPaused]=useState(false),[small,setSmall]=useState(false),[reduced,setReduced]=useState(false);
 useEffect(()=>{
  const size=matchMedia('(max-width:809px)'),motion=matchMedia('(prefers-reduced-motion:reduce)');
  const update=()=>{setSmall(size.matches);setReduced(motion.matches);};update();
  size.addEventListener('change',update);motion.addEventListener('change',update);
  return()=>{size.removeEventListener('change',update);motion.removeEventListener('change',update);};
 },[]);
 return <div className="keeyak-visits-carousel">
  <div className="keeyak-visits-scene">
   <CircularCarousel id="home-visits-carousel" items={photos} preset="cylinder" intro="none" cardWidth={small?310:360} aspectRatio={4/3} gap={32} curve={0.25} segments={4} tilt={-7} perspective={2200} fitMode="focus" autoplay={paused||reduced?'off':'drift'} speed={5} momentum={0.25} parallax={0.06} stretch={0} depthFade={small?0.88:0.65} fadeColor="#ffffff" innerShade={0.9} cornerRadius={20} pauseOnHover draggable snap captions={false} spanish={spanish} onItemClick={()=>setPaused(value=>!value)} ariaLabel={paused
    ? t('Visits and time together; {count} photographs. Drag or use arrow keys to browse. Click or press Space to resume.', {count:items.length})
    : t('Visits and time together; {count} photographs. Drag or use arrow keys to browse. Click or press Space to pause.', {count:items.length})}/>
  </div>
 </div>;
}

export default localizable(VisitCarousel);
