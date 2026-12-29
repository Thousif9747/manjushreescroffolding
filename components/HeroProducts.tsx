'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {products} from '@/data/site';
export function HeroProducts(){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false);
 useEffect(()=>{if(paused||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=setInterval(()=>setIndex(i=>(i+1)%products.length),3500);return()=>clearInterval(timer)},[paused]);
 return <div className="hero-products" aria-label="Equipment slideshow" aria-roledescription="carousel" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)}>
 <div className="hero-product-window"><div className="hero-product-track" style={{transform:`translateX(-${index*100}%)`}}>{products.map((p,i)=><Link className="hero-product-slide" href={`/products/${p.slug}`} key={p.slug} tabIndex={index===i?0:-1} aria-hidden={index!==i}><div className="hero-product-image" style={{backgroundPosition:`${i%3*50}% ${i<3?0:100}%`}}/><div className="hero-product-caption"><small>HIRE &amp; RENTAL</small><h2>{p.name}</h2><span>Explore equipment →</span></div></Link>)}</div></div>
 <div className="hero-product-controls">{products.map((p,i)=><button key={p.slug} aria-label={`Show ${p.name}`} aria-pressed={index===i} className={index===i?'active':''} onClick={()=>setIndex(i)}/>)}<button className="hero-pause" onClick={()=>setPaused(!paused)} aria-label={paused?'Play slideshow':'Pause slideshow'}>{paused?'▶':'Ⅱ'}</button></div>
 </div>
}
