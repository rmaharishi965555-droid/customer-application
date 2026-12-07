const CONFIG={endpoint:"",voiceBackend:"",
 rates:{platform:15000,aiMin:6,ivrMin:1.5,agent:1500,rec:0.5}}; /* approximate placeholders: edit freely */
const FR=Array.from({length:64},(_,i)=>'frames/f'+String(i).padStart(2,'0')+'.webp');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const T={en:{},
te:{n1:"ప్లాట్‌ఫామ్",n2:"AI పనితీరు చూడండి",n3:"డాష్‌బోర్డ్",n4:"ధరలు",n5:"ప్రశ్నలు",n6:"సంప్రదించండి",book:"డెమో బుక్ చేయండి",explore:"ప్లాట్‌ఫామ్‌ను చూడండి",scroll:"స్క్రోల్ చేయండి",h1:"ప్రతి కాల్.<br>అర్థమైంది.<br>ప్రతి సంభాషణ.<br>కార్యాచరణకు సిద్ధం.",h2a:"ఒకే ప్లాట్‌ఫామ్. ప్రతి సంభాషణ.",h2b:"AI పనితీరు చూడండి",h2c:"ఒకే డాష్‌బోర్డ్. పూర్తి వాయిస్ ఆపరేషన్లు.",h2d:"మీ డిప్లాయ్‌మెంట్ పరిమాణాన్ని అంచనా వేయండి.",h2e:"డిప్లాయ్‌మెంట్‌కు ముందు ప్రశ్నలు.",h2f:"ప్రతి కాల్‌ను విలువైనదిగా చేయండి."},
hi:{n1:"प्लेटफ़ॉर्म",n2:"AI को काम करते देखें",n3:"डैशबोर्ड",n4:"मूल्य",n5:"प्रश्न",n6:"संपर्क",book:"डेमो बुक करें",explore:"प्लेटफ़ॉर्म देखें",scroll:"स्क्रॉल करें",h1:"हर कॉल।<br>समझी गई।<br>हर बातचीत।<br>कार्रवाई योग्य।",h2a:"एक प्लेटफ़ॉर्म। हर बातचीत।",h2b:"AI को काम करते देखें",h2c:"एक डैशबोर्ड। संपूर्ण वॉइस ऑपरेशन।",h2d:"अपनी तैनाती का आकार आंकें।",h2e:"तैनाती से पहले के प्रश्न।",h2f:"हर कॉल को सार्थक बनाएं।"},
kn:{n1:"ಪ್ಲಾಟ್‌ಫಾರ್ಮ್",n2:"AI ಕಾರ್ಯವನ್ನು ನೋಡಿ",n3:"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",n4:"ಬೆಲೆ",n5:"ಪ್ರಶ್ನೆಗಳು",n6:"ಸಂಪರ್ಕಿಸಿ",book:"ಡೆಮೊ ಬುಕ್ ಮಾಡಿ",explore:"ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ನೋಡಿ",scroll:"ಸ್ಕ್ರಾಲ್ ಮಾಡಿ",h1:"ಪ್ರತಿ ಕರೆ.<br>ಅರ್ಥವಾಯಿತು.<br>ಪ್ರತಿ ಸಂವಾದ.<br>ಕ್ರಿಯಾಯೋಗ್ಯ.",h2a:"ಒಂದು ಪ್ಲಾಟ್‌ಫಾರ್ಮ್. ಪ್ರತಿ ಸಂಭಾಷಣೆ.",h2b:"AI ಕಾರ್ಯವನ್ನು ನೋಡಿ",h2c:"ಒಂದು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್. ಸಂಪೂರ್ಣ ವಾಯ್ಸ್ ಕಾರ್ಯಾಚರಣೆ.",h2d:"ನಿಮ್ಮ ನಿಯೋಜನೆಯ ಗಾತ್ರವನ್ನು ಅಂದಾಜಿಸಿ.",h2e:"ನಿಯೋಜನೆಗೆ ಮೊದಲಿನ ಪ್ರಶ್ನೆಗಳು.",h2f:"ಪ್ರತಿ ಕರೆಯನ್ನೂ ಮೌಲ್ಯಯುತವಾಗಿಸಿ."}};
const en={};$$('[data-i]').forEach(e=>en[e.dataset.i]=e.innerHTML);T.en=en;
$('#lang').onchange=e=>{const l=e.target.value;document.documentElement.lang=l;$$('[data-i]').forEach(x=>{const v=(T[l]||{})[x.dataset.i];x.innerHTML=v||en[x.dataset.i]});try{localStorage.setItem('lg',l)}catch(_){}};
try{const l=localStorage.getItem('lg');if(l&&T[l]){$('#lang').value=l;$('#lang').onchange({target:$('#lang')})}}catch(_){}

