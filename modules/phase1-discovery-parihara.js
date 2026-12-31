/* Astrojit Temple Connect — Phase 1 Module:
 * 1. Temple Discovery (Deity/Category/State/District/Sort/Pagination, Featured, Favourites, Share, Rich Detail Page)
 * 2. Parihara Sthalam Directory (Navagraha, Rahu-Ketu, Sani, Grahas, Marriage, Family, Career, Health, Dosha)
 * 3. Missing Temple Submission -> Company Admin Approval Queue
 */
(function(){
'use strict';

// --- 1. DEITY, TEMPLE TYPE & CATEGORY ENRICHMENT ---
const TEMPLE_TYPES=['Saivam','Vainavam','Gowmaram','Ganapatyam','Jainism','Buddham'];
const DEITY_LIST=['Shiva','Vishnu','Amman / Devi','Murugan','Ganesha','Hanuman','Navagraha','Other'];
const CAT_LIST=['Jyotirlinga','Shakti Peetha','Divya Desam','Arupadaiveedu','Pancha Bhoota','Char Dham','Navagraha','Historic Temple'];
const DEITY_ICON={'Shiva':'🔱','Vishnu':'🙏','Amman / Devi':'🌺','Murugan':'🦚','Ganesha':'🐘','Hanuman':'🚩','Navagraha':'🪐','Jainism':'☸️','Buddham':'☸️','Other':'🛕'};
const DEITY_GRAD={
  'Shiva':'linear-gradient(135deg,#122b57,#263b73)',
  'Vishnu':'linear-gradient(135deg,#0f2a54,#1e467a)',
  'Amman / Devi':'linear-gradient(135deg,#3b1636,#1d2454)',
  'Murugan':'linear-gradient(135deg,#143054,#2b453f)',
  'Ganesha':'linear-gradient(135deg,#3b2314,#162952)',
  'Hanuman':'linear-gradient(135deg,#402116,#19284f)',
  'Navagraha':'linear-gradient(135deg,#1c1c4d,#0b254a)',
  'Other':'linear-gradient(135deg,#102447,#1b3563)'
};

const FEATURED_IDS=['in_ap1','t1','in_up1','in_up2','in_gj1','in_uk1','tn_vl1','in_kl2','in_od1','in_as1','t2','tn_tv1'];

function inferDeity(t){
  if(t.deity)return t.deity;
  const s=(t.name+' '+(t.history||'')+' '+(t.specialEvent||'')).toLowerCase();
  if(/suryanar|saneeswar|navagraha|thirunallar|thingalur|alangudi|kanjanur|thiruvenkadu|thirunageswaram|keezhaperumpallam/.test(s))return'Navagraha';
  if(/murugan|subramanya|swaminatha|kandaswamy|singaravel|palani|tiruchendur|vadapalani|marudhamalai|thiruthani|thiruparankundram|pazhamudir/.test(s))return'Murugan';
  if(/vinayak|ganesh|ganapati|siddhivinayak|pillaiyar|mahaganapathi/.test(s))return'Ganesha';
  if(/hanuman|anjaney|anjaneya|mahavir/.test(s))return'Hanuman';
  if(/amman|devi|durga|kali|kamakhya|kamakshi|meenakshi|lakshmi|mookambika|chamundeshwari|shantadurga|bhagavathy|andal|vaishno|ambaji|danteshwari|pratyangira|varagi|chandi|mansa|jwala|hidimba|chhinnamasta|tripura|shakti/.test(s))return'Amman / Devi';
  if(/vishnu|venkatesw|ranganatha|krishna|rama|narayan|narasimha|padmanabha|guruvayur|dwarka|badrinath|jagannath|parthasarathy|varadharaja|ulagalanda|govindajee|banke|khatu|shyam|vitthal|venugopala|ramachandra|akshardham/.test(s))return'Vishnu';
  if(/shiva|siva|eswarar|eshwar|linga|nataraj|viswanath|vishwanath|mahakal|somnath|kedarnath|omkareshwar|trimbakeshwar|baidyanath|mallikarjuna|brihadeeswar|ramanathaswamy|kapaleeshwar|arunachaleswar|jambukeswar|ekambareswar|nellaiappar|thyagaraja|avinashi|mangeshi|umananda|bhoramdeo|kirateshwar|ayyappa|sastha|thanumalayan/.test(s))return'Shiva';
  return'Other';
}

function inferCategory(t){
  if(t.category)return t.category;
  const s=(t.name+' '+(t.history||'')).toLowerCase();
  if(/jyotirlinga|ramanathaswamy|somnath|mahakaleshwar|omkareshwar|kedarnath|kashi vishwanath|trimbakeshwar|baidyanath|mallikarjuna/.test(s))return'Jyotirlinga';
  if(/shakti peetha|kamakhya|kalighat|danteshwari|ambaji|jwala|chamundeshwari|kamakshi|bhagavathy|tripura sundari|mahalakshmi/.test(s))return'Shakti Peetha';
  if(/arupadaiveedu|thiruparankundram|tiruchendur|palani|swamimalai|thiruthani|pazhamudircholai/.test(s))return'Arupadaiveedu';
  if(/pancha bhoota|ekambareswar|jambukeswar|arunachaleswar|natarajar|kalahasti/.test(s))return'Pancha Bhoota';
  if(/char dham|badrinath|dwarkadhish|jagannath|ramanathaswamy/.test(s))return'Char Dham';
  if(/divya desam|srirangam|padmanabhaswamy|parthasarathy|varadharaja|ulagalanda|sholinghur|srivilliputhur|mahabalipuram sthala/.test(s))return'Divya Desam';
  if(/navagraha|suryanar|saneeswar|vaitheeswaran|thirunallar/.test(s))return'Navagraha';
  return'Historic Temple';
}

// --- 1B. ASTROJIT PLANET PARIHARAM (9 NAVAGRAHA) & 27 NAKSHATRA TEMPLES ---
const ASTRO_PLANET_REMEDIES={
  sun:{slug:'suryanar-koil',en:'Sun (Suriyan) Pariharam',ta:'சூரியன் பரிகாரம்',deity:'Lord Shiva / Surya Narayana',day:'Sunday',pujas:['Surya Bhagavan Archana','Navagraha Shanti Homam','Ghee Lamp (Ney Deepam) Lighting'],danam:'Wheat, Jaggery, Red Cloth, Red Lotus/Hibiscus',sloka:'Aditya Hridayam / Om Suryaya Namah',slokaId:'sl15'},
  moon:{slug:'thingalur-chandran',en:'Moon (Chandran) Pariharam',ta:'சந்திரன் பரிகாரம்',deity:'Goddess Parvati / Lord Chandran',day:'Monday & Pournami',pujas:['Chandra Bhagavan Archana','Milk Abhishekam','Pournami Special Pooja'],danam:'Raw Rice, Milk, White Cloth, White Flowers',sloka:'Abhirami Andhadhi / Om Somaya Namah',slokaId:'sl6'},
  mars:{slug:'vaitheeswaran-koil',en:'Mars (Sevvai / Kuja) Pariharam',ta:'செவ்வாய் தோஷ பரிகாரம்',deity:'Lord Vaidyanathaswamy / Murugan / Angaraka',day:'Tuesday',pujas:['Angaraka (Sevvai) Archana','Subramanya Abhishekam','Sevvai Shanti Homam'],danam:'Toor Dal, Red Flowers, Salt/Pepper/Jaggery offering',sloka:'Kanda Sashti Kavacham / Om Angarakaya Namah',slokaId:'sl8'},
  mercury:{slug:'thiruvenkadu-budhan',en:'Mercury (Budhan) Pariharam',ta:'புதன் பரிகாரம்',deity:'Lord Swetharanyeswarar / Maha Vishnu / Budhan',day:'Wednesday',pujas:['Budhan Archana','Vidya Sankalpam Pooja','Vishnu Sahasranamam Archana'],danam:'Green Gram (Pachai Payiru), Green Cloth, Educational Aid',sloka:'Vishnu Sahasranamam / Om Budhaya Namah',slokaId:'sl10'},
  jupiter:{slug:'alangudi-guru',en:'Jupiter (Guru) Pariharam',ta:'குரு பரிகாரம்',deity:'Sri Dakshinamurthy / Guru Bhagavan',day:'Thursday',pujas:['Guru Bhagavan Archana','Dakshinamurthy Abhishekam','Guru Peyarchi / Brihaspati Homam'],danam:'Chickpeas (Kondakadalai), Yellow Cloth, Annadhanam',sloka:'Guru Kavacham / Om Brihaspataye Namah',slokaId:'sl7'},
  venus:{slug:'kanjanur-sukran',en:'Venus (Sukran) Pariharam',ta:'சுக்கிரன் பரிகாரம்',deity:'Goddess Mahalakshmi / Lord Sukran',day:'Friday',pujas:['Sukran Archana','Mahalakshmi Kumkum Archana','Ghee Lamp Offering'],danam:'White Beans (Mochai), White Cloth, White Lotus',sloka:'Sri Suktam / Om Shukraya Namah',slokaId:'sl11'},
  saturn:{slug:'thirunallar-sani',en:'Saturn (Sani / Sade Sati) Pariharam',ta:'சனி / ஏழரை சனி பரிகாரம்',deity:'Sri Saneeswara Bhagavan / Hanuman / Ayyappan',day:'Saturday',pujas:['Nala Theertham Holy Bath','Ellu Deepam (Sesame Oil Lamp)','Saneeswara Archana & Til Homam'],danam:'Black Sesame, Sesame Oil, Feeding Crows & Needy',sloka:'Hanuman Chalisa / Om Shanaischaraya Namah',slokaId:'sl9'},
  rahu:{slug:'thirunageswaram-rahu',en:'Rahu / Sarpa Dosha Pariharam',ta:'ராகு / சர்ப்ப தோஷ பரிகாரம்',deity:'Goddess Durga / Lord Rahu / Nagaraja',day:'Tuesday & Sunday (Rahu Kalam)',pujas:['Rahu Kalam Milk Abhishekam','Sarpa Shanti / Rahu-Ketu Pooja','Lemon Lamp (Elumichai Deepam)'],danam:'Black Gram (Urad Dal), Blue Cloth, Annadhanam',sloka:'Durga Stuti / Om Rahave Namah',slokaId:'sl6'},
  ketu:{slug:'keezhaperumpallam-ketu',en:'Ketu Pariharam',ta:'கேது பரிகாரம்',deity:'Lord Ganesha / Lord Ketu Bhagavan',day:'Tuesday & Thursday',pujas:['Ketu Bhagavan Archana','Ganapathi Homam','Rahu-Ketu Shanti Pooja'],danam:'Horse Gram (Kollu), Multi-color Cloth, Feeding Strays',sloka:'Vakratunda Mahakaya / Om Ketave Namah',slokaId:'sl4'}
};

const DOSHA_REMEDIES={
  sevvai:{slug:'vaitheeswaran-koil',title:'Sevvai / Mangal Dosha Pariharam (செவ்வாய் தோஷ பரிகாரம்)',pujas:['Angaraka Archana','Sevvai Dosha Shanti Homam','Lord Murugan Vel Archana'],day:'Tuesday',danam:'Toor Dal, Red Flowers, Red Fruits',sloka:'Kanda Sashti Kavacham',slokaId:'sl8'},
  mangal:{slug:'vaitheeswaran-koil',title:'Kuja / Mangal Dosha Pariharam',pujas:['Angaraka Archana','Mangal Shanti Homam','Subramanya Abhishekam'],day:'Tuesday',danam:'Toor Dal, Red Cloth, Jaggery',sloka:'Kanda Sashti Kavacham',slokaId:'sl8'},
  'rahu-ketu':{slug:'thirunageswaram-rahu',title:'Rahu-Ketu / Kala Sarpa Dosha Pariharam (ராகு-கேது பரிகாரம்)',pujas:['Rahu Kalam Milk Abhishekam','Rahu-Ketu Sarpa Shanti Pooja','Naga Pratishtha / Archana'],day:'Sunday / Tuesday (Rahu Kalam)',danam:'Urad Dal, Horse Gram, Annadhanam',sloka:'Sarva Mangala Mangalye',slokaId:'sl6'},
  sarpa:{slug:'srikalahasti-rahu-ketu',title:'Sarpa Dosha Pariharam (சர்ப்ப தோஷ பரிகாரம்)',pujas:['Rahu-Ketu Sarpa Dosha Pooja','Rudrabhishekam','Silver Naga Offering'],day:'Rahu Kalam / Amavasai / Panchami',danam:'Urad Dal, Milk, Food Charity',sloka:'Maha Mrityunjaya Mantra',slokaId:'sl5'},
  sani:{slug:'thirunallar-sani',title:'Sani / Sade Sati Pariharam (சனி தோஷ பரிகாரம்)',pujas:['Nala Theertham Snan','Ellu Deepam (Sesame Lamp)','Saneeswara Archana & Shanti Homam'],day:'Saturday',danam:'Black Sesame, Sesame Oil, Feeding Needy',sloka:'Shree Hanuman Chalisa',slokaId:'sl9'},
  marriage:{slug:'thirumanancheri-marriage',title:'Vivaha / Marriage Prarthana Pariharam (திருமணத் தடை நீங்க)',pujas:['Kalyana Maalai (Two-Garland) Archana','Swayamvara Parvathi Homam','Ghee Lamp Offering'],day:'Thursday / Friday / Auspicious Days',danam:'Floral Garlands, Turmeric, Kumkum, Annadhanam',sloka:'Sarva Mangala Mangalye',slokaId:'sl6'},
  pitru:{slug:'rameswaram-ramanathaswamy',title:'Pitru / Ancestral Peace Traditions (பித்ரு சாந்தி)',pujas:['Agni Theertham Holy Dip','22 Sacred Wells Snan','Thila Homam & Rudrabhishekam'],day:'Amavasai / Mahalaya Paksha',danam:'Sesame, Raw Rice, Annadhanam',sloka:'Maha Mrityunjaya Mantra',slokaId:'sl5'}
};

const NAKSHATRA_DATA=[
  ['ashwini','Ashwini','அஸ்வினி','Tiruthuraipoondi Piravi Marundheeswarar','திருத்துறைப்பூண்டி பிறவி மருந்தீஸ்வரர்','Thiruthuraipoondi','Tiruvarur',10.5256,79.6352],
  ['bharani','Bharani','பரணி','Nalladai Agneeswarar Temple','நல்லாடை அக்னீஸ்வரர் கோவில்','Nalladai','Mayiladuthurai',11.0150,79.7760],
  ['krittika','Krittika','கார்த்திகை','Kanjanagar Kathra Sundareswarar','கஞ்சநகரம் கத்ர சுந்தரேஸ்வரர்','Kanjanagaram','Mayiladuthurai',11.1580,79.7820],
  ['rohini','Rohini','ரோகிணி','Kanchipuram Pandava Thoothar Perumal','காஞ்சிபுரம் பாண்டவ தூத பெருமாள்','Kanchipuram','Kanchipuram',12.8427,79.6967],
  ['mrigashira','Mrigashira','மிருகசீரிஷம்','Enkan Aadhi Narayana Perumal','எண்கண் ஆதி நாராயண பெருமாள்','Enkan','Tiruvarur',10.8225,79.5558],
  ['ardra','Ardra','திருவாதிரை','Athirampattinam Abhaya Varadeeswarar','அதிராம்பட்டினம் அபய வரதீஸ்வரர்','Adirampattinam','Thanjavur',10.3358,79.3811],
  ['punarvasu','Punarvasu','புனர்பூசம்','Vaniyambadi Athitheeswarar Temple','வாணியம்பாடி அதிதீஸ்வரர் கோவில்','Vaniyambadi','Tirupathur',12.6819,78.6200],
  ['pushya','Pushya','பூசம்','Vilankulam Akshayapureeswarar','விளங்குளம் அக்ஷயபுரீஸ்வரர்','Vilankulam','Thanjavur',10.3010,79.2350],
  ['ashlesha','Ashlesha','ஆயில்யம்','Thirunthuruthi Karkadeswarar','திருந்துதேவன்குடி கற்கடேஸ்வரர்','Thirundudevankudi','Thanjavur',11.0298,79.4420],
  ['magha','Magha','மகம்','Viralimalai / Chidambaram Natarajar','விராலிமலை / சிதம்பரம் நடராஜர்','Chidambaram','Cuddalore',11.3993,79.6935],
  ['purva-phalguni','Purva Phalguni','பூரம்','Thiruvarangulam Haritheertheswarar','திருவரங்குளம் ஹரிதீர்த்தேஸ்வரர்','Thiruvarangulam','Pudukkottai',10.3690,78.8910],
  ['uttara-phalguni','Uttara Phalguni','உத்திரம்','Idaiyathumangalam Mangalyeswarar','இடையாற்றுமங்கலம் மாங்கல்யேஸ்வரர்','Idaiyathumangalam','Tiruchirappalli',10.9030,78.8380],
  ['hasta','Hasta','ஹஸ்தம்','Komal Kirubakupareswarar Temple','கோமல் கிருபாகூபரேஸ்வரர்','Komal','Mayiladuthurai',11.0410,79.5750],
  ['chitra','Chitra','சித்திரை','Kuruvithurai Chithira Ratha Vallabha Perumal','குருவித்துறை சித்திர ரத வல்லப பெருமாள்','Kuruvithurai','Madurai',10.0332,77.9685],
  ['swati','Swati','சுவாதி','Chithukadu Thaatheeswarar Temple','சித்துக்காடு தாத்தீஸ்வரர் கோவில்','Chithukadu','Tiruvallur',13.0630,80.0250],
  ['vishakha','Vishakha','விசாகம்','Panmozhi Thirumalai Kumaraswamy','பண்பொழி திருமலை குமாரசுவாமி','Panpoli','Tenkasi',9.0135,77.2398],
  ['anuradha','Anuradha','அனுஷம்','Thirunindriyur Mahalakshmeeswarar','திருநின்றியூர் மகாலக்ஷ்மீஸ்வரர்','Thirunindriyur','Mayiladuthurai',11.1585,79.6960],
  ['jyeshtha','Jyeshtha','கேட்டை','Pasupathikoil Varadaraja Perumal','பசுபதிகோவில் வரதராஜ பெருமாள்','Pasupathikoil','Thanjavur',10.8920,79.2220],
  ['moola','Moola','மூலம்','Mappedu Singeeswarar Temple','மப்பேடு சிங்கீஸ்வரர் கோவில்','Mappedu','Tiruvallur',13.0308,79.8650],
  ['purva-ashadha','Purva Ashadha','பூராடம்','Kaduveli Akashapureeswarar Temple','கடுவெளி ஆகாசபுரீஸ்வரர்','Kaduveli','Thanjavur',10.8712,79.1390],
  ['uttara-ashadha','Uttara Ashadha','உத்திராடம்','Keezhapoonkudi Brahmapureeswarar','கீழப்பூங்குடி பிரம்மபுரீஸ்வரர்','Keezhapoonkudi','Sivaganga',9.9740,78.6420],
  ['shravana','Shravana','திருவோணம்','Thiruparkadal Prasanna Venkatesa Perumal','திருப்பாற்கடல் பிரசன்ன வெங்கடேச பெருமாள்','Thiruparkadal','Ranipet',12.9390,79.3570],
  ['dhanishta','Dhanishta','அவிட்டம்','Korukkai Veeratteswarar Temple','கொருக்கை வீரட்டேஸ்வரர்','Korukkai','Mayiladuthurai',11.1480,79.6330],
  ['shatabhisha','Shatabhisha','சதயம்','Thirupugalur Agnipureeswarar','திருப்புகலூர் அக்னிபுரீஸ்வரர்','Thirupugalur','Nagapattinam',10.8705,79.6912],
  ['purva-bhadrapada','Purva Bhadrapada','பூரட்டாதி','Ranganathapuram Thiruvaneshwarar','ரங்கநாதபுரம் திருவனேஸ்வரர்','Ranganathapuram','Thanjavur',10.9460,79.3180],
  ['uttara-bhadrapada','Uttara Bhadrapada','உத்திரட்டாதி','Theeyathur Sahasralakshmeeswarar','தீயத்தூர் சகஸ்ரலக்ஷ்மீஸ்வரர்','Theeyathur','Pudukkottai',10.0490,79.0840],
  ['revati','Revati','ரேவதி','Karukudi Kailasanathar Temple','கருக்குடி கைலாசநாதர் கோவில்','Karukudi','Tiruchirappalli',10.8365,78.5975]
];

function slugify(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}

function ensureAstroPariharaTemples(){
  if(typeof DB==='undefined'||!DB.temples)return;
  // 1. Ensure all Parihara Sthalam temples exist in DB.temples with clean slugs
  const extraParihara=[
    {id:'ps_t_chandra',slug:'thingalur-chandran',name:'Kailasanathar Temple (Thingalur Chandran Sthalam)',city:'Thingalur',district:'Thanjavur',state:'Tamil Nadu',pin:'613204',lat:10.8926,lng:79.1460,deity:'Navagraha',category:'Navagraha',timing:'7:00 AM - 1:00 PM, 4:00 PM - 9:00 PM',specialEvent:'Monday Chandra Pooja & Pournami',bigEvents:'Pournami, Panguni Uthiram, Maha Shivaratri',history:'Sacred Navagraha temple dedicated to Lord Chandran (Moon) in Thingalur, revered for peace of mind and emotional harmony.',pariharaKey:'moon'},
    {id:'ps_t_budhan',slug:'thiruvenkadu-budhan',name:'Swetharanyeswarar Temple (Thiruvenkadu Budhan Sthalam)',city:'Thiruvenkadu',district:'Mayiladuthurai',state:'Tamil Nadu',pin:'609114',lat:11.1744,lng:79.8104,deity:'Navagraha',category:'Navagraha',timing:'6:00 AM - 12:30 PM, 4:00 PM - 8:30 PM',specialEvent:'Wednesday Budhan Archana',bigEvents:'Indra Vizha, Maha Shivaratri, Budhan Peyarchi',history:'Ancient Navagraha Budhan (Mercury) sthalam revered for intellect, education, speech and career growth.',pariharaKey:'mercury'},
    {id:'ps_t_guru',slug:'alangudi-guru',name:'Apatsahayeswarar Temple (Alangudi Guru Sthalam)',city:'Alangudi',district:'Tiruvarur',state:'Tamil Nadu',pin:'612801',lat:10.8229,lng:79.4083,deity:'Navagraha',category:'Navagraha',timing:'6:00 AM - 1:00 PM, 4:00 PM - 8:30 PM',specialEvent:'Guru Peyarchi & Thursday Archana',bigEvents:'Guru Peyarchi, Panguni Uthiram, Chitra Pournami',history:'Iconic Navagraha Guru sthalam where Lord Dakshinamurthy blesses devotees with wisdom, auspicious marriage and prosperity.',pariharaKey:'jupiter'},
    {id:'ps_t_sukran',slug:'kanjanur-sukran',name:'Agniswarar Temple (Kanjanur Sukran Sthalam)',city:'Kanjanur',district:'Thanjavur',state:'Tamil Nadu',pin:'612102',lat:11.0457,lng:79.5129,deity:'Navagraha',category:'Navagraha',timing:'7:00 AM - 12:30 PM, 4:00 PM - 8:30 PM',specialEvent:'Friday Sukran Archana',bigEvents:'Maha Shivaratri, Friday Special Poojas',history:'Navagraha Sukran (Venus) sthalam traditionally visited for marital bliss, creativity and abundance.',pariharaKey:'venus'},
    {id:'ps_t_sani',slug:'thirunallar-sani',name:'Sri Dharbaranyeswarar Temple (Thirunallar Sani Sthalam)',city:'Thirunallar',district:'Karaikal',state:'Puducherry',pin:'609607',lat:10.9255,lng:79.7916,deity:'Navagraha',category:'Navagraha',timing:'5:00 AM - 1:00 PM, 4:00 PM - 9:00 PM',specialEvent:'Sani Peyarchi & Saturday Ellu Deepam',bigEvents:'Sani Peyarchi, Brahmotsavam, Shani Trayodashi',history:'Most revered Navagraha Sani sthalam with sacred Nala Theertham, traditionally visited for Sade Sati & Sani transit relief.',pariharaKey:'saturn'},
    {id:'ps_t_rahu',slug:'thirunageswaram-rahu',name:'Naganathaswamy Temple (Thirunageswaram Rahu Sthalam)',city:'Thirunageswaram',district:'Thanjavur',state:'Tamil Nadu',pin:'612204',lat:10.9617,lng:79.4294,deity:'Navagraha',category:'Navagraha',timing:'6:00 AM - 12:45 PM, 4:00 PM - 8:30 PM',specialEvent:'Rahu Kalam Milk Abhishekam',bigEvents:'Rahu-Ketu Peyarchi, Karthigai Festival',history:'Famous Navagraha Rahu sthalam where milk poured during Rahu Kalam abhishekam is traditionally revered.',pariharaKey:'rahu'},
    {id:'ps_t_ketu',slug:'keezhaperumpallam-ketu',name:'Naganathaswamy Temple (Keezhaperumpallam Ketu Sthalam)',city:'Keezhaperumpallam',district:'Mayiladuthurai',state:'Tamil Nadu',pin:'609105',lat:11.1422,lng:79.8266,deity:'Navagraha',category:'Navagraha',timing:'6:00 AM - 12:30 PM, 3:30 PM - 8:30 PM',specialEvent:'Ketu Peyarchi & Rahu Kalam Pooja',bigEvents:'Rahu-Ketu Peyarchi, Maha Shivaratri',history:'Sacred Navagraha Ketu sthalam traditionally visited for spiritual clarity and overcoming unexpected obstacles.',pariharaKey:'ketu'},
    {id:'ps_t_pampuram',slug:'thirupampuram-rahu-ketu',name:'Sri Seshapureeswarar Temple (Thirupampuram Rahu-Ketu Sthalam)',city:'Thirupampuram',district:'Tiruvarur',state:'Tamil Nadu',pin:'612203',lat:10.9167,lng:79.5500,deity:'Navagraha',category:'Navagraha',timing:'6:30 AM - 12:30 PM, 4:00 PM - 8:00 PM',specialEvent:'Rahu-Ketu Combined Sarpa Shanti',bigEvents:'Rahu-Ketu Peyarchi, Maha Shivaratri, Sundays & Tuesdays',history:'Revered Paadal Petra Sthalam where Rahu and Ketu appear together in a single form, visited for Rahu-Ketu & Kala Sarpa traditions.',pariharaKey:'rahu'},
    {id:'ps_t_kalahasti',slug:'srikalahasti-rahu-ketu',name:'Srikalahasteeswara Swamy Temple',city:'Srikalahasti',district:'Tirupati',state:'Andhra Pradesh',pin:'517644',lat:13.7498,lng:79.6984,deity:'Shiva',category:'Pancha Bhoota',timing:'6:00 AM - 9:00 PM',specialEvent:'Rahu-Ketu Sarpa Dosha Pooja',bigEvents:'Maha Shivaratri Brahmotsavam, Rahu-Ketu Poojas',history:'Pancha Bhoota Vayu Linga shrine revered across India as Dakshina Kailasam and premier centre for Rahu-Ketu prayer traditions.',pariharaKey:'rahu'},
    {id:'ps_t_thirumanancheri',slug:'thirumanancheri-marriage',name:'Sri Udvahanathar (Kalyanasundareswarar) Temple',city:'Thirumanancheri',district:'Mayiladuthurai',state:'Tamil Nadu',pin:'609801',lat:11.0669,lng:79.5666,deity:'Shiva',category:'Historic Temple',timing:'6:00 AM - 1:00 PM, 3:30 PM - 8:00 PM',specialEvent:'Kalyana Maalai Vivaha Prarthana',bigEvents:'Chithirai Wedding Festival, Maha Shivaratri',history:'Sacred Paadal Petra Sthalam where Lord Shiva and Goddess Parvati are revered in their wedding form; traditionally visited for marriage prayers.'},
    {id:'ps_t_garbha',slug:'thirukkarugavur-garbharakshambigai',name:'Sri Garbharakshambigai Temple',city:'Thirukkarugavur',district:'Thanjavur',state:'Tamil Nadu',pin:'614302',lat:10.8758,lng:79.2869,deity:'Amman / Devi',category:'Historic Temple',timing:'5:30 AM - 12:30 PM, 4:00 PM - 8:00 PM',specialEvent:'Ghee Archana & Navaratri',bigEvents:'Navaratri, Panguni Uthiram, Aadi Pooram',history:'Ancient Chola temple of Goddess Garbharakshambigai, traditionally visited by families praying for safe motherhood and well-being.'},
    {id:'ps_t_kukke',slug:'kukke-subrahmanya',name:'Kukke Sri Subrahmanya Temple',city:'Subrahmanya',district:'Dakshina Kannada',state:'Karnataka',pin:'574238',lat:12.6649,lng:75.6164,deity:'Murugan',category:'Historic Temple',timing:'6:30 AM - 1:30 PM, 3:30 PM - 8:00 PM',specialEvent:'Champa Shashti & Ashlesha Bali',bigEvents:'Champa Shashti, Skanda Sashti, Ashlesha Bali',history:'Famous Western Ghats shrine dedicated to Lord Subrahmanya, traditionally associated with Sarpa Samskara and Ashlesha Bali worship.'}
  ];
  extraParihara.forEach(p=>{
    if(!DB.temples.some(t=>t.id==p.id||t.slug==p.slug)){
      DB.temples.push({taluk:p.city,address:p.city+', '+p.district+', '+p.state,u:null,p:null,contact:'',priest:'Temple Archakar',mgmt:'Common',mgmtName:'',news:'',ticket:'Free & Official Parihara Seva Counter',addedBy:'Astrojit Pariharam',verified:true,...p});
    }
  });
  // 2. Ensure all 27 Janma Nakshatra temples from Astrojit exist in DB.temples
  NAKSHATRA_DATA.forEach(([nk,enNk,taNk,name,taName,city,dist,lat,lng],idx)=>{
    const id='nk_'+(idx+1),slug='nakshatra-'+nk;
    if(!DB.temples.some(t=>t.id==id||t.slug==slug)){
      DB.temples.push({
        id,slug,name,taName,city,taluk:city,district:dist,state:'Tamil Nadu',pin:'',address:city+', '+dist+', Tamil Nadu',
        u:null,p:null,contact:'',priest:'Temple Archakar',mgmt:'Common',mgmtName:'',lat,lng,
        history:`Traditional Janma Nakshatra temple for ${enNk} (${taNk}) star natives as recommended in Vedic & Tamil Siddhar temple traditions.`,
        news:'',ticket:'Free Darshan & Janma Nakshatra Archana',timing:'6:00 AM - 12:00 PM, 4:30 PM - 8:00 PM',
        specialEvent:`Monthly ${enNk} (${taNk}) Star Special Archana`,bigEvents:`Monthly ${enNk} Nakshatra Day, Annual Brahmotsavam`,
        nakshatraKey:nk,nakshatraEn:enNk,nakshatraTa:taNk,addedBy:'Astrojit 27 Nakshatra Temples',verified:true
      });
    }
  });
  // 3. Assign permanent canonical slugs to existing flagship & parihara temples
  const CANON={
    t1:'meenakshi-amman-temple',t2:'brihadeeswarar-temple',t3:'rameswaram-ramanathaswamy',
    t4:'palani-murugan-temple',t5:'srirangam-ranganathaswamy',t6:'kapaleeshwarar-temple',t7:'tiruchendur-murugan-temple',
    tn_tj2:'suryanar-koil',tn_my1:'vaitheeswaran-koil',tn_th1:'kuchanur-saneeswaran',tn_vl1:'sripuram-golden-temple',
    in_ap1:'tirumala-venkateswara',in_up1:'kashi-vishwanath',in_up2:'ayodhya-ram-mandir',in_mh2:'trimbakeshwar-jyotirlinga',in_mh3:'kolhapur-mahalakshmi'
  };
  DB.temples.forEach(t=>{
    if(CANON[t.id])t.slug=CANON[t.id];
    else if(!t.slug)t.slug=slugify(t.name);
    if(t.id=='tn_tj2')t.pariharaKey='sun';
    if(t.id=='tn_my1')t.pariharaKey='mars';
    if(t.id=='tn_th1')t.pariharaKey='saturn';
  });
}

function inferTempleType(t){
  if(t.templeType)return t.templeType;
  const s=(t.name+' '+(t.history||'')+' '+(t.deity||'')).toLowerCase();
  if(/jain|digamber|tirthankara|gommateshwara|dilwara|ranakpur|palitana|trilokyanatha|sambhavnath/.test(s))return'Jainism';
  if(/buddh|mahabodhi|sarnath|sanchi|monastery|vihara|stupa|namdroling|rumtek|tawang/.test(s))return'Buddham';
  if(t.deity==='Murugan')return'Gowmaram';
  if(t.deity==='Ganesha')return'Ganapatyam';
  if(t.deity==='Vishnu'||t.deity==='Hanuman')return'Vainavam';
  if(t.deity==='Shiva'||t.deity==='Navagraha')return'Saivam';
  return'Saivam';
}

function ensureJainBuddhaTemples(){
  const extra=[
    {id:'jn1',slug:'shravanabelagola-jain',name:'Shravanabelagola Gommateshwara Temple',city:'Shravanabelagola',district:'Hassan',state:'Karnataka',pin:'573135',lat:12.8576,lng:76.4883,deity:'Jainism',templeType:'Jainism',category:'Historic Temple',timing:'6:30 AM - 11:30 AM, 3:30 PM - 6:30 PM',specialEvent:'Mahamastakabhisheka',bigEvents:'Mahamastakabhisheka (once in 12 years), Mahavir Jayanti',history:'Historic 10th-century Jain pilgrimage site atop Vindhyagiri Hill housing the iconic 57-foot monolithic statue of Lord Bahubali (Gommateshwara).'},
    {id:'jn2',slug:'dilwara-jain-temples',name:'Dilwara Jain Temples',city:'Mount Abu',district:'Sirohi',state:'Rajasthan',pin:'307501',lat:24.6093,lng:72.7231,deity:'Jainism',templeType:'Jainism',category:'Historic Temple',timing:'12:00 PM - 5:00 PM (Visitors), 6:00 AM - 12:00 PM (Devotees)',specialEvent:'Mahavir Jayanti & Paryushan',bigEvents:'Paryushan Parva, Mahavir Jayanti',history:'11th–13th century marble Jain temples renowned worldwide for breathtaking hand-carved ceilings, pillars and shrines of the Tirthankaras.'},
    {id:'jn3',slug:'ranakpur-jain-temple',name:'Ranakpur Chaumukha Jain Temple',city:'Ranakpur',district:'Pali',state:'Rajasthan',pin:'306702',lat:25.1157,lng:73.4730,deity:'Jainism',templeType:'Jainism',category:'Historic Temple',timing:'12:00 PM - 5:00 PM',specialEvent:'Paryushan Parva',bigEvents:'Paryushan, Mahavir Jayanti',history:'15th-century four-faced white marble Jain temple dedicated to Tirthankara Rishabhanatha featuring 1,444 uniquely carved marble pillars.'},
    {id:'jn4',slug:'palitana-shatrunjaya',name:'Palitana Shatrunjaya Jain Temples',city:'Palitana',district:'Bhavnagar',state:'Gujarat',pin:'364270',lat:21.5015,lng:71.8124,deity:'Jainism',templeType:'Jainism',category:'Historic Temple',timing:'6:00 AM - 6:00 PM',specialEvent:'Kartik Purnima & Phagun Sud 13',bigEvents:'Kartik Purnima Yatra, Chha Gau Yatra',history:'Sacred hilltop complex of over 800 marble Jain temples atop Shatrunjaya Hills, one of the holiest Jain pilgrimage destinations.'},
    {id:'jn5',slug:'trilokyanatha-kanchipuram',name:'Trilokyanatha Jain Temple (Thiruparuthikundram)',city:'Kanchipuram',district:'Kanchipuram',state:'Tamil Nadu',pin:'631501',lat:12.8492,lng:79.6737,deity:'Jainism',templeType:'Jainism',category:'Historic Temple',timing:'7:00 AM - 12:00 PM, 4:00 PM - 7:30 PM',specialEvent:'Mahavir Jayanti',bigEvents:'Mahavir Jayanti, Annual Brahmotsavam',history:'8th-century Pallava and Chola era Digambara Jain temple in Kanchipuram dedicated to Tirthankara Vardhamana Mahavira, known for ancient mural paintings.'},
    {id:'bd1',slug:'mahabodhi-bodh-gaya',name:'Mahabodhi Temple (Bodh Gaya)',city:'Bodh Gaya',district:'Gaya',state:'Bihar',pin:'824231',lat:24.6959,lng:84.9914,deity:'Buddham',templeType:'Buddham',category:'Historic Temple',timing:'5:00 AM - 9:00 PM',specialEvent:'Buddha Purnima',bigEvents:'Buddha Purnima (Vesak), Kagyu Monlam',history:'UNESCO World Heritage Buddhist shrine marking the sacred Bodhi Tree where Gautama Buddha attained Enlightenment.'},
    {id:'bd2',slug:'sarnath-mulagandha-vihara',name:'Mulagandha Kuti Vihara (Sarnath)',city:'Sarnath',district:'Varanasi',state:'Uttar Pradesh',pin:'221007',lat:25.3811,lng:83.0214,deity:'Buddham',templeType:'Buddham',category:'Historic Temple',timing:'6:00 AM - 6:00 PM',specialEvent:'Buddha Purnima & Kartik Purnima',bigEvents:'Buddha Purnima, Dhamek Stupa Chanting',history:'Sacred Buddhist temple in Sarnath where Lord Buddha delivered His first sermon (Dhammacakkappavattana Sutta) after enlightenment.'},
    {id:'bd3',slug:'sanchi-stupa',name:'Great Stupa of Sanchi',city:'Sanchi',district:'Raisen',state:'Madhya Pradesh',pin:'464661',lat:23.4793,lng:77.7398,deity:'Buddham',templeType:'Buddham',category:'Historic Temple',timing:'6:30 AM - 6:30 PM',specialEvent:'Chetiyagiri Vihara Festival',bigEvents:'Buddha Purnima, Annual Relic Exhibition (Nov)',history:'3rd-century BCE UNESCO World Heritage Buddhist stupa commissioned by Emperor Ashoka, renowned for its intricately sculpted torana gateways.'},
    {id:'bd4',slug:'namdroling-bylakuppe',name:'Namdroling Monastery (Golden Temple)',city:'Bylakuppe',district:'Mysuru',state:'Karnataka',pin:'571104',lat:12.4302,lng:75.9688,deity:'Buddham',templeType:'Buddham',category:'Historic Temple',timing:'7:00 AM - 8:00 PM',specialEvent:'Losar & Buddha Purnima',bigEvents:'Losar (Tibetan New Year), Buddha Purnima',history:'Serene Buddhist monastery in Karnataka housing towering 40-foot golden statues of Shakyamuni Buddha, Padmasambhava and Amitayus.'},
    {id:'bd5',slug:'tawang-monastery',name:'Tawang Monastery (Galden Namgey Lhatse)',city:'Tawang',district:'Tawang',state:'Arunachal Pradesh',pin:'790104',lat:27.5861,lng:91.8594,deity:'Buddham',templeType:'Buddham',category:'Historic Temple',timing:'7:00 AM - 7:00 PM',specialEvent:'Torgya & Losar Festival',bigEvents:'Torgya Festival, Buddha Purnima, Losar',history:'17th-century Himalayan Buddhist monastery — the largest in India — overlooking the scenic Tawang Valley.'}
  ];
  extra.forEach(x=>{
    if(!DB.temples.some(t=>t.id==x.id||t.slug==x.slug)){
      DB.temples.push({taluk:x.city,address:x.city+', '+x.district+', '+x.state,u:null,p:null,contact:'',priest:'Temple / Vihara Caretaker',mgmt:'Trust',mgmtName:x.name+' Trust',news:'',ticket:'Free Entry / Darshan',addedBy:'All-India Sacred Temples',verified:true,...x});
    }
  });
}

function enrichTempleMeta(){
  if(typeof DB==='undefined'||!DB.temples)return;
  ensureAstroPariharaTemples();
  ensureJainBuddhaTemples();
  DB.temples.forEach(t=>{
    t.deity=inferDeity(t);
    t.templeType=inferTempleType(t);
    t.category=inferCategory(t);
    if(!t.speciality)t.speciality=t.specialEvent||t.category;
    if(!t.architecture){
      const st=(t.state||'Tamil Nadu');
      t.architecture=(st==='Tamil Nadu'||st==='Andhra Pradesh'||st==='Telangana'||st==='Karnataka'||st==='Puducherry')
        ?'Traditional Dravidian temple architecture with sculpted gopuram, pillared mandapams and sanctum sanctorum.'
        :(st==='Kerala')?'Classical Kerala-Dravidian architecture with copper-clad sloped roofs and carved wooden nalambalam.'
        :(st==='Odisha')?'Kalinga temple architecture with towering rekha deula spire and intricate stone carvings.'
        :'Traditional Hindu temple architecture with sanctum garbhagriha, shikhara spire and devotional mandapa.';
    }
    if(!t.sthalaPuranam){
      t.sthalaPuranam=t.history||'Sacred Hindu shrine revered in local tradition for daily Vedic rituals, annual festivals and serene darshan.';
    }
    if(!t.significance){
      t.significance=`Dedicated to ${t.deity} (${t.category}). Known for ${t.bigEvents||t.specialEvent||'daily poojas and auspicious festival celebrations'}.`;
    }
  });
}

// --- 2. FAVOURITES & SHARE ---
function userKey(){return (typeof S!=='undefined'&&S.role&&S.me)?(S.role+'_'+S.me):'guest'}
function getFavs(){DB.favs=DB.favs||{};const k=userKey();DB.favs[k]=DB.favs[k]||[];return DB.favs[k]}
function isFav(id){return getFavs().includes(id)}
window.toggleFav=function(id,ev){
  if(ev)ev.stopPropagation();
  const f=getFavs(),i=f.indexOf(id);
  if(i>=0){f.splice(i,1);toast('Removed from Favourites')}
  else{f.push(id);toast('Saved to Favourites')}
  save();render();
};

window.shareTemple=function(id,mode,ev){
  if(ev)ev.stopPropagation();
  const t=tm(id)||PARIHARA_LIST.find(p=>p.id==id);
  if(!t)return;
  const loc=[t.city,t.district,t.state].filter(Boolean).join(', ');
  const mapUrl=t.lat?`https://www.google.com/maps?q=${t.lat},${t.lng}`:`https://www.google.com/maps/search/${encodeURIComponent(t.name+' '+loc)}`;
  const msg=`🛕 ${t.name}\n📍 ${loc}\n🙏 Deity: ${t.deity||t.presidingDeity||'Hindu Shrine'}\n⏰ Timings: ${t.timing||'-'}\n✨ Special: ${t.specialEvent||t.tradition||'-'}\n🗺 Directions: ${mapUrl}\n\nShared via Astrojit Temple Connect`;
  if(mode==='wa'){
    window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener');
    return;
  }
  if(mode==='native'&&navigator.share){
    navigator.share({title:t.name+' — Astrojit Temple Connect',text:msg}).catch(()=>{});
    return;
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(msg).then(()=>toast('Temple details copied to clipboard')).catch(()=>toast('Copy failed — use WhatsApp share'));
  }else{
    toast('Share via WhatsApp button');
  }
};

// --- 3. PARIHARA STHALAM DIRECTORY DATA ---
const PARIHARA_CATS=[
  ['all','All Parihara Sthalams'],
  ['Navagraha','Navagraha Temples'],
  ['Rahu-Ketu','Rahu & Ketu'],
  ['Sani','Sani (Saturn)'],
  ['Other-Grahas','Guru, Sukran, Budhan, Suriyan, Chandran & Sevvai'],
  ['Marriage','Marriage Traditions'],
  ['Family','Family & Relationships'],
  ['Career','Career & Prosperity'],
  ['Health','Health & Well-Being'],
  ['Dosha','Dosha Traditions']
];

const PARIHARA_LIST=[
  {id:'ps_surya',tid:'tn_tj2',name:'Suryanar Koil (Surya Bhagavan Temple)',city:'Aduthurai',district:'Thanjavur',state:'Tamil Nadu',lat:11.0235,lng:79.4793,
   presidingDeity:'Lord Surya (with Usha & Pratyusha) and all 9 Navagrahas',graha:'Suriyan (Sun)',cats:['Navagraha','Other-Grahas','Health','Career'],
   significance:'Primary Navagraha sthalam dedicated to Lord Surya. Traditionally visited for vitality, clarity, leadership and relief from Surya-related planetary afflictions.',
   worship:'Traditional offering of red lotus/hibiscus flowers, wheat lamps (ghee diya), and Aditya Hridayam chanting on Sundays and Ratha Saptami.',
   timing:'6:00 AM - 12:30 PM, 4:00 PM - 8:00 PM',services:'Official temple archana, Navagraha homam and Sunday special abhishekam via HR&CE temple counter.',contact:'+91 435 247 2349'},
  {id:'ps_chandra',name:'Kailasanathar Temple (Chandran Sthalam)',city:'Thingalur',district:'Thanjavur',state:'Tamil Nadu',lat:10.8926,lng:79.1460,
   presidingDeity:'Lord Kailasanathar, Periyanayaki Amman & Lord Chandran (Moon)',graha:'Chandran (Moon)',cats:['Navagraha','Other-Grahas','Family','Health'],
   significance:'Navagraha sthalam traditionally associated with Lord Chandran (Moon), revered for peace of mind, emotional balance and family harmony.',
   worship:'Devotees traditionally offer white lotus/arali flowers, raw rice, milk abhishekam and ghee lamps on Mondays and Pournami.',
   timing:'7:00 AM - 1:00 PM, 4:00 PM - 9:00 PM',services:'Monday Chandra archana and Pournami special pooja at the temple office.',contact:'+91 4362 262 499'},
  {id:'ps_sevvai',tid:'tn_my1',name:'Vaitheeswaran Koil (Angaraka / Sevvai Sthalam)',city:'Vaitheeswarankoil',district:'Mayiladuthurai',state:'Tamil Nadu',lat:11.1920,lng:79.7113,
   presidingDeity:'Sri Vaidyanathaswamy (Divine Healer), Thaiyalnayaki Amman & Angaraka (Mars)',graha:'Sevvai (Mars)',cats:['Navagraha','Other-Grahas','Health','Marriage','Dosha'],
   significance:'Navagraha sthalam for Sevvai (Mars) and famous healing shrine. Traditionally visited for health recovery and Sevvai/Manglik dosha prayer traditions.',
   worship:'Customary worship includes Siddhamirtham holy tank dip, offering salt, pepper & jaggery (vellam) and Tuesday Angaraka archana.',
   timing:'6:00 AM - 1:00 PM, 4:00 PM - 9:00 PM',services:'Official HR&CE archana, Tuesday Angaraka abhishekam and Thiruchandu urundai prasadam.',contact:'+91 4364 279 423'},
  {id:'ps_budhan',name:'Swetharanyeswarar Temple (Budhan Sthalam)',city:'Thiruvenkadu',district:'Mayiladuthurai',state:'Tamil Nadu',lat:11.1744,lng:79.8104,
   presidingDeity:'Sri Swetharanyeswarar, Brahma Vidyambigai & Lord Budhan (Mercury)',graha:'Budhan (Mercury)',cats:['Navagraha','Other-Grahas','Career'],
   significance:'Navagraha sthalam associated with Lord Budhan (Mercury), traditionally visited by students, scholars and professionals praying for wisdom, speech and career growth.',
   worship:'Devotees traditionally offer green cloth, green gram (pachai payiru), venkanthal flowers and Wednesday Budhan archana.',
   timing:'6:00 AM - 12:30 PM, 4:00 PM - 8:30 PM',services:'Wednesday Budhan archana and Vidya sankalpam at the temple counter.',contact:'+91 4364 256 424'},
  {id:'ps_guru',name:'Apatsahayeswarar Temple (Guru Sthalam)',city:'Alangudi',district:'Tiruvarur',state:'Tamil Nadu',lat:10.8229,lng:79.4083,
   presidingDeity:'Sri Apatsahayeswarar, Elavarkuzhali Amman & Sri Dakshinamurthy (Guru)',graha:'Guru (Jupiter)',cats:['Navagraha','Other-Grahas','Career','Marriage','Family'],
   significance:'Revered Navagraha Guru sthalam where Lord Dakshinamurthy is worshipped for wisdom, auspicious marriage alliances, children’s education and prosperity.',
   worship:'Traditional Thursday worship with yellow flowers, chickpea (kondakadalai) garlands, ghee lamps and 24 pradakshinams.',
   timing:'6:00 AM - 1:00 PM, 4:00 PM - 8:30 PM',services:'Thursday Guru archana and Guru Peyarchi special homam via HR&CE temple office.',contact:'+91 4374 269 407'},
  {id:'ps_sukran',name:'Agniswarar Temple (Sukran Sthalam)',city:'Kanjanur',district:'Thanjavur',state:'Tamil Nadu',lat:11.0457,lng:79.5129,
   presidingDeity:'Sri Agniswarar, Karpagambal & Lord Sukran (Venus)',graha:'Sukran (Venus)',cats:['Navagraha','Other-Grahas','Marriage','Family','Career'],
   significance:'Navagraha sthalam associated with Lord Sukran (Venus), traditionally visited for marital harmony, artistic excellence and material well-being.',
   worship:'Traditional Friday offerings of white lotus, white cloth, mochai (field beans) and ghee lamps.',
   timing:'7:00 AM - 12:30 PM, 4:00 PM - 8:30 PM',services:'Friday Sukran archana and abhishekam through the temple counter.',contact:'+91 435 247 3737'},
  {id:'ps_sani',name:'Sri Dharbaranyeswarar Temple (Sani Sthalam)',city:'Thirunallar',district:'Karaikal',state:'Puducherry',lat:10.9255,lng:79.7916,
   presidingDeity:'Sri Dharbaranyeswarar, Pranambigai & Sri Saneeswara Bhagavan',graha:'Sani (Saturn)',cats:['Navagraha','Sani','Dosha','Career'],
   significance:'Most famous Navagraha sthalam for Lord Saneeswara (Saturn). Traditionally associated with King Nala’s relief from Sade Sati / Sani transit difficulties.',
   worship:'Customary holy bath in Nala Theertham, lighting sesame oil (ellu deepam) lamps and Saturday Saneeswara archana.',
   timing:'5:00 AM - 1:00 PM, 4:00 PM - 9:00 PM',services:'Official temple Saturday archana, ellu deepam and Sani Peyarchi special darshan.',contact:'+91 4368 236 530'},
  {id:'ps_rahu',name:'Naganathaswamy Temple (Rahu Sthalam)',city:'Thirunageswaram',district:'Thanjavur',state:'Tamil Nadu',lat:10.9617,lng:79.4294,
   presidingDeity:'Sri Naganathaswamy, Girigujambigai & Lord Rahu (with Nagavalli & Nagakanni)',graha:'Rahu',cats:['Navagraha','Rahu-Ketu','Dosha','Marriage'],
   significance:'Navagraha sthalam for Lord Rahu where milk poured during Rahu Kalam abhishekam is traditionally revered. Visited for Rahu-Ketu and Kala Sarpa prayer traditions.',
   worship:'Milk abhishekam during Rahu Kalam, offering blue cloth, urad dal and lighting lamps on Sundays and Tuesdays.',
   timing:'6:00 AM - 12:45 PM, 4:00 PM - 8:30 PM',services:'Official HR&CE Rahu Kalam milk abhishekam tickets available at the temple counter.',contact:'+91 435 246 3354'},
  {id:'ps_ketu',name:'Naganathaswamy Temple (Ketu Sthalam)',city:'Keezhaperumpallam',district:'Mayiladuthurai',state:'Tamil Nadu',lat:11.1422,lng:79.8266,
   presidingDeity:'Sri Naganathaswamy, Soundaranayaki & Lord Ketu Bhagavan',graha:'Ketu',cats:['Navagraha','Rahu-Ketu','Dosha'],
   significance:'Navagraha sthalam dedicated to Lord Ketu, traditionally visited for spiritual clarity, overcoming unexpected obstacles and Ketu-related prayer traditions.',
   worship:'Offering horse gram (kollu), multi-coloured cloth, red lily flowers and lighting lamps during Yamagandam / Rahu Kalam.',
   timing:'6:00 AM - 12:30 PM, 3:30 PM - 8:30 PM',services:'Official Ketu archana and abhishekam services at temple office.',contact:'+91 4364 260 280'},
  {id:'ps_kalahasti',name:'Srikalahasteeswara Swamy Temple',city:'Srikalahasti',district:'Tirupati',state:'Andhra Pradesh',lat:13.7498,lng:79.6984,
   presidingDeity:'Sri Kalahasteeswara (Vayu Lingam) & Goddess Gnana Prasunambika',graha:'Rahu & Ketu',cats:['Rahu-Ketu','Dosha','Marriage'],
   significance:'Pancha Bhoota Sthalam (Air/Vayu) famous across India as Dakshina Kailasam and a major centre for Rahu-Ketu Sarpa Dosha prayer traditions.',
   worship:'Traditional Rahu-Ketu pooja performed inside the temple mandapam with silver/panchaloha naga pratimas and Rudrabhishekam.',
   timing:'6:00 AM - 9:00 PM',services:'Official AP Endowments Rahu-Ketu Pooja & Special Darshan tickets at temple counters.',contact:'+91 8578 222 240'},
  {id:'ps_kuchanur',tid:'tn_th1',name:'Kuchanur Saneeswaran Temple',city:'Kuchanur',district:'Theni',state:'Tamil Nadu',lat:9.9036,lng:77.4547,
   presidingDeity:'Swayambhu Sri Saneeswara Bhagavan',graha:'Sani (Saturn)',cats:['Sani','Dosha'],
   significance:'Rare independent temple dedicated exclusively to Swayambhu Lord Saneeswara on the banks of the Surabhi River.',
   worship:'Sesame oil lamps, black/blue cloth offerings, crow feeding tradition and Saturday archana.',
   timing:'6:00 AM - 8:00 PM',services:'Official HR&CE Saturday archana and Aadi Saturday special poojas.',contact:'+91 4554 252 341'},
  {id:'ps_shingnapur',name:'Shree Shaneshwar Devasthan (Shani Shingnapur)',city:'Shingnapur',district:'Ahilyanagar',state:'Maharashtra',lat:19.3879,lng:74.8253,
   presidingDeity:'Swayambhu Lord Shani Dev (Black Stone Platform)',graha:'Sani (Saturn)',cats:['Sani','Dosha'],
   significance:'Iconic open-air shrine of Lord Shani in Maharashtra, traditionally visited on Saturdays and Shani Amavasya for strength, justice and relief from Saturn transit challenges.',
   worship:'Tailabhishekam (sesame oil offering), black til and Hanuman/Shani mantra recitation.',
   timing:'Open 24 Hours (Aarti 5:30 AM & 6:30 PM)',services:'Official Sansthan tailabhishekam and Shani Amavasya seva counters.',contact:'+91 2427 238 118'},
  {id:'ps_thirumanancheri',name:'Sri Udvahanathar (Kalyanasundareswarar) Temple',city:'Thirumanancheri',district:'Mayiladuthurai',state:'Tamil Nadu',lat:11.0669,lng:79.5666,
   presidingDeity:'Sri Udvahanathar & Goddess Kokilambal',graha:'Marriage Prarthana',cats:['Marriage','Family'],
   significance:'Renowned Paadal Petra Sthalam where Lord Shiva and Goddess Parvati are revered in their sacred wedding form. Traditionally visited by devotees praying for timely and harmonious marriage.',
   worship:'Traditional Kalyana Maalai (two floral garlands) archana, where one garland is received as prasadam and returned after marriage.',
   timing:'6:00 AM - 1:00 PM, 3:30 PM - 8:00 PM',services:'Official HR&CE Vivaha Prarthana archana tickets at the temple counter.',contact:'+91 4364 235 002'},
  {id:'ps_garbha',name:'Sri Garbharakshambigai Temple',city:'Thirukkarugavur',district:'Thanjavur',state:'Tamil Nadu',lat:10.8758,lng:79.2869,
   presidingDeity:'Sri Mullaivananathar & Goddess Garbharakshambigai',graha:'Family & Childbirth Prarthana',cats:['Family','Health'],
   significance:'Ancient Chola temple dedicated to Goddess Garbharakshambigai (Protector of the Womb), traditionally visited by couples praying for safe motherhood and family well-being.',
   worship:'Customary offering of pure ghee at the Goddess’s feet, received as blessed prasadam along with traditional stotram chanting.',
   timing:'5:30 AM - 12:30 PM, 4:00 PM - 8:00 PM',services:'Official HR&CE ghee archana and temple prasadam counter.',contact:'+91 4374 273 423'},
  {id:'ps_sripuram',tid:'tn_vl1',name:'Sri Lakshmi Narayani Golden Temple',city:'Sripuram',district:'Vellore',state:'Tamil Nadu',lat:12.8732,lng:79.0888,
   presidingDeity:'Goddess Sri Lakshmi Narayani',graha:'Prosperity & Abundance',cats:['Career','Family'],
   significance:'Luminous gold-covered shrine set inside a star-shaped Sri Chakra path, traditionally visited for prosperity, ethical career growth and spiritual peace.',
   worship:'Walking the Sri Chakra path in quiet contemplation, lighting ghee lamps and offering lotus flowers.',
   timing:'8:00 AM - 8:00 PM',services:'Official Trust darshan, abhishekam and annadhanam services.',contact:'+91 416 220 6500'},
  {id:'ps_kolhapur',tid:'in_mh3',name:'Shri Mahalakshmi (Ambabai) Temple',city:'Kolhapur',district:'Kolhapur',state:'Maharashtra',lat:16.6948,lng:74.2228,
   presidingDeity:'Goddess Mahalakshmi (Ambabai)',graha:'Prosperity & Shakti',cats:['Career','Family'],
   significance:'One of the Maha Shakti Peethas in Maharashtra, traditionally revered for wealth, business prosperity, and family protection.',
   worship:'Kumkum archana, Sri Suktam chanting and Friday/Navaratri darshan.',
   timing:'4:30 AM - 10:00 PM',services:'Official Paschim Maharashtra Devasthan Samiti darshan and seva counter.',contact:'+91 231 254 1779'},
  {id:'ps_dhanvantari',name:'Sri Danvantri Arogya Peedam',city:'Walajapet',district:'Ranipet',state:'Tamil Nadu',lat:12.9225,lng:79.3652,
   presidingDeity:'Lord Sri Dhanvantari (Deity of Health & Ayurveda)',graha:'Health & Healing',cats:['Health'],
   significance:'Dedicated to Lord Dhanvantari, the Vedic deity of health and medicine, traditionally visited for physical and mental well-being prayers.',
   worship:'Herbal garlands, Dhanvantari mantra chanting and special health sankalpa homams.',
   timing:'8:00 AM - 8:00 PM',services:'Daily Dhanvantari archana and wellness homams via Peedam office.',contact:'+91 4172 230 033'},
  {id:'ps_rameswaram',tid:'t3',name:'Arulmigu Ramanathaswamy Temple (Pitru & Dosha Sthalam)',city:'Rameswaram',district:'Ramanathapuram',state:'Tamil Nadu',lat:9.2881,lng:79.3174,
   presidingDeity:'Sri Ramanathaswamy Jyotirlinga & Goddess Parvathavardhini',graha:'Ancestral & Dosha Traditions',cats:['Dosha','Rahu-Ketu','Health'],
   significance:'Char Dham and Jyotirlinga shrine where Lord Rama worshipped Lord Shiva. Traditionally visited across India for Agni Theertham snan, 22 sacred wells bath and ancestral (Pitru) prayer rites.',
   worship:'Holy dip at Agni Theertham and 22 sacred temple theerthams, Spatika Linga morning darshan and Rudrabhishekam.',
   timing:'5:00 AM - 1:00 PM, 3:00 PM - 9:00 PM',services:'Official HR&CE 22-Theertham snan and Spatika Linga darshan tickets.',contact:'+91 4573 221 223'},
  {id:'ps_kukke',name:'Kukke Sri Subrahmanya Temple',city:'Subrahmanya',district:'Dakshina Kannada',state:'Karnataka',lat:12.6649,lng:75.6164,
   presidingDeity:'Lord Subrahmanya (with Vasuki & Adishesha)',graha:'Sarpa / Naga Traditions',cats:['Dosha','Rahu-Ketu','Family'],
   significance:'Famous Western Ghats shrine in Karnataka traditionally visited for Ashlesha Bali and Sarpa Samskara prayer traditions.',
   worship:'Holy bath in Kumaradhara River, Ashlesha Bali seva and Subrahmanya archana.',
   timing:'6:30 AM - 1:30 PM, 3:30 PM - 8:00 PM',services:'Official Karnataka Muzrai temple seva counters and online portal.',contact:'+91 8257 281 224'},
  {id:'ps_trimbak',tid:'in_mh2',name:'Shri Trimbakeshwar Jyotirlinga Temple',city:'Trimbak',district:'Nashik',state:'Maharashtra',lat:19.9322,lng:73.5307,
   presidingDeity:'Lord Trimbakeshwar (Three-Faced Jyotirlinga)',graha:'Jyotirlinga & Dosha Traditions',cats:['Dosha','Rahu-Ketu'],
   significance:'Sacred Jyotirlinga at the source of the Godavari River, traditionally associated with Narayan Nagbali and Pitru/Kala Sarpa prayer customs.',
   worship:'Kushavarta Kund snan, Rudrabhishekam and traditional Vedic sankalpa rituals.',
   timing:'5:30 AM - 9:00 PM',services:'Official Trimbakeshwar Devasthan Trust darshan and pooja information desk.',contact:'+91 2594 233 215'}
];

// --- 4. ENHANCED TEMPLE DISCOVERY VIEW ---
function templeCardHtml(t){
  const cr=crowdBadge(t),rt=ratingBadge(t),fv=isFav(t.id);
  const ic=DEITY_ICON[t.deity]||'🛕',bg=DEITY_GRAD[t.deity]||DEITY_GRAD.Other;
  return`<div class="card p1-card" onclick="openTempleDetail('${t.id}')">
    <div class=p1-banner style="background:${bg}">
      <span class=p1-bicon>${ic}</span>
      <div style="display:flex;gap:4px;align-items:center">
        <span class=p1-bcat>${esc(t.category||'Temple')}</span>
        <button type=button class=p1-ico title="${fv?'Remove favourite':'Save to favourites'}" onclick="toggleFav('${t.id}',event)">${fv?'❤️':'🤍'}</button>
        <button type=button class=p1-ico title="Share temple" onclick="shareTemple('${t.id}','wa',event)">📤</button>
      </div>
    </div>
    <h3 style="font-size:1rem;margin-top:8px">${esc(t.name)}</h3>
    <div style="font-size:.86rem">${esc(t.city)}, ${esc(t.district)}</div>
    <div style="color:var(--mut);font-size:.78rem">${esc(t.state||'Tamil Nadu')} · ${esc(t.templeType||t.deity||'Saivam')}</div>
    <div style="color:var(--acc);font-size:.78rem;margin-top:3px">✨ ${esc(t.speciality||t.specialEvent||'-')}</div>
    <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-top:6px"><span class=tag>${esc(t.mgmt)}</span>${cr}${rt}</div>
  </div>`;
}

function getFilteredTemples(){
  const q=(S.q||'').toLowerCase().trim();
  let L=DB.temples.filter(t=>
    (!S.tt||t.templeType==S.tt)&&
    (!S.st||(t.state||'Tamil Nadu')==S.st)&&
    (!S.dist||t.district==S.dist)&&
    (!S.deity||t.deity==S.deity)&&
    (!S.cat||t.category==S.cat)&&
    (!S.favOnly||isFav(t.id))&&
    (!q||[t.name,t.templeType,t.deity,t.category,t.city,t.district,t.state,t.priest,t.pin,t.speciality,t.specialEvent].join(' ').toLowerCase().includes(q))
  );
  if(S.sort=='az')L=[...L].sort((a,b)=>a.name.localeCompare(b.name));
  else if(S.sort=='rating')L=[...L].sort((a,b)=>((avgRating(b)||{avg:0}).avg)-((avgRating(a)||{avg:0}).avg));
  else if(S.sort=='fav')L=[...L].sort((a,b)=>(isFav(b.id)?1:0)-(isFav(a.id)?1:0));
  return L;
}

window.p1Cards=function(){
  const L=getFilteredTemples(),lim=S.dirLim||18,slice=L.slice(0,lim);
  if(!L.length)return'<div class=box style="text-align:center;padding:24px"><p>No matching temples found.</p><button class="btn s" onclick="S.q=\'\';S.tt=\'\';S.st=\'\';S.dist=\'\';S.deity=\'\';S.cat=\'\';S.favOnly=false;render()">Reset all filters</button></div>';
  return`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin:8px 0">
    <span style="font-size:.84rem;color:var(--mut)">Showing <b>${slice.length}</b> of <b>${L.length}</b> temples</span>
    <div style="display:flex;gap:6px;align-items:center">
      <button type=button class="btn s ${S.favOnly?'p':''}" onclick="S.favOnly=!S.favOnly;S.dirLim=18;render()">❤️ Favourites (${getFavs().length})</button>
      <select style="width:auto;margin:0;padding:4px 8px;font-size:.82rem" onchange="S.sort=this.value;$('#list').innerHTML=p1Cards()">
        <option value="" ${!S.sort?'selected':''}>Sort: Featured</option>
        <option value="az" ${S.sort=='az'?'selected':''}>Name (A–Z)</option>
        <option value="rating" ${S.sort=='rating'?'selected':''}>Top Rated</option>
        <option value="fav" ${S.sort=='fav'?'selected':''}>Favourites First</option>
      </select>
    </div>
  </div>
  <div class=grid>${slice.map(templeCardHtml).join('')}</div>
  ${L.length>lim?`<div style="text-align:center;margin-top:12px"><button class="btn p" onclick="S.dirLim=(S.dirLim||18)+24;$('#list').innerHTML=p1Cards()">Load more temples (${L.length-lim} remaining)</button></div>`:''}`;
};

function featuredStrip(){
  const F=FEATURED_IDS.map(id=>tm(id)).filter(t=>t&&t.id);
  if(!F.length)return'';
  return`<div class=box style="margin-bottom:12px">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px">
      <h3 style="margin:0;font-size:1.05rem">✨ Featured Pilgrimage Destinations</h3>
      <div style="display:flex;gap:6px"><button type=button class="btn s" onclick="go('prathanai')">🙏 Prathanai</button><button type=button class="btn p s" onclick="go('pariharam')">🪔 Pariharam &rarr;</button></div>
    </div>
    <div class=p1-strip>${F.map(t=>`<div class=p1-feat onclick="openTempleDetail('${t.id}')"><div style="font-size:1.2rem">${DEITY_ICON[t.deity]||'🛕'}</div><b style="font-size:.86rem">${esc(t.name)}</b><small style="color:var(--mut)">${esc(t.city)}, ${esc(t.state)}</small><span class=p1-bcat style="align-self:flex-start;margin-top:4px">${esc(t.templeType||t.category)}</span></div>`).join('')}</div>
  </div>`;
}

window.p1DirView=function(){
  const sts=[...new Set(DB.temples.map(t=>t.state||'Tamil Nadu'))].sort();
  const ds=[...new Set(DB.temples.filter(t=>!S.st||(t.state||'Tamil Nadu')==S.st).map(t=>t.district))].sort();
  return featuredStrip()+nearBox()+`
    <div class=box style="margin-bottom:10px">
      <input id=dirSearch placeholder="Search temple, type (Saivam, Vainavam...), deity, state, district, city or pincode..." value="${esc(S.q)}" oninput="S.q=this.value;S.dirLim=18;$('#list').innerHTML=p1Cards()">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-top:6px">
        <div><label style="font-size:.78rem">Temple Type</label><select id=ttSel style="margin:2px 0 0" onchange="S.tt=this.value;S.dirLim=18;$('#list').innerHTML=p1Cards()"><option value="">All Temple Types</option>${TEMPLE_TYPES.map(x=>`<option value="${x}" ${S.tt==x?'selected':''}>${x}</option>`).join('')}</select></div>
        <div><label style="font-size:.78rem">State</label><select style="margin:2px 0 0" onchange="S.st=this.value;S.dist='';S.dirLim=18;render()"><option value="">All states (${sts.length})</option>${sts.map(s=>`<option ${s==S.st?'selected':''}>${esc(s)}</option>`).join('')}</select></div>
        <div><label style="font-size:.78rem">District</label><select style="margin:2px 0 0" onchange="S.dist=this.value;S.dirLim=18;$('#list').innerHTML=p1Cards()"><option value="">All districts</option>${ds.map(d=>`<option ${d==S.dist?'selected':''}>${esc(d)}</option>`).join('')}</select></div>
        <div><label style="font-size:.78rem">Category</label><select style="margin:2px 0 0" onchange="S.cat=this.value;S.dirLim=18;$('#list').innerHTML=p1Cards()"><option value="">All categories</option>${CAT_LIST.map(c=>`<option ${c==S.cat?'selected':''}>${esc(c)}</option>`).join('')}</select></div>
      </div>
      <div class=p1-pills style="margin-top:8px">
        <button type=button class="btn s ${!S.deity?'p':''}" onclick="S.deity='';S.dirLim=18;render()">All Deities</button>
        ${DEITY_LIST.map(d=>`<button type=button class="btn s ${S.deity==d?'p':''}" onclick="S.deity='${d}';S.dirLim=18;render()">${DEITY_ICON[d]} ${d}</button>`).join('')}
      </div>
    </div>
    <div id=list>${p1Cards()}</div>`;
};

// --- 5B. ASTROJIT DEEP-LINK ROUTER & CONTEXTUAL PARIHARAM CARD ---
function findTempleForDeepLink(qSlug,qName,qPariharam,qNakshatra,qDosha){
  if(qSlug){
    const s=qSlug.toLowerCase().trim();
    const bySlug=DB.temples.find(t=>t.slug==s||t.id==s);
    if(bySlug)return bySlug;
  }
  if(qPariharam&&ASTRO_PLANET_REMEDIES[qPariharam]){
    const sl=ASTRO_PLANET_REMEDIES[qPariharam].slug;
    const byP=DB.temples.find(t=>t.slug==sl);
    if(byP)return byP;
  }
  if(qDosha&&DOSHA_REMEDIES[qDosha]){
    const sl=DOSHA_REMEDIES[qDosha].slug;
    const byD=DB.temples.find(t=>t.slug==sl);
    if(byD)return byD;
  }
  if(qNakshatra){
    const nk=qNakshatra.toLowerCase().trim();
    const byN=DB.temples.find(t=>t.nakshatraKey==nk||t.slug=='nakshatra-'+nk||(Number.isInteger(+nk)&&t.id=='nk_'+(+nk+1)));
    if(byN)return byN;
  }
  if(qName){
    const qn=qName.toLowerCase().replace(/[^a-z0-9 ]/g,' ').trim();
    const exact=DB.temples.find(t=>t.name.toLowerCase().includes(qn)||qn.includes(t.name.toLowerCase().slice(0,16)));
    if(exact)return exact;
    const tok=qn.split(/\s+/).filter(w=>w.length>3)[0];
    if(tok){const fz=DB.temples.find(t=>t.name.toLowerCase().includes(tok)||(t.city||'').toLowerCase().includes(tok));if(fz)return fz}
  }
  return null;
}

function handleDeepLink(){
  try{
    const p=new URLSearchParams(window.location.search);
    const qSlug=p.get('temple')||p.get('slug')||'';
    const qName=p.get('templeName')||p.get('name')||'';
    const qPar=(p.get('pariharam')||p.get('planet')||'').toLowerCase();
    const qDosha=(p.get('dosha')||'').toLowerCase();
    const qNak=(p.get('nakshatra')||'').toLowerCase();
    const qLang=(p.get('lang')||'').toLowerCase();
    const qTheme=(p.get('theme')||'').toLowerCase();
    const from=p.get('from')||'';
    if(qLang&&['en','ta','te','kn','hi','bn'].includes(qLang)){DB.settings.lang=qLang;S.slLang=qLang}
    if(qTheme=='light'||qTheme=='dark'){DB.settings.mode=qTheme;DB.settings.userSetMode=true;applyTheme()}
    if(qSlug||qName||qPar||qDosha||qNak){
      S.splash=false; // Skip intro splash immediately on direct deep-link!
      const t=findTempleForDeepLink(qSlug,qName,qPar,qNak,qDosha);
      if(t){
        S.tid=t.id;
        S.view='tdetail';
        S.ctx={pariharam:qPar,dosha:qDosha,nakshatra:qNak,from};
      }else if(qPar||qDosha){
        S.view='parihara';
        S.ctx={pariharam:qPar,dosha:qDosha,nakshatra:qNak,from};
      }
    }
  }catch(e){}
}

window.copyDirectLink=function(t){
  const url=`${location.origin}${location.pathname}?temple=${encodeURIComponent(t.slug||t.id)}${t.pariharaKey?'&pariharam='+t.pariharaKey:''}${t.nakshatraKey?'&nakshatra='+t.nakshatraKey:''}&from=astrojit`;
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(url).then(()=>toast('Direct Astrojit temple link copied!')).catch(()=>toast(url,5000));
  }else{toast(url,5000)}
};

function astroPariharamCard(t){
  const ctx=S.ctx||{};
  const pKey=ctx.pariharam||t.pariharaKey||'';
  const dKey=ctx.dosha||'';
  const rem=ASTRO_PLANET_REMEDIES[pKey]||null;
  const dosha=DOSHA_REMEDIES[dKey]||null;
  const isNak=Boolean(t.nakshatraKey||ctx.nakshatra);
  const psMatch=PARIHARA_LIST.find(p=>p.tid==t.id||p.name.toLowerCase().includes((t.city||'zzz').toLowerCase()));
  if(!rem&&!dosha&&!isNak&&!psMatch)return'';
  const heading=dosha?dosha.title:rem?`${rem.en} (${rem.ta})`:isNak?`Janma Nakshatra Pariharam — ${t.nakshatraEn||ctx.nakshatra} (${t.nakshatraTa||''})`:`${psMatch.graha} Parihara Sthalam`;
  const pujas=dosha?dosha.pujas:rem?rem.pujas:isNak?[`${t.nakshatraEn||'Janma Nakshatra'} Star Archana`,'Sankalpam & Abhishekam','Ghee Lamp (Ney Deepam) & Pradakshinam']:['Special Archana at Temple Counter','Abhishekam & Lamp Lighting'];
  const day=dosha?dosha.day:rem?rem.day:isNak?`Monthly ${t.nakshatraEn||ctx.nakshatra} Star Day & Birthdays`:'Auspicious Days / Festival Days';
  const danam=dosha?dosha.danam:rem?rem.danam:isNak?'Annadhanam, Floral Garlands, Ghee Lamp':(psMatch?psMatch.worship:'Traditional Temple Offerings');
  const sloka=dosha?dosha.sloka:rem?rem.sloka:'Maha Mrityunjaya / Gayatri Mantra';
  const slokaId=(dosha&&dosha.slokaId)||(rem&&rem.slokaId)||'sl7';
  return`<div class=box style="margin:10px 0;border:1.5px solid var(--acc);background:linear-gradient(135deg,rgba(245,158,11,.13),rgba(11,21,52,.45))">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
      <span class=tag>✨ ${ctx.from=='astrojit'?'Recommended from Astrojit.co.in':'Astrojit Pariharam & Pooja Guide'}</span>
      ${ctx.from=='astrojit'?'<a class=lk href="https://astrojit.co.in" target=_blank rel=noopener>&larr; Return to Astrojit Horoscope</a>':''}
    </div>
    <h3 style="margin:8px 0 4px;font-size:1.15rem">🪐 ${esc(heading)}</h3>
    ${psMatch?`<p style="font-size:.88rem;line-height:1.55;margin:4px 0 8px">${esc(psMatch.significance)}</p>`:''}
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:8px">
      <div class=rev-item style="margin:0"><b>🪔 Traditional Pujas &amp; Homams</b><ul style="margin:6px 0 0;padding-left:18px;font-size:.86rem;line-height:1.6">${pujas.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class=rev-item style="margin:0"><b>📅 Auspicious Day &amp; Offerings (Danam)</b><div style="font-size:.86rem;margin-top:6px;line-height:1.6"><b>Best Day:</b> ${esc(day)}<br><b>Customary Danam:</b> ${esc(danam)}</div></div>
      <div class=rev-item style="margin:0"><b>📿 Recommended Sloka / Mantra</b><div style="font-size:.86rem;margin-top:6px">${esc(sloka)}</div><button type=button class="btn p s" style="margin-top:8px" onclick="S.view='sloka';render();setTimeout(()=>playSloka('${slokaId}'),120)">▶ Play Sloka Audio</button></div>
    </div>
    <div style="font-size:.76rem;color:var(--mut);margin-top:8px">🙏 Traditional religious guidance shared for devotional awareness without promising guaranteed outcomes. Perform sevas through official temple counters.</div>
  </div>`;
}

// --- 5. FULL TEMPLE DETAIL PAGE ---
window.openTempleDetail=function(id){
  S.tid=id;S.showMap=false;S.ctx=null;S.view='tdetail';S.modal=null;render();
  window.scrollTo({top:0,behavior:'smooth'});
};

window.p1TempleDetailView=function(){
  const t=tm(S.tid);
  if(!t||!t.id)return`<button class="btn s" onclick="go('dir')">&larr; Back to Explore Temples</button><p>Temple not found.</p>`;
  const fv=isFav(t.id),ic=DEITY_ICON[t.deity]||'🛕',bg=DEITY_GRAD[t.deity]||DEITY_GRAD.Other;
  const E=DB.events.filter(e=>e.tid==t.id);
  const mapDir=t.lat?`https://www.google.com/maps/dir/?api=1&destination=${t.lat},${t.lng}`:`https://www.google.com/maps/search/${encodeURIComponent(t.name+' '+t.city)}`;
  const mapEmb=t.lat?`https://maps.google.com/maps?q=${t.lat},${t.lng}&z=15&output=embed`:`https://maps.google.com/maps?q=${encodeURIComponent(t.name+' '+t.city+' '+(t.state||''))}&z=14&output=embed`;
  const pariharaMatch=PARIHARA_LIST.find(p=>p.tid==t.id);
  return`
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
      <button class="btn s" onclick="go('${S.role=='c'?'ct':'dir'}')">&larr; Back to Explore Temples</button>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="btn s ${fv?'p':''}" onclick="toggleFav('${t.id}')">${fv?'❤️ Saved':'🤍 Save Favourite'}</button>
        <button class="btn s" onclick="copyDirectLink(tm('${t.id}'))">🔗 Copy Link</button>
        <button class="btn s" onclick="shareTemple('${t.id}','wa')">WhatsApp Share</button>
        <a class="btn p s" style="text-decoration:none" target=_blank rel=noopener href="${mapDir}">📍 Directions</a>
      </div>
    </div>
    <div class=p1-hero style="background:${bg}">
      <div style="font-size:2.4rem">${ic}</div>
      <div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px">
          <span class=tag>${esc(t.deity||'Hindu')}</span>
          ${t.category&&t.category!==t.deity?`<span class=p1-bcat>${esc(t.category)}</span>`:''}
          ${t.verified?'<span class="cr cr-Low">✓ Verified</span>':''}
        </div>
        <h2 style="margin:2px 0;font-size:1.35rem">${esc(t.name)}</h2>
        <div style="font-size:.9rem;color:#dce6f7">${esc(t.city)}, ${esc(t.district)}, ${esc(t.state||'Tamil Nadu')}${t.pin?' - '+esc(t.pin):''}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;align-items:center">${crowdBadge(t)}${ratingBadge(t)}</div>
      </div>
    </div>
    ${astroPariharamCard(t)}
    ${crowdPanel(t)}
    <div class=p1-dgrid>
      <div class=box>
        <h3 style="margin-top:0">📜 History &amp; Sthala Puranam</h3>
        <p style="line-height:1.65">${esc(t.sthalaPuranam||t.history||'Not added yet.')}</p>
        <h3>✨ Spiritual Significance</h3>
        <p style="line-height:1.65">${esc(t.significance||'-')}</p>
        <h3>🏛 Architecture &amp; Highlights</h3>
        <p style="line-height:1.65">${esc(t.architecture||'-')}</p>
      </div>
      <div class=box>
        <h3 style="margin-top:0">🛕 Temple Information</h3>
        <table>
          <tr><th>Presiding Deity</th><td>${esc(t.deity||'-')}</td></tr>
          <tr><th>Priest</th><td>${esc(t.priest||'-')}</td></tr>
          <tr><th>Managed By</th><td>${esc(t.mgmt)}${t.mgmtName?' ('+esc(t.mgmtName)+')':''}</td></tr>
          <tr><th>Contact</th><td>${esc(t.contact||'Available at temple office')}</td></tr>
          <tr><th>Address</th><td>${esc(t.address||[t.city,t.district,t.state].filter(Boolean).join(', '))}</td></tr>
          <tr><th>Special Event</th><td>${esc(t.specialEvent||'-')}</td></tr>
          <tr><th>Major Festivals</th><td>${esc(t.bigEvents||'-')}</td></tr>
          <tr><th>Tickets / Darshan</th><td>${esc(t.ticket||'Free & Special Darshan available')}</td></tr>
        </table>
      </div>
    </div>
    <div class=box style="margin:10px 0">${timShow(t)}</div>
    <div class=box style="margin:10px 0">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <h3 style="margin:0">🗺 Location &amp; Map Directions</h3>
        <div style="display:flex;gap:6px">
          <button class="btn s" onclick="S.showMap=!S.showMap;render()">${S.showMap?'Hide Map Preview':'Show Interactive Map'}</button>
          <a class="btn p s" style="text-decoration:none" target=_blank rel=noopener href="${mapDir}">Open in Google Maps ↗</a>
        </div>
      </div>
      ${S.showMap?`<div style="margin-top:10px;border-radius:10px;overflow:hidden;border:1px solid var(--line)"><iframe src="${mapEmb}" style="width:100%;height:260px;border:0" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>`:`<p style="font-size:.84rem;color:var(--mut);margin:6px 0 0">${esc(t.address||t.city+', '+t.district+', '+t.state)} ${t.lat?`(${t.lat}, ${t.lng})`:''}</p>`}
    </div>
    ${E.length?`<div class=box style="margin:10px 0"><h3 style="margin-top:0">🎉 Scheduled Events at This Temple</h3>${E.map(e=>`<div style="padding:6px 0;border-bottom:1px solid var(--line)"><b>${esc(e.title)}</b> — ${esc(e.date)} ${esc(e.time)} <small style="color:var(--mut)">(${esc(e.ticket)})</small></div>`).join('')}</div>`:''}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">
      <button class="btn p s" onclick="go('news')">📰 Temple News &amp; History</button>
      <button class="btn s" onclick="go('sloka')">🎵 Devotional Slokas</button>
      <button class="btn s" onclick="go('cap')">📸 Temple Captures</button>
      <button class="btn s" onclick="p5OpenReportModal('${t.id}')">⚠️ Report Incorrect Info</button>
      <a class="btn s" style="text-decoration:none" target=_blank rel=noopener href="https://www.youtube.com/results?search_query=${encodeURIComponent(t.name+' '+t.city)}">▶ YouTube Videos ↗</a>
    </div>
    ${reviewsPanel(t)}`;
};

// --- 6. PARIHARA STHALAM DIRECTORY VIEW ---
window.openParihara=function(id){S.psId=id;S.view='parihara';render();window.scrollTo({top:0,behavior:'smooth'})};

window.p1PariharaView=function(){
  if(S.psId){
    const p=PARIHARA_LIST.find(x=>x.id==S.psId);
    if(p){
      const fv=isFav(p.tid||p.id);
      const mapDir=`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
      return`
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <button class="btn s" onclick="S.psId=null;render()">&larr; Back to Parihara Sthalam Directory</button>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="btn s ${fv?'p':''}" onclick="toggleFav('${p.tid||p.id}')">${fv?'❤️ Saved':'🤍 Save'}</button>
            <button class="btn s" onclick="shareTemple('${p.tid||p.id}','wa')">WhatsApp Share</button>
            <a class="btn p s" style="text-decoration:none" target=_blank rel=noopener href="${mapDir}">📍 Directions</a>
          </div>
        </div>
        <div class=p1-hero style="background:linear-gradient(135deg,#1c1c4d,#0b254a)">
          <div style="font-size:2.4rem">🪐</div>
          <div>
            <span class=tag>${esc(p.graha)}</span>
            <h2 style="margin:4px 0">${esc(p.name)}</h2>
            <div style="font-size:.9rem;color:#dce6f7">${esc(p.city)}, ${esc(p.district)}, ${esc(p.state)}</div>
          </div>
        </div>
        <div class=p1-disc>🙏 <b>Traditional Information Note:</b> Temple associations and parihara practices are shared as traditional Hindu religious customs for devotional awareness and do not promise guaranteed outcomes.</div>
        <div class=box style="margin:10px 0">
          <h3 style="margin-top:0">🛕 Presiding Deity</h3><p>${esc(p.presidingDeity)}</p>
          <h3>✨ Traditional Spiritual Significance</h3><p style="line-height:1.65">${esc(p.significance)}</p>
          <h3>🪔 Customary Worship Information</h3><p style="line-height:1.65">${esc(p.worship)}</p>
          <h3>⏰ Temple Timings &amp; Official Services</h3>
          <p><b>Timings:</b> ${esc(p.timing)}<br><b>Official Services:</b> ${esc(p.services)}<br><b>Contact:</b> ${esc(p.contact)}</p>
          ${p.tid?`<button class="btn p s" onclick="openTempleDetail('${p.tid}')">View Full Temple Profile &amp; Crowd Status &rarr;</button>`:''}
        </div>`;
    }
  }
  const cat=S.psCat||'all',q=(S.psQ||'').toLowerCase().trim();
  const L=PARIHARA_LIST.filter(p=>(cat=='all'||p.cats.includes(cat))&&(!q||[p.name,p.city,p.district,p.state,p.presidingDeity,p.graha,p.significance,p.worship].join(' ').toLowerCase().includes(q)));
  return`
    <h2>🪐 Parihara Sthalam Directory</h2>
    <p style="font-size:.86rem;color:var(--mut)">Explore sacred Navagraha temples and traditional parihara prayer destinations across India.</p>
    <div class=p1-disc>🙏 <b>Devotional Information Disclaimer:</b> All graha, dosha, marriage, health, family, and prosperity associations listed below reflect traditional Hindu religious beliefs and temple heritage. They are provided for spiritual guidance and cultural awareness without promising guaranteed outcomes.</div>
    <input placeholder="Search Parihara temple, graha (Sani, Rahu, Guru...), city or tradition..." value="${esc(S.psQ||'')}" oninput="S.psQ=this.value;$('#psList').innerHTML=p1PariharaCards()">
    <div class=p1-pills>${PARIHARA_CATS.map(c=>`<button type=button class="btn s ${cat==c[0]?'p':''}" onclick="S.psCat='${c[0]}';render()">${c[1]}</button>`).join('')}</div>
    <div id=psList style="margin-top:10px">${p1PariharaCards()}</div>`;
};

window.p1PariharaCards=function(){
  const cat=S.psCat||'all',q=(S.psQ||'').toLowerCase().trim();
  const L=PARIHARA_LIST.filter(p=>(cat=='all'||p.cats.includes(cat))&&(!q||[p.name,p.city,p.district,p.state,p.presidingDeity,p.graha,p.significance,p.worship].join(' ').toLowerCase().includes(q)));
  if(!L.length)return'<p>No matching Parihara Sthalams found.</p>';
  return`<p style="font-size:.82rem;color:var(--mut);margin:4px 0 8px">Showing ${L.length} traditional Parihara Sthalam${L.length==1?'':'s'}</p>
  <div class=grid>${L.map(p=>`<div class="card p1-card" onclick="openParihara('${p.id}')">
    <div class=p1-banner style="background:linear-gradient(135deg,#1c1c4d,#0b254a)">
      <span class=p1-bicon>🪐</span>
      <span class=tag>${esc(p.graha)}</span>
    </div>
    <h3 style="font-size:.98rem;margin-top:8px">${esc(p.name)}</h3>
    <div style="font-size:.84rem">${esc(p.city)}, ${esc(p.district)}, ${esc(p.state)}</div>
    <div style="font-size:.8rem;color:var(--mut);margin-top:3px"><b>Deity:</b> ${esc(p.presidingDeity)}</div>
    <p style="font-size:.8rem;color:var(--tx);margin:6px 0;line-height:1.45">${esc(p.significance.slice(0,130))}...</p>
    <div style="font-size:.76rem;color:var(--acc)">⏰ ${esc(p.timing)}</div>
  </div>`).join('')}</div>`;
};

// --- 7. MISSING TEMPLE SUBMISSION -> ADMIN APPROVAL QUEUE ---
window.p1SubmitTemple=function(){
  const o={};
  for(const k of['name','city','taluk','district','state','pin','address','priest','contact','lat','lng','mgmtName','bigEvents','specialEvent','history','timing','mgmt'])o[k]=v('n_'+k).trim();
  const deityEl=document.getElementById('n_deity'),catEl=document.getElementById('n_cat');
  o.deity=deityEl?deityEl.value:'';o.category=catEl?catEl.value:'Historic Temple';
  if(!o.name||!o.city||!o.district)return toast('Temple name, town and district are required');
  const dp=dupTemple(o);if(dp)return toast(dupMsg(dp),6000);
  if(S.role=='c'){
    const u=v('n_u').trim(),p=v('n_p');
    if(u){if(!p)return toast('Enter a password for the temple login');if(DB.temples.some(t=>t.u===u))return toast('Username already taken');o.u=u;o.p=p}
    DB.temples.push({id:'t'+Date.now(),u:null,p:null,state:o.state||DB.settings.region,history:'',news:'',ticket:'',verified:true,verifiedAt:new Date().toISOString().slice(0,10),addedBy:'Company Admin',...o});
    enrichTempleMeta();save();S.q='';go('ct');toast('Temple added and verified');
    return;
  }
  DB.pendingTemples=DB.pendingTemples||[];
  DB.pendingTemples.push({id:'pt'+Date.now(),state:o.state||DB.settings.region,submittedBy:cur().name||cur().u||'Devotee',submittedAt:new Date().toISOString().slice(0,10),status:'Pending',...o});
  save();render();toast('Temple submitted for Admin approval — thank you!');
};

window.p1ApprovePending=function(pid){
  DB.pendingTemples=DB.pendingTemples||[];
  const idx=DB.pendingTemples.findIndex(x=>x.id==pid);if(idx<0)return;
  const p=DB.pendingTemples[idx];
  const dp=dupTemple(p);
  if(dp)return toast('Duplicate exists: '+dp.name+', '+dp.city,5000);
  DB.temples.push({...p,id:'t'+Date.now(),u:null,p:null,news:'',ticket:'Free & Special Darshan available',verified:true,verifiedAt:new Date().toISOString().slice(0,10),addedBy:p.submittedBy});
  DB.pendingTemples.splice(idx,1);
  enrichTempleMeta();save();render();toast('Temple approved and published live!');
};

window.p1RejectPending=function(pid){
  DB.pendingTemples=(DB.pendingTemples||[]).filter(x=>x.id!=pid);
  save();render();toast('Submission rejected');
};

window.p1PendingQueueHtml=function(){
  const P=DB.pendingTemples||[];
  if(!P.length)return'';
  if(S.role=='c'){
    return`<div class=box style="margin-bottom:12px;border-left:4px solid var(--acc)">
      <h3 style="margin-top:0;font-size:1.05rem">🕒 Pending Temple Submissions (${P.length})</h3>
      ${P.map(p=>`<div class=rev-item>
        <b>${esc(p.name)}</b> — ${esc(p.city)}, ${esc(p.district)}, ${esc(p.state)} <span class=tag>${esc(p.deity||'Hindu')}</span>
        <div style="font-size:.82rem;color:var(--mut);margin:4px 0">Submitted by ${esc(p.submittedBy)} on ${esc(p.submittedAt)} · Timing: ${esc(p.timing||'-')}</div>
        <button class="btn p s" onclick="p1ApprovePending('${p.id}')">✓ Approve &amp; Publish</button>
        <button class="btn s" onclick="p1RejectPending('${p.id}')">✕ Reject</button>
      </div>`).join('')}
    </div>`;
  }
  const mine=P.filter(p=>p.submittedBy==(cur().name||cur().u));
  if(!mine.length)return'';
  return`<div class=box style="margin-top:12px"><h3 style="margin-top:0;font-size:1rem">My Pending Submissions (${mine.length})</h3>${mine.map(p=>`<div class=rev-item><b>${esc(p.name)}</b> (${esc(p.city)}, ${esc(p.state)}) — <span class="cr cr-Moderate">Pending Admin Approval</span></div>`).join('')}</div>`;
};

// Expose init & data
window.P1={enrichTempleMeta,handleDeepLink,DEITY_LIST,CAT_LIST,PARIHARA_LIST,ASTRO_PLANET_REMEDIES,NAKSHATRA_DATA};
})();
