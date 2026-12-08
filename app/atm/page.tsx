import type { Metadata } from 'next';
import Link from 'next/link';

const order = 'https://app.elevnos.com/payments/atm';
const contact = 'mailto:leads@elevenstack.cc?subject=Elevn%20ATM%20inquiry';
const primary = 'inline-flex items-center justify-center rounded-lg bg-signal px-6 py-4 text-sm font-bold text-obsidian no-underline hover:bg-[#ff9674]';
const secondary = 'inline-flex items-center justify-center rounded-lg border border-line px-6 py-4 text-sm font-semibold text-white no-underline hover:bg-charcoal';
const eyebrow = 'text-xs font-bold uppercase tracking-[0.18em] text-signal';

export const metadata: Metadata = {
  title: 'ATMs & ATM Processing | Elevn',
  description: 'Own your ATM with 24/7 merchant app access, transaction visibility and remaining cash information. Explore Genmega equipment and ATM processing through Elevn.',
  alternates: { canonical: '/atm' },
  openGraph: { title: 'Your location. Your ATM. | Elevn', description: 'Your ATM. Your numbers. Get 24/7 merchant app access from the start, with transaction and remaining cash visibility.', url: '/atm', siteName: 'Elevn', type: 'website', images: [{url:'/og-elevn-hq.png',width:1200,height:630}] },
  twitter: { card:'summary_large_image', title:'Your location. Your ATM. | Elevn', description:'ATM equipment and processing with 24/7 merchant access and transparency from day one.', images:['/og-elevn-hq.png'] },
};

const models = [
  {name:'Genmega G2500',variant:'Single cassette',price:'$2,649.00',tag:'Most popular',kind:'single',copy:'A reliable indoor ATM for locations looking to offer convenient cash access.'},
  {name:'Genmega G2500',variant:'Dual cassette',price:'$2,999.00',tag:'Higher capacity',kind:'dual',copy:'A higher-capacity configuration for busier locations that need more cash capacity.'},
  {name:'Genmega Onyx',variant:'Single cassette · 1,000 notes',price:'$2,799.00',tag:'Premium',kind:'onyx-single',copy:'A premium indoor ATM with a 1,000-note cassette.'},
  {name:'Genmega Onyx',variant:'Dual cassette · 2,000 notes',price:'$3,199.00',tag:'Premium · higher capacity',kind:'onyx-dual',copy:'A premium indoor ATM with two 1,000-note cassettes.'},
  {name:'Genmega Onyx',variant:'Through-the-wall',price:'$5,603.00',tag:'Built-in configuration',kind:'wall',copy:'A through-the-wall model suited to high-traffic locations with appropriate installation space.'},
] as const;

function Machine({kind='single'}:{kind?:'single'|'dual'|'onyx-single'|'onyx-dual'|'wall'}) {
  const wall = kind==='wall';
  return <svg viewBox="0 0 260 320" className="block h-full w-full" aria-hidden="true" fill="none">
    <ellipse cx="133" cy="298" rx="86" ry="10" fill="#08090b" opacity=".7"/>
    {wall?<rect x="22" y="46" width="216" height="238" rx="12" fill="#25272c" stroke="#565860"/>:null}
    <path d={wall?'M48 66h164v193H48z':'M65 30h130l15 17v245H50V47z'} fill="#292b30" stroke="#62636a" strokeWidth="1.4"/>
    <rect x="61" y={wall?78:43} width="138" height="160" rx="7" fill="#151619" stroke="#42444a"/>
    <rect x="76" y={wall?92:57} width="108" height="20" rx="3" fill="#ff7849"/>
    <text x="130" y={wall?106:71} textAnchor="middle" fill="#101113" fontFamily="Arial,sans-serif" fontWeight="bold" fontSize="12" letterSpacing="4">ATM</text>
    <rect x="78" y={wall?120:85} width="104" height="65" rx="4" fill="#0c0e11" stroke="#45464d"/>
    <text x="130" y={wall?146:111} textAnchor="middle" fill="#f5f4f0" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="bold">Cash access</text>
    <rect x="101" y={wall?155:120} width="58" height="12" rx="3" fill="#ff7849"/>
    <rect x="79" y={wall?194:159} width="62" height="24" rx="3" fill="#393b41"/>
    {Array.from({length:9},(_,i)=><rect key={i} x={85+(i%3)*17} y={(wall?197:162)+Math.floor(i/3)*6} width="12" height="4" rx="1" fill="#97989c"/>)}
    <rect x="153" y={wall?198:163} width="28" height="9" rx="2" fill="#08090a" stroke="#ff7849"/>
    <rect x="79" y={wall?229:216} width="102" height="13" rx="3" fill="#0a0b0d" stroke="#62636a"/>
    {!wall&&<><rect x="63" y="244" width="134" height="37" rx="4" fill="#232429" stroke="#38393f"/>{(kind==='dual'||kind==='onyx-dual')&&<path d="M64 262h132" stroke="#4f5057"/>}<circle cx="183" cy="252" r="3" fill="#85868c"/></>}
  </svg>;
}