/* hero frames scrubbed by scroll */
const cv=$('#cv'),cx=cv.getContext('2d'),imgs=[];let cur=-1,ready=0;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function draw(i){const im=imgs[i];if(!im||!im.complete)return;const w=cv.width=innerWidth*Math.min(devicePixelRatio,1.5),h=cv.height=(innerHeight-64)*Math.min(devicePixelRatio,1.5);const r=Math.max(w/640,h/360);cx.drawImage(im,(w-640*r)/2+w*.12,(h-360*r)/2,640*r,360*r);cur=i}
FR.forEach((s,i)=>{const im=new Image();im.onload=()=>{if(++ready===1){draw(RM?FR.length-1:0)}if(ready===FR.length||i===0)$('#load').style.opacity=0;setTimeout(()=>{if(ready>=1)$('#load').remove()},700)};im.src=s;imgs.push(im)});
function onScroll(){const d=document.documentElement,max=d.scrollHeight-innerHeight;$('#prog').style.width=(max>0?scrollY/max*100:0)+'%';
 
 let id='';$$('main section').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id});$$('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id))}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>draw(Math.max(cur,0)));onScroll();
let pos=0,dir=1,last=0,vis=true,hold=0;new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe($('#hero'));
function play(ts){if(!RM&&vis&&!document.hidden&&Date.now()>hold&&ts-last>110){last=ts;let n=pos+dir;if(n>=FR.length||n<0){dir=-dir;n=pos+dir}if(imgs[n]&&imgs[n].complete){pos=n;draw(n)}}requestAnimationFrame(play)}
requestAnimationFrame(play);
const stg=$('#stage');let dx=null,sp=0;const step=n=>{pos=Math.max(0,Math.min(FR.length-1,n));draw(pos);hold=Date.now()+3000};
stg.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;dx=e.clientX;sp=pos;stg.classList.add('dg');hold=Date.now()+3000});
addEventListener('pointermove',e=>{if(dx!==null)step(sp+Math.round((e.clientX-dx)/10))});
['pointerup','pointercancel'].forEach(t=>addEventListener(t,()=>{dx=null;stg.classList.remove('dg')}));
stg.tabIndex=0;stg.setAttribute('aria-label','Voice agent view. Use the left and right arrow keys to turn it.');
stg.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){step(pos+2);e.preventDefault()}if(e.key==='ArrowLeft'){step(pos-2);e.preventDefault()}});
$('#menu').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o)};
$$('nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));

/* voice demo */
const log=$('#log'),st=$('#st'),wv=$('#wave'),wx=wv.getContext('2d');let stream,ac,an,raf,timers=[],muted=false,mode='';
const script=[["u","I want to know my application status."],["a","I can check the status using your application reference."],["u","The reference is on my acknowledgement slip."],["a","Application under review. I can transfer you to Customer Support if you wish."],["u","Yes, connect me to Customer Support."],["a","Transferring you now. Thank you for calling."]];
const say=(w,t)=>{const d=document.createElement('div');d.className='m '+w;d.textContent=t;log.append(d);log.scrollTop=1e5};
function setS(t){st.textContent='Status: '+t}
function loop(){const W=wv.width=wv.clientWidth*devicePixelRatio,H=wv.height=110*devicePixelRatio;wx.clearRect(0,0,W,H);const n=48,bw=W/n;let a=null;if(an&&!muted){a=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(a)}
 for(let i=0;i<n;i++){let v=a?a[i*2]/255:(mode==='sample'&&!muted?.15+.35*Math.abs(Math.sin(Date.now()/260+i*.5)):.04);const h=Math.max(3,v*H*.9);wx.fillStyle='#5eead4';wx.fillRect(i*bw+2,(H-h)/2,bw-4,h)}raf=requestAnimationFrame(loop)}
function ctrl(on){$('#vm').disabled=$('#vx').disabled=$('#vr').disabled=!on;$('#vs').disabled=on}
function sample(){mode='sample';setS('Sample demo running');script.forEach((l,i)=>timers.push(setTimeout(()=>{say(l[0],l[1]);if(l[0]==='a'&&!muted)try{const u=new SpeechSynthesisUtterance(l[1]);u.lang='en-IN';speechSynthesis.speak(u)}catch(_){}} ,1200+i*2600)));timers.push(setTimeout(()=>setS('Call complete'),1400+script.length*2600))}
async function start(){if(!$('#vc').checked){setS('Please tick the consent box first');$('#vc').focus();return}
 log.innerHTML='';muted=false;$('#vm').textContent='Mute';ctrl(true);setS('Requesting microphone…');
 try{stream=await navigator.mediaDevices.getUserMedia({audio:true});ac=new AudioContext();an=ac.createAnalyser();an.fftSize=128;ac.createMediaStreamSource(stream).connect(an);mode='live';setS(CONFIG.voiceBackend?'Connected, listening':'Microphone on, voice service not configured. Showing sample conversation');say('a','Hello, welcome to Shikhara. How can I help you today?');if(!CONFIG.voiceBackend)sample()}
 catch(e){setS('Microphone unavailable. Sample demo mode');sample()}
 cancelAnimationFrame(raf);loop()}
function stop(){timers.forEach(clearTimeout);timers=[];try{speechSynthesis.cancel()}catch(_){}stream&&stream.getTracks().forEach(t=>t.stop());ac&&ac.close();stream=ac=an=null;mode='';ctrl(false);setS('Stopped')}
$('#vs').onclick=start;$('#vx').onclick=stop;$('#vr').onclick=()=>{stop();start()};
$('#vm').onclick=()=>{muted=!muted;stream&&stream.getAudioTracks().forEach(t=>t.enabled=!muted);$('#vm').textContent=muted?'Unmute':'Mute';setS(muted?'Muted':'Listening')};
loop();

/* dashboard (demo data) */
const rows=[["09:42","Reception","Transferred","AI → Extension"],["09:38","Customer Support","Answered","AI → Resolved"],["09:31","Accounts","Callback due","AI → Callback case"],["09:27","Reception","Resolved","AI → Resolved"]];
$('#ch').innerHTML=rows.map((r,i)=>`<tr tabindex="0" data-i="${i}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');
const pick=i=>{$$('#ch tr').forEach((t,j)=>t.classList.toggle('on',i===j));$('#cp').textContent='Selected call path: '+rows[i][3]};
$$('#ch tr').forEach(t=>{t.onclick=()=>pick(+t.dataset.i);t.onkeydown=e=>{if(e.key==='Enter')pick(+t.dataset.i)}});pick(0);
const days=[62,78,55,91,84,40,48];$('#bars').innerHTML=days.map((v,i)=>`<i style="height:0" data-d="${'MTWTFSS'[i]}" data-h="${v}"></i>`).join('');
function count(id,to,sfx=''){const e=$(id);let t0;const f=ts=>{t0=t0||ts;const p=Math.min(1,(ts-t0)/(RM?1:1200));e.textContent=Math.round(to*p)+sfx;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
new IntersectionObserver((en,o)=>{if(en[0].isIntersecting){o.disconnect();count('#s1',458);count('#s2',421);count('#s3',37);$('#s4').textContent='2m 48s';$$('#bars i').forEach(b=>b.style.height=b.dataset.h+'%')}}).observe($('#dashboard'));

/* pricing */
function est(){const r=CONFIG.rates,v=id=>Math.max(0,+$(id).value||0),min=v('#c1')*v('#c2');const per=$('#c4').value==='ai'?r.aiMin:r.ivrMin;
 const u=min*per,a=v('#c3')*r.agent,rc=$('#c5').checked?min*r.rec:0,tot=r.platform+u+a+rc,f=n=>'₹'+Math.round(n).toLocaleString('en-IN');
 $('#est').textContent=f(tot);$('#brk').textContent=`Platform ${f(r.platform)} + usage ${f(u)} (${Math.round(min).toLocaleString('en-IN')} min) + agents ${f(a)}`+(rc?` + recording ${f(rc)}`:'')}
$$('#pricing input,#pricing select').forEach(e=>e.oninput=est);est();

/* FAQ (answers use only wording from the existing site) */
const FAQ=[["AI Voice Capabilities","What is Shikhara AI Voice Agent?","Natural voice interactions with controlled actions and routing. The agent interprets the enquiry and answers from the organization’s approved knowledge."],["AI Voice Capabilities","Which languages are supported?","English, Telugu, Hindi and configured mixed-language calls."],["AI Voice Capabilities","Can voicemail be transcribed?","Transcripts and summaries are available as searchable interaction records where processing is enabled."],["Deployment","Can transcripts be generated offline?","This depends on the deployment model you choose. Please contact us and we will confirm for your setup."]];
let cat='All';const cats=['All',...new Set(FAQ.map(f=>f[0]))];
$('#fc').innerHTML=cats.map(c=>`<button class="chip" aria-pressed="${c==='All'}">${c}</button>`).join('');
function fr(){const q=$('#fq').value.toLowerCase();const m=FAQ.filter(f=>(cat==='All'||f[0]===cat)&&(f[1]+f[2]).toLowerCase().includes(q));$('#fl').innerHTML=m.map(f=>`<details><summary>${f[1]}</summary><div class="a">${f[2]}</div></details>`).join('');$('#fe').hidden=m.length>0}
$$('.chip').forEach(b=>b.onclick=()=>{cat=b.textContent;$$('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));fr()});$('#fq').oninput=fr;fr();

/* contact */
const t0=Date.now();
$$('[data-mode]').forEach(b=>b.onclick=()=>{$('#sv').value=b.dataset.mode;$('#cf').scrollIntoView({behavior:RM?'auto':'smooth'});$('#n').focus()});
$$('.copy[data-c]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.c);b.textContent='Copied'}catch(_){b.textContent='Select and copy manually'}setTimeout(()=>b.textContent='Copy',1800)});
$('#cf').onsubmit=async e=>{e.preventDefault();const E=(id,m)=>{$(id).closest('div').querySelector('.err').textContent=m;return !m};let ok=true;
 const nm=$('#n').value.trim(),em=$('#e').value.trim(),ph=$('#p').value.replace(/[\s-]/g,''),co=$('#co').value.trim(),ms=$('#ms').value.trim();
 ok&=E('#n',nm.length<2?'Enter your full name.':'');ok&=E('#e',/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)?'':'Enter a valid email address.');ok&=E('#p',/^(\+91)?[6-9]\d{9}$/.test(ph)?'':'Enter a 10-digit Indian mobile number.');ok&=E('#co',co?'':'Enter your company name.');ok&=E('#ms',ms.length<10?'Write at least 10 characters.':'');ok&=E('#cn',$('#cn').checked?'':'Please give consent to continue.');
 if(!ok){$('#res').innerHTML='<div class="err" role="alert">Please fix the highlighted fields.</div>';return}
 if($('#hp').value||Date.now()-t0<3000){$('#res').innerHTML='<div class="err" role="alert">Submission blocked. Please try again.</div>';return}
 $('#sb').disabled=true;const data={name:nm,email:em,phone:ph,company:co,service:$('#sv').value,message:ms,consent:true};
 try{if(!CONFIG.endpoint)throw 0;const r=await fetch(CONFIG.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw 1;$('#res').innerHTML='<div class="ok">Thank you. Your enquiry was sent. Our team will contact you soon.</div>';$('#cf').reset()}
 catch(x){$('#res').innerHTML=x===0?'<div class="ok">Demo mode: the form is valid, but no server is connected yet, so nothing was sent. Email ivrs@shikharaprojects.in or call +91 99857 72543.</div>':'<div class="err" role="alert">Could not send. Please try again or email ivrs@shikharaprojects.in.</div>'}
 $('#sb').disabled=false};

/* chatbot: answers only from approved site content */
const KB=[[/language|telugu|hindi|english|kannada|mixed/,"Shikhara supports English, Telugu, Hindi and configured mixed-language calls.","#faq"],[/ivr|keypad|menu|press/,"Shikhara IVR Builder provides deterministic keypad menus with validation and fallback paths, plus queues and ring groups.","#platform"],[/voice agent|ai agent|what is|conversation/,"The AI Voice Agent holds natural voice interactions with controlled actions and routing, answering from the organization’s approved knowledge.","#demo"],[/record|voicemail|callback|transcript/,"Shikhara offers call recording, voicemail and callbacks, and searchable transcripts and summaries where processing is enabled.","#platform"],[/price|cost|pricing|plan|quote/,"Use the pricing estimator for an approximate figure. Exact pricing needs a quote from our team.","#pricing"],[/dashboard|report|analytics|history/,"The operations dashboard shows call history, callbacks and department reports. The preview on this page uses demonstration data.","#dashboard"],[/secur|role|permission|access/,"Shikhara includes role-based access and server-side authorization for controlled AI actions.","#platform"],[/demo|book|contact|support|call me|phone|email|human/,"You can book a demo or contact our team: ivrs@shikharaprojects.in, +91 99857 72543.","#contact"]];
const cm=$('#cm');const bub=(c,h)=>{const d=document.createElement('div');d.className='m '+c;d.innerHTML=h;cm.append(d);cm.scrollTop=1e5};
$('#cb').onclick=()=>{const o=$('#cw').classList.toggle('open');if(o&&!cm.children.length)bub('a','Welcome to Shikhara. Ask me about the AI Voice Agent, IVRS, languages or pricing.');if(o)$('#ci').focus()};
$('#cx').onclick=()=>{$('#cw').classList.remove('open');$('#cb').focus()};
$('#cfm').onsubmit=e=>{e.preventDefault();const q=$('#ci').value.trim();if(!q)return;$('#ci').value='';const t=document.createElement('span');t.textContent=q;bub('u',t.innerHTML);
 const k=KB.find(x=>x[0].test(q.toLowerCase()));bub('a',k?`${k[1]}<br><a class="l" href="${k[2]}">Go to this section</a>`:'I don’t have approved information on that. Please contact our team: <a class="l" href="#contact">Contact us</a>')};
addEventListener('keydown',e=>{if(e.key==='Escape')$('#cw').classList.remove('open')});
