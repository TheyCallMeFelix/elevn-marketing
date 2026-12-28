import './styles.css';
import Content from './content';
import { pageMetadata } from '../seo-metadata';
export const metadata = pageMetadata({title: "Elevn Business OS Demo | Explore Invoicing & Payments", description: "Explore Elevn Business OS in a live demo workspace or try an illustrative customer-to-payment walkthrough before choosing a plan.", canonical: '/demo'});
export default function Page(){return <Content/>;}
