{
const nav=document.getElementById('nav'),mt=document.getElementById('mt');
const menu=on=>{nav.classList.toggle('on',on);mt.setAttribute('aria-expanded',on);mt.textContent=on?'Fermer':'Menu'};
mt.addEventListener('click',()=>menu(!nav.classList.contains('on')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});

const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if($('fil')){
/* ---------- Le fil : un trait unique, du logo jusqu'à la dernière étape ---------- */
const fil=$('fil'),svg=$('trait'),[f0,f1]=svg.querySelectorAll('path'),pts=[...document.querySelectorAll('.pt')];let len=0,marks=[],fh=0;
const coeur=(cx,cy,s)=>{const h=t=>{const S=Math.sin(t);return[cx+16*S**3/17*s,cy-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/17*s]},A=[],B=[];
  const X=cx-.02*s,Y=cy-.17*s,E=-2*Math.PI/3,tour=Math.PI*3.4;
  for(let i=0;i<=120;i++){const k=i/120,a=E-tour*(1-k),r=(.05+.31*k)*s;A.push([X+Math.cos(a)*r,Y+Math.sin(a)*r])}
  const p=A.at(-1),q=h(.8),c1=[p[0]+.17*s,p[1]-.1*s],c2=[q[0]-.12*s,q[1]+.03*s];
  for(let i=1;i<20;i++){const t=i/20,u=1-t;A.push([0,1].map(j=>u**3*p[j]+3*u*u*t*c1[j]+3*u*t*t*c2[j]+t**3*q[j]))}
  for(let i=0;i<=120;i++)A.push(h(.8+i/120*(Math.PI-.8)));
  for(let i=0;i<=100;i++)B.push(h(Math.PI+i/100*(Math.PI-1)));return[A,B]};
const line=p=>p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');
const trace=()=>{const o=fil.getBoundingClientRect();if(!o.width)return;fh=o.height;
  const at=e=>{const r=e.getBoundingClientRect();return[r.left-o.left+r.width/2,r.top-o.top+r.height/2,r]};
  const c=at($('coeur')),s=Math.min(c[2].width,c[2].height)*.47,P=pts.map(at),mob=o.width<861,last=at($('fin'));
  const[A,B]=coeur(c[0],c[1],s);let d='M'+line([...A,...B,...[...B].reverse()]),x=c[0],y=c[1]+s;const stops=[];
  const go=(X,Y)=>{const m=(Y-y)/2;d+=`C${x} ${y+m} ${X} ${Y-m} ${X} ${Y}`;x=X;y=Y};
  P.forEach((p,i)=>{if(!mob&&!i)go(p[0]+14,Math.max(y+80,p[1]-230));if(!mob&&i){const w=(i%2?1:-1)*Math.min(46,o.width*.035);go(p[0]+w,(y+p[1])/2)}go(p[0],p[1]);f0.setAttribute('d',d);stops.push(f0.getTotalLength())});
  const S=mob?74:92,cx=o.width/2,cy=last[2].top-o.top+150;const[U,V]=coeur(cx,cy,S);U.reverse();V.reverse();d+=`C${x} ${y+(V[0][1]-y)*.6} ${V[0][0]+S*.75} ${V[0][1]-S*.1} ${V[0]}L`+line([...V,...U]);
  f0.setAttribute('d',d);f1.setAttribute('d',d);len=f1.getTotalLength();marks=[[0,.0]];
  marks=P.map((p,i)=>[p[1],stops[i]]).concat([[cy+S,len]]);marks.unshift([c[1]+s,Math.max(1,stops[0]-(P[0][1]-c[1]-s)*1.12)]);
  f1.style.strokeDasharray=len;paint()};
let intro=calm?1:0;
const paint=()=>{if(!len||!fil.offsetParent&&!fil.getClientRects().length)return;const y=innerHeight*.62-fil.getBoundingClientRect().top;let l=marks[0][1];
  for(let i=1;i<marks.length;i++){const[a,b]=[marks[i-1],marks[i]];if(y>=b[0])l=b[1];else{if(y>a[0])l=a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);break}}
  const end=scrollY+innerHeight>=document.documentElement.scrollHeight-4;if(end||y>=marks.at(-1)[0])l=len;l*=intro;
  if(calm)l=len;f1.style.strokeDashoffset=len-l;pts.forEach((p,i)=>p.classList.toggle('on',l>=marks[i+1][1]-4))};
const debut=()=>{if(calm)return;const t0=performance.now();const f=t=>{intro=Math.min(1,Math.max(0,(t-t0)/1800));intro=1-(1-intro)**3;paint();if(intro<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
let vu=false;const ro=new ResizeObserver(()=>{trace();if(!vu&&fil.offsetWidth){vu=true;debut()}});ro.observe(fil);document.fonts?.ready.then(trace);addEventListener('scroll',paint,{passive:true});

}
if($('qui')){
/* ---------- La phrase ---------- */
const VILLE={lille:['à Lille','lille'],idf:['en Île-de-France','idf'],orleans:['à Orléans','orleans'],tours:['à Tours','tours'],angers:['à Angers','angers'],nantes:['à Nantes','nantes'],bordeaux:['à Bordeaux','bordeaux'],toulouse:['à Toulouse','toulouse'],montpellier:['à Montpellier','montpellier'],marseille:['à Marseille','sud'],autre:['ailleurs en France','contact']};
const QUI={etu:'des études de santé',int:'mon internat',pro:'un métier de soignant',aut:'autre chose que du soin'},BUT={pro:'progresser',ren:'rencontrer du monde',don:'donner de mon temps',sou:'soutenir vos actions'};
const TARIF={etu:'L’adhésion étudiante est à 30 € par an.',int:'L’adhésion interne est à 70 € par an.',pro:'L’adhésion professionnelle est à 70 € par an.',aut:'Nos actions pour le grand public sont ouvertes sans adhésion.'};
const REP={
etu:{pro:['Du tutorat, des concours blancs et quelqu’un devant vous','Dès la première année, vous travaillez avec des étudiants qui viennent de passer par là. Le parcours omassien ajoute un parrain, des tuteurs et une promotion, sur candidature.'],ren:['Une communauté dans votre filière','Médecine, pharmacie, odontologie, psychologie, kiné, soins infirmiers : vous retrouvez votre filière, et vous en croisez d’autres.'],don:['Le terrain, dès vos premières années','Stands de prévention, journées de dépistage, formations aux premiers secours : votre aide compte avant même votre diplôme.'],sou:['Votre adhésion est déjà un soutien','L’OMAS ne dépend d’aucune subvention publique. Chaque adhésion porte ses actions.']},
int:{pro:['Un réseau qui a déjà fait votre internat','Le soutien de votre filière et l’expérience de professionnels installés, à portée de message.'],ren:['Une ville nouvelle, un réseau déjà là','L’internat vous fait changer de ville. L’OMAS vous y attend, avec des évènements et de l’entraide entre pairs.'],don:['Tendez la main à celui qui vous suit','Un étudiant de votre filière prépare ce que vous venez de réussir. Devenez son tuteur ou son parrain.'],sou:['Votre adhésion est déjà un soutien','L’OMAS ne dépend d’aucune subvention publique. Chaque adhésion porte ses actions.']},
pro:{pro:['Votre filière, à chaque étape de votre carrière','Des premiers remplacements à l’installation, vous échangez avec des confrères et des consœurs de votre filière.'],ren:['Des soignants de toutes les filières','Vous avez un accès prioritaire aux évènements nationaux et aux rencontres entre professionnels.'],don:['Votre expérience a déjà un destinataire','Parrainez un étudiant, tenez un stand de dépistage ou animez une conférence dans votre ville.'],sou:['Des actions indépendantes, grâce à vous','L’OMAS ne dépend d’aucune subvention publique. Votre don finance la prévention, les dépistages et les formations.']},
aut:{pro:['Apprenez les gestes qui sauvent','Nos formations aux premiers secours sont gratuites et ouvertes à tous, sans aucune connaissance médicale.'],ren:['Des conférences ouvertes à tous','Venez écouter, poser vos questions et parler de santé avec des soignants.'],don:['Il n’y a pas que des soignants sur un stand','Accueil, logistique, organisation : proposez votre aide à l’équipe la plus proche.'],sou:['La santé est l’affaire de tous','Un don libre, ou un partenariat à partir de 200 € par an pour les entreprises et les institutions.']}};
const HA='https://www.helloasso.com/associations/omas-organisation-musulmane-des-acteurs-de-sante/';
const sel=[...document.querySelectorAll('.ch select')];
const fill=(s,o)=>{for(const k in o)s.add(new Option(Array.isArray(o[k])?o[k][0]:o[k],k))};
fill($('qui'),QUI);fill($('ou'),VILLE);fill($('but'),BUT);
const dire=()=>{const q=$('qui').value,v=$('ou').value,b=$('but').value,r=REP[q][b],mail=VILLE[v][1]+'@omas-france.com';
  sel.forEach(s=>s.previousElementSibling.textContent=s.selectedOptions[0].text);
  const phrase=`Je fais ${QUI[q]}, ${VILLE[v][0]}, et j’aimerais ${BUT[b]}.`;
  $('rt').textContent=r[0];$('rx').textContent=r[1];$('rp').textContent=TARIF[q];
  $('l1').textContent=phrase;$('l2').textContent=v==='autre'?'Il n’y a pas encore de localité près de moi. Par où commencer ?':'Quand puis-je vous rencontrer ?';
  const don=b==='sou'&&(q==='aut'||q==='pro'),A=$('ra');A.textContent=don?'Faire un don':q==='aut'?'Voir la page de l’OMAS sur HelloAsso':'Adhérer';A.href=HA+(don?'formulaires/6':q==='aut'?'':'adhesions/adherer-a-l-omas');
  $('rm').href=`mailto:${mail}?subject=${encodeURIComponent('Bonjour l’OMAS')}&body=${encodeURIComponent('Bonjour,\n\n'+phrase+' '+$('l2').textContent+'\n\nÀ bientôt,\n')}`;$('rm').textContent=mail};
sel.forEach(s=>s.addEventListener('change',dire));
document.querySelectorAll('.ex button').forEach(b=>b.addEventListener('click',()=>{const[q,v,g]=b.dataset.v.split(' ');$('qui').value=q;$('ou').value=v;$('but').value=g;dire()}));
dire();

}
if($('tap')){
/* ---------- Le geste : 30 compressions, entre 100 et 120 par minute ---------- */
const N=30,tap=$('tap'),dit=$('dit'),dots=$('dots');let T=[],ac=null,son=false,beat=0;
dots.innerHTML=Array.from({length:N},(_,i)=>{const a=i/N*Math.PI*2-Math.PI/2;return`<circle cx="${(200+186*Math.cos(a)).toFixed(1)}" cy="${(200+186*Math.sin(a)).toFixed(1)}" r="7"/>`}).join('');
const bpm=t=>{const g=t.slice(1).map((x,i)=>x-t[i]).sort((a,b)=>a-b);return g.length?Math.round(6e4/g[g.length>>1]):0};
const lbl=(b,t)=>{tap.querySelector('b').textContent=b;tap.querySelector('span').textContent=t};
const zero=()=>{T=[];[...dots.children].forEach(c=>c.classList.remove('on'));lbl(N,'appuyez en rythme');dit.textContent='Suivez la pulsation : 110 par minute.';$('re').hidden=true};
const press=()=>{if(T.length>=N)return;const n=performance.now();if(T.length&&n-T.at(-1)>3000)zero();T.push(n);dots.children[T.length-1].classList.add('on');tap.classList.add('dn');setTimeout(()=>tap.classList.remove('dn'),90);
  const v=bpm(T.slice(-7));
  if(T.length<N){lbl(N-T.length,T.length<4?'continuez':v+' par minute');if(T.length>3)dit.textContent=v<100?'Un peu plus vite.':v>120?'Un peu moins vite.':'C’est le bon rythme, gardez-le.';return}
  const m=bpm(T);lbl(m,'par minute');$('re').hidden=false;dit.textContent=m<100?`30 compressions à ${m} par minute. Visez entre 100 et 120, un peu plus vite.`:m>120?`30 compressions à ${m} par minute. Visez entre 100 et 120, un peu moins vite.`:`30 compressions à ${m} par minute : vous avez le rythme.`};
tap.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();tap.focus({preventScroll:true});press()});
tap.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')){e.preventDefault();if(!e.repeat)press()}});
tap.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType)press()});
$('re').addEventListener('click',()=>{zero();tap.focus()});
const bip=()=>{if(!son)return;const t=ac.currentTime+.02,o=ac.createOscillator(),g=ac.createGain();o.frequency.value=660;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.08)};
const coupe=()=>{son=false;clearInterval(beat);$('son').textContent='Entendre le rythme';$('son').setAttribute('aria-pressed',false)};
$('son').addEventListener('click',()=>{if(son)return coupe();try{ac??=new AudioContext();ac.resume();son=true;beat=setInterval(bip,6e4/110);$('son').textContent='Couper le son';$('son').setAttribute('aria-pressed',true)}catch{coupe()}});
zero();
addEventListener('hashchange',()=>setTimeout(()=>{if(son&&!tap.offsetParent)coupe()}));

}
/* Aperçu en une seule page : l'adresse #nom choisit la page affichée */
const pages=[...document.querySelectorAll('[data-page]')];
if(pages.length){
  const show=()=>{const id=location.hash.slice(1),el=id?document.getElementById(id):null;if(id==='main')return;
    const page=el?.closest('[data-page]')||pages[0];pages.forEach(p=>p.hidden=p!==page);
    nav.querySelectorAll('a[href^="#"]').forEach(a=>a.getAttribute('href')==='#'+page.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    el&&el!==page?el.scrollIntoView():scrollTo(0,0)};
  addEventListener('hashchange',show);show();
}
}
