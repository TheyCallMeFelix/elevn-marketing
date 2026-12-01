import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Elevn Terminal | Take your business anywhere',
  description: 'Meet Elevn Terminal, the upcoming mobile payment experience designed to connect in-person checkout to your Elevn workspace.',
  alternates: { canonical: '/terminal' },
  openGraph: { title: 'Elevn Terminal | Take your business anywhere', description: 'A mobile payment experience built for businesses on the move.', url: '/terminal' },
};

const interest = 'mailto:leads@elevenstack.cc?subject=Elevn%20Terminal%20early%20access';
const primary = 'inline-flex items-center justify-center rounded-lg bg-signal px-6 py-4 text-sm font-bold text-obsidian no-underline hover:bg-[#ff9674]';
const secondary = 'inline-flex items-center justify-center rounded-lg border border-line px-6 py-4 text-sm font-semibold text-white no-underline hover:bg-charcoal';
const eyebrow = 'text-xs font-bold tracking-[0.18em] text-signal uppercase';
const features = [
  {number:'01', title:'Your phone. Your checkout.', description:'Tap to Pay on compatible phones is part of our roadmap, with the goal of accepting contactless cards and digital wallets without carrying a separate reader.'},
  {number:'02', title:'Your business. Your pricing.', description:'Planned cash discount and dual pricing options let you offer customers clear cash and card prices at checkout. Choose the pricing model that fits your business, subject to eligibility and applicable requirements.'},
  {number:'03', title:'Receipts without the paperwork.', description:'A digital receipt experience designed to give customers a clear record of their payment and keep your team organized.'},
  {number:'04', title:'One connected business.', description:'The goal is to connect mobile payments to the same Elevn workspace you use to manage customers, invoices and payment activity.'},
];
const industries = [
  ['Transportation','Collect a fare at the destination, without sending another payment link.'],
  ['Contractors & home services','Finish the job and take payment while you are still on site.'],
  ['Food trucks & pop-ups','Bring a streamlined payment experience wherever you set up.'],
  ['Independent professionals','Get paid in person, from client appointments to mobile services.'],
];

