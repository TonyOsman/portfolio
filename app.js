const clock = new Intl.DateTimeFormat('en-GB',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit',second:'2-digit'})
function tick(){document.querySelector('time').textContent=clock.format(new Date())+' BRT'}
tick()
setInterval(tick,1000)
const jobs=[
['Aug 2026 — Present','Amazon','Software Development Engineer Intern','On the Brazil Financial Technology team, I build software that helps reconcile financial records and meet Brazilian tax reporting requirements.'],
['Jul 2025 — Aug 2026','Oracle','GenO ERP Consultant','I built SQL pipelines and AI agents for Oracle Fusion Cloud and connected logistics systems to Oracle Cloud Infrastructure.'],
['Mar — Jul 2025','Exed Consulting','SAP TM Consultant','I modeled routing workflows and connected enterprise logistics platforms to SAP Transportation Management.'],
['Oct 2023 — Jan 2025','MasterMix Distribuidora','Ecommerce Manager','I launched the company’s first direct-to-consumer sales channel and automated pricing and inventory updates across marketplaces.'],
['Aug 2023 — Aug 2027 (expected)','FIAP','B.Sc. Computer Information Systems','My studies in São Paulo focus on software engineering, distributed systems and DevOps.']]
const projects=[
['Spotify-Analytics-Platform','Spotify Analytics','Explore listening habits and curate playlists. Background jobs sync Spotify data and report progress in real time.','Java · Spring Boot · Next.js · Redis'],
['solar-shield','Solar Shield','Monitor space weather using NASA data and a set of Java services that exchange events through RabbitMQ.','Java · RabbitMQ · Redis · Docker'],
['Continuum-Calendar','Continuum','Schedule events on a continuous horizontal timeline that syncs changes in both directions with Google Calendar.','Google Calendar · Supabase']]
document.querySelector('#jobs').innerHTML=jobs.map(([date,name,title,body],i)=>`<details ${i?'':'open'}><summary><small>${date}</small><strong>${name}</strong><b>+</b></summary><article><h3>${title}</h3><p>${body}</p></article></details>`).join('')
document.querySelector('#work').innerHTML=projects.map(([slug,name,body,stack],i)=>`<a href="https://github.com/TonyOsman/${slug}"><small>0${i+1}</small><strong>${name}</strong><svg><use href="#arrow"/></svg><article><p>${body}</p><small>${stack}</small></article></a>`).join('')
const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('visible',e.isIntersecting)))
document.querySelectorAll('h2').forEach(el=>observer.observe(el))
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
addEventListener('scroll',()=>{if(scrollY<innerHeight*1.5)document.documentElement.style.setProperty('--shift',scrollY*.23+'px')},{passive:true})
}
