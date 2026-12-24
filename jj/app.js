
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);

const vocab={"Júlia a Ján · 22. október 2027": "Júlia & Ján · 22 October 2027", "Svadobné oznámenie": "Wedding invitation", "Júlia a Ján": "Júlia & Ján", "Svadobné oznámenie Júlie Platkovej a Jána Škvaru, 22. októbra 2027 o 14:00 v Plavnici": "Júlia Platková and Ján Škvara, 22 October 2027 at 2:00 pm in Plavnica, Slovakia", "Otvoriť pozvánku": "Open invitation", "Pokračovať": "Continue", "Berieme sa": "We’re getting married", "22. októbra 2027": "22 October 2027", "Piatok · 14:00 · Plavnica": "Friday · 2:00 pm · Plavnica", "Júlia a Ján pri západe slnka": "Júlia and Ján at sunset", "Náš príbeh": "Our story", "Pozvánka": "Invitation", "Program": "Schedule", "Potvrdiť účasť": "RSVP", "Júlia a Ján pri mori": "Júlia and Ján by the sea", "Zásnubný prsteň": "Engagement ring", "„Náhoda to nebola, Boh nás priviedol k sebe a začal písať náš príbeh.“": "“It was no coincidence. God brought us together and began writing our story.”", "Teraz si povieme áno. Budeme radi, keď pri tom budete s nami.": "We’d love to have you by our side as we say “I do.”", "Piatok · 22. októbra 2027": "Friday · 22 October 2027", "Náš svadobný deň": "Our wedding day", "14:00 · Plavnica": "2:00 pm · Plavnica, Slovakia", "Obrad": "Ceremony", "Rímskokatolícky kostol": "Roman Catholic Church of", "Sedembolestnej Panny Márie": "Our Lady of Sorrows", "Mapa obradu ↗": "Ceremony map ↗", "16:30 · Rytro, Poľsko": "4:30 pm · Rytro, Poland", "Hostina": "Reception", "Mapa hostiny ↗": "Reception map ↗", "＋ Pridať do kalendára": "＋ Add to calendar", "Vstupná hala Willa Poprad v Rytre so schodiskom a žltými kreslami": "The lobby at Willa Poprad in Rytro", "Pozvanie k svadobnému stolu": "Wedding reception", "Budete pri tom?": "Will you join us?", "Dajte nám, prosím, vedieť do": "Please let us know by", "22. septembra 2027": "22 September 2027", ", či sa k nám pridáte.": " if you can join us.", "Odpovedať na pozvanie →": "RSVP →", "Naša pozvánka": "Our invitation", "Zväčšiť pozvánku": "Enlarge invitation", "Svadobné oznámenie Júlie a Jána na výšku": "Júlia and Ján’s wedding invitation", "Stiahnuť pozvánku": "Download invitation", "Kým si povieme áno": "Until we say “I do”", "Dní": "Days", "Hodín": "Hours", "Minút": "Minutes", "Sekúnd": "Seconds", "Tešíme sa na vás.": "We can’t wait to see you.", "Otvoriť obálku znova ↑": "Open the envelope again ↑", "Pozvánku vytvoril Ing. Ján Škvara – otvoriť digitálnu vizitku v novej karte": "Invitation by Ing. Ján Škvara – open digital business card in a new tab", "Pozvánku vytvoril": "Invitation by", "Zavrieť": "Close", "Svadobný obrad": "Wedding ceremony", "22. októbra 2027 · 14:00 – 15:00": "22 October 2027 · 2:00–3:00 pm", "Kostol Sedembolestnej Panny Márie": "Church of Our Lady of Sorrows", "Plavnica": "Plavnica, Slovakia", "Apple Kalendár": "Apple Calendar", "Google Kalendár": "Google Calendar", "Otvorte pozvánku v Safari. V náhľade udalosti klepnite na Pridať a potvrďte uloženie.": "Open the invitation in Safari. Tap Add in the event preview and confirm.", "Náhľad pozvánky": "Invitation preview", "Vaša odpoveď": "Your RSVP", "Meno a priezvisko": "Full name", "Teším sa, prídem": "I’ll be there", "Žiaľ, neprídem": "I can’t make it", "Počet osôb vrátane vás": "Number of guests, including you", "Poznámka pre nás": "A note for us", "(nepovinné)": "(optional)", "Odpoveď pošleme cez FormSubmit e-mailom Júlii aj Jánovi. Citlivé údaje nám, prosím, oznámte osobne.": "FormSubmit will email your reply to Júlia and Ján. Please share sensitive details with us in person.", "Odoslať odpoveď →": "Send RSVP →", "Otvoriť e-mail": "Open email", "Upraviť odpoveď": "Edit reply", "Dôvod alebo odkaz pre nás": "Reason or message", "Pripraviť e-mail →": "Prepare email →", "Po otvorení zo súboru sa pripraví e-mail pre Júliu aj Jána. Odošlite ho v e-mailovej aplikácii.": "This offline invitation prepares an email to Júlia and Ján. Send it from your email app.", "Odpoveď je pripravená. Odoslanie dokončite v e-mailovej aplikácii.": "Your reply is ready. Send it from your email app.", "Ak obrázok nevidíte v galérii, podržte prst na pozvánke a vyberte uloženie obrázka.": "If you can’t find the image in your gallery, press and hold the invitation and select Save Image.", "Stiahnuť PNG do súborov": "Save PNG to Files", "V ponuke vyberte Uložiť obrázok, Fotky alebo Galériu.": "Choose Save Image, Photos or Gallery from the menu.", "Svadba 22. 10. 2027 – ": "Wedding, 22 October 2027 – ", "účasť": "attending", "neúčasť": "unable to attend", "Prídem. Počet osôb: ": "I’ll be there. Number of guests: ", "Žiaľ, na svadbu neprídem.": "Unfortunately, I can’t attend.", "Jazyk": "Language"};
let lang=new URLSearchParams(location.search).get('lang');
if(!['sk','en'].includes(lang)){lang='sk';try{if(localStorage.getItem('jj-lang')==='en')lang='en'}catch{}}
const t=k=>lang==='en'?(vocab[k]??k):k;
const setters=[],walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){
 const node=walker.currentNode;
 if(node.parentNode.tagName==='SCRIPT')continue;
 const text=node.data,key=text.trim();
 if(Object.hasOwn(vocab,key))setters.push(()=>node.data=text.replace(key,t(key)));
}
for(const a of ['alt','aria-label'])all('['+a+']').forEach(el=>{
 const k=el.getAttribute(a);if(vocab[k])setters.push(()=>el.setAttribute(a,t(k)))
});
const pageTitle=document.title;
const cover=$('#cover'),openBtn=$('#open'),motion=matchMedia('(prefers-reduced-motion: reduce)');
const proceed=$('#go'), original=$('.letter');
function start(){
 window.scrollTo({top:0,behavior:'instant'});
 cover.classList.remove('opening','opened');
 $('.continue').hidden=true;openBtn.hidden=false;
 document.body.classList.remove('live');
 cover.showModal();
}
function showCard(){
 cover.classList.remove('opening');cover.classList.add('opened');
 $('.continue').hidden=false;proceed.focus({preventScroll:true})
}
function enter(){
 if(openBtn.hidden)return;
 openBtn.hidden=true;
 if(motion.matches){showCard();return}
 cover.classList.add('opening');
 setTimeout(showCard,2460)
}
function finish(){
 cover.close();document.body.classList.add('live');$('h1').focus({preventScroll:true})
}
openBtn.onclick=enter;proceed.onclick=finish;
cover.oncancel=e=>{e.preventDefault();if(cover.classList.contains('opened'))finish();else enter()};
$('#again').onclick=start;
$('#download').href=$('#announcement').src;


