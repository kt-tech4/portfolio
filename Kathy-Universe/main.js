(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const mobileLayout=matchMedia('(max-width:740px),(max-aspect-ratio:9/10)');
const placeHint=()=>{const hint=$('.orbit-hint');if(mobileLayout.matches)$('.intro-copy').append(hint);else $('.hero').append(hint)};
placeHint();mobileLayout.addEventListener('change',placeHint);
const thCopy={skip:'ข้ามไปดูผลงาน',home:'หน้าแรก',work:'ผลงาน',journey:'ประสบการณ์',games:'เกม',about:'เกี่ยวกับเคธ',talk:'ติดต่อเคธ',greeting:'สวัสดีค่ะ เคธเอง',role:'ผู้จัดการผลิตภัณฑ์และโครงการ<br>ผู้ทดสอบมาตรฐานด้าน Generative AI',explore:'สำรวจผลงาน',intro:'ดูอินโทร',skipintro:'ข้าม',next:'ถัดไป',scroll:'เลื่อนเพื่อสำรวจ',hint:'ลากเพื่อหมุน · แตะดวงจันทร์เพื่อสำรวจ',saturn:'ดาวเสาร์',galaxy:'กาแล็กซี',wave:'คลื่นแสง'};
const enCopy=Object.fromEntries(all('[data-i]').map(a=>[a.dataset.i,a.innerHTML]));
let lang='en',project=0,workFilter='all',periodFilter='all',eventFilter='all',recommendation=0,activeGroup='',historyLog=[];
const L=(en,th)=>lang==='th'?th:en, bi=arr=>L(...arr),loc=obj=>obj[lang];
const mail='kt.bkkwork@gmail.com',linkedin='https://www.linkedin.com/in/ayittik/';
const ext=(href,txt,cls='link')=>`<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${txt}</a>`;
const button=(action,caption,cls='pill glass')=>`<button data-action="${action}" class="${cls}">${caption}</button>`;
const eyebrow=text=>`<div class="eyebrow">${icon('star')}${text}</div>`;
const heading=(k,title)=>`<div>${eyebrow(k)}<h2>${title}</h2></div>`;
const tags=items=>`<div class="tags">${items.map(t=>'<span>'+t+'</span>').join('')}</div>`;
const detailsToggle=()=>`<span class="detail-toggle" aria-hidden="true"><span class="view-label">${L('View details','ดูรายละเอียด')}</span><span class="hide-label">${L('Hide details','ซ่อนรายละเอียด')}</span></span>`;
const filters=(id,opts,val)=>`<div class="filters" role="group">${opts.map(([k,en,th])=>`<button data-${id}="${k}" aria-pressed="${k===val}">${L(en,th)}</button>`).join('')}</div>`;
const companies=['Wansida Clinic','Finema','Finema × ETDA','Rabbit Finance','Massage & Spa Club'];
const scope=[['Digital booking & clinic operations','ระบบจองคิวและการบริหารคลินิก'],['Digital identity & e-certificates','ระบบยืนยันตัวตนและใบรับรองดิจิทัล'],['Social app & public-sector delivery','แอปโซเชียลและการส่งมอบงานภาครัฐ'],['Auto insurance & sales tools','ระบบประกันภัยรถยนต์และเครื่องมือฝ่ายขาย'],['IT support & wellness training','ระบบไอทีและงานอบรมด้านสุขภาพ']];
function workView(){
 const projects=CASE_STUDIES.map((p,i)=>({...p,i})).filter(p=>p.category===workFilter||workFilter==='all');
 $('#caseList').innerHTML=projects.map(({i})=>{
 const d=loc(CASE_STUDIES[i]);
 return `<details class="case-detail" open><summary><span><small>${d.period}</small>${d.title}</span>${detailsToggle()}</summary>
 <div class="case-body"><p>${d.summary}</p>${tags(d.tags)}<div class="case-points"><div><h3>${L('The challenge','โจทย์')}</h3><p>${d.problem}</p></div><div><h3>${L('My role','สิ่งที่เคธทำ')}</h3><ul>${d.action.map(a=>'<li>'+a+'</li>').join('')}</ul></div><div><h3>${L('Outcome','ผลลัพธ์')}</h3><p>${d.result}</p></div></div></div></details>`;
 }).join('');
}
const timelineCard=job=>{
 const d=loc(job);
 return `<details class="career-card" open><summary><span><span class="when">${job.period.replace('Present',L('Present','ปัจจุบัน'))}</span><strong>${d.org||job.org}</strong><small>${d.role.replace(' -> ', ' · ')}</small></span>${detailsToggle()}</summary><ul>${d.bullets.map(b=>'<li>'+b+'</li>').join('')}</ul></details>`;
};
function careerView(){
 const trackTitles=[L('Work experience','การทำงาน'),L('Training & appointments','การอบรมและตำแหน่งที่ได้รับ')];
 const active=periodFilter==='all'?['work','growth']:[periodFilter];
 const labels=active.map(k=>trackTitles[k==='work'?0:1]);
 $('#career').className='career-timeline '+(active.length===2?'dual':'single');
 $('#career').innerHTML=`<div class="career-head">${labels.map(x=>`<h3>${x}</h3>`).join('')}</div>`+
 DUAL_TIMELINE_DATA.map(y=>`<section class="career-year"><h3 class="year-marker">${y.year.replace('PRESENT',L('PRESENT','ปัจจุบัน'))}</h3><div class="career-tracks">${active.map((k,i)=>`<div class="career-track ${k}" aria-label="${labels[i]}"><h4>${labels[i]}</h4>${y[k].length?y[k].map(timelineCard).join(''):`<p class="no-entry">${L('No entry in this period','ไม่มีรายการในช่วงเวลานี้')}</p>`}</div>`).join('')}</div></section>`).join('');
}
function eventsView(){
 $('#eventList').innerHTML=EVENTS_ARCHIVE.filter(e=>e.en.title!=='AIS Real-time Sales Performance (RSP)'&&(eventFilter==='all'||e.cat===eventFilter)).map(e=>`<details open><summary><span class="when">${e.tag}</span><span>${loc(e).title}</span>${detailsToggle()}</summary><p>${loc(e).desc}</p></details>`).join('');
}
const serviceList=()=>[...SERVICES_DATA.slice(0,2).map(loc),
 {title:L('Business Analysis','Business Analysis'),desc:L('Clarifying workflows, documenting functional requirements, and translating business needs into actionable specifications for development teams.','วิเคราะห์ขั้นตอนการทำงาน เก็บความต้องการของธุรกิจ และจัดทำ Requirements เพื่อให้ทีมพัฒนานำไปดำเนินงานต่อได้'),forVal:L('Technology & business teams','ทีมเทคโนโลยีและธุรกิจ'),engVal:L('Full-Time / Project-Based','Full-Time / รายโปรเจกต์')},
 {title:L('Community & Game Projects','งานคอมมูนิตี้และโปรเจกต์เกม'),desc:L('Managing online gaming communities, coordinating game operations, and collaborating on indie and AI-assisted game development.','ดูแลคอมมูนิตี้เกม ประสานงานการดำเนินงานภายในเกม และร่วมพัฒนาเกมอินดี้โดยใช้เครื่องมือสมัยใหม่และ AI'),forVal:L('Gaming communities & indie projects','คอมมูนิตี้เกมและโปรเจกต์เกมอินดี้'),engVal:L('Full-Time / Collaboration','Full-Time / ร่วมพัฒนาโปรเจกต์')}];
function credentialsView(){
 const a=AWARDS_DATA.map(loc);
 const groups=[
  {title:L('Technology & Gaming','เทคโนโลยีและเกม'),items:[...a.slice(0,3),{period:L('Continuing education','การเรียนรู้เพิ่มเติม'),title:L('BOI Advanced AI Programming & NVIDIA AI for All','BOI Advanced AI Programming และ NVIDIA AI for All'),desc:L('AI training and certificates from the BOI and NVIDIA programs.','การอบรมและวุฒิบัตรด้าน AI จากโครงการของ BOI และ NVIDIA')}]},
  {title:L('Health & Wellness','สุขภาพและเวลเนส'),items:[{...a[5],desc:L('Certified by TPQI in Nuad Thai Practitioner Level 4 and Level 5.','ได้รับการรับรองคุณวุฒิวิชาชีพสาขาพนักงานนวดไทย ระดับ 4 และระดับ 5 จากสถาบันคุณวุฒิวิชาชีพ')}]},
  {title:L('Public Speaking & Training','การเป็นวิทยากรและการอบรม'),items:[a[3],a[4],{period:L('DSD training','การอบรมของกรมพัฒนาฝีมือแรงงาน'),title:L('Trainer development & professional emceeing','การเป็นเจ้าหน้าที่ฝึกอบรมและพิธีกร'),desc:L('Continuing training in trainer development and professional emceeing through DSD.','ฝึกอบรมด้านการเป็นเจ้าหน้าที่ฝึกอบรมและพิธีกรกับกรมพัฒนาฝีมือแรงงาน')}]},
  {title:L('Vocational & Professional Skills','ทักษะวิชาชีพ'),items:[{period:L('DSD training','การอบรมของกรมพัฒนาฝีมือแรงงาน'),title:L('Barista and bartending skills','ทักษะบาริสต้าและบาร์เทนเดอร์'),desc:L('Continuing education in barista skills and bartending through DSD.','ฝึกอบรมทักษะบาริสต้าและบาร์เทนเดอร์กับกรมพัฒนาฝีมือแรงงาน')}]}
 ];
 return groups.map(g=>`<section class="credential-group"><h3>${g.title}</h3><div class="rows">${g.items.map(a=>`<details open><summary><span><small>${a.period}</small>${a.title}</span>${detailsToggle()}</summary><p>${a.desc}</p></details>`).join('')}</div></section>`).join('');
}
let selectedMoon=0,moonPaused=matchMedia('(prefers-reduced-motion:reduce)').matches,quotePaused=moonPaused,moonTimer,quoteTimer;
const motionAllowed=()=>!document.hidden;
function moonView(){
 const focus=document.activeElement,step=focus?.getAttribute('data-moon-step'),pause=focus?.hasAttribute('data-moon-pause');
 const m=MIND_NODES[selectedMoon],d=loc(m),box=$('#moonPreview');
 box.innerHTML=`<div class="moon-preview-top"><span class="eyebrow">${L('Explore my universe','สำรวจเรื่องราวของเคธ')} <b>${String(selectedMoon+1).padStart(2,'0')} / ${MIND_NODES.length}</b></span></div><h2>${d.title}</h2><p>${d.desc}</p><div class="moon-preview-actions"><a href="#${m.targetSection}" class="moon-link">${d.cta}</a><div class="moon-navigation"><button data-moon-step="-1" aria-label="${L('Previous moon','ดวงก่อนหน้า')}">‹</button><button data-moon-pause aria-label="${moonPaused?L('Play animation and moon previews','เล่นภาพเคลื่อนไหวและสลับข้อมูลดาวต่อ'):L('Pause animation and moon previews','หยุดภาพเคลื่อนไหวและการสลับข้อมูลดาว')}">${moonPaused?L('Play','เล่นต่อ'):L('Pause','หยุด')}</button><button data-moon-step="1" aria-label="${L('Next moon','ดวงถัดไป')}">›</button></div></div>`;
 box.setAttribute('aria-label',L('Explore the moons','สำรวจดาวบริวาร'));
 all('.moon').forEach(el=>{el.classList.toggle('active-moon',+el.dataset.node===selectedMoon);el.setAttribute('aria-pressed',+el.dataset.node===selectedMoon)});
 if(step!==null&&step!==undefined)box.querySelector('[data-moon-step="'+step+'"]')?.focus({preventScroll:true});else if(pause)box.querySelector('[data-moon-pause]')?.focus({preventScroll:true});
}
function setMotion(paused){
 moonPaused=paused;
 document.documentElement.classList.toggle('still',paused);
 window.setSkyPaused?.(paused);
 moonView();scheduleMoon();
}
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',e=>{
 setMotion(e.matches);quotePaused=e.matches;quoteView();scheduleQuote();
});
document.documentElement.classList.toggle('still',moonPaused);
function scheduleMoon(){clearTimeout(moonTimer);if(!moonPaused)moonTimer=setTimeout(()=>{if(motionAllowed()&&!$('#panel').open)selectedMoon=(selectedMoon+1)%MIND_NODES.length;moonView();scheduleMoon()},45000)}
function setMoon(n){selectedMoon=(n+MIND_NODES.length)%MIND_NODES.length;moonView();scheduleMoon()}
function scheduleQuote(){clearTimeout(quoteTimer);if(!quotePaused)quoteTimer=setTimeout(()=>{if(motionAllowed()&&!$('#panel').open){recommendation=(recommendation+1)%RECOMMENDATIONS.length;quoteView()}scheduleQuote()},30000)}
function quoteView(){
 let q=RECOMMENDATIONS[recommendation];
 $('#quote').innerHTML=`<blockquote>“${loc(q)}”</blockquote><div class="author"><b>${q.name}</b><small>${q.title}</small></div>`;
 all('[data-quote]').forEach(a=>a.setAttribute('aria-pressed',+a.dataset.quote===recommendation));const control=$('[data-quote-pause]');if(control){control.textContent=quotePaused?L('Play','เล่นต่อ'):L('Pause','หยุด');control.setAttribute('aria-label',quotePaused?L('Resume recommendations','เล่นคำแนะนำต่อ'):L('Pause recommendations','หยุดคำแนะนำชั่วคราว'))}
}
function renderContent(){
 const study=L('Selected work','ผลงานที่คัดสรร');
 $('#content').innerHTML=`
 <section id="work" class="block">
   <div class="section-head">${heading(L('Case studies','กรณีศึกษา'),study)}
   ${filters('filter',[['all','All','ทั้งหมด'],['product','Product','ผลิตภัณฑ์'],['fintech','Fintech','ฟินเทค'],['community','Community','ชุมชน']],workFilter)}</div>
   <div id="caseList" class="case-grid"></div>
 </section>
 <section id="services" class="block split">
   ${heading(L('Expertise','ความเชี่ยวชาญ'),L('What I do','งานที่เคธทำ'))}
   <div class="rows">${serviceList().map(d=>`<details open><summary><span>${d.title}</span>${detailsToggle()}</summary><p>${d.desc}</p>${tags([d.forVal,d.engVal])}</details>`).join('')}</div>
 </section>
 <section id="journey" class="block">
   <div class="section-head">${heading(L('Career journey','เส้นทางการทำงาน'),L('Experience','ประสบการณ์'))}
   ${filters('period',[['all','All Experience','ประสบการณ์ทั้งหมด'],['work','Work Experience','การทำงาน'],['growth','Training & Appointments','การอบรมและตำแหน่งที่ได้รับ']],periodFilter)}</div>
   <div id="career"></div>
 </section>
 <section id="games" class="block games">
   <div class="section-head">${heading(L('In development','อยู่ระหว่างพัฒนา'),L('Game projects','โปรเจกต์เกม'))}${ext(linkedin,L('Follow on LinkedIn','ติดตามบน LinkedIn'))}</div>
   <div class="game-grid">${GAME_PROJECTS.map((game,i)=>`<article class="game-card"><button data-game="${i}" aria-label="${loc(game).title}"><span class="game-cover"><canvas width="256" height="192" aria-hidden="true"></canvas></span></button><details open><summary><span>${loc(game).title}</span>${detailsToggle()}</summary><p>${loc(game).desc}</p>${tags(loc(game).tags)}<div class="game-actions"><button class="link" data-game="${i}">${L('View project','ดูโปรเจกต์')}</button>${game.url?ext(game.url,L('Visit Forgotten Island','เปิดเว็บ Forgotten Island'),'island-link'):''}</div></details></article>`).join('')}</div>
 </section>
 <section id="awards" class="block split">
  <div>${heading(L('Recognition','เกียรติประวัติ'),L('Awards &<br>credentials','รางวัลและ<br>คุณวุฒิ'))}
  ${ext(linkedin+'details/certifications/',L('Credentials on LinkedIn','ดูใบรับรองบน LinkedIn'))}</div>
  <div class="credential-groups">${credentialsView()}</div>
 </section>
 <section id="events" class="block">
  <div class="section-head">${heading(L('Beyond work','กิจกรรมและชุมชน'),L('Events','กิจกรรม'))}${filters('event',[['all','All','ทั้งหมด'],['industry','Industry','สายงาน'],['training','Training','อบรม'],['esport','Esports','อีสปอร์ต'],['university','Campus','มหาวิทยาลัย'],['mv','Music','ดนตรี'],['volunteer','Volunteer','จิตอาสา']],eventFilter)}</div>
  <div class="rows timeline" id="eventList"></div>
 </section>
 <section id="about" class="block about">
 <div class="profile-art"><img src="art/case5.webp" width="1100" height="980" loading="lazy" alt=""></div>
 <div>${heading(L('Bangkok, Thailand','กรุงเทพฯ ประเทศไทย'),L('About Kathy','รู้จักเคธ'))}
 <p>${L('I’m Kittiya Asaisart. I was three when I first got curious about computers. That curiosity took me from networks and software development to managing products, teaching generative AI and building indie games.','เคธ กฤตติยา อาศัยศาสน์ค่ะ เคธเริ่มสนใจคอมพิวเตอร์ตั้งแต่อายุ 3 ขวบ ความสนใจนี้พาเคธจากงานเครือข่ายและพัฒนาซอฟต์แวร์ มาสู่การดูแลผลิตภัณฑ์ การสอน Generative AI และการพัฒนาเกมอินดี้')}</p>
 <p>${L('At my family’s clinic, I put that experience to work on a familiar problem. Appointments lived on paper. I worked with a developer to build a digital queue that the team now uses every day.','ที่คลินิกของครอบครัว เคธนำประสบการณ์ด้านผลิตภัณฑ์มาแก้ปัญหาที่เจอทุกวัน จากที่เคยจดคิวบนกระดาษ เคธทำงานร่วมกับนักพัฒนาจนได้ระบบจองคิวดิจิทัลที่ทีมใช้จริงในคลินิก')}</p>
 <div class="rows"><details open><summary>${L('Education at KMITL','การศึกษาที่ สจล.')}${detailsToggle()}</summary>
 <p>${L('B.Sc. in Information Technology, King Mongkut’s Institute of Technology Ladkrabang (2015-2018). I joined through the Science Talent quota (Type 2), focused on networks and systems, and completed a project on wireless network positioning using RSSI and ED.','จบวิทยาศาสตรบัณฑิต สาขาเทคโนโลยีสารสนเทศ สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง (2015-2018) เข้าศึกษาผ่านโควตาความสามารถพิเศษทางวิทยาศาสตร์ ประเภท 2 เน้นด้านเครือข่ายและระบบ โครงงานจบเกี่ยวกับการระบุตำแหน่งบนเครือข่ายไร้สายด้วย RSSI และ ED')}</p>${tags(['Network & Systems','Python / C / SQL','UX/UI & Agile'])}</details>
 <details open><summary>${L('Continuing education','การเรียนรู้เพิ่มเติม')}${detailsToggle()}</summary><p>${L('I studied advanced AI programming for drones, robots and IoT, and NVIDIA AI for All through BOI and NVIDIA programs. My DSD courses include UX/UI design, trainer development, professional emceeing, barista skills and bartending.','เคธเรียนการเขียนโปรแกรม AI ขั้นสูงสำหรับโดรน หุ่นยนต์และ IoT รวมถึง NVIDIA AI for All ในหลักสูตรของ BOI และ NVIDIA และอบรมกับกรมพัฒนาฝีมือแรงงานด้าน UX/UI การเป็นเจ้าหน้าที่ฝึกอบรม พิธีกร บาริสต้าและบาร์เทนเดอร์')}</p></details></div>
 </div></section>
 <section id="endorsements" class="block quotes">
 ${eyebrow(L('Recommendations','เสียงจากเพื่อนร่วมงาน'))}
 <div id="quote" aria-live="polite" aria-atomic="true"></div>
 <div class="quote-nav"><button data-quote-step="-1" aria-label="${L('Previous recommendation','คำแนะนำก่อนหน้า')}">‹</button><button data-quote-pause>${quotePaused?L('Play','เล่นต่อ'):L('Pause','หยุด')}</button><button data-quote-step="1" aria-label="${L('Next recommendation','คำแนะนำถัดไป')}">›</button></div><div class="selectors">${RECOMMENDATIONS.map((q,i)=>`<button data-quote="${i}" aria-label="${q.name}">${q.initials}</button>`).join('')}</div>
 ${ext(linkedin+'details/recommendations/',L('Read on LinkedIn','คำแปลภาษาไทย · อ่านต้นฉบับบน LinkedIn'))}
 </section>
 <section id="ask-ai" class="block end">
 <div>${eyebrow(L('Contact','ช่องทางติดต่อ'))}<h2>${L('Let’s talk','คุยกับเคธ')}</h2><div class="actions">${button('contact',icon('message')+L('Contact Kathy','ติดต่อเคธ'),'pill primary')}${button('ask',icon('star')+L('Ask about Kathy','ถามเรื่องเคธ'))}</div></div>
 </section>`;
 $('#foot').innerHTML=`<a class="logo" href="#mind-universe"><img src="mark.svg" alt="Kittiya Asaisart"></a><div><a href="mailto:${mail}">${mail}</a>${ext(linkedin,'LinkedIn','')}<a href="#mind-universe">${L('Back to top','กลับด้านบน')}</a></div>`;
 workView();careerView();eventsView();quoteView();moonView();scheduleMoon();scheduleQuote();
 all('.game-cover canvas').forEach(paintGame);
 all('.block').forEach(el=>observer.observe(el));
}
const observer=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('reveal');observer.unobserve(en.target)}}),{rootMargin:'0px 0px -4% 0px'});
const panel=$('#panel');
function show(markup,type=''){
 panel.className=type;$('#panelBody').innerHTML=markup;
 if(!panel.open)panel.showModal();else if(!panel.contains(document.activeElement))$('.close').focus({preventScroll:true});
 panel.scrollTop=0;
}
const panelHead=(k,title)=>eyebrow(k)+`<h2 id="panelTitle">${title}</h2>`;
function showCase(n){
 const d=loc(CASE_STUDIES[n]);
 show(`${panelHead(d.period,d.title)}<p>${d.summary}</p>${tags(d.tags)}<h3>${L('The challenge','โจทย์')}</h3><p>${d.problem}</p><h3>${L('My role','สิ่งที่เคธทำ')}</h3><ul>${d.action.map(a=>`<li>${a}</li>`).join('')}</ul><h3>${L('Outcome','ผลลัพธ์')}</h3><p>${d.result}</p>${button('contact',L('Discuss this project','พูดคุยเกี่ยวกับงานนี้'))}`);
}
function showNode(n){
 let m=MIND_NODES[n],d=loc(m);
 show(`${panelHead(d.category.replace(/^\d+ · /,''),d.title)}<p>${d.desc}</p>${tags(d.chips)}<a class="pill primary" href="#${m.targetSection}">${d.cta}</a>
 <div class="node-index"><h3>${L('Explore my universe','สำรวจเรื่องราวของเคธ')}</h3>${MIND_NODES.map((a,i)=>`<button data-node="${i}" aria-pressed="${n===i}">${loc(a).short}</button>`).join('')}</div>`);
}
function showGame(n){
 const g=GAME_PROJECTS[n],d=loc(g);
 show(`${panelHead(d.status,d.title)}<div class="game-cover"><canvas width="256" height="192"></canvas></div><p>${d.desc}</p>${tags(d.tags)}${g.url?ext(g.url,L('Visit Forgotten Island','เปิดเว็บ Forgotten Island'),'pill primary'):ext(linkedin,L('Follow on LinkedIn','ติดตามบน LinkedIn'),'pill glass')}`,'game-modal');
 paintGame($('#panelBody canvas'),n);
}


