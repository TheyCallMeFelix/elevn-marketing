import './styles.css';
import Content from './content';
import { pageMetadata } from './seo-metadata';
export const metadata = pageMetadata({title: "Small Business Management Software & Integrated Payments | Elevn", description: "Elevn Business OS connects invoicing, estimates, recurring billing, customer management, digital forms and integrated payments for small service businesses.", canonical: '/'});
import StructuredData from '../components/structured-data';
import { marketingOrigin } from './seo-policy';
const organization = marketingOrigin + '/#organization';
const website = marketingOrigin + '/#website';
const software = marketingOrigin + '/#business-os';
export default function Page(){return <>
  <StructuredData data={{'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':organization,name:'Elevn',legalName:'ElevenStack LLC',url:marketingOrigin,description:'The company behind Elevn Business OS.',email:'hello@elevnos.com',contactPoint:{'@type':'ContactPoint',contactType:'customer support',email:'support@elevnos.com'}},
    {'@type':'WebSite','@id':website,name:'Elevn',url:marketingOrigin,publisher:{'@id':organization},inLanguage:'en-US'},
    {'@type':'SoftwareApplication','@id':software,name:'Elevn Business OS',url:marketingOrigin,applicationCategory:'BusinessApplication',operatingSystem:'Web browser',description:'Business management software for small and service-based businesses with invoices, estimates, recurring billing, customer management, digital forms and optional integrated payments.',publisher:{'@id':organization},featureList:['Invoicing and estimates','Recurring invoices','Customer management','Digital forms','Integrated payment collection with eligible activation'],softwareHelp:{'@type':'CreativeWork',url:marketingOrigin+'/resources'}},
    {'@type':'WebPage','@id':marketingOrigin+'/#webpage',url:marketingOrigin,name:'Elevn Business OS',isPartOf:{'@id':website},mainEntity:{'@id':software}}
  ]}}/><Content/>
</>;}