start();
if('IntersectionObserver' in window){
 const obs=new IntersectionObserver(items=>items.forEach(x=>{if(x.isIntersecting){x.target.classList.add('seen');obs.unobserve(x.target)}}),{threshold:.05});
 all('.show').forEach(el=>obs.observe(el));document.body.classList.add('js')
}
all('.pop').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left||e.target===d&&e.clientX>d.getBoundingClientRect().right)d.close()}})
const calendarDialog=$('#calendarDialog'),appleEvent=$('#appleEvent');
const calendarText="BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Julia a Jan//Svadba//SK\r\nCALSCALE:GREGORIAN\r\nMETHOD:PUBLISH\r\nBEGIN:VEVENT\r\nUID:jan-julia-22102027@example.local\r\nSEQUENCE:3\r\nDTSTAMP:20261220T165000Z\r\nDTSTART:20271022T120000Z\r\nDTEND:20271022T130000Z\r\nSUMMARY:Svadobný obrad Júlie a Jána\r\nLOCATION:Kostol Sedembolestnej Panny Márie\\, Plavnica\r\nDESCRIPTION:Hostina o 16:30 – Willa Poprad\\, Rytro\\, Poľsko\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n";
let calendarURL;
const google=$('#googleEvent'),googleSK=google.href;
function calendars(){
 const url=new URL(googleSK);
 let text=calendarText;
 if(lang==='en'){
 const title='Wedding of Júlia and Ján',place='Church of Our Lady of Sorrows, Plavnica, Slovakia',info='Reception at 4:30 pm – Willa Poprad, Rytro, Poland';
 const esc=s=>s.replaceAll(',', '\\,');
 text=text.slice(0,text.indexOf('SUMMARY:'))+'SUMMARY:'+title+'\r\nLOCATION:'+esc(place)+'\r\nDESCRIPTION:'+esc(info)+'\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n';
 for(const [k,v] of Object.entries({text:title,location:place,details:info}))url.searchParams.set(k,v);
 }
 google.href=url.href;
 if(calendarURL)URL.revokeObjectURL(calendarURL);
 calendarURL=URL.createObjectURL(new Blob([text],{type:'text/calendar;charset=utf-8'}));
 appleEvent.href=calendarURL;
}
const isApple=/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);

