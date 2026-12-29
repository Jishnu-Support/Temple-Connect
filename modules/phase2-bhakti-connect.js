/* Astrojit Temple Connect — Phase 2 Module: Bhakti Connect (Devotional Music Hub)
 * - 18 Devotional Categories + 20 Curated Tracks (Sanskrit, Tamil, Telugu, Kannada, Malayalam, Hindi)
 * - Persistent Bottom Mini-Player (Play, Pause, Next, Prev, Seek, Repeat Off/All/One, Volume)
 * - Playlists, Favourite Songs, Recently Played, Daily Featured Song, 7-Script Lyrics & Language Filters
 */
(function(){
'use strict';

const BH_CATS=[
  'Shiva Songs','Vishnu Songs','Amman Songs','Murugan Songs','Vinayagar Songs','Hanuman Songs',
  'Bhajans','Mantras','Slokas','Stotrams','Aarti','Suprabhatam',
  'Sanskrit Chants','Tamil Devotional','Telugu Devotional','Kannada Devotional','Malayalam Devotional','Hindi Devotional'
];

const BH_AUDIO_LANGS=['All Languages','Sanskrit','Tamil','Telugu','Kannada','Malayalam','Hindi'];

const EXTRA_TRACKS=[
  {id:'sl18',title:'Harivarasanam (Sabarimala Lullaby)',cat:'Bhajans',deity:'Ayyappa / Shiva',artist:'Sabarimala Traditional / Manorama',yt:'Dlne8X5imeg',lang:'Malayalam',album:'Sabarimala Athazha Pooja',cats:['Malayalam Devotional','Shiva Songs','Bhajans','Slokas'],temples:'Sabarimala Sree Dharma Sastha Temple, Kerala',meaning:'May the Lord of Sabarimala, son of Hari and Hara, accept our devotion and grant peace to the whole universe as the sanctum closes for the night.',
    t:{
      en:'Harivarasanam Vishwamohanam | Haridadishwaram Aradhyapadukam |\nArivimardanam Nityanartanam | Hariharathmajam Devamashraye ||',
      ta:'ஹரிவராசனம் விஸ்வமோஹனம் | ஹரிததீஸ்வரம் ஆராத்யபாதுகம் |\nஅரிவிமர்தனம் நித்யநர்த்தனம் | ஹரிஹராத்மஜம் தேவமாஸ்ரயே ||',
      kn:'ಹರಿವರಾಸನಂ ವಿಶ್ವಮೋಹನಂ | ಹರಿದಧೀಶ್ವರಂ ಆರಾಧ್ಯಪಾದುಕಮ್ |\nಅರಿವಿಮರ್ದನಂ ನಿತ್ಯನರ್ತನಂ | ಹರಿಹರಾತ್ಮಜಂ ದೇವಮಾಶ್ರಯೇ ||',
      te:'హరివరాసనం విశ్వమోహనం | హరిదధీశ్వరం ఆరాధ్యపాదుకమ్ |\nఅరివిమర్దనం నిత్యనర్తనం | హరిహరాత్మజం దేవమాశ్రయే ||',
      hi:'हरिवरासनं विश्वमोहनं | हरिदधीश्वरं आराध्यपादुकाम् |\nअरिविमर्दनं नित्यनर्तनं | हरिहरात्मजं देवमाश्रये ||',
      sa:'हरिवरासनं विश्वमोहनं हरिदधीश्वरमाराध्यपादुकाम् |\nअरिविमर्दनं नित्यनर्तनं हरिहरात्मजं देवमाश्रये ॥',
      bn:'হরিবরাসনং বিশ্বমোহনং | হরিদধীশ্বরং আরাধ্যপাদুকম্ |\nঅরিবমর্দনং নিত্যনর্তনং | হরিহরাত্মজং দেবমাশ্রয়ে ||'
    }},
  {id:'sl19',title:'Bhagyada Lakshmi Baramma (Purandara Dasa)',cat:'Bhajans',deity:'Devi / Amman',artist:'T-Series Bhakti Sagar',yt:'Kk_qZOL7R3w',lang:'Kannada',album:'Varamahalakshmi Darshana',cats:['Kannada Devotional','Amman Songs','Bhajans'],temples:'Kolhapur Mahalakshmi, Sripuram Golden Temple, Mookambika',meaning:'Come, O Goddess of Auspiciousness and Fortune! Step gently into our homes with your anklets chiming like sacred melody.',
    t:{
      en:'Bhagyada Lakshmi baramma | Nammamma nee saubhagyada Lakshmi baramma |\nHejjeya mele hejjeya nikkuta | Gejje kalgala dhvaniya maduta ||',
      ta:'பாக்யத லக்ஷ்மி பாரம்மா | நம்மம்மா நீ சௌபாக்யத லக்ஷ்மி பாரம்மா |\nஹெஜ்ஜெய மேலே ஹெஜ்ஜெய நிக்குத | கெஜ்ஜெ கால்கள த்வனிய மாடுத ||',
      kn:'ಭಾಗ್ಯದ ಲಕ್ಷ್ಮೀ ಬಾರಮ್ಮ | ನಮ್ಮಮ್ಮ ನೀ ಸೌಭಾಗ್ಯದ ಲಕ್ಷ್ಮೀ ಬಾರಮ್ಮ |\nಹೆಜ್ಜೆಯ ಮೇಲೆ ಹೆಜ್ಜೆಯ ನಿಕ್ಕುತ | ಗೆಜ್ಜೆ ಕಾಲ್ಗಳ ಧ್ವನಿಯ ಮಾಡುತ ||',
      te:'భాగ్యద లక్ష్మీ బారమ్మ | నమ్మమ్మ నీ సౌభాగ్యద లక్ష్మీ బారమ్మ |\nహెజ్జెయ మేలె హెజ్జెయ నిక్కుత | గెజ్జె కాల్గళ ధ్వనియ మాడుత ||',
      hi:'भाग्यद लक्ष्मी बारम्मा | नम्मम्मा नी सौभाग्यद लक्ष्मी बारम्मा |\nहेज्जेय मेले हेज्जेय निक्कुत | गेज्जे काल्गल ध्वनिय माडुत ||',
      sa:'भाग्यदलक्ष्मी आगच्छ अम्ब सौभाग्यदलक्ष्मी आगच्छ ॥',
      bn:'ভাগ্যদ লক্ষ্মী বারম্মা | নম্মম্মা নী সৌভাগ্যদ লক্ষ্মী বারম্মা ||'
    }},
  {id:'sl20',title:'Brahmam Okate (Annamayya Keerthana)',cat:'Bhajans',deity:'Vishnu / Venkateswara',artist:'Annamayya Devotional',yt:'88fFw9zGJYY',lang:'Telugu',album:'Tirumala Sankeerthanas',cats:['Telugu Devotional','Vishnu Songs','Bhajans'],temples:'Tirumala Sri Venkateswara Swamy Temple, Andhra Pradesh',meaning:'The Supreme Truth (Brahman) is one and the same for all beings; high and low are illusions before the grace of Lord Venkateswara.',
    t:{
      en:'Brahmam okate para brahmam okate |\nPara brahmam okate para brahmam okate |\nTandananana ahi tandananana pure ||',
      ta:'ப்ரஹ்மம் ஒகடே பர ப்ரஹ்மம் ஒகடே |\nபர ப்ரஹ்மம் ஒகடே பர ப்ரஹ்மம் ஒகடே ||',
      kn:'ಬ್ರಹ್ಮಂ ಒಕಟೇ ಪರ ಬ್ರಹ್ಮಂ ಒಕಟೇ |\nಪರ ಬ್ರಹ್ಮಂ ಒಕಟೇ ಪರ ಬ್ರಹ್ಮಂ ಒಕಟೇ ||',
      te:'బ్రహ్మమొకటే పరబ్రహ్మమొకటే |\nపరబ్రహ్మమొకటే పరబ్రహ్మమొకటే |\nతందనాన అహి తందనాన పురే ||',
      hi:'ब्रह्ममोकटे परब्रह्ममोकटे |\nपरब्रह्ममोकटे परब्रह्ममोकटे ||',
      sa:'ब्रह्म एकमेव परब्रह्म एकमेव ॥',
      bn:'ব্রহ্মমোকটে পরব্রহ্মমোকটে ||'
    }}
];

const TRACK_META={
  sl1:{lang:'Sanskrit',album:'Tirumala Morning Chants',cats:['Suprabhatam','Vishnu Songs','Sanskrit Chants','Telugu Devotional']},
  sl2:{lang:'Tamil',album:'First Thirumurai (Thevaram)',cats:['Shiva Songs','Tamil Devotional','Slokas','Stotrams']},
  sl3:{lang:'Tamil',album:'Thiruvasagam Classics',cats:['Shiva Songs','Tamil Devotional','Stotrams','Slokas']},
  sl4:{lang:'Sanskrit',album:'Ganesha Mangala Chants',cats:['Vinayagar Songs','Mantras','Slokas','Sanskrit Chants']},
  sl5:{lang:'Sanskrit',album:'Vedic Shiva Mantras',cats:['Shiva Songs','Mantras','Sanskrit Chants']},
  sl6:{lang:'Sanskrit',album:'Devi Shakti Chants',cats:['Amman Songs','Slokas','Mantras','Sanskrit Chants']},
  sl7:{lang:'Sanskrit',album:'Vedic Morning Prayers',cats:['Mantras','Slokas','Sanskrit Chants','Hindi Devotional']},
  sl8:{lang:'Tamil',album:'Arupadaiveedu Devotional',cats:['Murugan Songs','Tamil Devotional','Stotrams']},
  sl9:{lang:'Hindi',album:'Hanuman Bhakti Sangrah',cats:['Hanuman Songs','Hindi Devotional','Bhajans','Stotrams']},
  sl10:{lang:'Sanskrit',album:'Vaishnava Sacred Chants',cats:['Vishnu Songs','Stotrams','Sanskrit Chants']},
  sl11:{lang:'Sanskrit',album:'Sri Vidya Devi Stotrams',cats:['Amman Songs','Stotrams','Sanskrit Chants']},
  sl12:{lang:'Sanskrit',album:'Navaratri Shakti Stotrams',cats:['Amman Songs','Stotrams','Sanskrit Chants']},
  sl13:{lang:'Sanskrit',album:'Maha Shivaratri Chants',cats:['Shiva Songs','Stotrams','Sanskrit Chants']},
  sl14:{lang:'Sanskrit',album:'Jyotirlinga Stotrams',cats:['Shiva Songs','Stotrams','Sanskrit Chants']},
  sl15:{lang:'Sanskrit',album:'Surya Narayana Chants',cats:['Stotrams','Mantras','Sanskrit Chants']},
  sl16:{lang:'Hindi',album:'Vrindavan Krishna Bhajans',cats:['Vishnu Songs','Bhajans','Hindi Devotional']},
  sl17:{lang:'Hindi',album:'Evening Temple Aarti',cats:['Aarti','Vishnu Songs','Hindi Devotional','Bhajans']}
};

// State for Bhakti Connect Player
const BH={
  tab:'all',      // all | fav | recent | playlists
  cat:'all',
  lang:'All Languages',
  q:'',
  queue:[],
  idx:-1,
  curId:null,
  repeat:0,       // 0=off, 1=repeat-all, 2=repeat-one
  lyricsOpen:{},
  plPick:null,    // songId for add-to-playlist picker
  activePl:null,  // selected playlist id
  seeking:false
};

function bhAllTracks(){
  const base=(typeof allSlokas==='function'?allSlokas():[]).map(s=>({...s,...(TRACK_META[s.id]||{lang:'Sanskrit',album:s.cat||'Devotional',cats:[s.cat||'Slokas']})}));
  const hidden=(typeof DB!=='undefined'&&DB.slHidden)||[];
  const extra=EXTRA_TRACKS.filter(x=>!hidden.includes(x.id)&&!base.some(b=>b.id==x.id));
  return[...base,...extra];
}

function bhFavs(){DB.bhFavs=DB.bhFavs||[];return DB.bhFavs}
function bhRecent(){DB.bhRecent=DB.bhRecent||[];return DB.bhRecent}
function bhPlaylists(){DB.bhPlaylists=DB.bhPlaylists||[{id:'pl_morning',name:'Morning Pooja',ids:['sl1','sl4','sl7']}];return DB.bhPlaylists}
function isSongFav(id){return bhFavs().includes(id)}

window.bhToggleFav=function(id,ev){
  if(ev)ev.stopPropagation();
  const f=bhFavs(),i=f.indexOf(id);
  if(i>=0){f.splice(i,1);toast('Removed from Favourite Songs')}
  else{f.push(id);toast('Added to Favourite Songs')}
  save();bhRenderMini();if(S.view=='sloka')render();
};

function pushRecent(id){
  const r=bhRecent(),i=r.indexOf(id);
  if(i>=0)r.splice(i,1);
  r.unshift(id);
  if(r.length>15)r.length=15;
  save();
}

window.bhCreatePlaylist=function(){
  const name=v('bh_new_pl').trim();
  if(!name)return toast('Enter a playlist name');
  const pls=bhPlaylists();
  const pl={id:'pl'+Date.now(),name,ids:[]};
  pls.push(pl);BH.activePl=pl.id;save();render();toast('Playlist created: '+name);
};

window.bhDelPlaylist=function(pid){
  DB.bhPlaylists=bhPlaylists().filter(p=>p.id!=pid);
  if(BH.activePl==pid)BH.activePl=null;
  save();render();toast('Playlist deleted');
};

window.bhAddToPl=function(pid,sid){
  const pl=bhPlaylists().find(p=>p.id==pid);if(!pl)return;
  if(!pl.ids.includes(sid))pl.ids.push(sid);
  BH.plPick=null;save();render();toast('Added to '+pl.name);
};

window.bhRemFromPl=function(pid,sid){
  const pl=bhPlaylists().find(p=>p.id==pid);if(!pl)return;
  pl.ids=pl.ids.filter(x=>x!=sid);save();render();toast('Removed from '+pl.name);
};

window.bhPlayPlaylist=function(pid){
  const pl=bhPlaylists().find(p=>p.id==pid);
  if(!pl||!pl.ids.length)return toast('Playlist is empty — add songs first');
  BH.queue=[...pl.ids];BH.idx=0;bhPlayTrack(pl.ids[0],BH.queue);
};

// --- PERSISTENT MINI-PLAYER ENGINE ---
window.bhPlayTrack=function(id,customQueue){
  const all=bhAllTracks(),tr=all.find(x=>x.id==id);
  if(!tr)return;
  if(BH.curId===id&&typeof YT_STATE!=='undefined'&&(YT_STATE==='playing'||YT_STATE==='paused')){
    if(typeof toggleYtPause==='function')toggleYtPause();
    bhRenderMini();if(S.view=='sloka')render();
    return;
  }
  BH.queue=customQueue&&customQueue.length?[...customQueue]:all.map(x=>x.id);
  BH.idx=Math.max(0,BH.queue.indexOf(id));
  BH.curId=id;
  pushRecent(id);
  // Stop any uploaded MP3 audio element
  const oldA=document.getElementById('bhUpAud');if(oldA){try{oldA.pause()}catch(e){}}
  const up=(DB.slAudio||{})[id];
  if(up){
    if(typeof YT_PL!=='undefined'&&YT_PL&&YT_RDY){try{YT_PL.stopVideo()}catch(e){}}
    if(typeof YT_STATE!=='undefined')YT_STATE='playing';
    bhRenderMini();
    getBlob(up.blobId).then(b=>{
      const el=document.getElementById('bhUpAud');
      if(el&&b){el.src=URL.createObjectURL(b);el.volume=(typeof YT_VOL!=='undefined'?YT_VOL:100)/100;el.play().catch(()=>{})}
    }).catch(()=>{});
  }else if(tr.yt&&typeof startYtAudio==='function'){
    startYtAudio(tr.yt);
    bhRenderMini();
  }
  if(S.view=='sloka')render();
};

window.bhNext=function(){
  if(!BH.queue.length)return;
  if(BH.repeat===2){bhPlayTrack(BH.curId,BH.queue);return}
  let ni=BH.idx+1;
  if(ni>=BH.queue.length){if(BH.repeat===1)ni=0;else{bhStop();return}}
  BH.idx=ni;bhPlayTrack(BH.queue[ni],BH.queue);
};

window.bhPrev=function(){
  if(!BH.queue.length)return;
  let pi=BH.idx-1;
  if(pi<0)pi=BH.repeat===1?BH.queue.length-1:0;
  BH.idx=pi;bhPlayTrack(BH.queue[pi],BH.queue);
};

window.bhCycleRepeat=function(){
  BH.repeat=(BH.repeat+1)%3;
  bhRenderMini();
  toast(BH.repeat===0?'Repeat: Off':BH.repeat===1?'Repeat: All':'Repeat: One Song');
};

window.bhSeek=function(pct){
  const el=document.getElementById('bhUpAud');
  if(el&&el.src&&el.duration){el.currentTime=(pct/100)*el.duration;return}
  if(typeof YT_PL!=='undefined'&&YT_PL&&YT_RDY&&typeof YT_PL.getDuration==='function'){
    const d=YT_PL.getDuration()||0;
    if(d)YT_PL.seekTo((pct/100)*d,true);
  }
};

window.bhSetVol=function(val){
  if(typeof setYtVol==='function')setYtVol(val);
  const el=document.getElementById('bhUpAud');if(el)el.volume=(+val)/100;
};

window.bhTogglePlay=function(){
  const el=document.getElementById('bhUpAud');
  if(el&&el.src){el.paused?el.play().catch(()=>{}):el.pause();bhRenderMini();return}
  if(typeof toggleYtPause==='function')toggleYtPause();
  setTimeout(bhRenderMini,120);
};

window.bhStop=function(){
  BH.curId=null;
  if(typeof stopSlokaAudio==='function')stopSlokaAudio();
  const el=document.getElementById('bhUpAud');if(el){try{el.pause();el.src=''}catch(e){}}
  bhRenderMini();
  if(S.view=='sloka')render();
};

function bhEnsureMiniHost(){
  let h=document.getElementById('bhMiniHost');
  if(!h){h=document.createElement('div');h.id='bhMiniHost';document.body.appendChild(h)}
  return h;
}

window.bhRenderMini=function(){
  const host=bhEnsureMiniHost();
  if(!BH.curId){host.innerHTML='';document.body.classList.remove('has-mini');return}
  const tr=bhAllTracks().find(x=>x.id==BH.curId);
  if(!tr){host.innerHTML='';document.body.classList.remove('has-mini');return}
  document.body.classList.add('has-mini');
  const playing=(typeof YT_STATE!=='undefined'&&YT_STATE==='playing');
  const loading=(typeof YT_STATE!=='undefined'&&YT_STATE==='loading');
  const repTxt=BH.repeat===0?'🔁':BH.repeat===1?'🔁 All':'🔂 1';
  const fv=isSongFav(tr.id);
  const hasUp=Boolean((DB.slAudio||{})[tr.id]);
  host.innerHTML=`<div class=bh-mini>
    <div class=bh-m-info onclick="S.view='sloka';render()">
      <span class=bh-m-ic>${playing?'<span class=eq><i></i><i></i><i></i></span>':'🎵'}</span>
      <div style="min-width:0"><div class=bh-m-t>${esc(tr.title)}</div><div class=bh-m-s>${esc(tr.artist)} · <span id=bhMiniSt>${loading?'Loading...':playing?'Playing':'Paused'}</span></div></div>
    </div>
    <div class=bh-m-ctrl>
      <button type=button class="btn s" title="Previous" onclick="bhPrev()">⏮</button>
      <button type=button id=bhPlayBtn class="btn p s" title="Play / Pause" onclick="bhTogglePlay()">${playing?'⏸':'▶'}</button>
      <button type=button class="btn s" title="Next" onclick="bhNext()">⏭</button>
      <button type=button class="btn s ${BH.repeat?'p':''}" title="Repeat Mode" onclick="bhCycleRepeat()">${repTxt}</button>
      <button type=button class="btn s" title="Favourite" onclick="bhToggleFav('${tr.id}',event)">${fv?'❤️':'🤍'}</button>
      <button type=button class="btn s" title="Close Player" onclick="bhStop()">✖</button>
    </div>
    <div class=bh-m-seek>
      <span id=bhCurTm>0:00</span>
      <input id=bhSeek type=range min=0 max=100 value=0 oninput="BH.seeking=true" onchange="BH.seeking=false;bhSeek(this.value)">
      <span id=bhDurTm>0:00</span>
      <span style="margin-left:6px">🔊</span>
      <input type=range min=0 max=100 value="${typeof YT_VOL!=='undefined'?YT_VOL:100}" style="width:68px;margin:0;padding:0" oninput="bhSetVol(this.value)">
    </div>
    ${hasUp?'<audio id=bhUpAud style="display:none" onended="bhNext()"></audio>':''}
  </div>`;
};

// Live progress ticker for Mini-Player + Auto-Next hook
setInterval(()=>{
  if(!BH.curId)return;
  const st=document.getElementById('bhMiniSt'),ct=document.getElementById('bhCurTm'),dt=document.getElementById('bhDurTm'),sk=document.getElementById('bhSeek'),pb=document.getElementById('bhPlayBtn');
  if(!st)return;
  const el=document.getElementById('bhUpAud');
  let cur=0,dur=0,playing=false,loading=false;
  if(el&&el.src){
    cur=el.currentTime||0;dur=el.duration||0;playing=!el.paused;
  }else if(typeof YT_PL!=='undefined'&&YT_PL&&YT_RDY&&typeof YT_PL.getCurrentTime==='function'){
    cur=YT_PL.getCurrentTime()||0;dur=YT_PL.getDuration()||0;
    playing=(typeof YT_STATE!=='undefined'&&YT_STATE==='playing');
    loading=(typeof YT_STATE!=='undefined'&&YT_STATE==='loading');
  }
  st.textContent=loading?'Loading...':playing?'Playing':'Paused';
  if(pb)pb.textContent=playing?'⏸':'▶';
  if(ct&&typeof fmtSec==='function')ct.textContent=fmtSec(cur);
  if(dt&&typeof fmtSec==='function')dt.textContent=dur?fmtSec(dur):'—';
  if(sk&&dur&&!BH.seeking)sk.value=Math.min(100,Math.round((cur/dur)*100));
},500);

// --- BHAKTI CONNECT VIEW ---
function dailyFeatured(all){
  const d=new Date(),doy=Math.floor((d-new Date(d.getFullYear(),0,0))/86400000);
  return all[doy%all.length]||all[0];
}

function bhTrackCard(s,queueIds){
  const active=BH.curId===s.id,fv=isSongFav(s.id),lyr=Boolean(BH.lyricsOpen[s.id]);
  const isCo=S.role=='c',canUp=S.role=='t'||isCo,aud=(DB.slAudio||{})[s.id];
  const pls=bhPlaylists();
  return`<div class="sl-card ${active?'bh-active':''}">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">
      <div style="display:flex;gap:10px;align-items:center;min-width:0">
        <div class=bh-alb onclick="bhPlayTrack('${s.id}',${JSON.stringify(queueIds).replace(/"/g,"'")})">${active?'🎵':'🛕'}</div>
        <div style="min-width:0">
          <h3 style="margin:0;font-size:1.03rem">${esc(s.title)}</h3>
          <div style="font-size:.8rem;color:var(--mut)">🎙 ${esc(s.artist)} · 💿 ${esc(s.album||s.cat)} · 🌐 ${esc(s.lang||'Sanskrit')}</div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">${(s.cats||[s.cat]).slice(0,3).map(c=>`<span class=p1-bcat>${esc(c)}</span>`).join('')}</div>
        </div>
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">
        <button type=button class="btn p s" data-slplay="${s.id}" onclick="bhPlayTrack('${s.id}',${JSON.stringify(queueIds).replace(/"/g,"'")})">${active?'⏸ Playing':'▶ Play'}</button>
        <button type=button class="btn s" title="Favourite" onclick="bhToggleFav('${s.id}',event)">${fv?'❤️':'🤍'}</button>
        <button type=button class="btn s" title="Add to Playlist" onclick="BH.plPick=(BH.plPick=='${s.id}'?null:'${s.id}');render()">➕</button>
        <button type=button class="btn s ${lyr?'p':''}" onclick="BH.lyricsOpen['${s.id}']=!BH.lyricsOpen['${s.id}'];render()">📜 Lyrics</button>
        <a class=lk style="margin:0;font-size:.76rem" target=_blank rel=noopener href="https://www.youtube.com/watch?v=${esc(s.yt)}">YouTube ↗</a>
      </div>
    </div>
    ${BH.plPick===s.id?`<div class=rev-item style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center"><small>Add to playlist:</small>${pls.map(p=>`<button type=button class="btn s" onclick="bhAddToPl('${p.id}','${s.id}')">+ ${esc(p.name)}</button>`).join('')||'<small>Create a playlist in My Playlists tab first</small>'}</div>`:''}
    <div style="font-size:.78rem;color:var(--acc);margin-top:6px">🛕 ${esc(s.temples)}</div>
    ${lyr?`<div class=sl-txt>${esc((s.t&&s.t[S.slLang])||(s.t&&s.t.en)||'')}</div>${s.meaning?`<div class=sl-mean><b>Meaning:</b> ${esc(s.meaning)}</div>`:''}`:''}
    ${aud?`<div style="margin-top:6px"><small style="color:var(--mut)">✓ Custom Temple MP3 Uploaded: ${esc(aud.name)}</small></div>`:''}
    ${canUp?`<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;align-items:center"><label style="cursor:pointer;display:inline-block" class="btn s">+ Upload MP3<input type=file accept="audio/*" hidden onchange="upSlokaAudio('${s.id}',this)"></label>${isCo?`<input id="yt_ed_${s.id}" style="width:170px;margin:0;padding:4px 8px;font-size:.8rem" value="${esc(s.yt)}" placeholder="YouTube URL/ID"><button class="btn s" onclick="updateSlokaYt('${s.id}')">Save ID</button><button class="btn s" onclick="delSloka('${s.id}')">Delete</button>`:''}</div>`:''}
  </div>`;
}

window.p2BhaktiList=function(){
  const all=bhAllTracks();
  let L=all;
  if(BH.tab==='fav'){L=all.filter(s=>isSongFav(s.id))}
  else if(BH.tab==='recent'){const r=bhRecent();L=r.map(id=>all.find(x=>x.id==id)).filter(Boolean)}
  else if(BH.tab==='playlists'){
    const pls=bhPlaylists();
    const curPl=pls.find(p=>p.id==BH.activePl)||pls[0];
    const items=curPl?curPl.ids.map(id=>all.find(x=>x.id==id)).filter(Boolean):[];
    return`<div class=box style="margin-bottom:10px">
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <input id=bh_new_pl style="flex:1;min-width:180px;margin:0" placeholder="New playlist name (e.g. Morning Pooja, Pradosham)...">
        <button type=button class="btn p s" onclick="bhCreatePlaylist()">+ Create Playlist</button>
      </div>
      <div class=p1-pills style="margin-top:10px">${pls.map(p=>`<button type=button class="btn s ${curPl&&curPl.id==p.id?'p':''}" onclick="BH.activePl='${p.id}';render()">📂 ${esc(p.name)} (${p.ids.length})</button>`).join('')}</div>
    </div>
    ${curPl?`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">
      <h3 style="margin:0">📂 ${esc(curPl.name)} (${items.length} songs)</h3>
      <div style="display:flex;gap:6px"><button type=button class="btn p s" onclick="bhPlayPlaylist('${curPl.id}')">▶ Play Playlist</button><button type=button class="btn s" onclick="bhDelPlaylist('${curPl.id}')">Delete Playlist</button></div>
    </div>${items.map(s=>`<div>${bhTrackCard(s,curPl.ids)}<div style="text-align:right;margin:-8px 0 10px"><button type=button class="btn s" onclick="bhRemFromPl('${curPl.id}','${s.id}')">Remove from ${esc(curPl.name)}</button></div></div>`).join('')||'<p style="color:var(--mut)">No songs in this playlist yet. Click ➕ on any song in Explore All to add it!</p>'}`:'<p>Create your first devotional playlist above.</p>'}`;
  }
  const q=(BH.q||'').toLowerCase().trim();
  L=L.filter(s=>
    (BH.cat==='all'||(s.cats||[s.cat]).includes(BH.cat))&&
    (BH.lang==='All Languages'||s.lang===BH.lang)&&
    (!q||[s.title,s.deity,s.artist,s.lang,s.album,s.temples,...(s.cats||[])].join(' ').toLowerCase().includes(q))
  );
  const qIds=L.map(x=>x.id);
  if(!L.length)return'<div class=box style="text-align:center;padding:20px"><p>No matching devotional songs found.</p><button type=button class="btn s" onclick="BH.cat=\'all\';BH.lang=\'All Languages\';BH.q=\'\';BH.tab=\'all\';render()">Reset Filters</button></div>';
  return`<p style="font-size:.82rem;color:var(--mut);margin:4px 0 8px">Showing ${L.length} devotional track${L.length==1?'':'s'}</p>`+L.map(s=>bhTrackCard(s,qIds)).join('');
};

window.p2BhaktiView=function(){
  const all=bhAllTracks(),feat=dailyFeatured(all);
  const coAdd=S.role=='c'?`<div class=box style="margin-bottom:12px"><h3 style="margin-top:0;font-size:1rem">Company Control — Add Devotional Song / Sloka</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div><label>Title</label><input id=csl_title placeholder="e.g. Shiva Panchakshara Stotram"></div><div><label>YouTube URL or Video ID</label><input id=csl_yt placeholder="https://www.youtube.com/watch?v=..."></div><div><label>Category</label><select id=csl_cat>${BH_CATS.map(c=>`<option>${c}</option>`).join('')}</select></div><div><label>Deity</label><input id=csl_deity placeholder="Shiva / Vishnu / Amman..."></div><div><label>Artist</label><input id=csl_art placeholder="Singer / Traditional"></div><div><label>Related Temples</label><input id=csl_tm placeholder="All Hindu Temples"></div></div><label>Lyrics</label><textarea id=csl_txt rows=2 placeholder="Paste lyrics..."></textarea><label>Meaning (optional)</label><input id=csl_mean placeholder="Brief meaning"><button class="btn p s" onclick="addCustomSloka()">+ Add Song / Sloka</button></div>`:'';
  return`
    <h2>🎵 Bhakti Connect — Devotional Music &amp; Slokas</h2>
    <p style="font-size:.85rem;color:var(--mut)">Stream authentic Hindu devotional songs, Suprabhatam, Thevaram, Thiruvasagam, Mantras &amp; Stotrams across 18 categories. The mini-player keeps playing as you browse temples.</p>
    ${feat?`<div class=p1-hero style="background:linear-gradient(135deg,#1d2b53,#0b1534);justify-content:space-between;flex-wrap:wrap">
      <div style="display:flex;gap:12px;align-items:center">
        <div style="font-size:2.2rem">✨</div>
        <div>
          <span class=tag>Daily Featured Devotional Song</span>
          <h3 style="margin:4px 0 2px;font-size:1.15rem">${esc(feat.title)}</h3>
          <div style="font-size:.84rem;color:#dce6f7">🎙 ${esc(feat.artist)} · 🌐 ${esc(feat.lang)} · ${esc(feat.album)}</div>
        </div>
      </div>
      <button type=button class="btn p" onclick="bhPlayTrack('${feat.id}')">▶ Play Today's Featured</button>
    </div>`:''}
    ${coAdd}
    <div class=p1-pills style="margin-bottom:10px">
      <button type=button class="btn s ${BH.tab=='all'?'p':''}" onclick="BH.tab='all';render()">🎶 Explore All (${all.length})</button>
      <button type=button class="btn s ${BH.tab=='fav'?'p':''}" onclick="BH.tab='fav';render()">❤️ Favourites (${bhFavs().length})</button>
      <button type=button class="btn s ${BH.tab=='recent'?'p':''}" onclick="BH.tab='recent';render()">🕒 Recently Played (${bhRecent().length})</button>
      <button type=button class="btn s ${BH.tab=='playlists'?'p':''}" onclick="BH.tab='playlists';render()">📂 My Playlists (${bhPlaylists().length})</button>
    </div>
    ${BH.tab!=='playlists'?`
      <div class=box style="margin-bottom:10px">
        <input placeholder="Search by deity, song, artist, temple or language..." value="${esc(BH.q)}" oninput="BH.q=this.value;$('#bhList').innerHTML=p2BhaktiList()">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
          <div style="flex:1;min-width:150px"><label>Lyrics Script (7 Languages)</label><select id=slLangSel onchange="S.slLang=this.value;$('#bhList').innerHTML=p2BhaktiList()">${SL_LANGS.map(l=>`<option value="${l[0]}" ${S.slLang==l[0]?'selected':''}>${l[1]}</option>`).join('')}</select></div>
          <div style="flex:1;min-width:150px"><label>Audio Language</label><select onchange="BH.lang=this.value;$('#bhList').innerHTML=p2BhaktiList()">${BH_AUDIO_LANGS.map(l=>`<option ${BH.lang==l?'selected':''}>${l}</option>`).join('')}</select></div>
        </div>
        <div class=p1-pills style="margin-top:8px">
          <button type=button class="btn s ${BH.cat=='all'?'p':''}" onclick="BH.cat='all';render()">All 18 Categories</button>
          ${BH_CATS.map(c=>`<button type=button class="btn s ${BH.cat==c?'p':''}" onclick="BH.cat='${c}';render()">${c}</button>`).join('')}
        </div>
      </div>`:''}
    <div id=bhList>${p2BhaktiList()}</div>`;
};

window.BH=BH;
window.P2={BH_CATS,bhAllTracks,bhRenderMini};
})();