const faq = [
  ['When do I get access to my ATM information?', 'Merchant app access is set up during onboarding, before your first ATM transaction. You can check transaction activity and reported remaining cash around the clock; data freshness depends on connectivity and processing updates.'],
  ['What is included with the purchase?', 'The equipment price includes shipping, programming for a plug-and-play setup and a two-year parts-and-labor warranty. Review the applicable warranty and processing terms when ordering.'],
  ['Can I earn revenue from ATM withdrawals?', 'Eligible withdrawals can generate surcharge commissions. Your commission is calculated after applicable network, interchange, processor and other costs and Elevn’s retained processing margin, as defined in the processing agreement. Actual earnings vary by usage and costs.'],
  ['When are commissions paid?', 'The current processing agreement provides for monthly ACH commission payments on or before the 15th of the following month, subject to adjustments and offsets described in that agreement.'],
  ['Do I need internet access?', 'Yes. The ATM requires a dedicated Ethernet connection or approved wireless internet access, plus continuous 110-volt power. Optional cellular hardware and service are available at checkout.'],
  ['Who loads the cash?', 'The ATM customer is responsible for cash loading, balancing, equipment uptime, accurate banking details and applicable compliance requirements. Contact us to discuss the right setup for your location.'],
  ['How do I order?', 'Choose a model in the existing online order flow, select any wireless option, provide your business and shipping details, complete the electronic processing agreement and proceed to ACH bank-payment checkout.'],
];