if(!isApple)$('#calendarOptions').prepend($('#googleEvent'));
$('#appleTip').hidden=!isApple;
$('#calendarBtn').onclick=()=>calendarDialog.showModal();
const preview=$('#preview');

const portrait=$('#announcement'),signs=all('.hero h1 img,.front h2 img');
const assets={sk:{wide:original.src,oznam:portrait.src,sign:signs[0].src},en:{"wide": "./jj/en-sirka.png", "oznam": "./jj/en-vyska.png", "sign": "./jj/en.svg"}};
const names={sk:{oznam:'Pozvanka_Julia_a_Jan_A6.png'},en:{oznam:'Invitation_EN_portrait.png'}};
function setFile(link,key){
 link.href=assets[lang][key];link.download=names[lang][key]
}
let selection='oznam';
function previewImage(){
 const img=preview.querySelector('img'),link=preview.querySelector('a');
 img.src=assets[lang][selection];img.alt=selection==='oznam'?portrait.alt:t('Pozvanie k svadobnému stolu');
 setFile(link,selection);preview.querySelector('.save-note').textContent='';
}
all('[data-img]').forEach(b=>b.onclick=()=>{
 selection=b.dataset.img;previewImage();preview.showModal()
});
const touchDevice=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
async function imageFile(link){
 const response=await fetch(link.href);
 if(!response.ok)throw Error('PNG');
 const blob=await response.blob();
 if(!blob.type.startsWith('image/png'))throw Error('PNG');
 return new File([blob],link.download,{type:'image/png'});
}
function savePng(link){
 const a=document.createElement('a');
 a.href=link.href;a.download=link.download;
 document.body.appendChild(a);a.click();a.remove();
}
function helpSave(note,link){
 note.textContent=t('Ak obrázok nevidíte v galérii, podržte prst na pozvánke a vyberte uloženie obrázka.');
 const direct=document.createElement('button');
 direct.type='button';direct.textContent=t('Stiahnuť PNG do súborov');
 direct.onclick=()=>savePng(link);note.appendChild(direct);
}
for(const link of [$('#download'),preview.querySelector('a')]){
 const note=document.createElement('div');
 note.className='save-note';note.setAttribute('role','status');link.after(note);
 link.addEventListener('click',async event=>{
  if(!touchDevice||!navigator.share||!navigator.canShare||link.protocol==='file:')return;
  event.preventDefault();
  try{
   const data={files:[await imageFile(link)]};
   if(navigator.share&&navigator.canShare&&navigator.canShare(data)){
    note.textContent=t('V ponuke vyberte Uložiť obrázok, Fotky alebo Galériu.');
    await navigator.share(data);
    note.textContent='';
   }else{
    savePng(link);helpSave(note,link);
   }
  }catch(err){
   if(err.name!=='AbortError'){savePng(link);helpSave(note,link);}
  }
 });
}
const form=$('#rsvp'),fields=form.elements,reply=$('#reply'),result=$('#result'),msg=$('#msg');
all('[data-rsvp]').forEach(b=>b.onclick=()=>{notice.hidden=true;answer.showModal()});
function update(){
 const no=fields.attend.value==='no';
 $('#people').hidden=fields.total.disabled=no;
 $('#note').textContent=no?t('Dôvod alebo odkaz pre nás'):t('Poznámka pre nás')
}
form.onchange=update;update();
const primary='skv.soma@gmail.com',copyTo='juliaplatkova02@gmail.com';
const submitReply=$('#submitReply'),mail=$('#mail'),progress=$('#progress');
const onlinePage=['http:','https:'].includes(location.protocol);
let state="ready",last=null,watchdog,diagnostic="";
const notice=$('#notice'),answer=$('#answer');
const pickText=(sk,en)=>lang==='en'?en:sk;
function statusText(){
 if(state==='busy')return pickText('Odosielame odpoveď na pozadí. Pozvánku môžete ďalej prezerať.','Sending your reply in the background. You can keep browsing.');
 if(state==='ok')return last.yes?pickText('Ďakujeme za odpoveď! Tešíme sa na vás.','Thank you! We can’t wait to see you.'):pickText('Ďakujeme, že ste nám dali vedieť. Budete nám chýbať.','Thank you for letting us know. We’ll miss you.');
 if(state==='unknown')return pickText('Potvrdenie neprišlo. Odpoveď už mohla doraziť.','No confirmation received. Your reply may have arrived.');
 return pickText('Odpoveď sa nepodarilo odoslať.','Your reply could not be sent.');
}
function notifyGuest(){
 clearTimeout(watchdog);
 notice.hidden=false;
 $('#noticeText').textContent=statusText();
 $('#details').hidden=!['unknown','error'].includes(state);
 $('#details').textContent=pickText('Detail','Details');
 if(state==='ok'||state==='busy')watchdog=setTimeout(()=>notice.hidden=true,5500);
}
$('#dismiss').onclick=()=>notice.hidden=true;
$('#details').onclick=()=>{notice.hidden=true;answer.showModal()};