function Contactless(){return <svg width="54" height="54" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="text-signal"><path d="M11 19a8 8 0 0 1 0 10M18 13a16 16 0 0 1 0 22M25 7a24 24 0 0 1 0 34" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round"/></svg>;}

function ProductPreview(){return <figure className="relative m-0 flex min-h-[500px] flex-col items-center justify-center overflow-hidden rounded-[32px] border border-line bg-[#17181c] px-4 py-9 sm:min-h-[610px]">
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_75%,#ff784923,transparent_60%)]"/>
  <div aria-hidden="true" className="absolute inset-x-0 top-6 flex justify-between px-6 text-[10px] font-semibold tracking-[0.14em] text-muted"><span>ELEVN / TERMINAL</span><span>01 — MOBILE</span></div>
  <div className="relative w-[248px] max-w-full rounded-[43px] border border-[#575860] bg-[#090a0b] p-[7px] shadow-[0_28px_80px_#0009] sm:w-[278px]" aria-label="Illustrative Elevn Terminal mobile checkout">
    <div className="overflow-hidden rounded-[36px] bg-[#101113] px-4 pb-4 pt-3 sm:px-5">
      <div className="mx-auto mb-5 h-5 w-20 rounded-full bg-black" aria-hidden="true"/>
      <div className="flex items-center justify-between"><span className="text-xl font-black tracking-tight">elevn<span className="text-signal">.</span></span><span className="text-[10px] font-medium tracking-widest text-muted">TERMINAL</span></div>
      <div className="mt-7 text-center"><p className="m-0 text-xs text-muted">Payment amount</p><div className="mt-1 text-[45px] font-semibold tracking-[-0.07em] tabular-nums">$85.00</div><p className="mt-1 text-xs text-muted">Walk-in customer</p></div>
      <div className="mt-5 flex flex-col items-center rounded-2xl border border-line bg-charcoal px-3 py-5 text-center"><Contactless/><strong className="mt-1 text-sm">Ready to tap</strong><span className="mt-2 text-[11px] leading-relaxed text-muted">Hold card or device near phone</span></div>
      <div className="mt-4 rounded-xl border border-line p-3 text-xs"><div className="flex justify-between text-muted"><span>Subtotal</span><span>$85.00</span></div><div className="mt-2 flex justify-between font-semibold"><span>Total</span><span>$85.00</span></div></div>
      <div className="mt-4 rounded-xl bg-signal py-3 text-center text-xs font-bold text-obsidian">Accept payment</div>
      <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#56575c]" aria-hidden="true"/>
    </div>
  </div>
  <figcaption className="relative mt-6 text-center text-[11px] text-muted">Product concept · illustrative interface · sample amount</figcaption>
</figure>;}

export default function TerminalPage(){return <main className="mx-auto w-[calc(100%_-_36px)] max-w-[1240px] sm:w-[calc(100%_-_64px)]">
  <section className="grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1fr_1fr] lg:gap-14" aria-labelledby="terminal-title">
    <div><div className={eyebrow}>Introducing Elevn Terminal</div><div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-muted"><span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true"/> In development · Early access interest</div>
      <h1 id="terminal-title" className="mb-6 mt-5 text-[clamp(3rem,6.3vw,6.1rem)] font-bold leading-[0.99] tracking-[-0.075em]">Take your<br className="hidden sm:block"/> business<br className="hidden sm:block"/> <span className="text-signal">anywhere.</span></h1>
      <p className="max-w-[490px] text-lg leading-relaxed text-muted sm:text-xl">Meet the mobile payment experience we are building for businesses that don't stand still. Accepting a payment should be as simple as getting the job done.</p>
      <div className="mt-8 flex flex-wrap gap-3"><a href={interest} className={primary}>Request early access <span aria-hidden="true" className="ml-3">↗</span></a><Link href="/demo" className={secondary}>Explore Elevn</Link></div>
      <p className="mt-5 max-w-md text-xs leading-relaxed text-muted">Terminal is not yet generally available. Early access requests are expressions of interest, not a confirmed enrollment.</p>
    </div><ProductPreview/>
  </section>
  <section className="border-y border-line py-12 sm:py-16"><div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><div className={eyebrow}>Designed for what's next</div><h2 className="mb-3 mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Less hardware.<br/>More business.</h2><p className="max-w-sm leading-relaxed text-muted">We are building a mobile-first checkout that fits into the way you already work.</p></div><div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">{features.map(f=><article key={f.number} className="bg-charcoal p-6 sm:p-7"><span className="text-xs font-bold text-signal">{f.number}</span><h3 className="mb-2 mt-5 text-xl font-semibold tracking-tight">{f.title}</h3><p className="m-0 text-sm leading-relaxed text-muted">{f.description}</p></article>)}</div></div></section>
  <section className="py-16 sm:py-24"><div className={eyebrow}>Made for the way you work</div><h2 className="mb-8 mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">Business doesn't stop at the counter.</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{industries.map(([title,description])=><article key={title} className="rounded-2xl border border-line p-6"><h3 className="mb-2 mt-0 text-lg">{title}</h3><p className="m-0 text-sm leading-relaxed text-muted">{description}</p></article>)}</div></section>
  <section className="grid items-center gap-8 rounded-[28px] border border-line bg-charcoal p-7 sm:p-12 lg:grid-cols-[1fr_0.8fr]"><div><div className={eyebrow}>One Business OS</div><h2 className="mb-4 mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Not another disconnected payment app.</h2><p className="max-w-xl leading-relaxed text-muted">Terminal is designed as an extension of Elevn, not a separate system. The vision is to keep in-person checkout, customer records and payment activity connected to your existing business workspace.</p><Link href="/features/payments" className="mt-3 inline-block font-semibold text-signal no-underline hover:underline">Explore Elevn payments →</Link></div><div className="rounded-2xl border border-line bg-obsidian p-5"><div className="mb-6 flex justify-between"><span className="text-lg font-black tracking-tight">elevn<span className="text-signal">.</span></span><span className="text-xs text-muted">WORKSPACE CONCEPT</span></div>{[['Mobile checkout','Terminal'],['Customers','Business records'],['Payment activity','Elevn workspace']].map(([name,detail])=><div key={name} className="flex items-center justify-between gap-3 border-t border-line py-4"><span className="text-sm font-medium">{name}</span><span className="text-right text-xs text-muted">{detail}</span></div>)}</div></section>
  <section className="mx-auto max-w-3xl py-16 text-center sm:py-24"><div className={eyebrow}>Elevn Terminal</div><h2 className="mb-4 mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">Ready when business is.</h2><p className="mx-auto max-w-lg text-lg leading-relaxed text-muted">Interested in bringing Elevn Terminal to your business? Tell us what you do and how you take payments today.</p><a href={interest} className={primary}>Request early access <span aria-hidden="true" className="ml-3">↗</span></a><p className="mt-6 text-xs leading-relaxed text-muted">Planned capabilities are subject to development, device compatibility, merchant eligibility, payment partner support and required approvals. Release timing and pricing have not been announced.</p></section>
</main>;}
