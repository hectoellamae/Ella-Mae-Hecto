import React, {useEffect, useState} from 'react';
import data from './content.json';

const names = {home:'Home',about:'About',services:'Services',work:'Work',resume:'Résumé',contact:'Contact','thank-you':'Thank you'};
const base = import.meta.env.BASE_URL;
function url(page, anchor='') {
  return base + (page === 'home' ? '' : page + '/') + (anchor ? '#' + anchor : '');
}
const mail = 'mailto:' + data.email + '?subject=Opportunity%20for%20Ella';
const phone = 'tel:' + data.phone;
function Actions() {
  return <div className="actions"><a className="button" href={mail}>Email Ella</a><a className="call" href={phone}>Call Ella</a></div>;
}
function Mast({title,children}) {
  return <section className="mast"><div className="wrap"><h1>{title}</h1>{children && <p>{children}</p>}</div></section>;
}
function Tools() {
  return <p className="tools">Supermove · SmartMoving · OnCue · QuickBooks · Zendesk · Salesforce · Google Sheets</p>;
}
function Home() {
  const proof=[['dispatch','8–10 moves','Coordinated daily across an 11-truck fleet.'],['dispatch','Zero bookings missed','In the handoff to dispatch.'],['support','42% fewer repeat contacts','During my customer support role at Flip.']];
  return <><section className="hero"><div className="wrap split"><div><h1>From walkthrough to quote.<br/>From booking to dispatch.</h1><p>I turn moving surveys into inventories sales can price and get every booked move onto the dispatch schedule.</p><Actions/></div><aside className="metric"><strong>10 <i>min</i></strong><p>Average survey-to-quote time for local moves I price.</p></aside></div></section>
    <section className="band"><div className="wrap tiles">{proof.map(([id,title,text])=><a key={title} href={url('services',id)}><h2>{title}</h2><p>{text}</p></a>)}</div></section>
    <section className="wrap section"><h2>What I can take off your plate</h2><div className="rows">{data.services.map(([id,title])=><a key={id} href={url('services',id)}>{title}<span aria-hidden="true">↗</span></a>)}</div><Tools/></section></>;
}
function Inventory(){
  return <article className="paper"><h3>Moving inventory summary</h3><p>16 items · 128.50 ft³ · Estimated 900 lbs</p><table><thead><tr><th>Qty</th><th>Item</th></tr></thead><tbody>{data.inventory.map(([qty,item])=><tr key={item}><td>{qty}</td><td>{item}</td></tr>)}</tbody></table></article>;
}
function Services(){
  return <><Mast title="Services">Dispatch, estimating, and customer support for teams with a busy queue.</Mast><div className="wrap section">{data.services.map(([id,title,,,body])=><section className="entry" id={id} key={id}><h2>{title}</h2><div><p>{body}</p>{id==='estimates' && <Inventory/>}</div></section>)}</div></>;
}
function Work(){
  return <><Mast title="Selected work">How changes in scheduling, customer support, and triage affected the people waiting on the next step.</Mast><div className="wrap section">{data.work.map(([label,title,...story])=><article className="entry" key={label}><div><small>{label}</small><h2>{title}</h2></div><dl>{story.map((text,i)=><React.Fragment key={i}><dt>{['Situation','What I did','Result'][i]}</dt><dd>{text}</dd></React.Fragment>)}</dl></article>)}</div></>;
}
function About(){
  return <><Mast title="About Ella">Remote operations and customer support · Bacolod City, Philippines</Mast><section className="wrap section entry"><h2>I think about who needs the information next.</h2><div><p>A salesperson needs an inventory they can price. A dispatcher needs a booked move on the schedule. A dispute specialist needs case notes they can act on.</p><p>Over nine years in customer support and operations, I’ve worked across moving logistics, fintech disputes, and marketplace support. My work connects the details a customer provides with the person responsible for the next step.</p><a href={url('work')}>Explore my work</a><Tools/></div></section></>;
}
function Resume(){
  return <><Mast title="Work history">9 years in customer support and operations.</Mast><div className="wrap section"><p>Select a role to see responsibilities and results.</p>{data.roles.map(([date,title,company,paragraphs])=><details key={company}><summary><small>{date}</small><span><b>{title}</b><br/>{company}</span></summary><div className="detail">{paragraphs.map(text=><p key={text}>{text}</p>)}</div></details>)}<h2>Earlier experience</h2>{data.earlier.map(([date,title,company])=><div className="earlier" key={company}><small>{date}</small><span>{title} · {company}</span></div>)}<details><summary><b>Education</b></summary><div className="detail"><h3>BS in Information Technology</h3><p>La Consolacion College Bacolod · 2012–2016</p><p>Coursework included programming, database management, web development, and computer networking. I’m also open to junior or entry-level IT roles.</p></div></details><p>References available on request.</p></div></>;
}
function Contact(){
  const [state,setState]=useState('idle');
  async function submit(event){
    event.preventDefault();
    const form=event.currentTarget;
    if(state==='sending') return;
    setState('sending');
    try {
      const response=await fetch(form.action,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
      if(!response.ok) throw Error('Submission failed');
      location.assign(url('thank-you'));
    } catch {setState('error');}
  }
  return <><Mast title="Get in touch">Need help with dispatch, estimating, or your support queue? Tell me what you need covered.</Mast><section className="wrap section entry"><div><h2>Contact Ella</h2><p><a href={mail}>{data.email}</a><br/><a href={phone}>+63 921 346 6032</a></p><p>Bacolod City, Philippines</p></div><form action="https://formspree.io/f/maqykkoe" method="post" onSubmit={submit}><label>Name<input required name="name" autoComplete="name"/></label><label>Email<input required type="email" name="email" autoComplete="email"/></label><label>Company (optional)<input name="company"/></label><label>Message<textarea required name="message" rows="4"/></label><button disabled={state==='sending'}>{state==='sending'?'Sending…':'Send message'}</button><p role="status">{state==='error' && 'Your message could not be sent. Please try again or email Ella directly.'}</p></form></section></>;
}
function Thanks(){
  return <><Mast title="Thank you">Your message has been sent to Ella.</Mast><div className="wrap section"><a href={url('home')}>Return home</a></div></>;
}
const components={home:Home,about:About,services:Services,work:Work,resume:Resume,contact:Contact,'thank-you':Thanks};
export default function App(){
  const page=document.documentElement.dataset.page;
  const Page=components[page];
  useEffect(()=>{if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();},[]);
  return <><a className="skip" href="#main">Skip to content</a><header><div className="wrap top"><a href={url('home')}><em>{data.name}</em></a><nav aria-label="Main navigation">{Object.entries(names).filter(([id])=>id!=='thank-you').map(([id,label])=><a key={id} href={url(id)} aria-current={id===page?'page':undefined}>{label}</a>)}</nav></div></header><main id="main"><Page/></main><footer><div className="wrap foot"><em>{data.name}</em><Actions/></div></footer></>;
}
