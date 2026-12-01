export default function FirstDayReceiptPreview(){
  return (
    <figure aria-label="Illustrative FirstDay branded messaging concept" style={{margin:'28px 0',padding:'clamp(14px,3vw,28px)',border:'1px solid #37383f',borderRadius:24,background:'#17181c'}}>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,260px),1fr))',gap:24,alignItems:'center'}}>
        <div style={{maxWidth:300,width:'100%',margin:'0 auto',border:'6px solid #37383f',borderRadius:32,background:'#f6f7f4',color:'#172c25',overflow:'hidden',boxShadow:'0 12px 30px #0004'}}>
          <div style={{padding:'14px 18px 16px',display:'flex',alignItems:'center',gap:10,borderBottom:'1px solid #dce2dc'}}>
            <div style={{width:42,height:42,flexShrink:0,borderRadius:14,display:'grid',placeItems:'center',background:'#143f35'}}>
              <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 23h20M10 19a6 6 0 1 1 12 0M16 4v4M5 9l3 3m19-3-3 3" stroke="#F5D88B" strokeWidth="2.4" strokeLinecap="round"/></svg>
            </div>
            <div style={{minWidth:0}}><div style={{fontSize:15,fontWeight:800}}>FirstDay <span style={{color:'#1477bd'}}>✓</span></div><div style={{fontSize:11,color:'#52645b'}}>Verified sender concept</div></div>
          </div>
          <div style={{padding:14}}>
            <div style={{background:'#e4ece5',borderRadius:'16px 16px 16px 4px',padding:12,fontSize:13,lineHeight:1.5}}>Thanks for choosing FirstDay! Your payment is confirmed. Here’s your receipt.</div>
            <div style={{marginTop:10,background:'#fff',borderRadius:16,overflow:'hidden',border:'1px solid #dce2dc'}}>
              <div style={{height:5,background:'#143f35'}}/>
              <div style={{padding:17,textAlign:'center'}}>
                <div style={{fontSize:24,fontWeight:800,letterSpacing:'-0.06em',color:'#143f35'}}>FirstDay<span style={{color:'#b88728'}}>.</span></div>
                <div style={{fontSize:10,letterSpacing:'0.16em',color:'#52645b',marginTop:3}}>HOME SERVICES · SAMPLE</div>
                <div style={{fontSize:11,color:'#187147',fontWeight:700,marginTop:19}}>PAYMENT APPROVED</div>
                <div style={{fontSize:37,fontWeight:800,letterSpacing:'-0.05em',lineHeight:1.2}}>$125.00</div>
                <div style={{borderTop:'1px solid #dce2dc',marginTop:15,paddingTop:12,display:'flex',justifyContent:'space-between',fontSize:12}}><span>Service payment</span><strong>$125.00</strong></div>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:12,marginTop:8}}><span>Receipt</span><span>DEMO-1042</span></div>
                <div style={{fontSize:10,color:'#52645b',marginTop:20}}>Thank you for your business.</div>
                <div style={{fontSize:10,color:'#52645b',marginTop:4}}>Powered by Elevn Payments</div>
              </div>
            </div>
            <div style={{marginTop:10,borderRadius:12,padding:10,textAlign:'center',fontSize:12,fontWeight:700,color:'#143f35',background:'#e4ece5'}}>View receipt · preview</div>
          </div>
        </div>
        <div style={{padding:'8px 0',color:'#f5f4f0'}}>
          <div style={{fontSize:11,fontWeight:700,letterSpacing:'0.14em',color:'#ff7849'}}>FICTIONAL BUSINESS EXAMPLE</div>
          <div style={{fontSize:'clamp(22px,3vw,32px)',fontWeight:700,lineHeight:1.15,letterSpacing:'-0.03em',margin:'12px 0'}}>Recognizable at every touchpoint.</div>
          <div style={{fontSize:14,lineHeight:1.7,color:'#b8b9bf'}}>FirstDay is an illustrative brand created for this concept. Branded MMS places the business logo and colors inside the receipt; optional verified RCS can also display the approved business identity at the top of the conversation.</div>
          <div style={{marginTop:16,fontSize:12,lineHeight:1.6,color:'#b8b9bf'}}>Concept only · not a real customer, transaction or live verified sender. Both branding upgrades are coming soon.</div>
        </div>
      </div>
    </figure>
  )
}