function applyLanguage(){
 document.documentElement.lang=lang;document.title=t(pageTitle);setters.forEach(f=>f());

 all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 signs.forEach(i=>i.src=assets[lang].sign);
 original.src=assets[lang].wide;portrait.src=assets[lang].oznam;
 setFile($('#download'),'oznam');all('.save-note').forEach(el=>el.textContent='');
 if(preview.open)previewImage();
 calendars();update();
 renderReply();
 if(!onlinePage){
 submitReply.textContent=t('Pripraviť e-mail →');
 form.querySelector('p').textContent=t('Po otvorení zo súboru sa pripraví e-mail pre Júliu aj Jána. Odošlite ho v e-mailovej aplikácii.');
}
}
applyLanguage();
all('[data-lang]').forEach(btn=>btn.onclick=()=>{
 lang=btn.dataset.lang;applyLanguage();
 try{localStorage.setItem('jj-lang',lang)}catch{}
 if(onlinePage){const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u.href)}
});

function renderReply(){
 const english=lang==='en',pick=(sk,en)=>english?en:sk;
 const busy=state==='busy',ok=state==='ok',done=state!=='ready';
 if(!notice.hidden)notifyGuest();
 form.hidden=done;result.hidden=!done;mail.hidden=ok||busy||state==='unknown';reply.hidden=ok||busy;
 form.setAttribute('aria-busy',String(busy));
 for(const field of Array.from(fields))field.disabled=busy;
 if(!busy)update();
 submitReply.textContent=busy?pick('Odosielam…','Sending…'):t(onlinePage?'Odoslať odpoveď →':'Pripraviť e-mail →');
 progress.textContent='';
 if(!done)return;
 $('#edit').textContent=t(ok||busy?'Zavrieť':'Upraviť odpoveď');
 msg.textContent=state==='local'?t('Odpoveď je pripravená. Odoslanie dokončite v e-mailovej aplikácii.'):statusText();
 if(ok||busy)return;
 if(state==='unknown'){
  msg.textContent+=pickText(' Prosím, neposielajte ju znova. Overte si prijatie u Júlie alebo Jána.',' Please check with Júlia or Ján before resending.');
  $('#edit').textContent=t('Zavrieť');
 }
 if(diagnostic)msg.textContent+=' ('+diagnostic+')';
 const body=[last.name,last.yes?t('Prídem. Počet osôb: ')+last.n:t('Žiaľ, na svadbu neprídem.'),last.note].filter(Boolean).join('\r\n');
 reply.textContent=body;
 mail.href='mailto:'+primary+'?cc='+copyTo+'&subject='+encodeURIComponent(last.subject)+'&body='+encodeURIComponent(body);
}
function showResult(next){
 state=next;renderReply();
 if($('#answer').open)msg.focus();
}
form.onsubmit=e=>{
 e.preventDefault();
 if(state!=='ready'||fields._honey.value)return;
 const yes=fields.attend.value==='yes',n=Number(fields.total.value);
 const name=fields.guest.value.trim().replace(/\s+/g,' '),note=fields.message.value.trim();
 if(!name){fields.guest.focus();return}
 const subject=(yes?'Účasť potvrdená · '+n+' '+(n===1?'osoba':n<5?'osoby':'osôb'):'Nepríde')+' · '+name+' | Júlia a Ján · 22. 10. 2027';
 last={yes,n,name,note,subject};
 if(!onlinePage){showResult('local');mail.click();return}
 const payload={_subject:subject,_cc:copyTo,_template:'box','Hosť':name,'Účasť':yes?'Prídem':'Žiaľ, neprídem'};
 if(yes)payload['Osôb']=String(n);
 if(note)payload[yes?'Odkaz':'Poznámka']=note;

 diagnostic='';if(navigator.onLine===false){showResult('error');return}
 state='busy';
 const send=async()=>{
  const controller=new AbortController();
  const limit=setTimeout(()=>controller.abort(),120000);
  let http=0;
  try{
   const r=await fetch(form.action,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true,signal:controller.signal});
   http=r.status;
   const body=await r.text();
   let data;
   try{data=JSON.parse(body)}catch{
    diagnostic='HTTP '+http+(body.trim().startsWith('<')?' / HTML':' / FORMAT');
    return 'unknown';
   }
   const confirmed=String(data?.success).trim().toLowerCase();
   if(r.ok&&confirmed==='true')return 'ok';
   if(confirmed==='false'){diagnostic='HTTP '+http+' / REJECTED';return 'error'}
   diagnostic='HTTP '+http+' / STATUS';
   return 'unknown';
  }catch{
   diagnostic=controller.signal.aborted?'TIMEOUT':http?'HTTP '+http+' / READ':'NETWORK';
   return 'unknown';
  }finally{clearTimeout(limit)}
 };
 const finish=next=>{
  showResult(next);
  if(!answer.open)notifyGuest();
 };
 send().then(finish,()=>finish('unknown'));
 answer.close();renderReply();notifyGuest();
};
$('#edit').onclick=()=>{
 if(state==='busy'||state==='ok'||state==='unknown'){answer.close();return}
 notice.hidden=true;state='ready';renderReply();fields.guest.focus()
};
function tick(){
 const left=Math.ceil((Date.parse('2027-10-22T14:00:00+02:00')-Date.now())/1000);
 if(left<=0){$('.count').hidden=true;$('#until').textContent=t('22. októbra 2027');$('footer h2').textContent=t('Júlia a Ján');return}
 const values=[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60];
 all('.count b').forEach((el,i)=>el.textContent=String(values[i]).padStart(2,'0'));setTimeout(tick,1000)
}tick();
