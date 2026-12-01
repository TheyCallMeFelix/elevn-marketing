const collection = [
  {title:'The everyday carry',description:'Meet your new weekend essential.',button:'Shop bags',kind:'bag',background:'#D5CBB6'},
  {title:'Layers for the season',description:'Effortless comfort, wherever you go.',button:'Shop outerwear',kind:'jacket',background:'#B8C5BD'},
  {title:'Your next adventure',description:'Fresh staples for the road ahead.',button:'Explore collection',kind:'shoe',background:'#CFB39D'},
] as const;

function ProductArt({kind}:{kind:typeof collection[number]['kind']}){
  return <svg viewBox="0 0 240 158" width="100%" height="100%" aria-hidden="true" style={{display:'block'}}>
    <ellipse cx="120" cy="137" rx="74" ry="9" fill="#252820" opacity=".13"/>
    {kind==='bag' ? <g><path d="M85 58V43c0-32 70-32 70 0v15" fill="none" stroke="#63432F" strokeWidth="8"/><path d="M58 57h124l13 70c1 7-5 12-12 12H57c-7 0-13-5-12-12z" fill="#805A3D"/><path d="M67 57h106l8 72H59z" fill="#A37D54"/><path d="M82 57v82m76-82v82" stroke="#694B35" strokeWidth="5"/><rect x="103" y="91" width="34" height="24" rx="3" fill="#E6D5B7"/><path d="M113 101h14" stroke="#75563C" strokeWidth="2"/></g> : kind==='jacket' ? <g><path d="M95 22l25 11 25-11 37 19 28 69-29 14-20-46v58H79V78l-20 46-29-14 28-69z" fill="#314B42"/><path d="M95 22l25 11-20 26-17-26m62-11-25 11 20 26 17-26" fill="#566C5B"/><path d="M120 33v103M87 90h22m22 0h22" stroke="#BFC4AA" strokeWidth="2"/><path d="M79 130h82" stroke="#263D36" strokeWidth="5"/></g> : <g><path d="M56 97l21-37 34 12 36 20 41 4c24 3 32 24 24 34H45c-13 0-15-16-7-22z" fill="#E5DBC8"/><path d="M77 60l15 7-19 32-32 9 15-11z" fill="#A16B4E"/><path d="M96 76l40 23m-49-12 36 21m-44-10 30 17" stroke="#9A8872" strokeWidth="3"/><path d="M37 120h175v10c0 5-6 8-12 8H47c-9 0-14-5-10-18z" fill="#F4F0E6"/><path d="M145 99l20 3 12 13h-42z" fill="#9B6F53"/></g>}
  </svg>
}

export default function BrandedMessagingPreview(){
  return <figure aria-label="Illustrative promotional RCS message from fictional Veylbrook Supply" style={{margin:'28px 0',padding:'clamp(16px,4vw,36px)',border:'1px solid #37383f',borderRadius:24,background:'#17181c'}}>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,300px),1fr))',gap:'clamp(20px,4vw,44px)',alignItems:'center'}}>
      <div style={{width:'100%',maxWidth:390,minWidth:0,margin:'0 auto',border:'6px solid #42444b',borderRadius:32,overflow:'hidden',background:'#F4F4EF',color:'#232924',boxShadow:'0 20px 45px #0005'}}>
        <div style={{padding:'16px',display:'flex',gap:11,alignItems:'center',borderBottom:'1px solid #DCE0D8'}}>
          <div style={{width:48,height:48,flexShrink:0,borderRadius:24,display:'grid',placeItems:'center',background:'#2D493E'}}>
            <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><path d="M5 11l10 20 5-13 5 13 10-20" stroke="#F1DFC0" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" fill="none"/><path d="M17 9h6" stroke="#F1DFC0" strokeWidth="2" strokeLinecap="round"/></svg>
          </div>
          <div style={{minWidth:0}}><div style={{fontSize:16,fontWeight:800,color:'#232924'}}>Veylbrook Supply <span style={{color:'#1974C2'}}>✓</span></div><div style={{fontSize:11,color:'#627068'}}>Verified business · RCS concept</div></div>
        </div>
        <div style={{padding:'14px 0 20px'}}>
          <div style={{margin:'0 14px 12px',padding:13,borderRadius:'14px 14px 14px 4px',background:'#E1E6DC',color:'#232924',fontSize:13,lineHeight:1.55}}><strong>New season. New essentials.</strong><br/>Our winter edit has arrived. Explore thoughtfully designed everyday gear, and enjoy 20% off your first order with code WINTER20.</div>
          <div role="region" aria-label="Example swipeable product carousel" tabIndex={0} style={{display:'flex',overflowX:'auto',scrollSnapType:'x mandatory',gap:10,padding:'0 14px 12px',WebkitOverflowScrolling:'touch'}}>
            {collection.map(item=><div key={item.kind} style={{flex:'0 0 78%',maxWidth:260,scrollSnapAlign:'start',background:'#fff',border:'1px solid #DCE0D8',borderRadius:14,overflow:'hidden',color:'#232924'}}>
              <div style={{background:item.background,aspectRatio:'240 / 158'}}><ProductArt kind={item.kind}/></div>
              <div style={{padding:13}}><div style={{fontSize:15,fontWeight:800}}>{item.title}</div><div style={{fontSize:12,lineHeight:1.5,marginTop:5,minHeight:36,color:'#536057'}}>{item.description}</div><div style={{marginTop:10,textAlign:'center',padding:9,borderTop:'1px solid #DFE3DC',color:'#2D493E',fontSize:13,fontWeight:700}}>{item.button} →</div></div>
            </div>)}
          </div>
          <div style={{margin:'0 14px',fontSize:10,textAlign:'center',color:'#627068'}}>Swipe to explore · illustrative offers and buttons</div>
        </div>
      </div>
      <div style={{color:'#F5F4F0',minWidth:0}}>
        <div style={{fontSize:11,fontWeight:700,letterSpacing:'.14em',color:'#FF7849'}}>PROMOTIONAL MESSAGE CONCEPT</div>
        <div style={{fontSize:'clamp(24px,3vw,34px)',fontWeight:700,lineHeight:1.15,letterSpacing:'-.03em',margin:'12px 0'}}>Your next campaign, right in their messages.</div>
        <div style={{fontSize:14,lineHeight:1.7,color:'#B8B9BF'}}>Build recognition with your approved sender identity. Showcase a collection, launch a seasonal promotion or feature multiple products in one rich conversation.</div>
        <div style={{marginTop:18,fontSize:12,lineHeight:1.6,color:'#B8B9BF'}}>Veylbrook Supply is a fictional demonstration brand. Products, offer and verified sender are illustrative only. RCS marketing is planned, not yet available.</div>
      </div>
    </div>
  </figure>
}
