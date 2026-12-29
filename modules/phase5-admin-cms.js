/* Astrojit Temple Connect — Phase 5 Module: Admin CMS, Verification, Error Reports, Analytics & Bulk CSV Import */
(function(){
'use strict';

function reportsList(){DB.reports=DB.reports||[];return DB.reports}

window.p5OpenReportModal=function(tid){
  S.modal={t:'report',id:tid};render();
};

window.p5SubmitReport=function(tid){
  const issue=v('rp_issue'),note=v('rp_note').trim();
  if(!note)return toast('Please describe what needs correction');
  reportsList().unshift({id:'rp'+Date.now(),tid,tname:tm(tid).name,issue,note,by:cur().name||cur().u||'Devotee',at:new Date().toISOString().slice(0,10),status:'Open'});
  save();S.modal=null;render();toast('Thank you — report sent to Admin for verification');
};

window.p5ResolveReport=function(rid){
  DB.reports=reportsList().filter(r=>r.id!=rid);
  save();render();toast('Report resolved & cleared');
};

window.p5VerifyTemple=function(tid){
  const t=tm(tid);if(!t.id)return;
  t.verified=true;
  t.verifiedAt=new Date().toISOString().slice(0,10);
  t.verifiedSource=v('vs_'+tid)||'Company Admin Verification';
  save();render();toast('Temple marked as Verified');
};

function parseCsvLine(line){
  const out=[];let cur='',inQ=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i];
    if(ch==='"'){inQ=!inQ}
    else if(ch===','&&!inQ){out.push(cur.trim());cur=''}
    else cur+=ch;
  }
  out.push(cur.trim());
  return out;
}

window.p5ImportCsvText=function(txt){
  const lines=String(txt||'').split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  if(lines.length<2)return toast('CSV needs a header row and at least 1 temple row');
  const hdr=parseCsvLine(lines[0]).map(h=>h.toLowerCase());
  const idx=k=>hdr.indexOf(k);
  const ni=idx('name'),ci=idx('city'),di=idx('district');
  if(ni<0||ci<0||di<0)return toast('CSV header must include: name, city, district');
  let added=0,skipped=0;
  for(let i=1;i<lines.length;i++){
    const cols=parseCsvLine(lines[i]);
    const name=cols[ni]||'',city=cols[ci]||'',district=cols[di]||'';
    if(!name||!city||!district){skipped++;continue}
    const o={
      name,city,taluk:city,district,
      state:(idx('state')>=0&&cols[idx('state')])||'Tamil Nadu',
      pin:(idx('pin')>=0&&cols[idx('pin')])||'',
      deity:(idx('deity')>=0&&cols[idx('deity')])||'',
      category:(idx('category')>=0&&cols[idx('category')])||'',
      timing:(idx('timing')>=0&&cols[idx('timing')])||'6:00 AM - 12:30 PM, 4:00 PM - 8:30 PM',
      priest:(idx('priest')>=0&&cols[idx('priest')])||'Temple Archakar',
      lat:(idx('lat')>=0&&cols[idx('lat')])||'',
      lng:(idx('lng')>=0&&cols[idx('lng')])||'',
      history:(idx('history')>=0&&cols[idx('history')])||'',
      specialEvent:(idx('specialevent')>=0&&cols[idx('specialevent')])||'',
      mgmt:'Common',mgmtName:'',u:null,p:null,contact:'',news:'',ticket:'Free Darshan',bigEvents:''
    };
    if(typeof dupTemple==='function'&&dupTemple(o)){skipped++;continue}
    DB.temples.push({id:'imp_'+Date.now()+'_'+i,address:`${city}, ${district}, ${o.state}`,verified:true,verifiedAt:new Date().toISOString().slice(0,10),verifiedSource:'CSV Bulk Import',addedBy:'Company CSV Import',...o});
    added++;
  }
  if(window.P1)P1.enrichTempleMeta();
  save();render();
  toast(`Bulk Import Complete: ${added} added, ${skipped} skipped (duplicates/incomplete)`,5000);
};

window.p5UploadCsv=function(inp){
  const f=inp.files[0];if(!f)return;
  const r=new FileReader();r.onload=()=>p5ImportCsvText(r.result);r.readAsText(f);
};

window.p5DownloadSampleCsv=function(){
  const csv='name,city,district,state,pin,deity,category,timing,priest,lat,lng,specialEvent,history\n"Sri Sample Shiva Temple","Kumbakonam","Thanjavur","Tamil Nadu","612001","Shiva","Historic Temple","6:00 AM - 12:30 PM, 4:00 PM - 8:30 PM","Temple Archakar","10.9602","79.3845","Maha Shivaratri","Ancient Chola-era Shiva shrine."';
  const a=document.createElement('a');a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv);a.download='temple_connect_import_template.csv';a.click();
};

window.p5ExportBackup=function(){
  const blob=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='astrojit_temple_connect_backup_'+new Date().toISOString().slice(0,10)+'.json';a.click();
  toast('Full JSON backup downloaded');
};