// Small, original pixel-art vignettes for the games
function paintGame(cv,n){
 let g=cv.getContext('2d'),seed=147+n,rand=()=>(seed=seed*48271%2147483647)/2147483647;
 function box(x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
 function ellipse(x,y,w,h,col){for(let j=-h;j<=h;j++){let r=Math.round(w*Math.sqrt(1-j*j/(h*h)));box(x-r,y+j,r*2+1,1,col)}}
 function shade(y,h,cols){
  let grd=g.createLinearGradient(0,y,0,y+h);
  cols.forEach((c,i)=>grd.addColorStop(i/(cols.length-1),c));box(0,y,256,h,grd)
 }
 let skies=[['#261562','#6950bb','#eb99dd'],['#488dd3','#7fe4fd','#ffecd1'],['#140f47','#795db4','#e89094','#ffc273']][n];
 shade(0,192,skies);
 const stars=n===1?18:120;
 for(let i=0;i<stars;i++){let x=rand()*256,y=rand()*139;box(x,y,1,1,'#fff9cf');if(i%9===0){box(x-2,y,5,1,'#fff9cf');box(x,y-2,1,5,'#fff9cf')}}
 const sunX=n===1?74:165;
 if(n)ellipse(sunX,n===1?50:84,n===1?22:33,n===1?22:33,n===1?'#fffadb':'#ffe796');
 for(let j=0;j<16;j++){
  let x=rand()*256,y=rand()*99+17;
  for(let k=0;k<10;k++){let z=rand()*13;box(x+rand()*51,y-z,rand()*26+7,z+1,n===1?'#ffffffe0':'#ffceef33')}
 }
 if(n===0){
  for(let i=0;i<22;i++){let x=rand()*256,y=150+rand()*57;ellipse(x,y,42,21,'#b5a0f3');ellipse(x,y+6,42,21,'#8062c9')}
  let tiles=['ก','ข','ค'];
  g.font='bold 33px Thai, sans-serif';g.textAlign='center';
  for(let i=0;i<3;i++){
   let x=i*60+41,y=i===1?49:74;
   box(x-2,y,57,63,'#483281');box(x,y-2,53,66,'#483281');box(x,y+3,53,57,'#cb7a68');box(x+2,y+1,49,55,'#ecac73');box(x,y+3,53,47,'#ffe3a1');box(x+2,y,49,51,'#fff4c5');box(x+2,y+1,49,3,'#fffde8');
   g.fillStyle='#653a84';g.fillText(tiles[i],x+27,y+36);
  }
  for(let [x,y] of [[34,60],[92,131],[185,53],[157,145]]){box(x-6,y,13,2,'#ffda78');box(x,y-6,2,13,'#ffda78');box(x-2,y-2,6,6,'#fffbb1')}
  return;
 }
 let night=n===2;
 for(let j=0;j<2;j++)for(let x=0;x<256;x++){
  let y=109+6*j+Math.sin(x*.06+j)*5-Math.abs(Math.sin(.045*x+j))**2*17+rand()*4;
  box(x,y,1,48,(night?['#774279','#533775']:['#69bed5','#44a8b9'])[j])
 }
 shade(116,76,night?['#eb91a2','#684fa0','#211a58']:['#50cfd8','#10abbf','#1470a4']);
 for(let i=0;i<425;i++){
  let x=rand()*256,y=rand()*76+116;
  box(x,y,rand()*8+1,1,Math.abs(x-sunX)<rand()*43?'#fff4b796':'#e6ffff58')
 }
 if(night){
   for(let x=0;x<215;x++){
    let h=15*Math.sin(x*.017)+9*Math.sin(x*.071)+20*Math.exp(-((x-87)**2)/1200)+rand()*4;
    box(x,137-h,1,h+3,'#251d51')
   }
   function ruins(x,y,s){
    box(x,y,12,55,'#251d51');box(x-3,y,18,5,'#271e50');box(x+10,y+4,2,28,'#c66e88');box(x+3,y+4,2,27,'#42306b');
    if(s)box(x+4,y+8,4,10,'#84e7dc')
   }
   ruins(70,56,1);ruins(108,56,1);ruins(142,91);ruins(34,84);
   box(63,50,66,8,'#21194d');box(69,45,51,5,'#2e225c');box(78,41,34,4,'#352765');
   for(let i=0;i<35;i++)box(65+rand()*62,50,rand()*3+1,rand()*15+2,'#282052');
   for(let i=0;i<12;i++)box(84-i*1.5,98+i*3,22+i*3,2,'#544077');
   ellipse(95,78,6,8,'#65e9ff');ellipse(95,78,3,6,'#bbffff');
   box(140,127,4,10,'#161234');box(139,125,5,4,'#161234');box(143,129,7,2,'#ff7279');
   for(let x=0;x<256;x++){let h=7+49*(Math.abs(x-128)/128)**4+rand()*8;box(x,192-h,1,h,'#141039')}
 }else{
   ellipse(127,140,88,20,'#c3ffee');ellipse(127,138,82,19,'#dd925a');ellipse(127,134,82,19,'#ffdf98');ellipse(125,125,69,18,'#85ba55');ellipse(125,121,69,14,'#b7df60');
   for(let i=0;i<21;i++){let x=rand()*70+127,y=rand()*12+110;ellipse(x,y,9,8,'#258e60');ellipse(x,y-4,8,7,'#55c064')}
   for(let j=0;j<2;j++){
    let x=j===0?79:174,y=j===0?67:81;
    for(let i=0;i<60-j*14;i++){box(x+Math.sin(i*.05)*7,y+i,7,2,'#864745');box(x+Math.sin(i*.05)*7,y+i,4,2,i%7<5?'#bf6c44':'#e0a75b')}
    for(let i=0;i<7;i++)for(let a=0;a<35;a++){
     let s=i/6*Math.PI*2;
     box(x+Math.cos(s)*a,y+Math.sin(s)*a*.62+a*a*.017-a*.38,5,7-a*.11,a<18?'#259a52':'#0e845c');
     box(x+Math.cos(s)*a,y+Math.sin(s)*a*.62+a*a*.017-a*.38-2,5,3,'#83d954')
    }
   }
   ellipse(124,128,20,4,'#6aa451');
   box(110,103,28,23,'#a45d43');box(111,86,8,16,'#a45d43');box(130,86,8,16,'#a45d43');box(108,94,32,19,'#a45d43');box(110,95,28,16,'#ffb250');box(112,91,6,7,'#ffb250');box(131,91,6,7,'#ffb250');
   box(116,111,17,15,'#fff6cf');box(113,123,7,5,'#fff6cf');box(129,123,7,5,'#fff6cf');box(114,100,3,5,'#512c40');box(131,100,3,5,'#512c40');box(122,104,4,2,'#512c40');box(121,94,6,4,'#c87040');box(123,108,2,2,'#a45d43')
 }
}
document.fonts.load('bold 33px Thai','ก').then(()=>{let cv=$('.game-cover canvas');if(cv)paintGame(cv,0)});
// Contact and the bilingual, local portfolio guide
const prompts=[['What’s Kathy’s background?','ขอสรุปประวัติเคธ'],['Which products has she worked on?','เคธทำผลงานอะไรบ้าง'],['Tell me about her games','เล่าเรื่องเกมของเคธ'],['What is her AI examiner role?','เคธเป็นผู้ทดสอบด้าน AI อย่างไร'],['What do colleagues say?','เพื่อนร่วมงานพูดถึงเคธอย่างไร']];
function contact(){
 let transcript=historyLog.map(m=>m.text).join('\n\n');
 let body=L('Hi Kathy,\n\nI saw your portfolio and wanted to follow up on our conversation.\n\n','สวัสดีค่ะเคธ\n\nอยากคุยเพิ่มเติมเกี่ยวกับเรื่องนี้ค่ะ\n\n')+transcript;
 show(`${panelHead(L('Bangkok, Thailand','กรุงเทพฯ ประเทศไทย'),L('Let’s talk','ติดต่อเคธ'))}
 <div class="reach"><a href="mailto:${mail}">${icon('mail')}${mail}</a>${button('copy',icon('copy'),'circle')}</div>
 ${ext(linkedin,icon('in')+'linkedin.com/in/ayittik','reach')}
 ${button('ask',icon('star')+L('Ask about Kathy','ถามเรื่องเคธ'),'reach')}
 ${historyLog.length?`<details class="transcript"><summary>${L('Include this conversation','แนบบทสนทนานี้')}${detailsToggle()}</summary><textarea id="messages" readonly rows="6"></textarea><div class="inline"><a class="pill primary" id="draft">${L('Open email','เปิดอีเมล')}</a>${button('transcript',L('Copy text','คัดลอกข้อความ'),'link')}</div></details>`:''}
 <span id="feedback" role="status"></span>`,'contact-modal');
 $('[data-action=copy]').ariaLabel=L('Copy email','คัดลอกอีเมล');
 if(transcript){$('#messages').value=body;$('#draft').href='mailto:'+mail+'?subject='+encodeURIComponent(L('Hello Kathy','สวัสดีค่ะเคธ'))+'&body='+encodeURIComponent(body)}
}
async function copy(value){
 let ok=false;
 try{await navigator.clipboard.writeText(value);ok=true}catch{let field=document.createElement('textarea');field.value=value;panel.append(field);field.select();ok=document.execCommand('copy');field.remove()}
 $('#feedback').textContent=ok?L('Copied','คัดลอกแล้ว'):L('Select the text to copy it.','เลือกข้อความเพื่อคัดลอก');
}
function ask(){
 show(`${panelHead(L('Portfolio Q&A','ถามตอบจากพอร์ตโฟลิโอ'),L('Ask about Kathy','ถามเรื่องเคธ'))}
 <p class="explain">${L('Answers come from this portfolio. For anything else, contact Kathy directly.','คำตอบมาจากข้อมูลในพอร์ตโฟลิโอนี้ หากมีคำถามอื่น ติดต่อเคธได้โดยตรงค่ะ')}</p>
 <div id="chat" aria-live="polite"></div>
 <div id="suggestions">${prompts.map((p,i)=>`<button data-prompt="${i}">${bi(p)}</button>`).join('')}</div>
 <form id="ask-form"><input id="question" autocomplete="off" required maxlength="350" aria-label="${L('Your question','คำถาม')}" placeholder="${L('Ask a question…','พิมพ์คำถาม…')}"><button>${L('Ask','ถาม')}</button></form>${button('contact',L('Contact Kathy','ติดต่อเคธ'),'link')}`,'contact-modal ask-modal');
 historyLog.forEach(message);
 $('#ask-form').onsubmit=ev=>{ev.preventDefault();let field=$('#question');reply(field.value.trim());field.value=''};
}
function message(m){
 let elem=document.createElement('div');elem.className=m.role;
 if(m.role==='visitor')elem.textContent=m.text;
 else elem.innerHTML=m.html;
 $('#chat').append(elem);$('#chat').scrollTop=$('#chat').scrollHeight
}
function reply(q,preset){
 if(!q)return;
 let lower=q.toLowerCase(),index=preset??KNOWLEDGE_BASE.findIndex(a=>a.keys.some(key=>key.length<=3&&/^[a-z]/.test(key)?lower.split(/[^a-z]+/).includes(key):lower.includes(key)));
 let ans;
 if(preset==null&&/email|contact|ติดต่อ|อีเมล/i.test(q))ans=mail+' · linkedin.com/in/ayittik';
 else if(preset===3||(/generative|\bai\b|เอไอ|ผู้ทดสอบ/i.test(q)&&index<0))ans=loc(SERVICES_DATA[1]).desc+'<br><br>'+loc(DUAL_TIMELINE_DATA[0].growth[0]).bullets.join(' ');
 else if(preset==null&&/education|university|ศึกษา|เรียนที่/.test(lower))ans=loc(DUAL_TIMELINE_DATA.at(-1).growth[0]).bullets.join(' ');
 else if(index>=0)ans=loc(KNOWLEDGE_BASE[index]);
 else ans=L('I couldn’t find that in this portfolio. Try one of the questions below or contact Kathy directly.','ไม่พบคำตอบในพอร์ตโฟลิโอ ลองเลือกคำถามด้านล่างหรือติดต่อเคธโดยตรงได้ค่ะ');
 const a={role:'visitor',text:q},b={role:'answer',html:ans,text:ans.replace(/<br>/g,'\n').replace(/<[^>]+>/g,'')};
 historyLog.push(a,b);message(a);message(b);$('#chat').scrollTop=Math.max(0,$('#chat').lastChild.previousElementSibling.offsetTop)
}


// A short, user-controlled story synchronized with the three formations.
const actions={contact,ask,close:()=>panel.close(),copy:()=>copy(mail),transcript:()=>copy($('#messages').value)};
function setLang(l){
 let current=all('main > section, #content > section').findLast(a=>a.getBoundingClientRect().top<120),offset=current?.getBoundingClientRect().top;
 lang=l;document.documentElement.lang=l;
 all('[data-i]').forEach(el=>el.innerHTML=(lang==='en'?enCopy:thCopy)[el.dataset.i]);
 all('.languages button').forEach(el=>el.setAttribute('aria-pressed',l===el.lang));
 renderContent();if(current&&current.id!=='mind-universe')scrollBy({top:$('#'+current.id).getBoundingClientRect().top-offset,behavior:'instant'});
 try{localStorage.setItem('kathy-lang',lang)}catch{}
}
function menu(value){$('#header').classList.toggle('open',value);$('.burger').setAttribute('aria-expanded',value)}
document.addEventListener('click',ev=>{
 const a=ev.target.closest('button,a');
 if(a?.classList.contains('burger')){menu(!$('#header').classList.contains('open'));return}
 menu(false);
 if(ev.target===panel){panel.close();return}
 if(!a)return;
 const d=a.dataset;
 if(a.matches('a[href^="#"]')){if(panel.open)panel.close()}
 if(a.closest('.languages')){setLang(a.lang);return}
 if(d.action&&actions[d.action]){actions[d.action]();return}
 if('scene' in d){if(scrollY>15&&$('.hero').offsetHeight<=innerHeight+3)scrollTo({top:0,behavior:'instant'});window.sceneChange(+d.scene);return}
 if('node' in d){setMoon(+d.node);showNode(+d.node);return}
 if('moonStep' in d){setMoon(selectedMoon+Number(d.moonStep));return}
 if('moonPause' in d){setMotion(!moonPaused);return}
 if('case' in d){showCase(+d.case);return}
 if('game' in d){showGame(+d.game);return}
 if('prompt' in d){reply(bi(prompts[d.prompt]),+d.prompt);return}
 if('quote' in d){recommendation=+d.quote;quoteView();scheduleQuote();return}
 if('quoteStep' in d){recommendation=(recommendation+Number(d.quoteStep)+RECOMMENDATIONS.length)%RECOMMENDATIONS.length;quoteView();scheduleQuote();return}
 if('quotePause' in d){quotePaused=!quotePaused;quoteView();scheduleQuote();return}
 if(a.closest('.filters')){
  a.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===a));
  if(d.filter){workFilter=d.filter;workView()}
  if(d.event){eventFilter=d.event;eventsView()}
  if(d.period){periodFilter=d.period;careerView()}
 }
});
addEventListener('keydown',ev=>{if(ev.key==='Escape')menu(false)});
function nav(){
 $('#header').classList.toggle('scrolled',scrollY>48);
 const links=all('#navigation a'),current=links.findLast(a=>$(a.hash)?.getBoundingClientRect().top<innerHeight*.33);
 if(current&&activeGroup!==current.hash){
  links.forEach(a=>{a.classList.toggle('active',a===current);if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});activeGroup=current.hash
 }
}
addEventListener('scroll',nav,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){scheduleMoon();scheduleQuote()}});
let initial='en';try{if(localStorage.getItem('kathy-lang')==='th')initial='th'}catch{}
setLang(initial);nav();window.kathyMoonView=moonView;
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
})();
