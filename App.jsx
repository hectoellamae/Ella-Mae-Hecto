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
  const proof=[['estimates','8–15 surveys a day','Turned into inventories sales can price without replaying the footage.'],['dispatch','Zero bookings missed','In the handoff to dispatch.'],['support','42% fewer repeat contacts','During my customer support role at Flip.']];
  return <><section className="hero"><div className="wrap split"><div><h1>Your next move is waiting on a quote. I can take it from here.</h1><p>Send me the walkthrough. I’ll build the inventory, price the local move when sales is busy, and get the booking onto the crew schedule. I also handle the customer questions that bring people back to your inbox.</p><Actions/></div><aside className="metric"><strong>10 <i>min</i></strong><p>My average from survey to finished quote when I cover local estimates.</p></aside></div></section>
    <section className="band"><div className="wrap tiles">{proof.map(([id,title,text])=><a key={title} href={url('services',id)}><h2>{title}</h2><p>{text}</p></a>)}</div></section>
    <section className="wrap section"><h2>Where could you use a second pair of hands?</h2><div className="rows">{serviceOffers.map(({id,label})=><a key={id} href={url('services',id)}>{label}<span aria-hidden="true">↗</span></a>)}</div><Tools/></section></>;
}
function Inventory() {
  const count = data.inventory.reduce((total, [qty]) => total + qty, 0);
  return <article className="paper survey-sample">
    <h3>Sample moving inventory</h3>
    <dl className="sample-totals">
      {[[count, 'items'], ['128.50', 'cubic feet'], ['900', 'estimated lbs']].map(([value, label]) =>
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      )}
    </dl>
    <details><summary>View itemized inventory</summary>
      <table><thead><tr><th scope="col">Qty</th><th scope="col">Item</th></tr></thead>
        <tbody>{data.inventory.map(([qty, item]) => <tr key={item}><td>{qty}</td><td>{item}</td></tr>)}</tbody>
      </table>
    </details>
  </article>;
}

const serviceOffers = [
  {
    id: 'estimates',
    label: 'Virtual surveys & inventories',
    title: 'Your customer sent a video. What actually needs moving?',
    problem: 'A customer sends photos and a walkthrough video. Before sales can quote, someone has to identify the furniture, count the boxes, and work out what needs to come apart.',
    solution: 'I review photos and video or conduct a live virtual survey. I count each item, record dimensions and disassembly notes, and estimate the shipment’s total cubic feet and weight.',
    result: 'One itemized inventory your estimator can price without replaying the footage or asking the customer to repeat the walkthrough.',
  },
  {
    id: 'local-quotes',
    label: 'Local estimates',
    title: 'Your next customer needs a quote. Your estimator is still on a call.',
    problem: 'The survey is complete, but your sales reps are on calls. Your customer is comparing movers and still needs a price.',
    solution: 'I take the completed inventory, apply your local moving rates, and calculate the estimate. At Dan The Moving Man, I averaged 10 minutes from survey to finished local quote.',
    result: 'A finished estimate your customer can act on while they’re deciding, and a sales rep who can finish the call they’re already on.',
  },
  {
    id: 'dispatch',
    label: 'Dispatch & scheduling',
    title: 'Sales booked the move. Who’s sending the crew?',
    problem: 'Sales has confirmed the move. Dispatch still needs a truck, a crew, and an arrival window. If an earlier job runs late, the next assignment needs attention too.',
    solution: 'I enter the booking in your scheduling app, assign the crew and truck, and adjust assignments when delays, added items, or reschedules affect the day.',
    result: 'Dispatch can see who is covering each booked move. When plans change, the crew has an updated assignment to work from.',
  },
  {
    id: 'support',
    label: 'Customer support & disputes',
    title: '“I already explained this.” Pick up where the customer left off.',
    problem: 'A customer follows up because their first message didn’t settle the issue. If the case changes hands, they may have to explain it all again.',
    solution: 'I handle chat and email inquiries, resolve what I can on first contact, and prioritize disputes and chargebacks for review. For each handoff, I document what happened, what’s been done, and what still needs action.',
    result: 'Your customer gets an answer or a clear next step. The next specialist can pick up the case from the notes, reducing repeat questions and duplicate work.',
  },
  {
    id: 'follow-up',
    label: 'Post-move follow-up',
    title: 'The truck is back. How did the move go?',
    problem: 'A job is off the schedule, but the customer may still have a concern. Without follow-up, the first time management hears about it could be in a public review.',
    solution: 'I organize post-move outreach, route concerns to management, and track feedback and review submissions in a weekly report.',
    result: 'You can see who needs a response and which issues keep coming up. At Dan The Moving Man, the process I designed earned reviews from 72% of contacted customers.',
  },
];

function Services() {
  return <>
    <Mast title="What’s waiting on your team today?">A walkthrough to price, a crew to assign, or a customer waiting for an answer. Here’s where I can step in.</Mast>
    <div className="wrap section">
      {serviceOffers.map(({id, label, title, problem, solution, result}) => (
        <section key={id} id={id} className="entry">
          <div><small>{label}</small><h2>{title}</h2></div>
          <div>
            <dl>
              <dt>The problem</dt><dd>{problem}</dd>
              <dt>How I help</dt><dd>{solution}</dd>
              <dt>What you get</dt><dd>{result}</dd>
            </dl>
            {id === 'estimates' && <Inventory/>}
          </div>
        </section>
      ))}
    </div>
  </>;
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