window.p5AdminCmsView=function(){
  const T=DB.temples||[],states=[...new Set(T.map(t=>t.state||'Tamil Nadu'))];
  const verN=T.filter(t=>t.verified).length,pendN=(DB.pendingTemples||[]).length,rep=reportsList();
  const revN=T.reduce((a,t)=>a+((t.reviews&&t.reviews.length)||0),0);
  const crN=T.filter(t=>t.crowd&&t.crowd.level).length;
  const tracksN=window.P2?P2.bhAllTracks().length:SLOKAS.length;
  const stCounts={};T.forEach(t=>{const s=t.state||'Tamil Nadu';stCounts[s]=(stCounts[s]||0)+1});
  const topSt=Object.entries(stCounts).sort((a,b)=>b[1]-a[1]).slice(0,8);
  const maxSt=topSt[0]?topSt[0][1]:1;

  return`
    <h2>📊 Admin CMS, Analytics &amp; Verification</h2>
    <div class=grid style="grid-template-columns:repeat(auto-fill,minmax(145px,1fr));margin-bottom:12px">
      <div class=box style="text-align:center"><div style="font-size:1.6rem;font-weight:700;color:var(--pri)">${T.length}</div><small style="color:var(--mut)">Hindu Temples</small></div>
      <div class=box style="text-align:center"><div style="font-size:1.6rem;font-weight:700;color:var(--pri)">${states.length}</div><small style="color:var(--mut)">States &amp; UTs</small></div>
      <div class=box style="text-align:center"><div style="font-size:1.6rem;font-weight:700;color:#6ef0b0">${verN}</div><small style="color:var(--mut)">Verified Temples</small></div>
      <div class=box style="text-align:center"><div style="font-size:1.6rem;font-weight:700;color:#ffd166">${pendN}</div><small style="color:var(--mut)">Pending Approvals</small></div>
      <div class=box style="text-align:center"><div style="font-size:1.6rem;font-weight:700;color:#ff9494">${rep.length}</div><small style="color:var(--mut)">User Error Reports</small></div>
      <div class=box style="text-align:center"><div style="font-size:1.6rem;font-weight:700;color:var(--pri)">${tracksN}</div><small style="color:var(--mut)">Bhakti Tracks</small></div>
      <div class=box style="text-align:center"><div style="font-size:1.6rem;font-weight:700;color:var(--pri)">${crN}</div><small style="color:var(--mut)">Live Crowd Feeds</small></div>
      <div class=box style="text-align:center"><div style="font-size:1.6rem;font-weight:700;color:var(--pri)">${revN}</div><small style="color:var(--mut)">Devotee Reviews</small></div>
    </div>

    ${window.p1PendingQueueHtml?p1PendingQueueHtml():''}

    <div class=box style="margin-bottom:12px">
      <h3 style="margin-top:0">⚠️ User Error Reports &amp; Corrections (${rep.length})</h3>
      ${rep.map(r=>`<div class=rev-item>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
          <b>${esc(r.tname)}</b> <span class=tag>${esc(r.issue)}</span>
        </div>
        <div style="font-size:.86rem;margin:4px 0">${esc(r.note)}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
          <small style="color:var(--mut)">Reported by ${esc(r.by)} on ${esc(r.at)}</small>
          <div style="display:flex;gap:5px">
            <button class="btn p s" onclick="S.vt='${r.tid}';go('ce_t')">✏️ Edit Temple</button>
            <button class="btn s" onclick="p5ResolveReport('${r.id}')">✓ Mark Resolved</button>
          </div>
        </div>
      </div>`).join('')||'<p style="font-size:.85rem;color:var(--mut)">No open error reports.</p>'}
    </div>

    <div class=box style="margin-bottom:12px">
      <h3 style="margin-top:0">📥 Bulk Import Hindu Temples (CSV / Excel)</h3>
      <p style="font-size:.82rem;color:var(--mut)">Upload a CSV file (save Excel as .csv) with columns: <code style="word-break:break-word;white-space:normal">name, city, district, state, pin, deity, category, timing, priest, lat, lng, specialEvent, history</code>. Duplicates are automatically skipped.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px">
        <label class="btn p s" style="cursor:pointer">📂 Upload CSV File<input type=file accept=".csv,text/csv" hidden onchange="p5UploadCsv(this)"></label>
        <button class="btn s" onclick="p5DownloadSampleCsv()">⬇ Download Sample CSV</button>
        <button class="btn s" onclick="p5ExportBackup()">💾 Export Full JSON Backup</button>
      </div>
      <textarea id=csvPaste rows=3 placeholder="Or paste CSV rows here (including header line)..."></textarea>
      <button class="btn p s" onclick="p5ImportCsvText(v('csvPaste'))">Import Pasted CSV</button>
    </div>

    <div class=box style="margin-bottom:12px">
      <h3 style="margin-top:0">📈 Top States by Temple Coverage</h3>
      ${topSt.map(([st,cnt])=>`<div style="margin:6px 0"><div style="display:flex;justify-content:space-between;font-size:.84rem"><span>${esc(st)}</span><b>${cnt}</b></div><div style="height:6px;background:rgba(245,158,11,.15);border-radius:4px;overflow:hidden"><div style="height:100%;width:${Math.round((cnt/maxSt)*100)}%;background:linear-gradient(90deg,#F59E0B,#D97706)"></div></div></div>`).join('')}
    </div>`;
};

window.P5={p5AdminCmsView};
})();