export default function AtmPage(){return <main className="mx-auto w-[calc(100%_-_36px)] max-w-[1240px] sm:w-[calc(100%_-_64px)]">
  <section className="grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14" aria-labelledby="atm-title">
    <div><div className={eyebrow}>Elevn / ATM solutions</div><h1 id="atm-title" className="mb-6 mt-5 text-[clamp(3rem,6.5vw,6.5rem)] font-bold leading-[0.99] tracking-[-0.075em]">Your location.<br/><span className="text-signal">Your ATM.</span></h1>
      <p className="max-w-xl text-lg leading-relaxed text-muted sm:text-xl">Give customers convenient access to cash while staying in control of your ATM. Get 24/7 access to your machine’s information through a merchant app, from transaction activity to remaining cash, with access set up before your first transaction.</p>
      <div className="mt-8 flex flex-wrap gap-3"><a href={order} className={primary}>Order your ATM <span aria-hidden="true" className="ml-3">↗</span></a><a href="#merchant-access" className={secondary}>Explore merchant access</a></div>
      <p className="mt-5 text-sm text-muted">Equipment starts at <strong className="text-white">$2,649</strong> · Shipping and programming included.</p>
    </div>
    <figure className="relative m-0 overflow-hidden rounded-[32px] border border-line bg-[#17181c] px-6 pb-6 pt-10 sm:px-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_65%_65%,#ff784925,transparent_66%)]" aria-hidden="true"/>
      <div className="relative flex justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-muted"><span>Elevn / Cash access</span><span>Equipment</span></div>
      <div className="relative mx-auto h-[320px] max-w-[380px] sm:h-[420px]"><Machine/></div>
      <div className="relative flex flex-wrap justify-between gap-3 border-t border-line pt-5"><div><span className="block text-xs text-muted">ATM solutions</span><strong className="text-lg">Designed for your location.</strong></div><span className="self-end text-xs text-muted">Illustrative equipment graphic</span></div>
    </figure>
  </section>
  <section className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3" aria-label="Included with equipment">
    {['Shipping & programming included','Two-year parts & labor warranty','Optional cellular connectivity'].map((item,i)=><div key={item} className="bg-charcoal p-6"><span className="text-xs font-bold text-signal">0{i+1}</span><p className="mb-0 mt-3 font-semibold">{item}</p></div>)}
  </section>

  <section id="merchant-access" className="scroll-mt-6 mt-10 grid items-center gap-10 overflow-hidden rounded-[28px] border border-line bg-charcoal p-7 sm:p-12 lg:grid-cols-[1fr_0.85fr]" aria-labelledby="access-title">
    <div><div className={eyebrow}>The Elevn difference / Merchant access</div><h2 id="access-title" className="mb-4 mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Your ATM.<br/>Your numbers.<br/><span className="text-signal">No blind spots.</span></h2>
      <p className="max-w-xl text-lg leading-relaxed text-muted">You own the machine. You should never have to ask someone else what is happening inside it. With Elevn, merchant app access is set up before your first transaction, so you can stay informed from day one.</p>
      <div className="mt-7 grid gap-5">
        {[
          ['24/7 access','Check your ATM information from your phone, on your schedule.'],
          ['Transaction visibility','Review your ATM transaction activity without waiting for someone to send you a report.'],
          ['Remaining cash','See the machine’s reported remaining cash balance and plan when to replenish it.'],
          ['Transparency from day one','Get access before your first withdrawal, not after your first statement.'],
        ].map(([title,description])=><div key={title} className="flex items-start gap-4"><span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-signal text-sm font-bold text-signal" aria-hidden="true">✓</span><div><h3 className="m-0 text-base font-semibold">{title}</h3><p className="mb-0 mt-1 text-sm leading-relaxed text-muted">{description}</p></div></div>)}
      </div>
      <p className="mb-0 mt-6 text-xs leading-relaxed text-muted">App access is arranged during ATM onboarding. Reported cash and transaction information depend on machine connectivity and processing data updates.</p>
    </div>
    <figure className="relative m-0 flex flex-col items-center justify-center rounded-2xl border border-line bg-obsidian px-4 py-8 sm:px-8">
      <div className="w-full max-w-[280px] rounded-[36px] border border-[#575860] bg-[#090a0b] p-[7px] shadow-[0_24px_64px_#0008]">
        <div className="rounded-[29px] bg-[#17181c] px-4 pb-5 pt-3"><div className="mx-auto mb-5 h-5 w-20 rounded-full bg-black" aria-hidden="true"/>
          <div className="flex items-center justify-between gap-2"><span className="text-sm font-bold">ATM overview</span><span className="rounded-full bg-charcoal px-2 py-1 text-[10px] text-signal">Merchant view</span></div>
          <div className="mt-5 rounded-xl border border-line bg-obsidian p-4"><span className="block text-xs text-muted">Remaining cash</span><strong className="mt-2 block text-3xl tracking-tight tabular-nums">$2,480.00</strong><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-charcoal"><div className="h-full w-[62%] rounded-full bg-signal"/></div></div>
          <div className="mt-3 rounded-xl border border-line bg-obsidian p-4"><span className="block text-xs text-muted">Withdrawals today</span><strong className="mt-1 block text-2xl tabular-nums">18</strong></div>
          <div className="mt-5 text-xs font-semibold">Recent transactions</div>
          {['$80.00','$40.00','$100.00'].map((amount,i)=><div key={amount} className="mt-2 flex justify-between gap-2 border-t border-line py-2 text-xs"><span className="text-muted">Withdrawal {i+1}</span><span className="font-semibold tabular-nums">{amount}</span></div>)}
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-[#56575c]" aria-hidden="true"/>
        </div>
      </div>
      <figcaption className="mt-5 text-center text-xs leading-relaxed text-muted">Illustrative merchant app view · sample data, not an actual app screenshot</figcaption>
    </figure>
  </section>
  <section id="models" className="scroll-mt-6 py-16 sm:py-24">
    <div className={eyebrow}>Choose your equipment</div><h2 className="mb-3 mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">The right ATM for your business.</h2><p className="mb-8 max-w-2xl leading-relaxed text-muted">Five configurations, from reliable G2500 indoor machines to premium Onyx and through-the-wall equipment.</p>
    <div className="grid gap-4 lg:grid-cols-3">{models.map(m=><article key={m.kind} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-charcoal"><div className="relative h-64 bg-[#16171a] p-4"><Machine kind={m.kind}/><span className="absolute left-4 top-4 rounded-full border border-line bg-obsidian px-3 py-1 text-xs font-medium text-signal">{m.tag}</span></div><div className="flex flex-1 flex-col p-6"><h3 className="m-0 text-2xl font-semibold tracking-tight">{m.name}</h3><span className="mt-1 text-sm text-muted">{m.variant}</span><p className="min-h-[3rem] text-sm leading-relaxed text-muted">{m.copy}</p><div className="mt-auto border-t border-line pt-5"><strong className="block text-3xl tracking-tight">{m.price}</strong><span className="mt-1 block text-xs text-muted">Pay by ACH · shipping & programming included</span><a href={order} className={primary+' mt-5 w-full'}>Choose at checkout ↗</a></div></div></article>)}</div>
    <p className="mt-4 text-xs leading-relaxed text-muted">Illustrations are not manufacturer product photographs. Equipment prices reflect the current order-page listings; confirm final pricing and availability at checkout.</p>
  </section>
  <section className="grid gap-8 rounded-[28px] border border-line bg-charcoal p-7 sm:p-12 lg:grid-cols-2"><div><div className={eyebrow}>More than cash access</div><h2 className="mb-4 mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Make your location work harder.</h2><p className="leading-relaxed text-muted">An ATM can add convenience for customers while creating surcharge commission opportunities on eligible withdrawals. Actual commissions depend on transaction volume, surcharge amounts and the applicable processing agreement.</p><a href={contact} className="mt-4 inline-block font-semibold text-signal no-underline hover:underline">Discuss ATM processing →</a></div><div className="rounded-2xl border border-line bg-obsidian p-6"><h3 className="mt-0 text-xl">How the economics work</h3>{[['01','Customer makes an eligible withdrawal'],['02','Applicable costs and retained margin are deducted'],['03','Eligible commissions are paid monthly via ACH']].map(([n,t])=><div key={n} className="flex items-center gap-4 border-t border-line py-4"><span className="text-xs font-bold text-signal">{n}</span><span className="text-sm">{t}</span></div>)}<p className="mb-0 text-xs leading-relaxed text-muted">No guaranteed income or transaction volume. Cash funding and operating expenses remain the owner’s responsibility.</p></div></section>
  <section className="grid gap-10 py-16 sm:py-24 lg:grid-cols-2"><div><div className={eyebrow}>Built for real businesses</div><h2 className="mb-5 mt-4 text-4xl font-semibold tracking-tight">Cash where customers need it.</h2><div className="grid gap-3 sm:grid-cols-2">{['Bars & nightlife','Convenience stores','Retail & hospitality','Entertainment & event venues'].map(t=><div key={t} className="rounded-xl border border-line p-4 text-sm font-medium">{t}</div>)}</div><p className="text-sm leading-relaxed text-muted">Placement should consider customer demand, access, security, power, connectivity and applicable requirements.</p></div><div className="rounded-2xl border border-line bg-charcoal p-6 sm:p-8"><div className={eyebrow}>Optional connectivity</div><h2 className="mb-2 mt-4 text-3xl font-semibold tracking-tight">Go wireless.</h2><p className="leading-relaxed text-muted">Add an optional cellular connectivity box during checkout instead of using a dedicated Ethernet connection.</p><div className="grid grid-cols-2 gap-4 border-t border-line pt-5"><div><span className="block text-xs text-muted">Wireless box · one-time purchase</span><strong className="mt-1 block text-2xl">$169.00</strong></div><div><span className="block text-xs text-muted">Cellular service · monthly</span><strong className="mt-1 block text-2xl">$13.20<span className="text-sm text-muted">/mo</span></strong></div></div><p className="mb-0 mt-5 text-xs leading-relaxed text-muted">The $169 box is a one-time purchase. The $13.20 monthly cellular service is separate; the first month is charged at checkout, then service renews monthly. Wireless is optional and subject to suitable coverage.</p></div></section>
  <section className="border-y border-line py-12 sm:py-16"><div className={eyebrow}>Getting started</div><h2 className="mb-8 mt-4 text-4xl font-semibold tracking-tight">From order to setup.</h2><div className="grid gap-4 sm:grid-cols-3">{[['01','Select your ATM','Choose the model and optional wireless hardware.'],['02','Complete the agreement','Provide business and installation details and electronically sign the processing agreement.'],['03','Complete checkout','Pay in full by ACH bank payment. Your order ships through our distribution partner after payment is confirmed and required compliance and terminal setup are complete. Shipping and programming are included.']].map(([n,t,d])=><article key={n} className="rounded-xl border border-line p-6"><span className="text-xs font-bold text-signal">{n}</span><h3 className="mb-2 mt-4 text-xl">{t}</h3><p className="m-0 text-sm leading-relaxed text-muted">{d}</p></article>)}</div></section>
  <section className="mx-auto max-w-3xl py-16 sm:py-24"><div className={eyebrow}>ATM FAQs</div><h2 className="mb-8 mt-4 text-4xl font-semibold tracking-tight">Good to know.</h2>{faq.map(([q,a])=><details key={q} className="border-b border-line py-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mb-0 mt-3 text-sm leading-relaxed text-muted">{a}</p></details>)}</section>
  <section className="rounded-[28px] border border-line bg-charcoal p-8 text-center sm:p-14"><div className={eyebrow}>Elevn ATM solutions</div><h2 className="mb-4 mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">Ready to own your ATM?</h2><p className="mx-auto max-w-xl leading-relaxed text-muted">Choose your equipment today or talk to our team about the right configuration and processing setup for your business.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><a href={order} className={primary}>Order your ATM ↗</a><a href={contact} className={secondary}>Talk to our team</a></div><p className="mb-0 mt-6 text-xs text-muted">Processing is subject to the applicable agreement and eligibility. Equipment and wireless service are purchased separately from Business OS plans.</p><Link href="/features/payments" className="mt-5 inline-block text-sm text-signal no-underline hover:underline">Explore other Elevn payment solutions →</Link></section>
</main>;}
