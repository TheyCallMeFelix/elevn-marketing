import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Landing from './landing'
import './styles.css'
const channels={tiktok:'TikTok',instagram:'Instagram',facebook:'Facebook',google:'Google',linkedin:'LinkedIn',youtube:'YouTube'} as const
type Channel=keyof typeof channels
type Props={params:Promise<{channel:string}>;searchParams:Promise<Record<string,string|string[]|undefined>>}
function label(v:unknown){return typeof v==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(v)?v:'unspecified'}
export const metadata:Metadata={title:'Get started | Elevn',description:'Invoices, estimates, customers and forms. No merchant account required.',robots:{index:false,follow:false}}
export default async function Page({params,searchParams}:Props){
 const {channel}=await params
 if(!Object.hasOwn(channels,channel))notFound()
 const q=await searchParams
 return <Landing channel={channel as Channel} campaign={label(q.utm_campaign)} creative={label(q.utm_content)}/>
}
