/* Astrojit Temple Connect — Phase 6 Module:
 * 1. Prathanai (Dedicated Prayer & Sankalpam Guide by Life Intent)
 * 2. Pariharam (All Pariharam Temples with Pariharam Type, Priest Name & Phone, Temple History, Required Items & Upcoming Available Dates)
 */
(function(){
'use strict';

// Helper: compute next N upcoming calendar dates matching weekday numbers (0=Sun..6=Sat)
function nextDatesForDays(weekdays, count){
  const out=[], now=new Date();
  now.setHours(0,0,0,0);
  for(let offset=0; offset<65 && out.length<(count||6); offset++){
    const d=new Date(now.getTime()+offset*86400000);
    if(weekdays.includes(d.getDay())){
      out.push(d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'}));
    }
  }
  return out;
}

const PRATHANAI_LIST=[
  {id:'pr_mar',cat:'Marriage & Vivaha',icon:'💍',title:'Vivaha / Timely Marriage Prathanai',
   mantra:'Om Katyayani Mahamaye Mahayoginyadhishwari | Nandagopasutam Devi Patim Me Kuru Te Namah ||',
   steps:['Light a pure ghee lamp on Thursday or Friday morning.','Offer yellow or red flowers with turmeric & kumkum.','Chant the prayer 11 or 21 times with calm devotion.','Visit Thirumanancheri, Alangudi, or your Kuladeivam shrine when possible.'],
   temples:[{id:'ps_t_thirumanancheri',name:'Thirumanancheri Udvahanathar Temple'},{id:'ps_t_guru',name:'Alangudi Guru Sthalam'},{id:'tn_vr1',name:'Srivilliputhur Andal Temple'}],
   slokaId:'sl6'},
  {id:'pr_fam',cat:'Family & Childbirth',icon:'👨‍👩‍👧',title:'Santhana & Family Harmony Prathanai',
   mantra:'Om Devakisuta Govinda Vasudeva Jagatpate | Dehi Me Tanayam Krishna Tvamaham Sharanam Gatah ||',
   steps:['Offer butter, tulsi leaves, or pure cow ghee lamp on Mondays/Thursdays.','Read Santhana Gopala Mantra or Garbharakshambigai Stotram peacefully.','Practice annadhanam (sharing food) on auspicious days.'],
   temples:[{id:'ps_t_garbha',name:'Thirukkarugavur Garbharakshambigai Temple'},{id:'in_kl2',name:'Guruvayur Sri Krishna Temple'},{id:'t1',name:'Meenakshi Amman Temple, Madurai'}],
   slokaId:'sl16'},
  {id:'pr_edu',cat:'Education & Wisdom',icon:'📚',title:'Vidya & Exam Success Prathanai',
   mantra:'Saraswati Namastubhyam Varade Kamarupini | Vidyarambham Karishyami Siddhir Bhavatu Me Sada ||',
   steps:['Sit facing East during Brahma Muhurtham or early morning.','Chant Gayatri Mantra & Hayagriva / Saraswati Vandana 9 times.','Offer white flowers and seek blessings of parents and teachers.'],
   temples:[{id:'ps_t_budhan',name:'Thiruvenkadu Budhan Sthalam'},{id:'in_ka4',name:'Kollur Sri Mookambika Temple'},{id:'ps_t_guru',name:'Alangudi Dakshinamurthy Temple'}],
   slokaId:'sl7'},
  {id:'pr_car',cat:'Career & Prosperity',icon:'💼',title:'Dhana, Career & Business Growth Prathanai',
   mantra:'Om Shreem Hreem Shreem Kamale Kamalalaye Praseeda Praseeda | Om Shreem Hreem Shreem Mahalakshmyai Namah ||',
   steps:['Light a ghee lamp at dusk on Fridays facing North or East.','Recite Sri Suktam or Vishnu Sahasranamam opening verses.','Set aside a small charity portion (Danam) from earnings.'],
   temples:[{id:'in_ap1',name:'Tirumala Sri Venkateswara Temple'},{id:'tn_vl1',name:'Sripuram Golden Temple, Vellore'},{id:'in_mh3',name:'Kolhapur Mahalakshmi Temple'}],
   slokaId:'sl10'},
  {id:'pr_hlt',cat:'Health & Healing',icon:'🌿',title:'Arogya & Long Life Prathanai',
   mantra:'Om Namo Bhagavate Vasudevaya Dhanvantaraye Amrita Kalasha Hastaya | Sarvamaya Vinashanaya Trailokyanathaya Sri Mahavishnave Namah ||',
   steps:['Chant Maha Mrityunjaya Mantra or Dhanvantari Mantra 11 times in the morning.','Offer bilva leaves or tulsi with clean water during pooja.','Pray calmly for physical strength and mental clarity.'],
   temples:[{id:'tn_my1',name:'Vaitheeswaran Koil (Divine Healer)'},{id:'in_mp1',name:'Mahakaleshwar Jyotirlinga, Ujjain'},{id:'in_up1',name:'Kashi Vishwanath Temple'}],
   slokaId:'sl5'},
  {id:'pr_pro',cat:'Peace & Protection',icon:'🛡️',title:'Fearlessness & Obstacle Removal Prathanai',
   mantra:'Vakratunda Mahakaya Suryakoti Samaprabha | Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada ||',
   steps:['Begin any new work or journey by remembering Lord Ganesha and Lord Hanuman.','Listen to Hanuman Chalisa or Kanda Sashti Kavacham on Tuesdays/Saturdays.','Light a sesame or ghee lamp with gratitude.'],
   temples:[{id:'in_mh1',name:'Siddhivinayak Temple, Mumbai'},{id:'tn_nm1',name:'Namakkal Anjaneyar Temple'},{id:'t7',name:'Tiruchendur Murugan Temple'}],
   slokaId:'sl9'}
];

const PARIHARAM_TEMPLES=[
  {id:'pm_surya',tid:'tn_tj2',name:'Suryanar Koil (Surya Bhagavan Temple)',city:'Aduthurai',district:'Thanjavur',state:'Tamil Nadu',lat:11.0235,lng:79.4793,
   cat:'Navagraha',graha:'Suriyan (Sun)',
   pariharam:'Surya Dosha Pariharam, Navagraha Shanti Homam, Surya Archana & Ney Deepam',
   priest:'Sri Sivachariyar S. Sundaresan Gurukkal (Temple Office)',phone:'+91 435 247 2349',
   history:'Built during the reign of Kulothunga Chola I (11th century CE), Suryanar Koil is the primary Navagraha temple dedicated to Lord Surya with his consorts Usha and Pratyusha, surrounded by separate shrines for all other eight planetary deities.',
   items:['Red lotus or red hibiscus flowers','Wheat (Godhumai) — 1.25 kg','Red vasthram (cloth)','Pure cow ghee & earthen lamps','Jaggery & Pongal offering','Official HR&CE Archana / Homam ticket'],
   days:[0],dayNote:'Every Sunday (especially 6:00 AM–7:00 AM Surya Hora), Ratha Saptami & Thai Pongal',timing:'6:00 AM - 12:30 PM, 4:00 PM - 8:00 PM'},

  {id:'pm_chandra',tid:'ps_t_chandra',name:'Kailasanathar Temple (Thingalur Chandran Sthalam)',city:'Thingalur',district:'Thanjavur',state:'Tamil Nadu',lat:10.8926,lng:79.1460,
   cat:'Navagraha',graha:'Chandran (Moon)',
   pariharam:'Chandra Dosha Pariharam, Milk Abhishekam, Pournami Special Pooja & Mind-Peace Archana',
   priest:'Sri Kailasanathar Archakar Desk',phone:'+91 4362 262 499',
   history:'Ancient Chola-era Shiva temple associated with Saint Appoodi Adigal and Thirunavukkarasar (Appar). Revered as the Navagraha sthalam for Lord Chandran (Moon), bringing emotional calm and family harmony.',
   items:['White arali / white lotus flowers','Raw rice (Pacharisi) — 1.25 kg','White vasthram (cloth)','Fresh cow milk for abhishekam','Pure ghee & camphor'],
   days:[1],dayNote:'Every Monday & Full Moon (Pournami) days',timing:'7:00 AM - 1:00 PM, 4:00 PM - 9:00 PM'},

  {id:'pm_sevvai',tid:'tn_my1',name:'Vaitheeswaran Koil (Angaraka / Sevvai Sthalam)',city:'Vaitheeswarankoil',district:'Mayiladuthurai',state:'Tamil Nadu',lat:11.1920,lng:79.7113,
   cat:'Navagraha',graha:'Sevvai (Mars) & Health',
   pariharam:'Sevvai / Mangal Dosha Pariharam, Angaraka Abhishekam, Health Recovery Sankalpam & Thiruchandu Offering',
   priest:'Sri Vaidyanathaswamy Gurukkal / HR&CE Office',phone:'+91 4364 279 423',
   history:'Revered Paadal Petra Sthalam where Lord Shiva is worshipped as Vaidyanatha (the Divine Physician) along with Goddess Thaiyalnayaki and Lord Muthukumaraswamy. Angaraka (Mars) was cured of his affliction here, making it the premier Sevvai Parihara Sthalam.',
   items:['Red arali flowers & red cloth','Toor dal (Thuvaram paruppu) — 1.25 kg','Salt, black pepper & jaggery (for Siddhamirtham tank offering)','Red banana & betel leaves','Ghee lamps & Angaraka archana ticket'],
   days:[2],dayNote:'Every Tuesday (Angaraka special abhishekam), Krithigai & Skanda Sashti',timing:'6:00 AM - 1:00 PM, 4:00 PM - 9:00 PM'},

  {id:'pm_budhan',tid:'ps_t_budhan',name:'Swetharanyeswarar Temple (Thiruvenkadu Budhan Sthalam)',city:'Thiruvenkadu',district:'Mayiladuthurai',state:'Tamil Nadu',lat:11.1744,lng:79.8104,
   cat:'Navagraha',graha:'Budhan (Mercury) & Education',
   pariharam:'Budhan Dosha Pariharam, Vidya / Education Sankalpam Archana & Aghoramurthy Pooja',
   priest:'Sri Swetharanyeswarar Archakar Office',phone:'+91 4364 256 424',
   history:'Known as Adi Chidambaram, this 3,000-year-old temple features three sacred tanks (Surya, Chandra, Agni) and is the Navagraha shrine for Lord Budhan (Mercury), blessing devotees with sharp intellect, speech and career growth.',
   items:['Green gram (Pachai payiru) — 1.25 kg','Green vasthram (cloth)','White kanthal / jasmine flowers','Notebooks/pens for Vidya blessing','Ghee lamps & Wednesday Budhan archana ticket'],
   days:[3],dayNote:'Every Wednesday & Ayilyam / Revathi Nakshatra days',timing:'6:00 AM - 12:30 PM, 4:00 PM - 8:30 PM'},

  {id:'pm_guru',tid:'ps_t_guru',name:'Apatsahayeswarar Temple (Alangudi Guru Sthalam)',city:'Alangudi',district:'Tiruvarur',state:'Tamil Nadu',lat:10.8229,lng:79.4083,
   cat:'Navagraha',graha:'Guru (Jupiter)',
   pariharam:'Guru Dosha / Guru Peyarchi Pariharam, Dakshinamurthy Abhishekam, Kondakadalai Garland & 24-Lamp Worship',
   priest:'Sri Apatsahayeswarar Temple Gurukkal Desk',phone:'+91 4374 269 407',
   history:'Sacred Paadal Petra Sthalam where Lord Shiva consumed the Halahala poison to save the cosmos. Sri Dakshinamurthy here is worshipped as the presiding Guru Bhagavan for wisdom, marriage, children and prosperity.',
   items:['Yellow flowers (Mullai / Marigold)','Chickpeas (Kondakadalai) garland & 1.25 kg','Yellow vasthram (cloth)','24 pure ghee lamps (Ney Deepam)','Turmeric & sandal paste'],
   days:[4],dayNote:'Every Thursday, Pournami & Guru Peyarchi festival days',timing:'6:00 AM - 1:00 PM, 4:00 PM - 8:30 PM'},

  {id:'pm_sukran',tid:'ps_t_sukran',name:'Agniswarar Temple (Kanjanur Sukran Sthalam)',city:'Kanjanur',district:'Thanjavur',state:'Tamil Nadu',lat:11.0457,lng:79.5129,
   cat:'Navagraha',graha:'Sukran (Venus)',
   pariharam:'Sukran Dosha Pariharam, Marital Harmony Archana, White Lotus Offering & Friday Abhishekam',
   priest:'Sri Agniswarar Gurukkal / HR&CE Desk',phone:'+91 435 247 3737',
   history:'Ancient Chola temple where Lord Shiva granted Lord Brahma the vision of His wedding with Goddess Parvati. Revered as the Navagraha sthalam for Sukran (Venus), governing love, marriage, arts and abundance.',
   items:['White lotus / white jasmine flowers','Field beans (Mochai) — 1.25 kg','White silk/cotton vasthram','Pure cow ghee lamps','Sweets & fruits for naivedyam'],
   days:[5],dayNote:'Every Friday & Bharani / Pooram / Pooradam star days',timing:'7:00 AM - 12:30 PM, 4:00 PM - 8:30 PM'},

  {id:'pm_sani',tid:'ps_t_sani',name:'Sri Dharbaranyeswarar Temple (Thirunallar Sani Sthalam)',city:'Thirunallar',district:'Karaikal',state:'Puducherry',lat:10.9255,lng:79.7916,
   cat:'Sani & Dosha',graha:'Sani (Saturn)',
   pariharam:'Sade Sati / Ezharai Sani Pariharam, Nala Theertham Holy Bath, Ellu Deepam & Saneeswara Archana',
   priest:'Sri Dharbaranyeswarar Devasthanam Office',phone:'+91 4368 236 530',
   history:'World-renowned Navagraha Sani sthalam where King Nala was freed from the hardships of Saturn after bathing in Nala Theertham and worshipping Lord Dharbaranyeswarar and Sri Saneeswara Bhagavan.',
   items:['Black sesame seeds (Karuppu ellu) & gingelly oil','Blue or black vasthram (cloth)','Vanni leaves & blue sangu pushpam flowers','Sesame rice (Ellu sadam) for offering','Official Devasthanam Saturday Archana ticket'],
   days:[6],dayNote:'Every Saturday, Shani Trayodashi, Amavasai & Sani Peyarchi',timing:'5:00 AM - 1:00 PM, 4:00 PM - 9:00 PM'},

  {id:'pm_rahu',tid:'ps_t_rahu',name:'Naganathaswamy Temple (Thirunageswaram Rahu Sthalam)',city:'Thirunageswaram',district:'Thanjavur',state:'Tamil Nadu',lat:10.9617,lng:79.4294,
   cat:'Rahu & Ketu',graha:'Rahu',
   pariharam:'Rahu Dosha & Kala Sarpa Pariharam, Rahu Kalam Milk Abhishekam & Blue Cloth Archana',
   priest:'Sri Naganathaswamy HR&CE Archakar Desk',phone:'+91 435 246 3354',
   history:'Built by Aditya Chola I, this shrine uniquely houses Lord Rahu in human form with his consorts Nagavalli and Nagakanni. Milk poured during Rahu Kalam abhishekam is famously revered by devotees.',
   items:['Fresh cow milk (for Rahu Kalam abhishekam)','Black gram (Urad dal) — 1.25 kg','Blue vasthram (cloth)','Mandharai / red oleander flowers','Official HR&CE Rahu Kalam Abhishekam ticket'],
   days:[0,2],dayNote:'Sundays (4:30 PM–6:00 PM Rahu Kalam) & Tuesdays (3:00 PM–4:30 PM Rahu Kalam)',timing:'6:00 AM - 12:45 PM, 4:00 PM - 8:30 PM'},

  {id:'pm_ketu',tid:'ps_t_ketu',name:'Naganathaswamy Temple (Keezhaperumpallam Ketu Sthalam)',city:'Keezhaperumpallam',district:'Mayiladuthurai',state:'Tamil Nadu',lat:11.1422,lng:79.8266,
   cat:'Rahu & Ketu',graha:'Ketu',
   pariharam:'Ketu Dosha Pariharam, Ketu Abhishekam, Ganapathi Archana & Kollu Offering',
   priest:'Sri Naganathaswamy Temple Archakar',phone:'+91 4364 260 280',
   history:'Located near ancient Poompuhar, this shrine depicts Lord Ketu with a five-headed serpent hood worshipping Lord Naganathaswamy. Traditionally visited for spiritual wisdom and relief from Ketu obstacles.',
   items:['Horse gram (Kollu) — 1.25 kg','Multi-coloured vasthram (cloth)','Red lily (Sevvalli) flowers','Ghee lamps & coconut','Ketu archana ticket at temple office'],
   days:[2,4],dayNote:'Tuesdays, Thursdays & Rahu Kalam / Yamagandam daily slots',timing:'6:00 AM - 12:30 PM, 3:30 PM - 8:30 PM'},

  {id:'pm_kalahasti',tid:'ps_t_kalahasti',name:'Srikalahasteeswara Swamy Temple',city:'Srikalahasti',district:'Tirupati',state:'Andhra Pradesh',lat:13.7498,lng:79.6984,
   cat:'Rahu & Ketu',graha:'Rahu-Ketu & Sarpa Dosha',
   pariharam:'Rahu-Ketu Sarpa Dosha Nivarana Pooja, Kala Sarpa Shanti & Rudrabhishekam',
   priest:'Srikalahasti Devasthanam Vedic Pandits Desk',phone:'+91 8578 222 240',
   history:'One of the Pancha Bhoota Sthalams (Vayu Lingam) celebrated as Dakshina Kailasam, where Kannappa Nayanar offered his eyes in supreme devotion. Famous across India for official Rahu-Ketu Sarpa Dosha poojas.',
   items:['Official Devasthanam Rahu-Ketu Pooja ticket (includes silver/panchaloha naga kit)','Traditional attire (dhoti/saree/salwar)','Flowers, coconut & fruits','Note: Devotees traditionally proceed directly home after Rahu-Ketu pooja'],
   days:[0,2,5,6],dayNote:'Performed daily 6:00 AM–6:00 PM (especially Rahu Kalam, Sundays, Tuesdays & Amavasai)',timing:'6:00 AM - 9:00 PM'},

  {id:'pm_thirumanancheri',tid:'ps_t_thirumanancheri',name:'Sri Udvahanathar Temple (Thirumanancheri)',city:'Thirumanancheri',district:'Mayiladuthurai',state:'Tamil Nadu',lat:11.0669,lng:79.5666,
   cat:'Marriage & Family',graha:'Vivaha / Marriage Prarthana',
   pariharam:'Kalyana Maalai (Two-Garland) Vivaha Prarthana Archana & Rahu Shanti',
   priest:'Sri Udvahanathar HR&CE Office',phone:'+91 4364 235 002',
   history:'Sacred Paadal Petra Sthalam where Lord Shiva married Goddess Parvati. Unmarried devotees traditionally visit to perform the Kalyana Maalai archana praying for a timely, harmonious marriage.',
   items:['2 fresh floral garlands (Kalyana Maalai)','Turmeric, kumkum, lemon & coconuts','Betel leaves, betel nuts & bananas','Pure ghee lamps','Official HR&CE Vivaha Prarthana Archana ticket'],
   days:[0,4,5],dayNote:'Open daily; Thursdays, Fridays, Sundays & Thiruvathirai are especially auspicious',timing:'6:00 AM - 1:00 PM, 3:30 PM - 8:00 PM'},

  {id:'pm_garbha',tid:'ps_t_garbha',name:'Sri Garbharakshambigai Temple (Thirukkarugavur)',city:'Thirukkarugavur',district:'Thanjavur',state:'Tamil Nadu',lat:10.8758,lng:79.2869,
   cat:'Marriage & Family',graha:'Childbirth & Safe Motherhood',
   pariharam:'Pure Cow Ghee Archana (for Santhana) & Castor Oil Blessing (for Safe Delivery)',
   priest:'Sri Garbharakshambigai HR&CE Temple Office',phone:'+91 4374 273 423',
   history:'Ancient Chola temple where Goddess Garbharakshambigai protected Saint Nidhruva’s unborn child. Revered across India by couples praying for safe motherhood, healthy children and family protection.',
   items:['Pure cow ghee (for Santhana Prarthana)','Pure castor oil (for expectant mothers)','Saree/blouse piece, turmeric & kumkum','Jasmine garlands & archana ticket'],
   days:[1,4,5],dayNote:'Open daily; Mondays, Thursdays, Fridays & Pournami are most auspicious',timing:'5:30 AM - 12:30 PM, 4:00 PM - 8:00 PM'},

  {id:'pm_rameswaram',tid:'t3',name:'Arulmigu Ramanathaswamy Temple (Rameswaram)',city:'Rameswaram',district:'Ramanathapuram',state:'Tamil Nadu',lat:9.2881,lng:79.3174,
   cat:'Sani & Dosha',graha:'Pitru & Ancestral Shanti',
   pariharam:'Agni Theertham Snan, 22 Sacred Wells Bath, Thila Homam & Nagapratishta',
   priest:'Sri Ramanathaswamy Temple HR&CE Office',phone:'+91 4573 221 223',
   history:'Jyotirlinga and Char Dham shrine consecrated by Lord Sri Rama and Goddess Sita. Revered nationwide as the premier coastal sthalam for Pitru Tharpanam, Thila Homam and ancestral peace rites.',
   items:['Spare dry clothes for Agni Theertham & 22-well snan','Black sesame, darbha grass & raw rice (for Pitru rites)','Rudrabhishekam / Spatika Linga official ticket','Bilva leaves & flowers'],
   days:[0,1,6],dayNote:'Daily (especially Amavasai, Thai Amavasai, Aadi Amavasai & Mahalaya Paksha)',timing:'5:00 AM - 1:00 PM, 3:00 PM - 9:00 PM'},

  {id:'pm_kukke',tid:'ps_t_kukke',name:'Kukke Sri Subrahmanya Temple',city:'Subrahmanya',district:'Dakshina Kannada',state:'Karnataka',lat:12.6649,lng:75.6164,
   cat:'Rahu & Ketu',graha:'Sarpa / Naga Dosha',
   pariharam:'Sarpa Samskara Seva, Ashlesha Bali Pooja & Naga Pratishtha',
   priest:'Kukke Subrahmanya Temple Seva Office',phone:'+91 8257 281 224',
   history:'Nestled in the Western Ghats beside the Kumaradhara River, Kukke Subrahmanya is where Lord Subrahmanya granted shelter to Serpent King Vasuki. Renowned across Karnataka and India for Ashlesha Bali & Sarpa Samskara.',
   items:['Official Temple Seva booking receipt (Sarpa Samskara / Ashlesha Bali)','Traditional dress (dhoti/saree mandatory)','2-day stay preparation for Sarpa Samskara','Flowers, coconut & banana'],
   days:[2,6],dayNote:'Ashlesha Nakshatra days, Sashti, Tuesdays & Saturdays (check official temple calendar)',timing:'6:30 AM - 1:30 PM, 3:30 PM - 8:00 PM'},

  {id:'pm_kuchanur',tid:'tn_th1',name:'Kuchanur Saneeswaran Temple',city:'Kuchanur',district:'Theni',state:'Tamil Nadu',lat:9.9036,lng:77.4547,
   cat:'Sani & Dosha',graha:'Sani (Saturn)',
   pariharam:'Sani Dosha Pariharam, Ellu Deepam, Vanni Archana & Crow-Feeding Tradition',
   priest:'Kuchanur HR&CE Archakar Office',phone:'+91 4554 252 341',
   history:'Rare independent Swayambhu temple dedicated exclusively to Lord Saneeswara on the banks of the Surabhi River, built by King Dinakaran.',
   items:['Black sesame & gingelly oil','Blue/black cloth','Vanni leaves & garlands','Ellu deepam & Saturday archana ticket'],
   days:[6],dayNote:'Every Saturday & Aadi Saturdays',timing:'6:00 AM - 8:00 PM'}
];

// --- PRATHANAI VIEW ---
window.p6SavePrathanaiNote=function(){
  const txt=v('pr_note').trim();
  if(!txt)return toast('Write your prayer / sankalpam note first');
  DB.diary=DB.diary||[];
  DB.diary.unshift({id:'prn'+Date.now(),date:'Prathanai · '+new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}),text:txt});
  save();render();toast('Prathanai sankalpam saved to My Spiritual Journey');
};

window.p6PrathanaiView=function(){
  const cat=S.prCat||'all';
  const cats=['all',...PRATHANAI_LIST.map(x=>x.cat)];
  const L=PRATHANAI_LIST.filter(x=>cat=='all'||x.cat==cat);
  return`
    <h2>🙏 Prathanai — Daily Prayers &amp; Sankalpam Guide</h2>
    <p style="font-size:.86rem;color:var(--mut)">Simple, heartfelt prayer guides, mantras, daily steps, and recommended temples for every stage of life.</p>
    <div class=p1-pills style="margin-bottom:12px">${cats.map(c=>`<button type=button class="btn s ${cat==c?'p':''}" onclick="S.prCat='${c}';render()">${c=='all'?'All Prathanais':c}</button>`).join('')}</div>
    <div class=grid style="grid-template-columns:repeat(auto-fill,minmax(310px,1fr))">${L.map(p=>`<div class=sl-card style="margin:0">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
        <span class=tag>${p.icon} ${esc(p.cat)}</span>
        <button type=button class="btn p s" onclick="S.view='sloka';render();setTimeout(()=>bhPlayTrack('${p.slokaId}'),120)">▶ Play Mantra</button>
      </div>
      <h3 style="margin:8px 0 4px;font-size:1.06rem">${esc(p.title)}</h3>
      <div class=sl-txt style="font-size:.88rem">${esc(p.mantra)}</div>
      <b style="font-size:.84rem;color:var(--acc)">Simple Prayer Steps:</b>
      <ol style="margin:4px 0 8px;padding-left:18px;font-size:.83rem;line-height:1.55">${p.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
      <b style="font-size:.82rem;color:var(--mut)">Recommended Temples:</b>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:5px">${p.temples.map(t=>`<button type=button class="btn s" onclick="openTempleDetail('${t.id}')">🛕 ${esc(t.name)}</button>`).join('')}</div>
    </div>`).join('')}</div>
    <div class=box style="margin-top:14px">
      <h3 style="margin-top:0;font-size:1rem">📝 Write Your Personal Prathanai / Sankalpam</h3>
      <textarea id=pr_note rows=2 placeholder="Write your personal prayer intention (saved privately in My Spiritual Journey)..."></textarea>
      <button type=button class="btn p s" onclick="p6SavePrathanaiNote()">Save Prathanai Note</button>
    </div>`;
};

// --- PARIHARAM VIEW (ALL 6 REQUIRED DETAILS) ---
window.openPariharamDetail=function(id){S.pmId=id;S.view='pariharam';render();window.scrollTo({top:0,behavior:'smooth'})};

window.p6PariharamView=function(){
  if(S.pmId){
    const p=PARIHARAM_TEMPLES.find(x=>x.id==S.pmId);
    if(p){
      const dates=nextDatesForDays(p.days,6);
      const mapDir=`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
      return`
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <button class="btn s" onclick="S.pmId=null;render()">&larr; Back to All Pariharam Temples</button>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <a class="btn p s" style="text-decoration:none" href="tel:${esc(p.phone.replace(/\s+/g,''))}">📞 Call Priest / Office</a>
            <a class="btn s" style="text-decoration:none" target=_blank rel=noopener href="${mapDir}">📍 Directions</a>
            ${p.tid?`<button class="btn s" onclick="openTempleDetail('${p.tid}')">🛕 Full Temple Profile</button>`:''}
          </div>
        </div>
        <div class=p1-hero style="background:linear-gradient(135deg,#1c1c4d,#0b254a)">
          <div style="font-size:2.3rem">🪔</div>
          <div>
            <span class=tag>${esc(p.graha)}</span>
            <h2 style="margin:4px 0">${esc(p.name)}</h2>
            <div style="font-size:.9rem;color:#dce6f7">${esc(p.city)}, ${esc(p.district)}, ${esc(p.state)} · ⏰ ${esc(p.timing)}</div>
          </div>
        </div>
        <div class=p1-disc>🙏 <b>Traditional Information Note:</b> Pariharam details are shared as traditional Hindu religious customs for devotional awareness. Please confirm priest availability and seva tickets with the official temple office before travel.</div>
        <div class=p1-dgrid>
          <div class=box>
            <h3 style="margin-top:0">🪔 Pariharam Performed Here</h3>
            <p style="font-size:.92rem;line-height:1.6"><b>${esc(p.pariharam)}</b></p>
            <h3>👨‍🦳 Priest &amp; Temple Contact</h3>
            <p style="font-size:.9rem;line-height:1.6"><b>Priest / Office:</b> ${esc(p.priest)}<br><b>Phone No:</b> <a class=lk href="tel:${esc(p.phone.replace(/\s+/g,''))}">${esc(p.phone)}</a></p>
            <h3>📜 Temple History</h3>
            <p style="font-size:.88rem;line-height:1.65">${esc(p.history)}</p>
          </div>
          <div class=box>
            <h3 style="margin-top:0">🧺 Items Required for Pariharam</h3>
            <ul style="margin:6px 0 12px;padding-left:18px;font-size:.88rem;line-height:1.65">${p.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
            <h3>📅 Available Upcoming Dates for Pariharam</h3>
            <p style="font-size:.82rem;color:var(--mut);margin:0 0 8px">${esc(p.dayNote)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:6px">${dates.map(dt=>`<span class="cr cr-Low">📅 ${esc(dt)}</span>`).join('')}</div>
          </div>
        </div>`;
    }
  }

  const cat=S.pmCat||'all',q=(S.pmQ||'').toLowerCase().trim();
  const cats=['all','Navagraha','Rahu & Ketu','Sani & Dosha','Marriage & Family'];
  const L=PARIHARAM_TEMPLES.filter(p=>(cat=='all'||p.cat==cat)&&(!q||[p.name,p.city,p.district,p.state,p.graha,p.pariharam,p.priest,p.items.join(' ')].join(' ').toLowerCase().includes(q)));

  return`
    <h2>🪔 Pariharam — Temples, Priests, Required Items &amp; Available Dates</h2>
    <p style="font-size:.86rem;color:var(--mut)">Complete guide to Pariharam temples: exact pariharam performed, priest name &amp; phone, temple history, required pooja items, and upcoming auspicious dates.</p>
    <div class=p1-disc>🙏 Traditional Hindu pariharam guidance for devotional awareness. Call the temple office/priest listed below to confirm exact seva timings and dates.</div>
    <input placeholder="Search Pariharam temple, graha (Sani, Rahu, Sevvai...), priest or item..." value="${esc(S.pmQ||'')}" oninput="S.pmQ=this.value;$('#pmGrid').innerHTML=p6PariharamCards()">
    <div class=p1-pills style="margin-bottom:12px">${cats.map(c=>`<button type=button class="btn s ${cat==c?'p':''}" onclick="S.pmCat='${c}';render()">${c=='all'?'All Pariharam Temples ('+PARIHARAM_TEMPLES.length+')':c}</button>`).join('')}</div>
    <div id=pmGrid>${p6PariharamCards()}</div>`;
};

window.p6PariharamCards=function(){
  const cat=S.pmCat||'all',q=(S.pmQ||'').toLowerCase().trim();
  const L=PARIHARAM_TEMPLES.filter(p=>(cat=='all'||p.cat==cat)&&(!q||[p.name,p.city,p.district,p.state,p.graha,p.pariharam,p.priest,p.items.join(' ')].join(' ').toLowerCase().includes(q)));
  if(!L.length)return'<p>No matching Pariharam temples found.</p>';
  return`<div class=grid style="grid-template-columns:repeat(auto-fill,minmax(310px,1fr))">${L.map(p=>{
    const dates=nextDatesForDays(p.days,3);
    return`<div class="card p1-card" onclick="openPariharamDetail('${p.id}')">
      <div class=p1-banner style="background:linear-gradient(135deg,#1c1c4d,#0b254a)">
        <span class=p1-bicon>🪔</span>
        <span class=tag>${esc(p.graha)}</span>
      </div>
      <h3 style="font-size:1.02rem;margin:8px 0 2px">${esc(p.name)}</h3>
      <div style="font-size:.82rem;color:var(--mut)">📍 ${esc(p.city)}, ${esc(p.district)}, ${esc(p.state)}</div>
      <div style="font-size:.83rem;margin:6px 0"><b>Pariharam:</b> ${esc(p.pariharam)}</div>
      <div style="font-size:.8rem;color:var(--acc)">👨‍🦳 ${esc(p.priest)} · 📞 ${esc(p.phone)}</div>
      <div style="font-size:.79rem;color:var(--mut);margin-top:4px"><b>Items:</b> ${esc(p.items.slice(0,3).join(', '))}...</div>
      <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:8px">${dates.map(dt=>`<span class="cr cr-Low" style="font-size:.7rem">📅 ${esc(dt)}</span>`).join('')}</div>
    </div>`;
  }).join('')}</div>`;
};

window.P6={PRATHANAI_LIST,PARIHARAM_TEMPLES};
})();
