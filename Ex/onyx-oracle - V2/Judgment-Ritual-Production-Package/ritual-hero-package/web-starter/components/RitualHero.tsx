'use client';
import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const phases = [
  ['REVERENCE', 0.00, 0.14], ['ACCEPTANCE', 0.14, 0.34],
  ['JUDGMENT', 0.34, 0.55], ['BLESSING', 0.55, 0.72],
  ['REVELATION', 0.72, 0.92], ['SILENCE', 0.92, 1.00]
] as const;

export default function RitualHero(){
  const section=useRef<HTMLElement>(null); const video=useRef<HTMLVideoElement>(null);
  const [phase,setPhase]=useState('REVERENCE'); const [progress,setProgress]=useState(0);
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis=new Lenis({lerp:0.1,smoothWheel:true});
    let raf=0; const tick=(t:number)=>{lenis.raf(t);raf=requestAnimationFrame(tick)}; raf=requestAnimationFrame(tick);
    lenis.on('scroll',ScrollTrigger.update);
    const v=video.current; const el=section.current; if(!v||!el)return;
    const duration=27;
    const trigger=ScrollTrigger.create({
      trigger:el,start:'top top',end:'bottom bottom',scrub:0.35,
      onUpdate:self=>{
        const p=Math.max(0,Math.min(1,self.progress)); setProgress(p);
        const found=phases.find(([,a,b])=>p>=a&&p<=b); if(found)setPhase(found[0]);
        if(Number.isFinite(v.duration)) v.currentTime=Math.min(v.duration-.04,p*Math.min(duration,v.duration));
      }
    });
    return()=>{cancelAnimationFrame(raf);trigger.kill();lenis.destroy()};
  },[]);
  return <section ref={section} className="ritual">
    <div className="ritual__stage">
      <video ref={video} className="ritual__media" muted playsInline preload="metadata" poster="/assets/hero-poster.jpeg" aria-hidden="true">
        <source src="/assets/ritual-desktop.webm" type="video/webm" />
        <source src="/assets/ritual-desktop.mp4" type="video/mp4" />
      </video>
      <div className="ritual__shade" />
      <div className="ritual__copy"><p>THE JUDGMENT RITUAL</p><h1>Presence<br/>before words.</h1></div>
      <div className="ritual__status" aria-hidden="true"><span>{phase}</span><i style={{transform:`scaleX(${progress})`}} /></div>
    </div>
  </section>;
}
