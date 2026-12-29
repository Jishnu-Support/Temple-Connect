/* Astrojit Temple Connect — Phase 4 Module:
 * 1. Spiritual Yatra Planner (5 Sacred Circuits + Custom Multi-Temple Route, Distance/Time, Google Maps Route, Save, Share, Print PDF)
 * 2. Verified Temple Services (Official HR&CE / TTD / Trust Seva, Prasadam & Official e-Hundi Links — zero fake bookings/payments)
 * 3. My Spiritual Journey (Favourite Temples, Songs, Saved Mantras, Visit History, Planned Yatras, Reminders, Personal Spiritual Diary)
 */
(function(){
'use strict';

const YATRA_CIRCUITS=[
  {id:'yc_nava',name:'Navagraha 9-Temple Circuit (Tamil Nadu)',desc:'Classic 2–3 day pilgrimage covering all 9 Navagraha temples around Kumbakonam & Mayiladuthurai.',slugs:['suryanar-koil','thingalur-chandran','vaitheeswaran-koil','thiruvenkadu-budhan','alangudi-guru','kanjanur-sukran','thirunallar-sani','thirunageswaram-rahu','keezhaperumpallam-ketu']},
  {id:'yc_aru',name:'Arupadaiveedu (6 Abodes of Lord Murugan)',desc:'Sacred Tamil Nadu pilgrimage across all six ancient abodes of Lord Murugan.',ids:['tn_md1','t7','t4','tn_tj1','tn_tl1','tn_md2']},
  {id:'yc_pancha',name:'Pancha Bhoota Sthalams (5 Elements of Shiva)',desc:'Pilgrimage honouring Earth, Water, Fire, Air and Space manifestations of Lord Shiva.',slugs:['ekambareswarar-temple','jambukeswarar-akilandeswari-temple','arulmigu-arunachaleswarar-temple','srikalahasti-rahu-ketu','thillai-natarajar-temple']},
  {id:'yc_jyo',name:'Jyotirlinga Yatra (All-India)',desc:'Revered pan-India Lord Shiva Jyotirlinga circuit.',ids:['in_gj1','in_ap3','in_mp1','in_mp2','in_uk1','in_up1','in_mh2','in_jh1','t3']},
  {id:'yc_char',name:'Char Dham Yatra (All-India)',desc:'The four cardinal pilgrimage dhams established by Adi Shankaracharya.',ids:['in_uk2','in_gj2','in_od1','t3']}
];

const OFFICIAL_SERVICES=[
  {name:'Tirumala Tirupati Devasthanams (TTD)',state:'Andhra Pradesh',sevas:'Sarva Darshan, Special Entry Darshan (Rs 300), Arjitha Sevas, Srivari Laddu Prasadam, Official e-Hundi',portal:'https://ttdevasthanams.ap.gov.in/',contact:'155257 / +91 877 223 3333',tid:'in_ap1'},
  {name:'Tamil Nadu HR&CE Official Temple Services',state:'Tamil Nadu',sevas:'Official Darshan, Archana, Abhishekam, Annadhanam & Thiruppani e-Hundi for Meenakshi Amman, Palani, Srirangam, Rameswaram, Tiruchendur, Arunachaleswarar & more',portal:'https://hrce.tn.gov.in/',contact:'+91 44 2833 9999',tid:'t1'},
  {name:'Shri Kashi Vishwanath Temple Trust',state:'Uttar Pradesh',sevas:'Sugam Darshan, Mangala / Bhog / Shayan Aarti, Rudrabhishekam & Official Trust Donations',portal:'https://shrikashivishwanath.org/',contact:'+91 542 239 2629',tid:'in_up1'},
  {name:'Shree Somnath Trust',state:'Gujarat',sevas:'Online Pooja Vidhi, Rudrabhishekam, Dhwaja Puja, Prasadam & Official Trust Donations',portal:'https://somnath.org/',contact:'+91 2876 231 200',tid:'in_gj1'},
  {name:'Shree Siddhivinayak Ganapati Temple Trust',state:'Maharashtra',sevas:'Online Darshan, Abhishek, Satyanarayan Pooja & Official Trust e-Donation',portal:'https://www.siddhivinayak.org/',contact:'+91 22 2437 3626',tid:'in_mh1'},
  {name:'Guruvayur Devaswom Official',state:'Kerala',sevas:'Official Darshan Booking, Vazhipadu (Offerings), Annadanam & Prasadam',portal:'https://guruvayurdevaswom.in/',contact:'+91 487 255 6335',tid:'in_kl2'},
  {name:'Sabarimala Virtual-Q (Travancore Devaswom Board)',state:'Kerala',sevas:'Mandatory Virtual-Q Darshan Slot, Aravana / Appam Prasadam & Official Kanikka',portal:'https://sabarimalaonline.org/',contact:'+91 4735 202 048',tid:'in_kl3'},
  {name:'Shri Mata Vaishno Devi Shrine Board',state:'Jammu and Kashmir',sevas:'Yatra Registration, Atka Aarti, Helicopter / Battery Car & Official Shrine Offerings',portal:'https://www.maavaishnodevi.org/',contact:'+91 1991 234 804',tid:'in_jk1'},
  {name:'Shree Mahakaleshwar Temple Management Committee',state:'Madhya Pradesh',sevas:'Official Bhasma Aarti Registration, Shighra Darshan & Official Donations',portal:'https://shrimahakaleshwar.com/',contact:'1800 233 1008',tid:'in_mp1'}
];

function yatraDraft(){S.yatra=S.yatra||{name:'My Temple Yatra',start:'Chennai, Tamil Nadu',stops:[]};return S.yatra}
function savedYatras(){DB.yatras=DB.yatras||[];return DB.yatras}
function visitLog(){DB.visits=DB.visits||[];return DB.visits}
function diaryList(){DB.diary=DB.diary||[];return DB.diary}

function resolveCircuitStops(c){
  const res=[];
  (c.ids||[]).forEach(id=>{const t=tm(id);if(t&&t.id)res.push(t.id)});
  (c.slugs||[]).forEach(sl=>{const t=DB.temples.find(x=>x.slug==sl);if(t&&!res.includes(t.id))res.push(t.id)});
  return res;
}

window.p4LoadCircuit=function(cid){
  const c=YATRA_CIRCUITS.find(x=>x.id==cid);if(!c)return;
  const d=yatraDraft();d.name=c.name;d.stops=resolveCircuitStops(c);
  render();toast('Loaded circuit: '+c.name);
};

window.p4AddStop=function(){
  const tid=v('yt_add_t');if(!tid)return;
  const d=yatraDraft();
  if(d.stops.includes(tid))return toast('Temple is already in your itinerary');
  d.stops.push(tid);render();
};

window.p4MoveStop=function(i,dir){
  const d=yatraDraft(),j=i+dir;
  if(j<0||j>=d.stops.length)return;
  [d.stops[i],d.stops[j]]=[d.stops[j],d.stops[i]];render();
};

window.p4RemStop=function(i){yatraDraft().stops.splice(i,1);render()};

function calcRouteStats(stops){
  let km=0;
  for(let i=1;i<stops.length;i++){
    const a=tm(stops[i-1]),b=tm(stops[i]);
    if(a.lat&&a.lng&&b.lat&&b.lng&&typeof dist==='function'){
      km+=dist(+a.lat,+a.lng,+b.lat,+b.lng)*1.25; // approx road factor
    }
  }
  const hrs=km/48;
  return{km:Math.round(km),hrs:hrs>=1?`${Math.floor(hrs)}h ${Math.round((hrs%1)*60)}m`:`${Math.round(hrs*60)} mins`};
}

function buildMapsRouteUrl(start,stops){
  if(!stops.length)return'https://www.google.com/maps';
  const pts=stops.map(id=>{const t=tm(id);return t.lat&&t.lng?`${t.lat},${t.lng}`:`${t.name}, ${t.city}, ${t.state}`});
  const origin=encodeURIComponent(start||pts[0]);
  const dest=encodeURIComponent(pts[pts.length-1]);
  const wp=pts.slice(0,-1).map(encodeURIComponent).join('|');
  return`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}${wp?'&waypoints='+wp:''}`;
}

window.p4SaveYatra=function(){
  const d=yatraDraft();
  d.name=v('yt_name').trim()||'My Pilgrimage Plan';
  d.start=v('yt_start').trim()||'';
  if(!d.stops.length)return toast('Add at least one temple to save your Yatra');
  savedYatras().unshift({id:'yp'+Date.now(),name:d.name,start:d.start,stops:[...d.stops],savedAt:new Date().toISOString().slice(0,10)});
  save();render();toast('Pilgrimage itinerary saved to My Spiritual Journey!');
};

window.p4ShareYatra=function(mode){
  const d=yatraDraft();
  if(!d.stops.length)return toast('Add temples to share your itinerary');
  const st=calcRouteStats(d.stops);
  const lines=d.stops.map((id,i)=>{const t=tm(id);return`${i+1}. ${t.name} (${t.city}, ${t.state}) — ${t.timing||''}`}).join('\n');
  const mapUrl=buildMapsRouteUrl(d.start,d.stops);
  const msg=`🗺 ${d.name}\n📍 Start: ${d.start||'Flexible'}\n🛕 Stops (${d.stops.length}):\n${lines}\n\n📏 Est. Distance: ~${st.km} km (${st.hrs})\n🗺 Route: ${mapUrl}\n\nPlanned via Astrojit Temple Connect`;
  if(mode==='wa'){window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener');return}
  if(navigator.clipboard)navigator.clipboard.writeText(msg).then(()=>toast('Yatra itinerary copied!'));
};

window.p4PrintYatra=function(){
  const d=yatraDraft();
  if(!d.stops.length)return toast('Add temples first to download/print PDF');
  const st=calcRouteStats(d.stops);
  const w=window.open('','_blank','width=820,height=700');
  if(!w)return toast('Allow pop-ups to print/save PDF');
  w.document.write(`<!doctype html><html><head><title>${esc(d.name)} — Astrojit Temple Connect</title><style>body{font-family:Georgia,serif;padding:28px;color:#0f172a}h1{color:#b45309;margin:0 0 6px}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #cbd5e1;padding:8px;text-align:left;font-size:14px}th{background:#fef3c7}</style></head><body><h1>🛕 ${esc(d.name)}</h1><p><b>Starting Point:</b> ${esc(d.start||'Flexible')} | <b>Stops:</b> ${d.stops.length} | <b>Est. Road Distance:</b> ~${st.km} km (${st.hrs})</p><table><tr><th>#</th><th>Temple</th><th>Location</th><th>Timings</th></tr>${d.stops.map((id,i)=>{const t=tm(id);return`<tr><td>${i+1}</td><td><b>${esc(t.name)}</b></td><td>${esc(t.city)}, ${esc(t.district)}, ${esc(t.state)}</td><td>${esc(t.timing||'-')}</td></tr>`}).join('')}</table><p style="margin-top:20px;font-size:12px;color:#64748b">Generated by Astrojit Temple Connect · Confirm temple timings before travel.</p><script>window.print()</script></body></html>`);
  w.document.close();
};

// --- 1. YATRA PLANNER VIEW ---
window.p4YatraView=function(){
  const d=yatraDraft(),st=calcRouteStats(d.stops),mapUrl=buildMapsRouteUrl(d.start,d.stops);
  const saved=savedYatras();
  return`
    <h2>🗺 Spiritual Yatra Planner</h2>
    <p style="font-size:.85rem;color:var(--mut)">Plan sacred multi-temple pilgrimages across India — load a classic circuit or build your own custom itinerary.</p>
    <div class=box style="margin-bottom:12px">
      <h3 style="margin-top:0;font-size:1rem">✨ Popular Sacred Pilgrimage Circuits</h3>
      <div class=grid>${YATRA_CIRCUITS.map(c=>`<div class=rev-item style="margin:0">
        <b>${esc(c.name)}</b>
        <p style="font-size:.8rem;color:var(--mut);margin:4px 0 8px">${esc(c.desc)}</p>
        <button class="btn p s" onclick="p4LoadCircuit('${c.id}')">Load Circuit</button>
      </div>`).join('')}</div>
    </div>

    <div class=box style="margin-bottom:12px">
      <h3 style="margin-top:0;font-size:1rem">🧭 Build Your Pilgrimage Route</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div><label>Yatra Title</label><input id=yt_name value="${esc(d.name)}" oninput="S.yatra.name=this.value"></div>
        <div><label>Starting Location</label><input id=yt_start value="${esc(d.start)}" oninput="S.yatra.start=this.value" placeholder="e.g. Chennai, Bengaluru, Madurai..."></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-top:4px">
        <div style="flex:1;min-width:200px"><label>Add Temple Stop</label><select id=yt_add_t style="margin:0">${DB.temples.map(t=>`<option value="${t.id}">${esc(t.name)} — ${esc(t.city)}, ${esc(t.state||'Tamil Nadu')}</option>`).join('')}</select></div>
        <button class="btn p s" onclick="p4AddStop()">+ Add Stop</button>
      </div>

      ${d.stops.length?`<div style="margin-top:12px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">
          <span class=tag>${d.stops.length} Temples · Est. ~${st.km} km (${st.hrs})</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <a class="btn p s" style="text-decoration:none" target=_blank rel=noopener href="${mapUrl}">📍 Open Route in Google Maps ↗</a>
            <button class="btn s" onclick="p4SaveYatra()">💾 Save Plan</button>
            <button class="btn s" onclick="p4ShareYatra('wa')">WhatsApp</button>
            <button class="btn s" onclick="p4PrintYatra()">📄 Print / PDF</button>
          </div>
        </div>
        ${d.stops.map((id,i)=>{const t=tm(id);return`<div class=rev-item style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div><b>${i+1}. ${esc(t.name)}</b><br><small style="color:var(--mut)">${esc(t.city)}, ${esc(t.district)}, ${esc(t.state)} · ⏰ ${esc(t.timing||'-')}</small></div>
          <div style="display:flex;gap:4px">
            <button class="btn s" onclick="p4MoveStop(${i},-1)">▲</button>
            <button class="btn s" onclick="p4MoveStop(${i},1)">▼</button>
            <button class="btn s" onclick="openTempleDetail('${t.id}')">View</button>
            <button class="btn s" onclick="p4RemStop(${i})">✕</button>
          </div>
        </div>`}).join('')}
      </div>`:'<p style="color:var(--mut);font-size:.85rem;margin-top:10px">Select a preset circuit above or add temples to start planning your yatra.</p>'}
    </div>

    ${saved.length?`<div class=box><h3 style="margin-top:0;font-size:1rem">💾 Saved Pilgrimage Plans (${saved.length})</h3>${saved.map(y=>`<div class=rev-item style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><div><b>${esc(y.name)}</b> (${y.stops.length} stops)<br><small style="color:var(--mut)">From ${esc(y.start||'Flexible')} · Saved ${esc(y.savedAt)}</small></div><div style="display:flex;gap:5px"><button class="btn p s" onclick="S.yatra={name:'${esc(y.name)}',start:'${esc(y.start)}',stops:${JSON.stringify(y.stops)}};render()">Open</button><button class="btn s" onclick="DB.yatras=DB.yatras.filter(x=>x.id!='${y.id}');save();render()">Delete</button></div></div>`).join('')}</div>`:''}`;
};

// --- 2. VERIFIED TEMPLE SERVICES VIEW ---
window.p4ServicesView=function(){
  const q=(S.svQ||'').toLowerCase().trim();
  const L=OFFICIAL_SERVICES.filter(x=>!q||[x.name,x.state,x.sevas].join(' ').toLowerCase().includes(q));
  return`
    <h2>🪔 Official Temple Services &amp; Seva Portals</h2>
    <div class=p1-disc>🔒 <b>Verified Official Channels Only:</b> Astrojit Temple Connect does <b>not</b> simulate bookings or collect unauthorized donations. All links below direct you to verified official temple Trust / Government (HR&amp;CE / TTD / Devaswom) portals for authentic darshan booking, archana, prasadam, and e-Hundi offerings.</div>
    <input placeholder="Search temple board, state or seva..." value="${esc(S.svQ||'')}" oninput="S.svQ=this.value;render()">
    <div class=grid>${L.map(x=>`<div class=sl-card style="margin:0">
      <span class=tag>${esc(x.state)}</span>
      <h3 style="margin:6px 0 4px;font-size:1.03rem">${esc(x.name)}</h3>
      <p style="font-size:.83rem;line-height:1.5;margin:4px 0"><b>Available Official Services:</b> ${esc(x.sevas)}</p>
      <div style="font-size:.8rem;color:var(--mut);margin-bottom:8px">☎ Official Helpline: <b>${esc(x.contact)}</b></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <a class="btn p s" style="text-decoration:none" target=_blank rel=noopener href="${x.portal}">Official Portal ↗</a>
        ${x.tid?`<button class="btn s" onclick="openTempleDetail('${x.tid}')">Temple Details</button>`:''}
      </div>
    </div>`).join('')}</div>`;
};

// --- 3. MY SPIRITUAL JOURNEY VIEW ---
window.p4LogVisit=function(){
  const tid=v('vj_t'),dt=v('vj_d')||new Date().toISOString().slice(0,10),note=v('vj_n').trim();
  if(!tid)return toast('Select a temple');
  visitLog().unshift({id:'v'+Date.now(),tid,date:dt,note});
  save();render();toast('Temple visit logged!');
};

window.p4AddDiary=function(){
  const txt=v('dj_tx').trim();if(!txt)return toast('Write your spiritual reflection first');
  diaryList().unshift({id:'d'+Date.now(),date:new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}),text:txt});
  save();render();toast('Saved to Personal Spiritual Diary');
};

window.p4JourneyView=function(){
  const favT=(DB.favs&&DB.favs[(S.role||'u')+'_'+(S.me||'guest')])||[];
  const favS=DB.bhFavs||[],savedM=DB.savedBhakti||[],rems=DB.reminders||[],yats=savedYatras(),vis=visitLog(),dia=diaryList();
  return`
    <h2>✨ My Spiritual Journey</h2>
    <p style="font-size:.85rem;color:var(--mut)">Your personal devotional space — favourite temples, songs, mantras, planned yatras, visit history, reminders, and private diary.</p>

    <div class=p1-dgrid>
      <div class=box>
        <h3 style="margin-top:0">❤️ Favourite Temples (${favT.length})</h3>
        ${favT.map(id=>{const t=tm(id);return t.id?`<div class=rev-item style="display:flex;justify-content:space-between;align-items:center;gap:6px"><span style="cursor:pointer" onclick="openTempleDetail('${t.id}')"><b>${esc(t.name)}</b> <small style="color:var(--mut)">(${esc(t.city)})</small></span><button class="btn s" onclick="toggleFav('${t.id}')">Remove</button></div>`:''}).join('')||'<p style="font-size:.84rem;color:var(--mut)">Tap 🤍 on any temple in Explore Temples to save it here.</p>'}
      </div>
      <div class=box>
        <h3 style="margin-top:0">🎵 Favourite Songs (${favS.length})</h3>
        ${favS.map(id=>{const tr=window.P2?P2.bhAllTracks().find(x=>x.id==id):null;return tr?`<div class=rev-item style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><span style="flex:1;min-width:140px"><b>${esc(tr.title)}</b></span><button class="btn p s" onclick="bhPlayTrack('${tr.id}')">▶ Play</button></div>`:''}).join('')||'<p style="font-size:.84rem;color:var(--mut)">Save songs in Bhakti Connect to listen anytime.</p>'}
      </div>
    </div>

    <div class=p1-dgrid>
      <div class=box>
        <h3 style="margin-top:0">📿 Saved Mantras (${savedM.length})</h3>
        ${savedM.map(m=>`<div class=rev-item><b>${esc(m.title)}</b><div style="font-size:.82rem;margin:4px 0">${esc(m.text)}</div><button class="btn s" onclick="DB.savedBhakti=DB.savedBhakti.filter(x=>x.id!='${m.id}');save();render()">Remove</button></div>`).join('')||'<p style="font-size:.84rem;color:var(--mut)">Save daily mantras from the Daily Bhakti Home page.</p>'}
      </div>
      <div class=box>
        <h3 style="margin-top:0">🔔 Festival Reminders (${rems.length})</h3>
        ${rems.map(r=>`<div class=rev-item style="display:flex;justify-content:space-between;align-items:center"><div><b>${esc(r.name)}</b><br><small style="color:var(--mut)">${esc(r.date)}</small></div><button class="btn s" onclick="toggleFestReminder('${r.id}','${esc(r.name)}','${esc(r.date)}')">Remove</button></div>`).join('')||'<p style="font-size:.84rem;color:var(--mut)">Set festival reminders in Daily Bhakti or Event Calendar.</p>'}
      </div>
    </div>

    <div class=box style="margin:10px 0">
      <h3 style="margin-top:0">🛕 Temple Visit History (${vis.length})</h3>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:8px">
        <div style="flex:2;min-width:180px"><label>Temple Visited</label><select id=vj_t style="margin:0">${DB.temples.map(t=>`<option value="${t.id}">${esc(t.name)} (${esc(t.city)})</option>`).join('')}</select></div>
        <div style="flex:1;min-width:130px"><label>Date</label><input type=date id=vj_d style="margin:0" value="${new Date().toISOString().slice(0,10)}"></div>
        <div style="flex:2;min-width:180px"><label>Darshan Note (optional)</label><input id=vj_n style="margin:0" placeholder="e.g. Peaceful morning darshan"></div>
        <button class="btn p s" onclick="p4LogVisit()">+ Log Visit</button>
      </div>
      ${vis.map(v=>`<div class=rev-item style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div><b>${esc(tm(v.tid).name)}</b> <small style="color:var(--mut)">(${esc(v.date)})</small>${v.note?`<div style="font-size:.84rem">${esc(v.note)}</div>`:''}</div><button class="btn s" onclick="DB.visits=DB.visits.filter(x=>x.id!='${v.id}');save();render()">Delete</button></div>`).join('')||'<p style="font-size:.84rem;color:var(--mut)">Log your temple visits to build your pilgrimage memory book.</p>'}
    </div>

    <div class=box style="margin:10px 0">
      <h3 style="margin-top:0">📖 Personal Spiritual Diary (${dia.length})</h3>
      <textarea id=dj_tx rows=2 placeholder="Write a prayer note, gratitude reflection, or sankalpam..."></textarea>
      <button class="btn p s" onclick="p4AddDiary()">Save Diary Entry</button>
      ${dia.map(d=>`<div class=rev-item><small style="color:var(--acc)">${esc(d.date)}</small><div style="margin:4px 0;font-size:.9rem">${esc(d.text)}</div><button class="btn s" onclick="DB.diary=DB.diary.filter(x=>x.id!='${d.id}');save();render()">Delete</button></div>`).join('')}
    </div>

    <div class=box style="margin:10px 0">
      <h3 style="margin-top:0">🗺 Planned Pilgrimages (${yats.length})</h3>
      ${yats.map(y=>`<div class=rev-item style="display:flex;justify-content:space-between;align-items:center"><div><b>${esc(y.name)}</b> (${y.stops.length} stops · ${esc(y.savedAt)})</div><button class="btn p s" onclick="S.yatra={name:'${esc(y.name)}',start:'${esc(y.start)}',stops:${JSON.stringify(y.stops)}};go('yatra')">Open in Yatra Planner</button></div>`).join('')||'<p style="font-size:.84rem;color:var(--mut)">No saved yatras yet. <a class=lk onclick="go(\'yatra\')">Plan your first pilgrimage &rarr;</a></p>'}
    </div>`;
};

window.P4={YATRA_CIRCUITS,OFFICIAL_SERVICES};
})();
