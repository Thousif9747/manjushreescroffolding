import type {Metadata} from 'next';
import './globals.css';
import {OpeningLogo} from '@/components/OpeningLogo';
import {Header,Footer} from '@/components/Site';
import {RevealOnScroll} from '@/components/RevealOnScroll';
import {address,baseUrl,displayPhone,locations} from '@/data/site';
export const metadata:Metadata={title:{default:'Scaffolding Hire in Bengaluru | Manjushree Scaffolding',template:'%s | Manjushree Scaffolding'},description:'Scaffolding and aluminium ladder rental enquiries in Bengaluru, Karnataka and selected Tamil Nadu locations. Call +91 9663052863.',metadataBase:new URL(baseUrl),icons:{icon:'/company-logo.png',apple:'/company-logo.png'},openGraph:{type:'website',siteName:'Manjushree Scaffolding',title:'Manjushree Scaffolding',description:'Scaffolding and aluminium ladder rental enquiries from Chandapura, Bengaluru.'},robots:{index:true,follow:true},alternates:{canonical:'/'}};
export default function RootLayout({children}:{children:React.ReactNode}){const schema={ '@context':'https://schema.org','@graph':[{'@type':'LocalBusiness',name:'Manjushree Scaffolding',telephone:displayPhone,address:{'@type':'PostalAddress',streetAddress:address,addressLocality:'Chandapura',addressRegion:'Karnataka',addressCountry:'IN'},areaServed:locations.map(l=>({'@type':'Place',name:l[1]}))},{'@type':'WebSite',name:'Manjushree Scaffolding',url:baseUrl}]};return <html lang="en"><body><OpeningLogo/><Header/><RevealOnScroll/><main>{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/></body></html>}
