/* Astrojit Temple Connect — Phase 3 Module:
 * 1. Daily Bhakti Home (Daily Mantra, Sloka, Message, Today's Temple, Live Panchangam, Stories, Countdowns, Save & WhatsApp Share)
 * 2. Temple Festivals & Calendar (Upcoming Festivals, State/Temple/Festival Search, Reminders)
 * 3. Darshan & Temple Videos (Authorized YouTube Tours, Architecture, Festivals & Official Temple Channels — zero fake live streams)
 */
(function(){
'use strict';

const DAILY_MANTRAS=[
  {id:'dm1',title:'Gayatri Mantra',text:'Om Bhur Bhuvah Svah | Tat Savitur Varenyam | Bhargo Devasya Dhimahi | Dhiyo Yo Nah Prachodayat ||',meaning:'We meditate on the divine radiance of the Supreme Creator; may that light illuminate our intellect.',slokaId:'sl7'},
  {id:'dm2',title:'Maha Mrityunjaya Mantra',text:'Om Tryambakam Yajamahe Sugandhim Pushtivardhanam | Urvarukamiva Bandhanan Mrityor Mukshiya Mamritat ||',meaning:'We bow to the Three-Eyed Lord Shiva, nourisher of all beings; may He grant healing, peace and spiritual freedom.',slokaId:'sl5'},
  {id:'dm3',title:'Ganesha Mangala Mantra',text:'Vakratunda Mahakaya Suryakoti Samaprabha | Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada ||',meaning:'O Lord Ganesha of radiant splendour, remove all obstacles from our righteous endeavours always.',slokaId:'sl4'},
  {id:'dm4',title:'Shanti Mantra (Universal Peace)',text:'Om Sarve Bhavantu Sukhinah | Sarve Santu Niramayah | Sarve Bhadrani Pashyantu | Ma Kaschit Duhkha Bhag Bhavet ||',meaning:'May all beings be happy, may all be healthy, may all experience auspiciousness, and may none suffer sorrow.',slokaId:'sl17'},
  {id:'dm5',title:'Devi Stuti',text:'Sarva Mangala Mangalye Shive Sarvartha Sadhike | Sharanye Tryambake Gauri Narayani Namostute ||',meaning:'Salutations to the auspicious Mother Narayani, Gauri, refuge of all and granter of every righteous wish.',slokaId:'sl6'},
  {id:'dm6',title:'Narayana Smaranam',text:'Om Namo Narayanaya | Shantakaram Bhujagashayanam Padmanabham Suresham ||',meaning:'We bow to serene Lord Narayana, resting on Adishesha, source of cosmic harmony.',slokaId:'sl10'},
  {id:'dm7',title:'Panchakshara Mantra',text:'Om Namah Shivaya | Nagendraharaya Trilochanaya Bhasmangaragaya Maheshvaraya ||',meaning:'Salutations to the auspicious Lord Shiva, embodiment of stillness, compassion and eternal grace.',slokaId:'sl14'}
];

const DAILY_MESSAGES=[
  'Begin the day with a moment of gratitude. Even five minutes of quiet japa or temple darshan steadies the mind for the entire day.',
  'True devotion is reflected in kindness to every living being — annadhanam, gentle speech, and humility are the highest offerings.',
  'Like a temple lamp that burns steadily without flicker, let patience and faith guide your actions today.',
  'Every temple visit is an invitation to pause, breathe, and reconnect with timeless inner stillness.',
  'Serve without pride, pray without fear, and walk every step with dharma and compassion.',
  'Sacred sound (Nada) calms the restless mind — listen to a verse of Suprabhatam, Thevaram, or Vishnu Sahasranamam today.',
  'Honor your parents, teachers, and elders; their blessings carry the grace of every pilgrimage.'
];

const TEMPLE_STORIES=[
  {id:'st1',tid:'t1',title:'Meenakshi Thirukalyanam (Madurai)',summary:'Celebrated every Chithirai, the sacred celestial wedding of Goddess Meenakshi and Lord Sundareswarar unites Shaiva and Vaishnava traditions as Lord Kallazhagar arrives across the Vaigai River.'},
  {id:'st2',tid:'tn_tv1',title:'Arunachala — The Eternal Pillar of Fire',summary:'At Tiruvannamalai, Lord Shiva manifested as an infinite column of light (Agni Lingam), remembered every Karthigai Deepam when the Maha Deepam illuminates the summit of Arunachala Hill.'},
  {id:'st3',tid:'in_ap1',title:'Seven Hills of Tirumala (Seshachalam)',summary:'Representing the seven hoods of Adishesha, the sacred Seshachalam hills house Lord Venkateswara, revered across India as Kaliyuga Pratyaksha Daivam.'},
  {id:'st4',tid:'t4',title:'Palani — The Fruit of Wisdom (Gnanapazham)',summary:'When Sage Narada offered the sacred mango of wisdom, Lord Murugan renounced worldly pomp and stood atop Sivagiri hill as Dandayudhapani, reminding devotees that inner wisdom is the truest treasure.'},
  {id:'st5',tid:'in_up1',title:'Kashi — The City of Eternal Light',summary:'Situated along the crescent bend of the Ganga between the Varuna and Assi rivers, Kashi Vishwanath has been a beacon of Vedic learning and spiritual liberation for millennia.'}
];

const HINDU_FESTIVALS=[
  {id:'f1',name:'Maha Shivaratri',month:'Feb / Mar',approxDate:'2027-03-06',state:'All India',temple:'Kashi Vishwanath, Brihadeeswarar, Somnath, Mahakaleshwar',tid:'in_up1',sig:'The Great Night of Lord Shiva observed with four-yama nightlong abhishekam, bilva archana and Om Namah Shivaya chanting.',pooja:'Four-Kala Rudrabhishekam & Lingodbhava Darshan (midnight).'},
  {id:'f2',name:'Panguni Uthiram',month:'Mar / Apr',approxDate:'2027-03-22',state:'Tamil Nadu',temple:'Palani Murugan, Ekambareswarar Kanchipuram, Srirangam',tid:'t4',sig:'Auspicious full moon day in Panguni celebrating celestial weddings of Lord Murugan–Deivanai, Meenakshi–Sundareswarar and Ranganathar–Andal.',pooja:'Thirukalyana Utsavam, Kavadi & Special Abhishekam.'},
  {id:'f3',name:'Sri Rama Navami',month:'Apr',approxDate:'2027-04-15',state:'All India',temple:'Ayodhya Ram Mandir, Bhadrachalam, Rameswaram',tid:'in_up2',sig:'Celebration of the sacred birth of Lord Sri Rama, embodiment of Dharma.',pooja:'Sita Rama Kalyanotsavam, Ramayana Parayanam & Panakam offering.'},
  {id:'f4',name:'Chithirai Thiruvizha',month:'Apr / May',approxDate:'2027-04-20',state:'Tamil Nadu',temple:'Meenakshi Amman Temple, Madurai',tid:'t1',sig:'Grand 12-day festival of Madurai featuring Meenakshi Pattabhishekam, Thirukalyanam and Kallazhagar’s entry into Vaigai River.',pooja:'Flag hoisting, Golden Chariot & Celestial Wedding.'},
  {id:'f5',name:'Ratha Yatra',month:'Jun / Jul',approxDate:'2027-07-06',state:'Odisha',temple:'Shree Jagannath Temple, Puri',tid:'in_od1',sig:'World-famous chariot festival of Lord Jagannath, Balabhadra and Subhadra journeying to Gundicha Temple.',pooja:'Pahandi ritual, Chhera Pahanra & Grand Chariot Procession.'},
  {id:'f6',name:'Aadi Pooram',month:'Jul / Aug',approxDate:'2027-08-05',state:'Tamil Nadu',temple:'Srivilliputhur Andal Temple, Kapaleeshwarar, Kamakshi Amman',tid:'tn_vr1',sig:'Sacred incarnation day of Saint Andal and celebration of Goddess Shakti with bangle (Valaikaappu) alankaram.',pooja:'Aadi Pooram Car Festival & Thiruppavai chanting.'},
  {id:'f7',name:'Krishna Janmashtami',month:'Aug / Sep',approxDate:'2027-08-25',state:'All India',temple:'Dwarkadhish, Banke Bihari Vrindavan, Udupi, Guruvayur',tid:'in_gj2',sig:'Joyous midnight celebration of Lord Sri Krishna’s birth.',pooja:'Midnight Abhishekam, Uriyadi & Butter/Aval Naivedyam.'},
  {id:'f8',name:'Vinayagar / Ganesh Chaturthi',month:'Aug / Sep',approxDate:'2027-09-04',state:'All India',temple:'Siddhivinayak Mumbai, Pillaiyarpatti, Manakula Vinayagar',tid:'in_mh1',sig:'Sacred festival honouring Lord Ganesha, remover of obstacles and patron of wisdom.',pooja:'Ganapathi Homam, Modak offering & Chaturthi Archana.'},
  {id:'f9',name:'Sharadiya Navaratri & Vijayadashami',month:'Oct',approxDate:'2027-09-30',state:'All India',temple:'Chamundeshwari Mysuru, Kanaka Durga, Kamakhya, Dakshineswar, Vaishno Devi',tid:'in_ka3',sig:'Nine sacred nights honouring Durga, Lakshmi and Saraswati culminating in Vijayadashami & Vidyarambham.',pooja:'Chandi Homam, Lalitha Sahasranamam & Ayudha Pooja.'},
  {id:'f10',name:'Skanda Sashti (Soorasamharam)',month:'Oct / Nov',approxDate:'2027-11-04',state:'Tamil Nadu',temple:'Tiruchendur Murugan, Palani, Thiruparankundram',tid:'t7',sig:'Six-day spiritual observance celebrating Lord Murugan’s triumph of dharma over negativity.',pooja:'Six-day Sashti Fasting, Kavacham chanting & Soorasamharam.'},
  {id:'f11',name:'Karthigai Maha Deepam',month:'Nov / Dec',approxDate:'2027-12-12',state:'Tamil Nadu',temple:'Arunachaleswarar Temple, Tiruvannamalai',tid:'tn_tv1',sig:'Festival of Sacred Light honouring Lord Shiva’s infinite Agni Lingam atop Arunachala Hill.',pooja:'Bharani Deepam (dawn) & Maha Deepam (6 PM) with Girivalam.'},
  {id:'f12',name:'Vaikunta Ekadasi',month:'Dec / Jan',approxDate:'2027-01-19',state:'All India',temple:'Srirangam Ranganathaswamy, Tirumala Venkateswara, Padmanabhaswamy',tid:'t5',sig:'Sacred Ekadasi when the Paramapada Vasal (Gateway to Vaikunta) opens at Vaishnavite shrines.',pooja:'Paramapada Vasal Opening, Vishnu Sahasranamam & Night Vigil.'}
];

const DARSHAN_VIDEOS=[
  {id:'dv1',title:'Brihadeeswarar Temple Thanjavur — Chola Architecture Documentary',cat:'Architecture & History',tid:'t2',yt:'krGYd5tZe0A',desc:'Explore the UNESCO World Heritage Chola granite engineering, vimana and devotional heritage of Thanjavur.'},
  {id:'dv2',title:'Meenakshi Amman Temple Madurai — Sacred Heritage & Towers',cat:'Virtual Tour',tid:'t1',yt:'P2N8QSbLQuY',desc:'Walk through the sculpted gopurams, Golden Lotus Tank and timeless spiritual ambience of Madurai.'},
  {id:'dv3',title:'Kashi Vishwanath & Ganga Aarti — Varanasi Spiritual Experience',cat:'Festival & Aarti',tid:'in_up1',yt:'S980-z1qx3g',desc:'Sacred Shiva chants and spiritual heritage of Kashi on the banks of the holy Ganga.'},
  {id:'dv4',title:'Tirumala Sri Venkateswara — Suprabhatam & Seven Hills Heritage',cat:'Virtual Tour',tid:'in_ap1',yt:'ATflA6WOy0I',desc:'Devotional experience inspired by the seven sacred hills of Tirumala and Srivari traditions.'},
  {id:'dv5',title:'Shiva Jyotirlinga & Temple Chants — Maha Mrityunjaya',cat:'Temple Videos',tid:'in_gj1',yt:'OV9LXGOXjgs',desc:'Meditative temple chanting dedicated to the twelve Jyotirlingas across India.'}
];

const OFFICIAL_LIVE_CHANNELS=[
  {name:'TTD SVBC (Sri Venkateswara Bhakti Channel — Tirumala)',url:'https://www.youtube.com/@SVBCTTD/streams',tid:'in_ap1',note:'Official Tirumala Tirupati Devasthanams broadcast channel. Check live schedule for daily darshan & utsavams.'},
  {name:'Shri Kashi Vishwanath Temple Official (Varanasi)',url:'https://www.youtube.com/@shrikashivishwanathtempletrust/streams',tid:'in_up1',note:'Official Trust channel for Mangala, Bhog & Shayan Aarti broadcasts when live.'},
  {name:'Shree Somnath Trust Official (Gujarat)',url:'https://www.youtube.com/@SomnathTempleOfficialChannel/streams',tid:'in_gj1',note:'Official Somnath Jyotirlinga Trust channel for scheduled daily Aarti broadcasts.'},
  {name:'Shree Siddhivinayak Ganapati Temple Official (Mumbai)',url:'https://www.youtube.com/@ShreeSiddhivinayakTrust/streams',tid:'in_mh1',note:'Official Siddhivinayak Trust live darshan & Kakad/Shej Aarti channel.'},
  {name:'Shree Mahakaleshwar Temple Official (Ujjain)',url:'https://www.youtube.com/@shreemahakaleshwartempleujjain/streams',tid:'in_mp1',note:'Official Ujjain Mahakaleshwar channel for Bhasma Aarti & darshan broadcasts.'}
];

function savedBhakti(){DB.savedBhakti=DB.savedBhakti||[];return DB.savedBhakti}
function reminders(){DB.reminders=DB.reminders||[];return DB.reminders}

window.toggleSaveBhakti=function(item){
  const list=savedBhakti(),i=list.findIndex(x=>x.id==item.id);
  if(i>=0){list.splice(i,1);toast('Removed from Saved Mantras')}
  else{list.push({...item,savedAt:new Date().toISOString().slice(0,10)});toast('Saved to My Spiritual Journey')}
  save();render();
};

window.toggleFestReminder=function(fid,fname,fdate){
  const r=reminders(),i=r.findIndex(x=>x.id==fid);
  if(i>=0){r.splice(i,1);toast('Reminder removed')}
  else{r.push({id:fid,name:fname,date:fdate});toast('Festival reminder saved: '+fname)}
  save();render();
};

window.shareBhaktiWA=function(title,body){
  const msg=`🙏 ${title}\n\n${body}\n\n✨ Daily Bhakti via Astrojit Temple Connect`;
  window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener');
};

function daysUntil(dateStr){
  const now=new Date();now.setHours(0,0,0,0);
  const tg=new Date(dateStr+'T00:00:00');
  const diff=Math.ceil((tg-now)/86400000);
  return diff;
}

// --- 1. DAILY BHAKTI HOME VIEW ---
window.p3HomeView=function(){
  const now=new Date(),doy=Math.floor((now-new Date(now.getFullYear(),0,0))/86400000);
  const mantra=DAILY_MANTRAS[doy%DAILY_MANTRAS.length];
  const msg=DAILY_MESSAGES[doy%DAILY_MESSAGES.length];
  const allT=DB.temples||[],todT=allT[doy%Math.max(1,allT.length)]||allT[0];
  const ds=now.toISOString().slice(0,10),dow=now.getDay();
  const obsHtml=typeof panDetail==='function'?panDetail(ds):'';
  const savedM=savedBhakti().some(x=>x.id==mantra.id);
  const upcomingF=HINDU_FESTIVALS.map(f=>({...f,days:daysUntil(f.approxDate)})).filter(f=>f.days>=0).sort((a,b)=>a.days-b.days).slice(0,4);

  return`
    <div class=p1-hero style="background:linear-gradient(135deg,#0f254f,#050d1f);justify-content:space-between;flex-wrap:wrap">
      <div>
        <span class=tag>🙏 Astrojit Temple Connect — Daily Bhakti</span>
        <h2 style="margin:6px 0 4px;font-size:1.45rem">Sacred Temples, Parihara Sthalams &amp; Daily Devotion</h2>
        <div style="font-size:.88rem;color:#cbd5e1">${now.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})} · ${DB.temples.length} Verified Indian Hindu Temples</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="btn p s" onclick="go('dir')">🛕 Explore Temples</button>
        <button class="btn s" onclick="go('prathanai')">🙏 Prathanai</button>
        <button class="btn s" onclick="go('pariharam')">🪔 Pariharam</button>
        <button class="btn s" onclick="go('sloka')">🎵 Bhakti Connect</button>
        <button class="btn s" onclick="go('yatra')">🗺 Yatra Planner</button>
      </div>
    </div>

    <div class=p1-dgrid>
      <div class=box>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
          <h3 style="margin:0">📿 Today's Mantra &amp; Sloka</h3>
          <div style="display:flex;gap:5px">
            <button class="btn s ${savedM?'p':''}" onclick='toggleSaveBhakti(${JSON.stringify(mantra).replace(/'/g,"&#39;")})'>${savedM?'❤️ Saved':'🤍 Save'}</button>
            <button class="btn s" onclick="shareBhaktiWA('${esc(mantra.title)}','${esc(mantra.text+'\\n'+mantra.meaning)}')">WhatsApp</button>
          </div>
        </div>
        <div style="font-weight:700;color:var(--acc);margin-top:6px">${esc(mantra.title)}</div>
        <div class=sl-txt style="font-size:.94rem">${esc(mantra.text)}</div>
        <div class=sl-mean>${esc(mantra.meaning)}</div>
        <button class="btn p s" style="margin-top:8px" onclick="S.view='sloka';render();setTimeout(()=>bhPlayTrack('${mantra.slokaId}'),100)">▶ Listen in Bhakti Connect</button>
      </div>

      <div class=box>
        <h3 style="margin-top:0">📅 Today's Panchangam (IST)</h3>
        <div style="font-size:.88rem;line-height:1.7">
          <b>Nalla Neram:</b> ${typeof NN!=='undefined'?NN[dow]:'-'} (approx)<br>
          <b>Rahu Kalam:</b> ${typeof RK!=='undefined'?RK[dow]:'-'}<br>
          <b>Kuligai:</b> ${typeof KL!=='undefined'?KL[dow]:'-'} · <b>Emagandam:</b> ${typeof YM!=='undefined'?YM[dow]:'-'}
        </div>
        ${obsHtml||'<p style="font-size:.84rem;color:var(--mut);margin:8px 0">Regular auspicious day for daily sandhya vandana and temple darshan.</p>'}
        <button class="btn s" style="margin-top:8px" onclick="go('cal')">Open Full Festival Calendar &rarr;</button>
      </div>
    </div>

    <div class=p1-dgrid>
      <div class=box>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <h3 style="margin:0">✨ Daily Devotional Message</h3>
          <button class="btn s" onclick="shareBhaktiWA('Daily Devotional Message','${esc(msg)}')">WhatsApp</button>
        </div>
        <p style="font-size:.95rem;line-height:1.65;margin:10px 0">${esc(msg)}</p>
      </div>
      ${todT?`<div class=box>
        <h3 style="margin-top:0">🛕 Today's Featured Temple</h3>
        <b>${esc(todT.name)}</b><br>
        <small style="color:var(--mut)">${esc(todT.city)}, ${esc(todT.district)}, ${esc(todT.state)}</small>
        <p style="font-size:.85rem;margin:6px 0">${esc((todT.history||todT.sthalaPuranam||'').slice(0,145))}...</p>
        <button class="btn p s" onclick="openTempleDetail('${todT.id}')">View Temple Details &rarr;</button>
      </div>`:''}
    </div>

    <div class=box style="margin:10px 0">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px">
        <h3 style="margin:0">⏳ Upcoming Hindu Festival Countdowns</h3>
        <button class="btn s" onclick="go('cal')">All Festivals &rarr;</button>
      </div>
      <div class=grid>${upcomingF.map(f=>{const hasR=reminders().some(r=>r.id==f.id);return`<div class=rev-item style="margin:0">
        <div style="display:flex;justify-content:space-between;align-items:center"><span class=tag>${f.days==0?'Today!':'In '+f.days+' days'}</span><small style="color:var(--mut)">${esc(f.month)}</small></div>
        <h4 style="margin:6px 0 2px;color:var(--pri)">${esc(f.name)}</h4>
        <div style="font-size:.8rem;color:var(--mut)">${esc(f.temple)}</div>
        <div style="margin-top:8px;display:flex;gap:5px;flex-wrap:wrap">
          <button class="btn s ${hasR?'p':''}" onclick="toggleFestReminder('${f.id}','${esc(f.name)}','${esc(f.approxDate)}')">${hasR?'🔔 Reminded':'🔕 Remind Me'}</button>
          ${f.tid?`<button class="btn s" onclick="openTempleDetail('${f.tid}')">Temple</button>`:''}
        </div>
      </div>`}).join('')}</div>
    </div>

    <div class=box style="margin:10px 0">
      <h3 style="margin-top:0">📖 Temple Stories &amp; Sacred Mythology</h3>
      <div class=grid>${TEMPLE_STORIES.map(st=>`<div class=rev-item style="margin:0">
        <b style="color:var(--pri)">${esc(st.title)}</b>
        <p style="font-size:.84rem;line-height:1.55;margin:6px 0">${esc(st.summary)}</p>
        <button class="btn s" onclick="openTempleDetail('${st.tid}')">Explore Temple &rarr;</button>
      </div>`).join('')}</div>
    </div>`;
};

// --- 2. ENHANCED FESTIVALS DIRECTORY BLOCK (APPENDED TO CALENDAR) ---
window.p3FestivalsBlock=function(){
  const q=(S.fq||'').toLowerCase().trim(),fst=S.fst||'';
  const sts=[...new Set(HINDU_FESTIVALS.map(f=>f.state))].sort();
  const L=HINDU_FESTIVALS.filter(f=>(!fst||f.state==fst)&&(!q||[f.name,f.state,f.temple,f.sig,f.month].join(' ').toLowerCase().includes(q)));
  return`<div class=box style="margin-top:14px">
    <h3 style="margin-top:0">🎉 Major Hindu Temple Festivals &amp; Observances</h3>
    <p style="font-size:.82rem;color:var(--mut)">Approximate upcoming festival calendar (confirm exact regional panchangam date with your temple). Search by festival, temple or state.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">
      <input style="flex:2;min-width:170px;margin:0" placeholder="Search festival, temple or state..." value="${esc(S.fq||'')}" oninput="S.fq=this.value;$('#festList').innerHTML=p3FestCards()">
      <select style="flex:1;min-width:140px;margin:0" onchange="S.fst=this.value;$('#festList').innerHTML=p3FestCards()"><option value="">All regions</option>${sts.map(s=>`<option ${s==fst?'selected':''}>${esc(s)}</option>`).join('')}</select>
    </div>
    <div id=festList>${p3FestCards()}</div>
  </div>`;
};

window.p3FestCards=function(){
  const q=(S.fq||'').toLowerCase().trim(),fst=S.fst||'';
  const L=HINDU_FESTIVALS.filter(f=>(!fst||f.state==fst)&&(!q||[f.name,f.state,f.temple,f.sig,f.month].join(' ').toLowerCase().includes(q)));
  if(!L.length)return'<p>No matching festivals found.</p>';
  return L.map(f=>{
    const hasR=reminders().some(r=>r.id==f.id),d=daysUntil(f.approxDate);
    return`<div class=rev-item>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
        <b>${esc(f.name)} <small style="color:var(--mut)">(${esc(f.month)} · ${esc(f.state)})</small></b>
        <span class=tag>${d>=0?'~'+d+' days':'Annual'}</span>
      </div>
      <div style="font-size:.84rem;margin:4px 0">${esc(f.sig)}</div>
      <div style="font-size:.8rem;color:var(--acc)">🛕 ${esc(f.temple)}</div>
      <div style="font-size:.8rem;color:var(--mut);margin-top:2px"><b>Traditional Poojas:</b> ${esc(f.pooja)}</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
        <button class="btn s ${hasR?'p':''}" onclick="toggleFestReminder('${f.id}','${esc(f.name)}','${esc(f.approxDate)}')">${hasR?'🔔 Reminder Set':'🔕 Set Reminder'}</button>
        ${f.tid?`<button class="btn s" onclick="openTempleDetail('${f.tid}')">View Temple</button>`:''}
        <button class="btn s" onclick="shareBhaktiWA('${esc(f.name)}','${esc(f.sig+'\\nTemples: '+f.temple)}')">WhatsApp</button>
      </div>
    </div>`;
  }).join('');
};

// --- 3. DARSHAN & TEMPLE VIDEOS VIEW ---
function allDarshanVideos(){return[...DARSHAN_VIDEOS,...((typeof DB!=='undefined'&&DB.darshanCustom)||[])]}

window.p3AddDarshanVideo=function(){
  const title=v('dv_title').trim(),yt=typeof parseYtId==='function'?parseYtId(v('dv_yt')):v('dv_yt').trim();
  if(!title||!yt)return toast('Title and valid YouTube URL/ID required');
  DB.darshanCustom=DB.darshanCustom||[];
  DB.darshanCustom.push({id:'dvc'+Date.now(),title,cat:v('dv_cat')||'Temple Videos',tid:v('dv_tid')||'t1',yt,desc:v('dv_desc').trim()||'Official temple video'});
  save();render();toast('Darshan video added');
};

window.p3DarshanView=function(){
  const cat=S.dvCat||'all',V=allDarshanVideos().filter(x=>cat=='all'||x.cat==cat);
  const cats=['all','Virtual Tour','Architecture & History','Festival & Aarti','Temple Videos'];
  const coAdd=S.role=='c'?`<div class=box style="margin-bottom:12px"><h3 style="margin-top:0;font-size:1rem">Admin CMS — Add Authorized Temple Video</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div><label>Video Title</label><input id=dv_title placeholder="e.g. Madurai Chithirai Festival"></div><div><label>YouTube URL or Video ID</label><input id=dv_yt placeholder="https://www.youtube.com/watch?v=..."></div><div><label>Category</label><select id=dv_cat>${cats.slice(1).map(c=>`<option>${c}</option>`).join('')}</select></div><div><label>Related Temple</label><select id=dv_tid>${DB.temples.slice(0,80).map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select></div></div><label>Description</label><input id=dv_desc placeholder="Short description"><button class="btn p s" onclick="p3AddDarshanVideo()">+ Add Video</button></div>`:'';
  return`
    <h2>📺 Darshan &amp; Temple Videos</h2>
    <p style="font-size:.85rem;color:var(--mut)">Explore authorized temple documentaries, virtual tours, festival recordings, and official temple broadcast channels.</p>
    ${coAdd}
    <div class=box style="margin-bottom:12px">
      <h3 style="margin-top:0;font-size:1.05rem">📡 Official Temple Broadcast Channels</h3>
      <p style="font-size:.8rem;color:var(--mut);margin:0 0 8px">We link only to verified official temple Trust channels. Availability of live darshan depends on each temple’s official daily broadcast schedule.</p>
      <div class=grid>${OFFICIAL_LIVE_CHANNELS.map(ch=>`<div class=rev-item style="margin:0">
        <b>${esc(ch.name)}</b>
        <p style="font-size:.8rem;color:var(--mut);margin:4px 0 8px">${esc(ch.note)}</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <a class="btn p s" style="text-decoration:none" target=_blank rel=noopener href="${ch.url}">Open Official Channel ↗</a>
          <button class="btn s" onclick="openTempleDetail('${ch.tid}')">Temple Info</button>
        </div>
      </div>`).join('')}</div>
    </div>
    <div class=p1-pills style="margin-bottom:10px">${cats.map(c=>`<button type=button class="btn s ${cat==c?'p':''}" onclick="S.dvCat='${c}';render()">${c=='all'?'All Videos':c}</button>`).join('')}</div>
    <div class=grid>${V.map(x=>{const open=S.dvPlay===x.id,rel=tm(x.tid);return`<div class=sl-card style="margin:0">
      <span class=tag>${esc(x.cat)}</span>
      <h3 style="margin:6px 0 4px;font-size:1.02rem">${esc(x.title)}</h3>
      <p style="font-size:.82rem;color:var(--mut);margin:4px 0 8px">${esc(x.desc)}</p>
      ${open?`<div style="position:relative;padding-top:56.25%;border-radius:8px;overflow:hidden;margin-bottom:8px;background:#000"><iframe src="https://www.youtube.com/embed/${esc(x.yt)}?autoplay=1&rel=0" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`:''}
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="btn p s" onclick="S.dvPlay=(S.dvPlay==='${x.id}'?null:'${x.id}');render()">${open?'⏹ Close Video':'▶ Watch Video'}</button>
        ${rel&&rel.id?`<button class="btn s" onclick="openTempleDetail('${rel.id}')">🛕 ${esc(rel.name.slice(0,22))}...</button>`:''}
      </div>
    </div>`}).join('')}</div>`;
};

window.P3={DAILY_MANTRAS,HINDU_FESTIVALS,DARSHAN_VIDEOS,OFFICIAL_LIVE_CHANNELS};
})();
