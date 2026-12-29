'use client';
import {useEffect,useState} from 'react';
export function OpeningLogo(){const [visible,setVisible]=useState(true);useEffect(()=>{const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const timer=setTimeout(()=>setVisible(false),reduced?300:2100);return()=>clearTimeout(timer)},[]);if(!visible)return null;return <div className="opening-logo" aria-label="Manjushree Scaffolding"><img src="/company-logo.png" alt="Manjushree Scaffolding — Hire and Rental Services"/><span className="opening-logo-line"/></div>}
