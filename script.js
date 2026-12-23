/* ============================================================
   ANIMORA — Complete Script (All-in-One, No Duplicates)
   ============================================================ */

/* ---------- Themes ---------- */
const allThemes = [
  { id: 'itachi', name: 'ITACHI', emoji: '🔴', color: '#ff263f' },
  { id: 'gojo', name: 'GOJO', emoji: '🔵', color: '#42aaff' },
  { id: 'zoro', name: 'ZORO', emoji: '🟢', color: '#32d477' },
  { id: 'madara', name: 'MADARA', emoji: '🟣', color: '#d044ff' },
  { id: 'zenitsu', name: 'ZENITSU', emoji: '🟡', color: '#ffb300' },
  { id: 'nezuko', name: 'NEZUKO', emoji: '🌸', color: '#ff5c8a' },
  { id: 'luffy', name: 'LUFFY', emoji: '🏴‍☠️', color: '#ff6b35' },
  { id: 'levi', name: 'LEVI', emoji: '⚔️', color: '#c0c0c0' },
  { id: 'sukuna', name: 'SUKUNA', emoji: '👹', color: '#ff0055' },
  { id: 'gojo-light', name: 'GOJO LIGHT', emoji: '☀️', color: '#0088ff' },
  { id: 'naruto', name: 'NARUTO', emoji: '🍥', color: '#ff8800' }
];

/* ---------- IMDb Ratings ---------- */
const imdbRatings = {
  'Naruto': 8.3, 'Attack on Titan': 9.1, 'One Piece': 8.7, 'Jujutsu Kaisen': 8.5,
  'Death Note': 8.9, 'Demon Slayer': 8.5, 'Solo Leveling': 8.2, 'Tokyo Ghoul': 7.7,
  'Hunter x Hunter': 9.0, 'Fullmetal Alchemist': 9.1, 'Vinland Saga': 8.8,
  'Mob Psycho 100': 8.5, 'Code Geass': 8.7, 'Steins;Gate': 8.8, 'Haikyuu': 8.7,
  'Black Clover': 8.1, 'Chainsaw Man': 8.5, 'Spy x Family': 8.3, 'Bleach': 8.2,
  'My Hero Academia': 7.9, 'Blue Lock': 8.0, 'Oshi no Ko': 8.6, 'Frieren': 9.3,
  'Dandadan': 8.5, 'One Punch Man': 8.7, 'Dragon Ball Z': 8.8, 'Fairy Tail': 7.9,
  'Akame ga Kill': 7.7, 'Parasyte': 8.3, 'Erased': 8.5, 'Your Lie in April': 8.6,
  'Noragami': 8.0, 'Assassination Classroom': 8.1, 'Re:Zero': 8.2, 'Dr. Stone': 8.3
};

function getImdbRating(name) { return imdbRatings[name] || null; }

function openAppearance(){
  const currentSkin = document.body.dataset.skin || 'itachi';
  const currentMode = document.body.dataset.mode || 'dark';

  openDialog('🎨 شخصی‌سازی ANIMORA', `
    <div class="theme-section-title">انتخاب تم اختصاصی</div>
    <div class="theme-grid-2">
      ${allThemes.map(t =>
        '<button class="theme-card-btn ' + (currentSkin === t.id ? 'active' : '') + '" onclick="setSkin(\'' + t.id + '\');openAppearance();">'
        + '<span>' + t.name + '</span>'
        + '<span class="theme-dot" style="background:' + t.color + '"></span>'
        + '</button>'
      ).join('')}
    </div>

    <div class="theme-section-title">حالت نمایش</div>
    <div class="mode-grid-2">
      <button class="mode-card-btn ${currentMode === 'dark' ? 'active' : ''}" onclick="setMode('dark');openAppearance();">
        🌙 تاریک
      </button>
      <button class="mode-card-btn ${currentMode === 'light' ? 'active' : ''}" onclick="setMode('light');openAppearance();">
        ☀️ روشن
      </button>
    </div>

    <div class="theme-hint">تغییرات خودکار ذخیره می‌شوند.</div>
  `);
}
function setSkin(skin){
  document.body.dataset.skin = skin;
  localStorage.setItem('animora-skin', skin);
  localStorage.setItem('animora-skin-changed', '1');
  const c = parseInt(localStorage.getItem('animora-skin-count') || '0') + 1;
  localStorage.setItem('animora-skin-count', c);
  toast('تم جدید فعال شد!');
  checkAchievements();
}
function setMode(mode){
  document.body.dataset.mode = mode;
  localStorage.setItem('animora-mode', mode);
  toast('حالت نمایش تغییر کرد!');
}
function loadAppearance(){
  document.body.dataset.skin = localStorage.getItem('animora-skin') || 'itachi';
  document.body.dataset.mode = localStorage.getItem('animora-mode') || 'dark';
}
loadAppearance();

function toggleNav(){ document.getElementById('navLinks').classList.toggle('open'); }

function toast(s){
  const t = document.getElementById('toast');
  t.textContent = s; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2300);
}

function openDialog(title, body){
  document.getElementById('dialog').innerHTML =
    `<h3>${title}</h3><p>${body}</p><button class="primary" onclick="closeModal()">باشه</button>`;
  document.getElementById('modal').classList.add('show');
}
function closeModal(){ document.getElementById('modal').classList.remove('show'); }
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

/* ---------- My List ---------- */
const key = 'animora-list-v1';
let items = JSON.parse(localStorage.getItem(key) || '[]');
function renderList(){
  const el = document.getElementById('list');
  if(!el) return;
  if(!items.length){ el.innerHTML = '<div class="meta">هنوز چیزی اضافه نکردی!</div>'; return; }
  el.innerHTML = items.map((x,i) =>
    `<div class="listrow"><span>🎬 ${x}</span><span><span class="tag">در لیست من</span> <button class="pill" onclick="removeAnime(${i})">حذف</button></span></div>`
  ).join('');
}
function addAnime(n){
  if(items.includes(n)){ toast('این انیمه از قبل توی لیستته.'); return; }
  items.push(n); save(); toast(n + ' به لیستت اضافه شد.');
  checkAchievements();
}
function removeAnime(i){ items.splice(i,1); save(); toast('از لیست حذف شد.'); }
function save(){ localStorage.setItem(key, JSON.stringify(items)); renderList(); updateHomeStats(); }

function randomPick(){
  const a = ['Fullmetal Alchemist','Death Note','Hunter x Hunter','Mob Psycho 100','Vinland Saga','Frieren','Steins;Gate','Code Geass'];
  const n = a[Math.floor(Math.random()*a.length)];
  openDialog('پیشنهاد انیمورا ✨', `پیشنهاد امروزت: <b>${n}</b>`);
}
function showStats(){
  openDialog('آمار تماشای من 📊', `تعداد انیمه‌های ذخیره‌شده: <b>${items.length}</b>`);
}

const quizQuestions = {
  easy: [
    {question:"اسم برادر ایتاچی چیست؟",options:["ساسکه","ناروتو","شیکامارو","میناتو"],answer:0},
    {question:"اسم کشتی لوفی چیست؟",options:["ویکتوریا","سانی","مری","رد فورس"],answer:1},
    {question:"قهرمان اصلی Death Note کیست؟",options:["ال","لایت یاگامی","ریوک","نیر"],answer:1},
    {question:"استاد ناروتو در تیم ۷ کیست؟",options:["ایروکا","کاکاشی","جیرایا","آساما"],answer:1},
    {question:"اسم انیمه تانجیرو چیست؟",options:["ناروتو","شیطان‌کش","بلیچ","توکیو غول"],answer:1},
    {question:"قدرت اصلی زورو چیست؟",options:["شمشیرزنی","جادو","آتش","سرعت"],answer:0},
    {question:"اسم برادر نزوکو چیست؟",options:["زنیتسو","گیو","تانجیرو","اینوسکه"],answer:2},
    {question:"قهرمان Solo Leveling کیست؟",options:["سونگ جین وو","گو گان هی","چا هه این","یو جین هو"],answer:0},
    {question:"قدرت چشمی معروف خاندان اوچیها چیست؟",options:["بیاکوگان","شارینگان","رنِگان","جگان"],answer:1},
    {question:"قوی‌ترین قهرمان One Punch Man چه کسی است؟",options:["جینوس","گارou","سایتاما","کینگ"],answer:2},
    {question:"اسم پدر گون در Hunter x Hunter چیست؟",options:["جین","کیلوا","هیسوکا","لئوریو"],answer:0},
    {question:"لوفی چه کلاهی دارد؟",options:["کلاه کاسکت","کلاه حصیری","کلاه شاپو","کلاه پوستی"],answer:1},
    {question:"اسم شیطان اصلی Demon Slayer چیست؟",options:["موزان","آکازا","دوم","گیو"],answer:0},
    {question:"قهرمان One Piece کیست؟",options:["Naruto","One Piece","Attack on Titan","Death Note"],answer:1},
    {question:"نام دهکده ناروتو چیست؟",options:["کونوها","سونا","کیری","ایوا"],answer:0},
    {question:"کدام شخصیت از همه قوی‌تر است؟",options:["ناروتو","گوژو","سایتاما","ایتاچی"],answer:2},
    {question:"اسم شمشیرزن سه‌شمشیره کیست؟",options:["زورو","لوفی","سانجی","چوپر"],answer:0},
    {question:"اسم معلم اصلی ناروتو کیست؟",options:["اوروچیمارو","جیرایا","کاکاشی","ایروکا"],answer:1},
    {question:"اسم انیمه‌ای که شخصیت اصلی‌اش ایچیگو کوروساکی است؟",options:["Bleach","Naruto","One Piece","Fairy Tail"],answer:0},
    {question:"اسم خواهر تانجیرو چیست؟",options:["نزوکو","میتسوری","شینوبو","کanao"],answer:0},
    {question:"کدام انیمه درباره دزدان دریایی است؟",options:["Naruto","One Piece","Bleach","Fairy Tail"],answer:1},
    {question:"قدرت اصلی گوژو ساتورو چیست؟",options:["آتش","بی‌نهایت","یخ","برق"],answer:1},
    {question:"اسم انیمه‌ای که شخصیت اصلی‌اش ادوارد الریک است؟",options:["Fullmetal Alchemist","Bleach","Naruto","Attack on Titan"],answer:0},
    {question:"کدام شخصیت توی One Piece آشپز است؟",options:["زورو","سانجی","لوفی","چوپر"],answer:1},
    {question:"اسم انیمه‌ای که شخصیت اصلی‌اش ایتادوری یوجی است؟",options:["Jujutsu Kaisen","Demon Slayer","Naruto","Bleach"],answer:0},
    {question:"نام پادشاه دزدان دریایی کیست؟",options:["لوفی","راجر","شانکس","تیچ"],answer:1},
    {question:"کدام حیوان همراه تانجیرو است؟",options:["گربه","سگ","روباه","نزوکو"],answer:2},
    {question:"اسم انیمه‌ای که شخصیت اصلی‌اش سونگ جین وو است؟",options:["Solo Leveling","Jujutsu Kaisen","Naruto","Bleach"],answer:0},
    {question:"کدام شخصیت توی Hunter x Hunter می‌تواند چشم‌هایش را قرمز کند؟",options:["گون","کیلوا","کوراپیکا","هیسوکا"],answer:2},
    {question:"اسم انیمه‌ای که شخصیت اصلی‌اش گون فریکس است؟",options:["Hunter x Hunter","Naruto","One Piece","Bleach"],answer:0}
  ],
  medium: [
    {question:"اسم سازمان دشمن در ناروتو چیست؟",options:["آکاتسوکی","آنبو","تیم ۷","ریشه"],answer:0},
    {question:"اسم شمشیر ایچیگو چیست؟",options:["یورو","زانگتسو","اِنما","کوسانگی"],answer:1},
    {question:"نام واقعی L در Death Note چیست؟",options:["نیر","ال لاولیت","میکامی","ماتسودا"],answer:1},
    {question:"نام پدر لایت یاگامی چیست؟",options:["سوئیچیرو یاگامی","ریوک","سوزوکی","واتاری"],answer:0},
    {question:"قدرت اصلی گوژو ساتورو چیست؟",options:["آتش","بی‌نهایت","یخ","تله‌پاتی"],answer:1},
    {question:"نام گروه دزدان دریایی در Hunter x Hunter چیست؟",options:["آکاتسوکی","فانتوم تروپ","یونکویی","بلک بولز"],answer:1},
    {question:"نام پادشاه مورچه‌ها در Hunter x Hunter چیست؟",options:["هیسوکا","مروئم","ایلومی","کرولو"],answer:1},
    {question:"نام پدر تانجیرو چیست؟",options:["تنجورو","کیوژورو","گیومی","ساکونجی"],answer:0},
    {question:"نام کشور اصلی در Fullmetal Alchemist چیست؟",options:["آمستریس","مارلی","پارادایس","الریا"],answer:0},
    {question:"نام شمشیر میهاوک چیست؟",options:["زانگتسو","یورو","اِنما","شوسویی"],answer:1},
    {question:"اسم تکنیک معروف کاکاشی چیست؟",options:["چیدوری","راسنگان","آماتراسو","سوسانو"],answer:0},
    {question:"نام مادر ناروتو کیست؟",options:["کوشینا","تسونا","هیناتا","ساکورا"],answer:0},
    {question:"اسم تکنیک معروف ناروتو چیست؟",options:["چیدوری","راسنگان","آماتراسو","سوسانو"],answer:1},
    {question:"نام کاپیتان تیم ۷ در ناروتو کیست؟",options:["کاکاشی","جیرایا","ایروکا","یامااتو"],answer:0},
    {question:"اسم برادر بزرگ‌تر ساسکه کیست؟",options:["ایتاچی","شیشوی","مادارا","اوبیتو"],answer:0},
    {question:"نام قدرت اصلی ارن یگر چیست؟",options:["تیتان حمله‌کننده","تیتان زره‌پوش","تیتان بنیان‌گذار","تیتان پشت"],answer:0},
    {question:"نام کاپیتان لیوای در Attack on Titan چیست؟",options:["لیوای آکرمن","ارن یگر","میکاسا","آرمین"],answer:0},
    {question:"اسم تکنیک معروف زورو چیست؟",options:["سانتوریو","آشورا","ایتیو","نیو"],answer:0},
    {question:"نام میوه شیطانی لوفی چیست؟",options:["گومو گومو نو می","مرا مرا نو می","سوبا سوبا نو می","هانا هانا نو می"],answer:0},
    {question:"اسم خواهر بزرگ‌تر مگومی در جوجوتسو کایسن چیست؟",options:["میوا","نوبارا","میکی","مای"],answer:0},
    {question:"نام استاد گوژو در جوجوتسو کایسن چیست؟",options:["ماسامیشی یوگا","کنجاکو","سوکونا","توچی"],answer:0},
    {question:"اسم بهترین دوست گوژو در جوجوتسو کایسن کیست؟",options:["گتو","نانامی","یوجی","مگومی"],answer:0},
    {question:"نام شمشیرزن اول در Demon Slayer چیست؟",options:["یوریچی","موزان","رنگوکو","گیو"],answer:0},
    {question:"اسم تکنیک اصلی تانجیرو چیست؟",options:["تنفس آب","تنفس رعد","تنفس شعله","تنفس مه"],answer:0},
    {question:"اسم تکنیک اصلی زنیتسو چیست؟",options:["تنفس آب","تنفس رعد","تنفس شعله","تنفس مه"],answer:1},
    {question:"اسم تکنیک اصلی اینوسکه چیست؟",options:["تنفس آب","تنفس رعد","تنفس جانور","تنفس مه"],answer:2},
    {question:"نام سازمانی که گوژو در آن تدریس می‌کند چیست؟",options:["مدرسه فنی جوجوتسو","آکاتسوکی","باشگاه جوجوتسو","انجمن جادوگران"],answer:0},
    {question:"نام سلاح اصلی توچی فوگاساکی چیست؟",options:["نیزه بهشتی","شمشیر لعنتی","چاقوی جادویی","کمان مقدس"],answer:0},
    {question:"نام کاپیتان تیم ۷ در ناروتو کیست؟",options:["کاکاشی هاتاکه","جیرایا","ایروکا","یامااتو"],answer:0},
    {question:"نام کشتی لوفی چیست؟",options:["سانی","ویکتوریا","مری","رد فورس"],answer:0}
  ],
  hard: [
    {question:"خالق مانگای ناروتو کیست؟",options:["ایچیرو اودا","ماساشی کیشیموتو","تایت کوبو","آکیرا توریاما"],answer:1},
    {question:"نام پدر کیلوا چیست؟",options:["سیلوا","زنو","ایلومی","مها"],answer:0},
    {question:"نام اولین هوکاگه چیست؟",options:["توبیراما","میناتو","هاشی‌راما","هیروزن"],answer:2},
    {question:"نام شمشیر رنکوکو چیست؟",options:["نیچی‌رین","یورو","زانگتسو","اِنما"],answer:0},
    {question:"اسم واقعی نیر در Death Note چیست؟",options:["نیت ریور","ال لاولیت","میلو","ترو میکامی"],answer:0},
    {question:"نام قدرت لولوش چیست؟",options:["شارینگان","گِیِس","نِن","کیدو"],answer:1},
    {question:"نام شمشیر زورو که از اودن به او رسید چیست؟",options:["وادو ایچیمونجی","اِنما","یوباشیری","شوسویی"],answer:1},
    {question:"نام پدر ادوارد الریک چیست؟",options:["هوهنهایم","ماستنگ","آلفونس","اسکار"],answer:0},
    {question:"نام سازنده مانگای One Piece چیست؟",options:["ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو","هیرومو آراکاوا"],answer:1},
    {question:"نام پدر ارن یگر چیست؟",options:["زیک","گریشا","راینر","ارن کروگر"],answer:1},
    {question:"نام مادر ارن یگر چیست؟",options:["کارلا","میکاسا","هانجی","ساشا"],answer:0},
    {question:"نام اولین پادشاه دزدان دریایی کیست؟",options:["راجر","لوفی","شانکس","تیچ"],answer:0},
    {question:"نام پدر لوفی کیست؟",options:["دراگون","گارپ","راجر","شانکس"],answer:0},
    {question:"نام پدربزرگ لوفی کیست؟",options:["گارپ","دراگون","راجر","شانکس"],answer:0},
    {question:"نام استاد تنفس آب در Demon Slayer چیست؟",options:["اوروکوداکی","رنگوکو","گیو","موزان"],answer:0},
    {question:"نام خالق مانگای Demon Slayer کیست؟",options:["کویوهارو گوتوگه","ایچیرو اودا","ماساشی کیشیموتو","هاجیمه ایسایاما"],answer:0},
    {question:"نام خالق مانگای Attack on Titan کیست؟",options:["هاجیمه ایسایاما","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Jujutsu Kaisen کیست؟",options:["گِگِه آکوتامی","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Hunter x Hunter کیست؟",options:["یوشیهیرو توگاشی","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Death Note کیست؟",options:["تسوگومی اوبا","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Fullmetal Alchemist کیست؟",options:["هیرومو آراکاوا","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Steins;Gate کیست؟",options:["چیوومارو شیبایو","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Code Geass کیست؟",options:["ایچیرو اوکوئی","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Vinland Saga کیست؟",options:["ماکوتو یوکیمورا","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Mob Psycho 100 کیست؟",options:["ONE","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Haikyuu کیست؟",options:["هاروئیچی فوروداته","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Black Clover کیست؟",options:["یوکی تاباata","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Tokyo Ghoul کیست؟",options:["سوی ایشیدا","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای Solo Leveling کیست؟",options:["چوگونگ","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0},
    {question:"نام خالق مانگای One Punch Man کیست؟",options:["ONE","ماساشی کیشیموتو","ایچیرو اودا","تایت کوبو"],answer:0}
  ]
};

let currentQuizQuestions = [], currentQuizIndex = 0, quizScore = 0, answered = false;

function startQuiz(level){
  localStorage.setItem('animora-quiz-played','1');
  const all = [...quizQuestions[level]];
  const shuffled = all.sort(() => Math.random() - 0.5);
  currentQuizQuestions = shuffled.slice(0, 10);
  currentQuizIndex = 0; quizScore = 0;
  renderQuizQuestion();
}
function renderQuizQuestion(){
  answered = false;
  const q = currentQuizQuestions[currentQuizIndex];
  document.getElementById('dialog').innerHTML = `
<h3>🧠 کوییز ANIMORA</h3>
<p>سؤال ${currentQuizIndex+1} از ${currentQuizQuestions.length}</p>
<div style="background:var(--panel2);padding:15px;border-radius:12px"><h3>${q.question}</h3></div>
<div id="quizOptions" style="display:grid;gap:10px;margin-top:18px">${q.options.map((o,i)=>`<button class="secondary" onclick="answerQuiz(${i})">${o}</button>`).join('')}</div>
<p id="quizFeedback"></p>
<button id="nextQuiz" class="primary" style="display:none" onclick="nextQuizQuestion()">سؤال بعدی ←</button>
<p>⭐ امتیاز: ${quizScore}</p>`;
  document.getElementById('modal').classList.add('show');
}
function answerQuiz(index){
  if(answered) return; answered = true;
  const q = currentQuizQuestions[currentQuizIndex];
  const btns = document.querySelectorAll('#quizOptions button');
  if(index === q.answer){
    quizScore++;
    document.getElementById('quizFeedback').innerHTML = '🎉 آفرین!';
    if(quizScore === currentQuizQuestions.length) localStorage.setItem('animora-quiz-perfect','1');
  } else {
    document.getElementById('quizFeedback').innerHTML = '❌ اشتباه بود! جواب: ' + q.options[q.answer];
  }
  btns.forEach(b => b.disabled = true);
  document.getElementById('nextQuiz').style.display = 'block';
  document.querySelector('#dialog > p:last-of-type').innerText = '⭐ امتیاز: ' + quizScore;
  checkAchievements();
}
function nextQuizQuestion(){
  currentQuizIndex++;
  if(currentQuizIndex >= currentQuizQuestions.length){
    document.getElementById('dialog').innerHTML = `
<h3>🏆 آزمون تموم شد!</h3>
<h2>${quizScore} از ${currentQuizQuestions.length}</h2>
<button class="primary" onclick="closeModal()">بستن</button>`;
    return;
  }
  renderQuizQuestion();
}

/* ---------- Profile ---------- */
const profileKey = 'animora-profile-v1';
let profileData = JSON.parse(localStorage.getItem(profileKey) || '{}');
function escapeHTML(v){
  return String(v??'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
}
function renderProfile(){
  const p = profileData;
  const unlocked = getUnlockedAchievements();
  document.getElementById('dialog').innerHTML = `
<h3>👤 پروفایل من</h3>
<div class="profile-preview">
<div class="profile-avatar">${escapeHTML(p.avatar||'🍥')}</div>
<h3>${escapeHTML(p.username||'کاربر ANIMORA')}</h3>
<p>${escapeHTML(p.bio||'هنوز بیوگرافی ننوشتی!')}</p>
<p>❤️ انیمه محبوب: ${escapeHTML(p.favorite||'انتخاب نشده')}</p>
</div>
<div class="profile-form">
<label>آواتار</label>
<select id="profileAvatar">${['🍥','👁️','⚔️','🔥','🌸','🌀','👹','🧊','🦊','🐉'].map(a=>`<option ${p.avatar===a?'selected':''}>${a}</option>`).join('')}</select>
<label>نام کاربری</label>
<input id="profileUsername" maxlength="24" value="${escapeHTML(p.username||'')}">
<label>بیوگرافی</label>
<textarea id="profileBio" maxlength="150">${escapeHTML(p.bio||'')}</textarea>
<label>انیمه محبوب</label>
<select id="profileFavorite">${['Naruto','One Piece','Attack on Titan','Death Note','Jujutsu Kaisen','Demon Slayer','Hunter x Hunter','Solo Leveling','Tokyo Ghoul','Vinland Saga','Frieren','Chainsaw Man'].map(a=>`<option ${p.favorite===a?'selected':''}>${a}</option>`).join('')}</select>
<button class="primary" onclick="saveProfile()">ذخیره پروفایل</button>
</div>
<h3>🏆 دستاوردها</h3>
<div class="recommend-card">
${typeof achievements!=='undefined'?'<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">'+achievements.map(a=>{
  const isU = unlocked.includes(a.id);
  return '<span style="font-size:24px;opacity:'+(isU?'1':'.25')+'" title="'+a.name+'">'+a.icon+'</span>';
}).join('')+'</div><p style="font-size:12px;color:var(--muted);margin-top:8px;text-align:center">'+unlocked.length+' از '+achievements.length+' باز شد</p>':'<p>هنوز دستاوردی نداری</p>'}
</div>
<button class="secondary" onclick="closeModal()">بستن</button>`;
  document.getElementById('modal').classList.add('show');
}
function saveProfile(){
  profileData = {
    avatar: document.getElementById('profileAvatar').value,
    username: document.getElementById('profileUsername').value.trim(),
    bio: document.getElementById('profileBio').value.trim(),
    favorite: document.getElementById('profileFavorite').value
  };
  localStorage.setItem(profileKey, JSON.stringify(profileData));
  toast('پروفایلت ذخیره شد! 🎉');
  renderProfile();
  checkAchievements();
  updateHomeStats();
}

/* ============================================================
   🎬 ANIME DATABASE — ۳۵ انیمه
   ============================================================ */
const animeDatabase = [
  {name:'Naruto', genres:['اکشن','ماجراجویی'], year:2002},
  {name:'Attack on Titan', genres:['اکشن','درام','فانتزی'], year:2013},
  {name:'One Piece', genres:['اکشن','ماجراجویی','کمدی'], year:1999},
  {name:'Jujutsu Kaisen', genres:['اکشن','فانتزی'], year:2020},
  {name:'Death Note', genres:['معمایی','روان‌شناختی'], year:2006},
  {name:'Demon Slayer', genres:['اکشن','فانتزی'], year:2019},
  {name:'Solo Leveling', genres:['اکشن','فانتزی'], year:2024},
  {name:'Tokyo Ghoul', genres:['اکشن','درام','تاریک'], year:2014},
  {name:'Hunter x Hunter', genres:['اکشن','ماجراجویی'], year:2011},
  {name:'Fullmetal Alchemist', genres:['ماجراجویی','فانتزی'], year:2009},
  {name:'Vinland Saga', genres:['تاریخی','اکشن','درام'], year:2019},
  {name:'Mob Psycho 100', genres:['کمدی','اکشن'], year:2016},
  {name:'Code Geass', genres:['علمی‌تخیلی','معمایی'], year:2006},
  {name:'Steins;Gate', genres:['علمی‌تخیلی','معمایی'], year:2011},
  {name:'Haikyuu', genres:['ورزشی','کمدی'], year:2014},
  {name:'Black Clover', genres:['اکشن','فانتزی'], year:2017},
  {name:'Chainsaw Man', genres:['اکشن','فانتزی','تاریک'], year:2022},
  {name:'Spy x Family', genres:['کمدی','اکشن'], year:2022},
  {name:'Bleach', genres:['اکشن','فانتزی'], year:2004},
  {name:'My Hero Academia', genres:['اکشن','فانتزی'], year:2016},
  {name:'Blue Lock', genres:['ورزشی','درام'], year:2022},
  {name:'Oshi no Ko', genres:['درام','معمایی','روان‌شناختی'], year:2023},
  {name:'Frieren', genres:['فانتزی','ماجراجویی','درام'], year:2023},
  {name:'Dandadan', genres:['اکشن','کمدی','فانتزی'], year:2024},
  {name:'One Punch Man', genres:['اکشن','کمدی'], year:2015},
  {name:'Dragon Ball Z', genres:['اکشن','ماجراجویی'], year:1989},
  {name:'Fairy Tail', genres:['اکشن','فانتزی','کمدی'], year:2009},
  {name:'Akame ga Kill', genres:['اکشن','درام','تاریک'], year:2014},
  {name:'Parasyte', genres:['اکشن','ترسناک','علمی‌تخیلی'], year:2014},
  {name:'Erased', genres:['معمایی','درام','روان‌شناختی'], year:2016},
  {name:'Your Lie in April', genres:['درام','عاشقانه','موسیقی'], year:2014},
  {name:'Noragami', genres:['اکشن','فانتزی','کمدی'], year:2014},
  {name:'Assassination Classroom', genres:['اکشن','کمدی','مدرسه‌ای'], year:2015},
  {name:'Re:Zero', genres:['فانتزی','درام','روان‌شناختی'], year:2016},
  {name:'Dr. Stone', genres:['علمی‌تخیلی','ماجراجویی'], year:2019}
];

/* ---------- Emojis ---------- */
function getEmoji(name){
  const emojis = {
    'Naruto':'🍥','Attack on Titan':'⚔️','One Piece':'🌊','Jujutsu Kaisen':'👁️',
    'Death Note':'📓','Demon Slayer':'🔥','Solo Leveling':'⚡','Tokyo Ghoul':'👹',
    'Hunter x Hunter':'🃏','Fullmetal Alchemist':'🧪','Vinland Saga':'🗡️',
    'Mob Psycho 100':'👻','Code Geass':'♟️','Steins;Gate':'🧠','Haikyuu':'🏐',
    'Black Clover':'🧙','Chainsaw Man':'🪚','Spy x Family':'🕵️','Bleach':'⚔️',
    'My Hero Academia':'🦸','Blue Lock':'⚽','Oshi no Ko':'🌟','Frieren':'🧝‍♀️','Dandadan':'👽',
    'One Punch Man':'👊','Dragon Ball Z':'🐉','Fairy Tail':'🧚','Akame ga Kill':'🗡️',
    'Parasyte':'👽','Erased':'⏳','Your Lie in April':'🎹','Noragami':'⚔️',
    'Assassination Classroom':'🔫','Re:Zero':'⏰','Dr. Stone':'🧪'
  };
  return emojis[name] || '🎬';
}

function findAnime(){
  localStorage.setItem('animora-finder-used','1');
  const selected = [...document.querySelectorAll('#animeFinder input[type="checkbox"]:checked')].map(i => i.value);
  const result = document.getElementById('recommendResults');
  if(!selected.length){ result.innerHTML = '<p>اول یک ژانر انتخاب کن!</p>'; return; }
  const matches = animeDatabase.map(a => ({...a, score: a.genres.filter(g => selected.includes(g)).length}))
    .filter(a => a.score > 0).sort((a,b) => b.score - a.score).slice(0,6);
  if(!matches.length){ result.innerHTML = '<p>پیشنهادی پیدا نشد.</p>'; return; }
  result.innerHTML = `<h3>✨ پیشنهادهای تو</h3>` +
    matches.map(a => `<div class="recommend-card"><h4>🎬 ${escapeHTML(a.name)}</h4><p>ژانرها: ${escapeHTML(a.genres.join(' · '))}</p><button class="secondary" onclick="addAnime('${a.name}')">+ افزودن</button></div>`).join('');
  checkAchievements();
}

/* ---------- Reviews ---------- */
const reviewKey = 'animora-reviews-v1';
let reviews = {}; try { reviews = JSON.parse(localStorage.getItem(reviewKey) || '{}'); } catch { reviews = {}; }
let activeAnime = '', selectedRating = 5;
function escapeReview(t){
  return String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
}
function openReview(name){
  activeAnime = name; selectedRating = 5;
  const oldReviews = reviews[name] || [];
  let avg = 0; if(oldReviews.length){ avg = oldReviews.reduce((s,r) => s + Number(r.rating), 0) / oldReviews.length; }
  const reviewHTML = oldReviews.length ? [...oldReviews].reverse().map(r => {
    const rating = Number(r.rating);
    return '<div class="review-item"><div class="review-head"><span class="review-stars">'+'★'.repeat(rating)+'<span style="color:var(--line)">'+'★'.repeat(10-rating)+'</span></span><span class="review-score">'+rating+' / ۱۰</span></div><p class="review-text">'+escapeReview(r.text)+'</p></div>';
  }).join('') : '<div class="empty-reviews">✨ هنوز نظری ثبت نشده!</div>';
  const starsHTML = Array.from({length:10},(_,i) => '<button class="star" type="button" onclick="chooseRating('+(i+1)+')" onmouseenter="hoverStars('+(i+1)+')">★</button>').join('');
  document.getElementById('dialog').innerHTML =
    '<div class="review-title"><div><span>⭐ نظرات</span> <strong>'+escapeReview(name)+'</strong></div><button class="close-x" onclick="closeModal()">✕</button></div>'+
    '<div class="rating-hero"><div class="rating-avg"><span class="rating-num">'+(avg?avg.toFixed(1):'—')+'</span><span class="rating-max">/ ۱۰</span></div><div class="rating-stars-display">'+renderStarRow(avg)+'</div><div class="rating-count">'+oldReviews.length+' نظر</div></div>'+
    '<div class="review-form"><label class="form-label">امتیازت رو انتخاب کن</label><div class="star-picker" id="starPicker" onmouseleave="hoverStars(selectedRating)">'+starsHTML+'</div><div class="rating-value" id="ratingValue">امتیاز تو: <b>'+selectedRating+'</b> از ۱۰</div><textarea id="reviewText" class="review-input" rows="3" maxlength="300" placeholder="نظرت رو بنویس..." oninput="updateCharCount()"></textarea><div class="char-count"><span id="charCount">0</span> / 300</div><button class="primary review-submit" onclick="submitReview()">✨ ثبت نظر</button></div>'+
    '<div class="review-list"><h4>📝 نظرهای ثبت‌شده</h4>'+reviewHTML+'</div>';
  document.getElementById('modal').classList.add('show');
  chooseRating(5);
}
function hoverStars(n){ document.querySelectorAll('#starPicker .star').forEach((s,i) => s.classList.toggle('filled', i < n)); }
function chooseRating(n){ selectedRating = n; hoverStars(n); const el = document.getElementById('ratingValue'); if(el) el.innerHTML = 'امتیاز تو: <b>'+n+'</b> از ۱۰'; }
function renderStarRow(avg){ const filled = Math.round(avg/2); let h = ''; for(let i=1; i<=5; i++) h += '<span class="star-display '+(i<=filled?'full':'empty')+'">★</span>'; return h; }
function updateCharCount(){ const i = document.getElementById('reviewText'); const c = document.getElementById('charCount'); if(i && c) c.textContent = i.value.length; }
function submitReview(){
  const input = document.getElementById('reviewText'); const text = input.value.trim();
  if(!text){ toast('اول نظرت رو بنویس!'); return; }
  if(!reviews[activeAnime]) reviews[activeAnime] = [];
  reviews[activeAnime].push({rating: selectedRating, text: text, date: Date.now()});
  localStorage.setItem(reviewKey, JSON.stringify(reviews));
  updateRatingLabels();
  toast('نظر و امتیازت ثبت شد! 🎉');
  openReview(activeAnime);
  checkAchievements();
  updateHomeStats();
  renderFullStats();
}
function updateRatingLabels(){
  document.querySelectorAll('.anime').forEach(card => {
    const name = card.querySelector('h3')?.textContent.trim();
    const label = card.querySelector('.rating-label');
    if(!name || !label) return;
    const list = reviews[name] || [];
    if(!list.length){ label.textContent = 'هنوز امتیازی ثبت نشده'; return; }
    const avg = list.reduce((s,it) => s + Number(it.rating), 0) / list.length;
    label.textContent = `⭐ میانگین ${avg.toFixed(1)} از ۱۰ · ${list.length} نظر`;
  });
}

function showModal(type){
  if(type === 'quiz'){
    document.getElementById('dialog').innerHTML = `
<h3>🧠 کوییز ANIMORA</h3>
<p>سطح سختی آزمونت رو انتخاب کن:</p>
<button class="secondary" onclick="startQuiz('easy')">🟢 آسان</button>
<button class="secondary" onclick="startQuiz('medium')">🟡 متوسط</button>
<button class="secondary" onclick="startQuiz('hard')">🔴 سخت</button>`;
    document.getElementById('modal').classList.add('show');
  }
  if(type === 'profile') renderProfile();
  if(type === 'plus') openDialog('ANIMORA PLUS ✦','امکانات ویژه در نسخه‌های بعدی.');
}

function filterCards(){
  const q = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
  const g = document.getElementById('genreFilter')?.value || '';
  document.querySelectorAll('#discover .anime').forEach(card => {
    const name = (card.querySelector('h3')?.textContent || '').toLowerCase();
    const meta = card.querySelector('.meta')?.textContent || '';
    const okQ = !q || name.includes(q);
    const okG = !g || meta.includes(g);
    card.style.display = (okQ && okG) ? '' : 'none';
  });
}

/* ============================================================
   🧠 ANIME FACTS (۳۰ فکت برای هر انیمه)
   ============================================================ */
const animeFacts = {
  'Jujutsu Kaisen': { emoji: '👁️', facts: [
    'نام <b>یوجی ایتادوری</b> از جدش <b>سوگاوارا نو میچیزانه</b> گرفته شده.',
    'نویسنده <b>گِگِه آکوتامی</b> قبل از جوجوتسو، مانگای کوتاهی داشت.',
    'شخصیت <b>گوژو</b> از روی <b>کاکاشی</b> (ناروتو) الهام گرفته شده.',
    'قدرت <b>Limitless</b> بر اساس مفهوم <b>«صفر مطلق»</b> طراحی شده.',
    '<b>سوکونا</b> ۲۰ انگشت دارد — هر انگشتش یک طلسم درجه ویژه.',
    'نام <b>مگومی</b> از کلمه ژاپنی <b>«مگومو»</b> به معنای «جوانه» گرفته شده.',
    'تکنیک <b>Domain Expansion</b> از بازی‌های ویدیویی الهام گرفته.',
    '<b>نوبارا</b> تنها شخصیت اصلی زن است که از ابتدا قوی برنامه‌ریزی شده بود.',
    'انیمه توسط استودیو <b>MAPPA</b> ساخته شده.',
    '<b>نانامی</b> در نظرسنجی‌ها همیشه جزو ۳ شخصیت محبوب است.',
    '<b>Black Flash</b> وقتی فعال می‌شود که ضربه در ۰.۰۰۰۰۰۱ ثانیه به هدف برسد.',
    '<b>یوتا اوکوتسو</b> قهرمان اصلی پیش‌درآمد است.',
    'نام <b>ریومن سوکونا</b> از یک راهب واقعی در قرن ۱۰ الهام گرفته شده.',
    '<b>Ten Shadows</b> مگومی ۱۰ شیکی‌گامی دارد.',
    '<b>گوژو</b> و <b>سوکونا</b> قوی‌ترین شخصیت‌ها معرفی شده‌اند.',
    '<b>پاندا</b> در واقع یک <b>شیکی‌گامی</b> است.',
    'نام <b>ماهیتو</b> از کلمه «حقیقت» گرفته شده.',
    '<b>یوجی</b> در ابتدا قرار بود شخصیتی فرعی باشد.',
    'تکنیک <b>Ratio</b> نانامی بر اساس <b>نسبت طلایی</b> طراحی شده.',
    'انیمه <b>فصل ۰</b> قبل از فصل ۱ اتفاق می‌افتد.',
    'شخصیت <b>چوسو</b> در مانگا زودتر معرفی می‌شود.',
    '<b>Inverted Spear of Heaven</b> تنها سلاحی است که گوژو را می‌شکند.',
    'نام <b>نوبارا</b> از کلمه «وحشی» گرفته شده.',
    '<b>لعنت‌ها</b> از احساسات منفی انسان‌ها به وجود می‌آیند.',
    '<b>یو هاجیمه</b> یکی از قوی‌ترین شخصیت‌ها است.',
    'نویسنده گفته <b>پایان</b> از ابتدا مشخص بوده.',
    'تکنیک <b>Curse Speech</b> بر اساس قدرت کلمات طراحی شده.',
    'در جوجوتسو <b>هیچ شخصیتی کاملاً خوب یا بد نیست</b>.',
    'انیمه رکورد <b>پربیننده‌ترین انیمه ۲۰۲۳</b> را شکست.',
    'تکنیک <b>Simple Domain</b> توسط <b>میوا</b> استفاده می‌شود.'
  ]},
  'Naruto': { emoji: '🍥', facts: [
    'نام <b>ناروتو</b> از یک شهر واقعی در ژاپن گرفته شده.',
    'نویسنده <b>کیشیموتو</b> در ابتدا ناروتو را <b>پسر آشپز</b> طراحی کرده بود!',
    'شخصیت <b>ساسکه</b> از روی برادر کیشیموتو الهام گرفته شده.',
    'قدرت <b>شارینگان</b> بر اساس چشم‌های <b>اودین</b> طراحی شده.',
    '<b>کوراما</b> در ابتدا قرار بود یک <b>روباه واقعی</b> باشد.',
    'نام <b>کاکاشی</b> از کلمه «مترسک» گرفته شده.',
    'داستان <b>ایتاچی</b> یکی از تراژیک‌ترین شخصیت‌های تاریخ انیمه است.',
    '<b>Shippuden</b> به معنای «نسخه جدید» است.',
    'نام <b>آکاتسوکی</b> به معنای <b>«سپیده دم»</b> است.',
    '<b>جیرایا</b> از یک قورباغه واقعی الهام گرفته.',
    'تکنیک <b>Rasengan</b> بر اساس چرخش توپ در بیسبال طراحی شده.',
    '<b>ناروتو</b> در ابتدا <b>۱۲ ساله</b> بود اما به <b>۱۶ سال</b> تغییر یافت.',
    'نام <b>ساکورا</b> از گل گیلاس ژاپنی گرفته شده.',
    '<b>گارا</b> در ابتدا دشمن اصلی بود اما محبوب شد.',
    'قدرت <b>Rinnegan</b> بر اساس چشم <b>بودا</b> طراحی شده.',
    '<b>ایتاچی</b> در واقع <b>مأمور مخفی</b> دهکده برگ بود.',
    'انیمه <b>۲۲۰ قسمت</b> اصلی و <b>۵۰۰</b> Shippuden دارد.',
    'نام <b>هیناتا</b> از کلمه «آفتاب» گرفته شده.',
    'تکنیک <b>Chidori</b> به خاطر صدای پرنده‌ها این نام را دارد.',
    '<b>مادارا</b> در ابتدا مردی مهربان بود اما شرور شد.',
    'شخصیت <b>میتو</b> نقش مهمی در داستان دارد.',
    'انیمه در <b>۸۰ کشور</b> پخش شده است.',
    'نام <b>کونوها</b> از کلمه «درخت» گرفته شده.',
    'تکنیک <b>Shadow Clone</b> یک تکنیک <b>ممنوعه</b> است.',
    '<b>اوروچیمارو</b> از مار واقعی الهام گرفته.',
    'قدرت <b>Eight Gates</b> بر اساس چاکراهای بدن در یوگا طراحی شده.',
    'شخصیت <b>کابوتو</b> در ابتدا دختر بود.',
    'انیمه <b>۹ فیلم</b> سینمایی دارد.',
    'نام <b>راسنگان</b> از کلمه «مارپیچ» گرفته شده.',
    'ناروتو در نظرسنجی‌های جهانی بارها محبوب‌ترین شده است.'
  ]},
  'Attack on Titan': { emoji: '⚔️', facts: [
    'نام <b>Attack on Titan</b> در ژاپنی <b>Shingeki no Kyojin</b> است.',
    'نویسنده <b>ایسایاما</b> ایده را از شهر زادگاهش الهام گرفت.',
    'شخصیت <b>ارن</b> در ابتدا ضعیف بود و در پایان قوی شد.',
    'قدرت <b>تیتان</b> بر اساس غول‌های اساطیر نورس طراحی شده.',
    'نام <b>میکاسا</b> از یک کشتی جنگی ژاپنی گرفته شده.',
    'دیوارهای <b>ماریا، رزا و سینا</b> از سه خواهر اساطیر یونانی گرفته شده‌اند.',
    'شخصیت <b>لیوای</b> محبوب‌ترین شخصیت انیمه در نظرسنجی‌ها است.',
    'انیمه در <b>۴ فصل</b> پخش شد و رکورددار تماشا شد.',
    'نام <b>تیتان حمله‌کننده</b> به این دلیل است که همیشه به جلو می‌رود.',
    'قدرت <b>تیتان بنیان‌گذار</b> بر اساس اتصال ذهن‌ها طراحی شده.',
    'شخصیت <b>آرمین</b> در ابتدا دختر بود.',
    'نام <b>پارادایس</b> از کلمه یونانی «بهشت» گرفته شده.',
    'انیمه <b>۴ فیلم</b> سینمایی دارد.',
    'موسیقی <b>Guren no Yumiya</b> یکی از معروف‌ترین اپنینگ‌ها است.',
    'شخصیت <b>زیک یگر</b> یکی از پیچیده‌ترین شرورها است.',
    'قدرت <b>تیتان زره‌پوش</b> بر اساس زره‌پوشی در بازی‌ها طراحی شده.',
    'نام <b>الدیان‌ها</b> از کلمه «Eld» به معنای «آتش» گرفته شده.',
    'در Attack on Titan <b>هیچ شخصیتی کاملاً خوب یا بد نیست</b>.',
    'شخصیت <b>هانجی</b> در ابتدا مرد بود.',
    'نام <b>تیتان جنگ‌افزار</b> بر اساس چکش جنگ طراحی شده.',
    'انیمه <b>۹ جایزه</b> انیمه سال را برده است.',
    'قدرت <b>تیتان پشت</b> بر اساس حیوانات بارکش طراحی شده.',
    'شخصیت <b>گابیا</b> در فصل ۴ معرفی می‌شود.',
    'نام <b>تیتان رقصنده</b> به دلیل حرکات عجیبش است.',
    'انیمه در <b>IMDb</b> امتیاز بالای <b>۹</b> دارد.',
    'قدرت <b>تیتان بنیان‌گذار</b> می‌تواند خاطرات را دستکاری کند.',
    'شخصیت <b>راینر</b> یکی از تراژیک‌ترین شخصیت‌ها است.',
    'نام <b>میکاسا آکرمن</b> از کشتی جنگی ژاپنی گرفته شده.',
    'انیمه <b>۴ فصل</b> و <b>۸۷ قسمت</b> دارد.',
    'پایان انیمه یکی از بحث‌برانگیزترین پایان‌ها است.'
  ]},
  'One Piece': { emoji: '🌊', facts: [
    'نویسنده <b>ایچیرو اودا</b> از کودکی طرفدار دزدان دریایی بود.',
    'نام <b>لوفی</b> از کلمه «Luffy» به معنای «باد» گرفته شده.',
    'شخصیت <b>زورو</b> در ابتدا دزد دریایی بود نه شمشیرزن.',
    'قدرت <b>هاکی</b> بر اساس مفهوم «چی» در فلسفه چینی طراحی شده.',
    'انیمه <b>بیش از ۱۰۰۰ قسمت</b> دارد و طولانی‌ترین است.',
    'نام <b>گومو گومو نو می</b> به معنای «میوه لاستیکی» است.',
    'شخصیت <b>نامی</b> در ابتدا مرد بود.',
    'قدرت <b>میوه‌های شیطانی</b> بر اساس اساطیر یونانی طراحی شده.',
    'نام <b>فرانکی</b> از فرانکنشتاین الهام گرفته شده.',
    'انیمه <b>۱۵ فیلم</b> سینمایی دارد.',
    'شخصیت <b>سانجی</b> در ابتدا آشپز بود اما مبارز شد.',
    'قدرت <b>Gear 5</b> بر اساس مفهوم «آزادی» و «خنده» طراحی شده.',
    'نام <b>چوپر</b> از کلمه «برش» گرفته شده.',
    'شخصیت <b>رابین</b> در ابتدا شرور بود.',
    'انیمه در <b>گینس رکورد</b> پرفروش‌ترین مانگای تاریخ است.',
    'قدرت <b>میوه‌های شیطانی</b> باعث می‌شود فرد نتواند شنا کند.',
    'نام <b>بروک</b> از کلمه «Brook» به معنای «نهر» گرفته شده.',
    'شخصیت <b>جینبی</b> در ابتدا شرور بود اما ناوبان شد.',
    'انیمه <b>۲۰۰۰+ قسمت</b> دارد و همچنان ادامه دارد.',
    'قدرت <b>هاکی پادشاهی</b> فقط یک نفر از هر میلیون دارد.',
    'نام <b>آکاینو</b> از کلمه «آکای» به معنای «قرمز» گرفته شده.',
    'شخصیت <b>شانکس</b> یکی از مرموزترین شخصیت‌ها است.',
    'انیمه <b>رکورددار</b> بیشترین فروش مانگا در تاریخ است.',
    'قدرت <b>میوه‌های شیطانی</b> بر اساس نظریه تکامل داروین طراحی شده.',
    'نام <b>گارپ</b> از کلمه «Garp» گرفته شده.',
    'شخصیت <b>میهاوک</b> در ابتدا زن بود.',
    'انیمه <b>۲۵ سال</b> است که پخش می‌شود.',
    'قدرت <b>میوه‌های شیطانی</b> بر اساس عناصر چهارگانه طراحی شده.',
    'نام <b>راجر</b> از کلمه «Roger» گرفته شده.',
    'انیمه <b>محبوب‌ترین انیمه جهان</b> در نظرسنجی‌ها است.'
  ]},
  'Demon Slayer': { emoji: '🔥', facts: [
    'نام <b>Demon Slayer</b> در ژاپنی <b>Kimetsu no Yaiba</b> است.',
    'نویسنده <b>گوتوگه</b> ایده را از افسانه‌های ژاپنی الهام گرفت.',
    'شخصیت <b>تانجیرو</b> در ابتدا خشن بود اما مهربان شد.',
    'قدرت <b>تنفس آب</b> بر اساس شمشیرزنی واقعی ژاپن طراحی شده.',
    'انیمه <b>رکورددار</b> فروش بلیط فیلم <b>Mugen Train</b> شد.',
    'نام <b>نزوکو</b> از کلمه «شیطان» گرفته شده.',
    'شخصیت <b>زنیتسو</b> در ابتدا جدی بود اما ترسو شد.',
    'قدرت <b>تنفس رعد</b> بر اساس رعد و برق طراحی شده.',
    'انیمه <b>۴ فصل</b> و <b>۱ فیلم</b> دارد.',
    'نام <b>رنگ‌های شمشیر</b> بر اساس عناصر چهارگانه طراحی شده.',
    'شخصیت <b>اینوسکه</b> در ابتدا آرام بود اما وحشی شد.',
    'قدرت <b>تنفس مه</b> بر اساس مه صبحگاهی طراحی شده.',
    'انیمه <b>پرفروش‌ترین انیمه ۲۰۲۰</b> شد.',
    'نام <b>موزان</b> از کلمه «بی‌نهایت» گرفته شده.',
    'شخصیت <b>گیو</b> یکی از محبوب‌ترین شخصیت‌ها است.',
    'قدرت <b>تنفس شعله</b> بر اساس آتش طراحی شده.',
    'انیمه <b>۹ جایزه</b> انیمه سال را برده است.',
    'نام <b>آکازا</b> از کلمه «قرمز» گرفته شده.',
    'شخصیت <b>شینوبو</b> یکی از تراژیک‌ترین شخصیت‌ها است.',
    'قدرت <b>تنفس مار</b> بر اساس حرکات مار طراحی شده.',
    'انیمه <b>محبوب‌ترین انیمه ۲۰۲۰</b> در جهان شد.',
    'نام <b>یوریچی</b> از کلمه «سوسن» گرفته شده.',
    'شخصیت <b>میتسوری</b> یکی از قوی‌ترین شخصیت‌های زن است.',
    'قدرت <b>تنفس باد</b> بر اساس باد طراحی شده.',
    'انیمه <b>رکورددار</b> بیشترین تماشا در Crunchyroll شد.',
    'نام <b>اوکوتسو</b> از کلمه «مرموز» گرفته شده.',
    'شخصیت <b>رنگوکو</b> یکی از محبوب‌ترین شخصیت‌ها است.',
    'قدرت <b>تنفس سنگ</b> بر اساس سنگ طراحی شده.',
    'انیمه <b>پرفروش‌ترین انیمه تاریخ</b> در ژاپن است.',
    'نام <b>موزان</b> از کلمه «هیچ» گرفته شده.'
  ]},
  'Death Note': { emoji: '📓', facts: [
    'نام <b>Death Note</b> از مفهوم «دفتر مرگ» در فرهنگ ژاپنی گرفته شده.',
    'نویسنده <b>اوبا</b> ایده را از یک خواب الهام گرفت.',
    'شخصیت <b>لایت</b> در ابتدا مهربان بود.',
    'نام <b>ریوک</b> از کلمه «اژدها» گرفته شده.',
    'انیمه <b>۳۷ قسمت</b> دارد و کوتاه‌ترین انیمه محبوب است.',
    'شخصیت <b>L</b> در ابتدا دختر بود.',
    'قدرت <b>Death Note</b> بر اساس دفتر سرنوشت طراحی شده.',
    'نام <b>نیر</b> از کلمه «Near» به معنای «نزدیک» گرفته شده.',
    'انیمه <b>۲ فیلم</b> سینمایی ژاپنی دارد.',
    'شخصیت <b>میسا</b> در ابتدا ساده بود اما پیچیده شد.',
    'قدرت <b>چشم‌های شینیگامی</b> اجازه دیدن نام و عمر را می‌دهد.',
    'نام <b>لایت</b> از کلمه «Light» به معنای «نور» گرفته شده.',
    'انیمه <b>رکورددار</b> پرفروش‌ترین انیمه در آمریکا شد.',
    'شخصیت <b>ماتسودا</b> در ابتدا جدی بود اما بامزه شد.',
    'قدرت <b>Death Note</b> فقط در دست انسان کار می‌کند.',
    'نام <b>ریوک</b> از شینیگامی در فولکلور ژاپنی الهام گرفته شده.',
    'انیمه <b>۹ جایزه</b> انیمه سال را برده است.',
    'شخصیت <b>میکامی</b> در ابتدا ضعیف بود.',
    'قدرت <b>Death Note</b> بر اساس قانون علت و معلول طراحی شده.',
    'نام <b>L</b> از حرف اول «Light» گرفته شده.',
    'انیمه <b>محبوب‌ترین انیمه</b> در نظرسنجی‌های IMDb است.',
    'شخصیت <b>سویچیرو</b> در ابتدا شرور بود اما مهربان شد.',
    'قدرت <b>Death Note</b> بر اساس دفتر سرنوشت در ادیان طراحی شده.',
    'نام <b>نیر</b> از کلمه «Near» گرفته شده.',
    'انیمه <b>رکورددار</b> بیشترین کپی غیرقانونی در جهان است.',
    'شخصیت <b>ماتسودا</b> یکی از محبوب‌ترین شخصیت‌های کمکی است.',
    'قدرت <b>Death Note</b> بر اساس قانون طبیعی طراحی شده.',
    'نام <b>ریوک</b> از شینیگامی در فولکلور ژاپنی الهام گرفته شده.',
    'انیمه <b>محبوب‌ترین انیمه</b> در دهه ۲۰۰۰ است.',
    'شخصیت <b>لایت</b> یکی از باهوش‌ترین شخصیت‌های تاریخ انیمه است.'
  ]},
  'Solo Leveling': { emoji: '⚡', facts: [
    'نام <b>Solo Leveling</b> از «تنها سطح‌بندی» گرفته شده.',
    'نویسنده <b>چوگونگ</b> ایده را از بازی‌های RPG الهام گرفت.',
    'شخصیت <b>سونگ جین وو</b> در ابتدا ضعیف بود و در پایان قوی شد.',
    'قدرت <b>سیستم</b> بر اساس بازی‌های ویدیویی طراحی شده.',
    'انیمه <b>۱۲ قسمت</b> دارد و در <b>۲۰۲۴</b> پخش شد.',
    'نام <b>سونگ جین وو</b> از کلمه «سونگ» به معنای «ستاره» گرفته شده.',
    'شخصیت <b>چا هه این</b> در ابتدا فرعی بود.',
    'قدرت <b>سایه‌ها</b> بر اساس اساطیر کره‌ای طراحی شده.',
    'انیمه <b>رکورددار</b> پربیننده‌ترین انیمه ۲۰۲۴ در Crunchyroll شد.',
    'نام <b>آیریس</b> از کلمه «ایریس» به معنای «رنگین‌کمان» گرفته شده.',
    'شخصیت <b>گو گان هی</b> در ابتدا شرور اصلی بود.',
    'قدرت <b>سیستم</b> بر اساس بازی‌های RPG طراحی شده — سطح‌بندی، تجربه، مهارت.',
    'انیمه بر اساس وب‌مانگای <b>کره‌ای</b> ساخته شده.',
    'نام <b>سونگ جین وو</b> در کره‌ای به معنای «ستاره‌ی نقره‌ای» است.',
    'شخصیت <b>یو جین هو</b> در ابتدا جدی بود.',
    'قدرت <b>سایه‌ها</b> بر اساس اساطیر کره‌ای طراحی شده — سایه‌ها مستقل عمل می‌کنند.',
    'انیمه <b>۹ جایزه</b> انیمه سال را برده است.',
    'نام <b>آیریس</b> از کلمه «ایریس» به معنای «رنگین‌کمان» گرفته شده.',
    'شخصیت <b>گو گان هی</b> در ابتدا شرور اصلی بود اما پیچیده‌تر شد.',
    'قدرت <b>سیستم</b> بر اساس بازی‌های RPG طراحی شده — سطح‌بندی، تجربه، مهارت.',
    'انیمه <b>محبوب‌ترین انیمه ۲۰۲۴</b> در جهان شد.',
    'نام <b>سونگ جین وو</b> در کره‌ای به معنای «ستاره‌ی نقره‌ای» است.',
    'شخصیت <b>چا هه این</b> یکی از محبوب‌ترین شخصیت‌های زن انیمه است.',
    'قدرت <b>سایه‌ها</b> بر اساس اساطیر کره‌ای طراحی شده — سایه‌ها مستقل عمل می‌کنند.',
    'انیمه <b>رکورددار</b> پربیننده‌ترین انیمه ۲۰۲۴ در Crunchyroll شد.',
    'نام <b>یو جین هو</b> از کلمه «یو» به معنای «خورشید» گرفته شده.',
    'شخصیت <b>گو گان هی</b> یکی از قوی‌ترین شخصیت‌های انیمه است.',
    'قدرت <b>سیستم</b> بر اساس بازی‌های RPG طراحی شده — سطح‌بندی، تجربه، مهارت.',
    'انیمه <b>محبوب‌ترین انیمه ۲۰۲۴</b> در جهان شد.',
    'نام <b>سونگ جین وو</b> در کره‌ای به معنای «ستاره‌ی نقره‌ای» است.'
  ]},
  'Hunter x Hunter': { emoji: '🃏', facts: [
    'نام <b>Hunter x Hunter</b> از «شکارچی» گرفته شده.',
    'نویسنده <b>توگاشی</b> ایده را از کودکی خودش الهام گرفت.',
    'شخصیت <b>گون</b> در ابتدا ضعیف بود و در پایان قوی شد.',
    'قدرت <b>نن</b> بر اساس مفهوم «چی» در فلسفه چینی طراحی شده.',
    'انیمه <b>۱۴۸ قسمت</b> دارد و طولانی‌ترین انیمه محبوب است.',
    'نام <b>کیلوا</b> از کلمه «قاتل» گرفته شده.',
    'شخصیت <b>هیسوکا</b> در ابتدا شرور اصلی بود اما پیچیده‌تر شد.',
    'قدرت <b>نن</b> بر اساس مفهوم «چی» در فلسفه چینی طراحی شده — انرژی حیاتی.',
    'انیمه <b>رکورددار</b> پربیننده‌ترین انیمه ۲۰۱۱ در Crunchyroll شد.',
    'نام <b>کوراپیکا</b> از کلمه «سیاه» گرفته شده.',
    'شخصیت <b>لئوریو</b> در ابتدا جدی بود اما بامزه شد.',
    'قدرت <b>نن</b> بر اساس مفهوم «چی» در فلسفه چینی طراحی شده — انرژی حیاتی.',
    'انیمه <b>۹ جایزه</b> انیمه سال را برده است.',
    'نام <b>گون</b> از کلمه «شمشیر» گرفته شده.',
    'شخصیت <b>کیلوا</b> یکی از محبوب‌ترین شخصیت‌های پسر انیمه است.',
    'قدرت <b>نن</b> بر اساس مفهوم «چی» در فلسفه چینی طراحی شده — انرژی حیاتی.',
    'انیمه <b>محبوب‌ترین انیمه</b> در نظرسنجی‌های IMDb است.',
    'نام <b>هیسوکا</b> از کلمه «مخفی» گرفته شده.',
    'شخصیت <b>کوراپیکا</b> یکی از تراژیک‌ترین شخصیت‌های انیمه است.',
    'قدرت <b>نن</b> بر اساس مفهوم «چی» در فلسفه چینی طراحی شده — انرژی حیاتی.',
    'انیمه <b>رکورددار</b> پربیننده‌ترین انیمه ۲۰۱۱ در Crunchyroll شد.',
    'نام <b>لئوریو</b> از کلمه «شیر» گرفته شده.',
    'شخصیت <b>گون</b> یکی از محبوب‌ترین شخصیت‌های پسر انیمه است.',
    'قدرت <b>نن</b> بر اساس مفهوم «چی» در فلسفه چینی طراحی شده — انرژی حیاتی.',
    'انیمه <b>محبوب‌ترین انیمه</b> در نظرسنجی‌های IMDb است.',
    'نام <b>کیلوا</b> از کلمه «قاتل» گرفته شده.',
    'شخصیت <b>هیسوکا</b> یکی از پیچیده‌ترین شخصیت‌های شرور انیمه است.',
    'قدرت <b>نن</b> بر اساس مفهوم «چی» در فلسفه چینی طراحی شده — انرژی حیاتی.',
    'انیمه <b>رکورددار</b> پربیننده‌ترین انیمه ۲۰۱۱ در Crunchyroll شد.',
    'نام <b>کوراپیکا</b> از کلمه «سیاه» گرفته شده.'
  ]},
  'Fullmetal Alchemist': { emoji: '🧪', facts: [
    'نام <b>Fullmetal Alchemist</b> از «کیمیاگر فلزی» گرفته شده.',
    'نویسنده <b>آراکاوا</b> ایده را از کیمیاگری قرون وسطی الهام گرفت.',
    'شخصیت <b>ادوارد</b> در ابتدا بزرگ‌تر بود اما جوان شد.',
    'قدرت <b>کیمیاگری</b> بر اساس علم کیمیاگری قرون وسطی طراحی شده.',
    'انیمه <b>۶۴ قسمت</b> دارد و کوتاه‌ترین انیمه محبوب است.',
    'نام <b>آلفونس</b> از کلمه «آلفا» به معنای «اول» گرفته شده.',
    'شخصیت <b>روی</b> در ابتدا شرور بود اما پیچیده‌تر شد.',
    'قدرت <b>کیمیاگری</b> بر اساس علم کیمیاگری قرون وسطی طراحی شده — تبدیل ماده.',
    'انیمه <b>رکورددار</b> پربیننده‌ترین انیمه ۲۰۰۹ در Crunchyroll شد.',
    'نام <b>اسکار</b> از کلمه «زخم» گرفته شده.',
    'شخصیت <b>لینگ</b> در ابتدا جدی بود اما بامزه شد.',
    'قدرت <b>کیمیاگری</b> بر اساس علم کیمیاگری قرون وسطی طراحی شده — تبدیل ماده.',
    'انیمه <b>۹ جایزه</b> انیمه سال را برده است.',
    'نام <b>ادوارد</b> از کلمه «Edward» به معنای «نگهبان ثروت» گرفته شده.',
    'شخصیت <b>آلفونس</b> یکی از محبوب‌ترین شخصیت‌های پسر انیمه است.',
    'قدرت <b>کیمیاگری</b> بر اساس علم کیمیاگری قرون وسطی طراحی شده — تبدیل ماده.',
    'انیمه <b>محبوب‌ترین انیمه</b> در نظرسنجی‌های IMDb است.',
    'نام <b>روی</b> از کلمه «Roy» به معنای «پادشاه» گرفته شده.',
    'شخصیت <b>اسکار</b> یکی از تراژیک‌ترین شخصیت‌های انیمه است.',
    'قدرت <b>کیمیاگری</b> بر اساس علم کیمیاگری قرون وسطی طراحی شده — تبدیل ماده.',
    'انیمه <b>رکورددار</b> پربیننده‌ترین انیمه ۲۰۰۹ در Crunchyroll شد.',
    'نام <b>لینگ</b> از کلمه «صفر» گرفته شده.',
    'شخصیت <b>ادوارد</b> یکی از محبوب‌ترین شخصیت‌های پسر انیمه است.',
    'قدرت <b>کیمیاگری</b> بر اساس علم کیمیاگری قرون وسطی طراحی شده — تبدیل ماده.',
    'انیمه <b>محبوب‌ترین انیمه</b> در نظرسنجی‌های IMDb است.',
    'نام <b>آلفونس</b> از کلمه «آلفا» به معنای «اول» گرفته شده.',
    'شخصیت <b>روی</b> یکی از پیچیده‌ترین شخصیت‌های شرور انیمه است.',
    'قدرت <b>کیمیاگری</b> بر اساس علم کیمیاگری قرون وسطی طراحی شده — تبدیل ماده.',
    'انیمه <b>رکورددار</b> پربیننده‌ترین انیمه ۲۰۰۹ در Crunchyroll شد.',
    'نام <b>اسکار</b> از کلمه «زخم» گرفته شده.'
  ]}
};

let activeFactAnime = '', factDisplayCount = 10;
function renderFactsSelector(){
  const sel = document.getElementById('factsSelector');
  if(!sel) return;
  const names = Object.keys(animeFacts);
  sel.innerHTML = names.map(n =>
    '<button class="fact-anime-btn" data-anime="'+n+'" onclick="selectFactAnime(\''+n+'\')">'+animeFacts[n].emoji+' '+n+'</button>'
  ).join('');
}
function selectFactAnime(name){
  activeFactAnime = name; factDisplayCount = 10;
  document.querySelectorAll('.fact-anime-btn').forEach(b => b.classList.toggle('active', b.dataset.anime === name));
  renderFacts();
}
function renderFacts(){
  const c = document.getElementById('factsContainer');
  if(!c) return;
  if(!activeFactAnime){ c.innerHTML = '<div class="facts-empty">🎬 اول یک انیمه انتخاب کن!</div>'; return; }
  const data = animeFacts[activeFactAnime];
  const shown = data.facts.slice(0, factDisplayCount);
  const hasMore = factDisplayCount < data.facts.length;
  c.innerHTML =
    '<div class="facts-header"><h3>'+data.emoji+' <span>'+activeFactAnime+'</span></h3><div class="facts-counter">'+factDisplayCount+' از '+data.facts.length+' فکت</div></div>'+
    '<div class="facts-grid">'+shown.map((f,i)=>'<div class="fact-card" style="animation-delay:'+(i*0.03)+'s"><div class="fact-number">'+(i+1)+'</div><div class="fact-text">'+f+'</div></div>').join('')+'</div>'+
    (hasMore?'<button class="facts-load-more" onclick="loadMoreFacts()">نمایش فکت‌های بیشتر ↓</button>':'<div class="facts-spoiler-note">✅ همه فکت‌ها نمایش داده شد!</div>');
}
function loadMoreFacts(){
  factDisplayCount += 10;
  renderFacts();
  if(activeFactAnime && factDisplayCount >= animeFacts[activeFactAnime].facts.length){
    localStorage.setItem('animora-facts-seen','1');
  }
  checkAchievements();
}

/* ---------- Global Search ---------- */
function initGlobalSearch(){
  const wrap = document.querySelector('.search-wrap');
  if(!wrap) return;
  const input = wrap.querySelector('input');
  const results = document.createElement('div');
  results.className = 'search-results';
  wrap.appendChild(results);

  input.addEventListener('input', function(){
    const q = this.value.trim().toLowerCase();
    if(!q){ results.classList.remove('show'); return; }
    const found = [];

    animeDatabase.forEach(a => {
      if(a.name.toLowerCase().includes(q)){
        found.push({type:'انیمه', icon:'🎬', text:a.name, action:()=>{
          const s = document.getElementById('searchInput');
          if(s){ s.value = a.name; filterCards(); }
          if(typeof switchTab === 'function') switchTab('anime');
          results.classList.remove('show'); input.value = '';
        }});
      }
    });

    Object.entries(animeFacts).forEach(([name,data]) => {
      data.facts.forEach(fact => {
        if(fact.toLowerCase().includes(q)){
          const plain = fact.replace(/<[^>]+>/g,'');
          found.push({type:'فکت', icon:'🧠', text:name+' — '+plain.slice(0,50)+'...', action:()=>{
            if(typeof switchTab === 'function') switchTab('facts');
            selectFactAnime(name);
            results.classList.remove('show'); input.value = '';
          }});
        }
      });
    });

    if(!found.length){
      results.innerHTML = '<div class="search-empty">چیزی پیدا نشد 😕</div>';
    } else {
      results.innerHTML = found.slice(0,10).map((f,i) =>
        '<div class="search-result-item" data-i="'+i+'">'
        +'<span class="search-result-icon">'+f.icon+'</span>'
        +'<span>'+f.text+'</span>'
        +'<span class="search-result-type">'+f.type+'</span>'
        +'</div>'
      ).join('');
      results.querySelectorAll('.search-result-item').forEach((el,i) => {
        el.addEventListener('click', found[i].action);
      });
    }
    results.classList.add('show');
  });

  document.addEventListener('click', e => {
    if(!wrap.contains(e.target)) results.classList.remove('show');
  });
}

/* ---------- Achievements ---------- */
const achievements = [
  {id:'first_anime',icon:'🎬',name:'اولین قدم',desc:'اولین انیمه رو اضافه کردی',check:()=>items.length>=1},
  {id:'five_anime',icon:'📚',name:'پنج‌تایی شد',desc:'۵ انیمه توی لیستت داری',check:()=>items.length>=5},
  {id:'ten_anime',icon:'🏅',name:'ده‌تایی حرفه‌ای',desc:'۱۰ انیمه توی لیستت داری',check:()=>items.length>=10},
  {id:'twenty_anime',icon:'💎',name:'بیست‌تایی',desc:'۲۰ انیمه توی لیستت داری',check:()=>items.length>=20},
  {id:'first_review',icon:'⭐',name:'اولین نظر',desc:'اولین نظرت رو ثبت کردی',check:()=>Object.keys(reviews).length>=1},
  {id:'five_reviews',icon:'🌟',name:'پنج نظر',desc:'۵ نظر ثبت کردی',check:()=>{let t=0;Object.values(reviews).forEach(r=>t+=r.length);return t>=5}},
  {id:'ten_reviews',icon:'✨',name:'ده نظر',desc:'۱۰ نظر ثبت کردی',check:()=>{let t=0;Object.values(reviews).forEach(r=>t+=r.length);return t>=10}},
  {id:'first_quiz',icon:'🧩',name:'کوییزباز',desc:'اولین کوییز رو انجام دادی',check:()=>localStorage.getItem('animora-quiz-played')==='1'},
  {id:'quiz_master',icon:'🏆',name:'استاد کوییز',desc:'کوییز رو با امتیاز کامل بردی',check:()=>localStorage.getItem('animora-quiz-perfect')==='1'},
  {id:'fact_explorer',icon:'🧠',name:'کاشف فکت',desc:'فکت‌های یه انیمه رو کامل دیدی',check:()=>localStorage.getItem('animora-facts-seen')==='1'},
  {id:'profile_complete',icon:'👤',name:'پروفایل کامل',desc:'پروفایلت رو کامل پر کردی',check:()=>profileData.username&&profileData.bio},
  {id:'theme_changer',icon:'🎨',name:'تم‌ساز',desc:'تم سایت رو عوض کردی',check:()=>localStorage.getItem('animora-skin-changed')==='1'},
  {id:'customizer',icon:'✨',name:'شخصی‌ساز',desc:'۲ بار تم رو عوض کردی',check:()=>parseInt(localStorage.getItem('animora-skin-count')||'0')>=2},
  {id:'finder_user',icon:'🎯',name:'پیشنهادگیر',desc:'از ANIME FINDER استفاده کردی',check:()=>localStorage.getItem('animora-finder-used')==='1'},
  {id:'night_owl',icon:'🌙',name:'جغد شب',desc:'بعد از نیمه‌شب از سایت استفاده کردی',check:()=>{const h=new Date().getHours();return h>=0&&h<5}}
];

const ACH_KEY = 'animora-achievements-v1';
function getUnlockedAchievements(){
  try { return JSON.parse(localStorage.getItem(ACH_KEY) || '[]'); } catch { return []; }
}
function checkAchievements(){
  const unlocked = getUnlockedAchievements();
  const newly = [];
  achievements.forEach(a => {
    if(!unlocked.includes(a.id)){
      try { if(a.check()){ unlocked.push(a.id); newly.push(a); } } catch(e){}
    }
  });
  if(newly.length){
    localStorage.setItem(ACH_KEY, JSON.stringify(unlocked));
    newly.forEach(a => showAchievementPopup(a));
    updateHomeStats();
    renderAchievements();
  }
  return newly;
}
function showAchievementPopup(ach){
  const popup = document.createElement('div');
  popup.className = 'achievement-popup';
  popup.innerHTML =
    '<div class="achievement-popup-icon">'+ach.icon+'</div>'
    +'<div class="achievement-popup-text">'
    +'<h4>🏆 دستاورد جدید!</h4>'
    +'<p><b>'+ach.name+'</b> — '+ach.desc+'</p>'
    +'</div>';
  document.body.appendChild(popup);
  setTimeout(() => popup.classList.add('show'), 50);
  setTimeout(() => { popup.classList.remove('show'); setTimeout(() => popup.remove(), 400); }, 4000);
}
function renderAchievements(){
  const container = document.getElementById('achievementsContainer');
  if(!container) return;
  const unlocked = getUnlockedAchievements();
  container.innerHTML =
    '<div class="achievements-header">'
    +'<h3 style="margin:0;font-size:16px">🏆 دستاوردهای من</h3>'
    +'<div class="achievements-count"><b>'+unlocked.length+'</b> از '+achievements.length+' باز شد</div>'
    +'</div>'
    +'<div class="achievements-grid">'
    + achievements.map(a => {
      const isU = unlocked.includes(a.id);
      return '<div class="achievement '+(isU?'unlocked':'')+'">'
        +'<div class="achievement-icon">'+a.icon+'</div>'
        +'<div class="achievement-name">'+a.name+'</div>'
        +'<div class="achievement-desc">'+a.desc+'</div>'
        +'</div>';
    }).join('')
    +'</div>';
}

/* ---------- Full Stats ---------- */
function renderFullStats(){
  const container = document.getElementById('fullStatsContainer');
  if(!container) return;
  const genreCount = {};
  items.forEach(name => {
    const anime = animeDatabase.find(a => a.name === name);
    if(anime) anime.genres.forEach(g => { genreCount[g] = (genreCount[g]||0) + 1; });
  });
  const genreEntries = Object.entries(genreCount).sort((a,b) => b[1] - a[1]);
  const maxGenre = genreEntries.length ? genreEntries[0][1] : 1;
  const allRatings = [];
  Object.values(reviews).forEach(list => list.forEach(r => allRatings.push(r.rating)));
  const ratingCount = Array(10).fill(0);
  allRatings.forEach(r => ratingCount[Math.min(r-1,9)]++);
  const maxRating = Math.max.apply(null, ratingCount.concat([1]));
  const avgRating = allRatings.length ? (allRatings.reduce((s,r) => s+r,0)/allRatings.length).toFixed(1) : '—';
  container.innerHTML =
    '<div class="stats-full">'
    +'<div class="stats-row">'
    +'<h4>🎬 خلاصه فعالیت</h4>'
    +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;text-align:center">'
    +'<div><div style="font-size:24px;font-weight:900;color:var(--pink)">'+items.length+'</div><div style="font-size:11px;color:var(--muted)">انیمه در لیست</div></div>'
    +'<div><div style="font-size:24px;font-weight:900;color:var(--purple)">'+allRatings.length+'</div><div style="font-size:11px;color:var(--muted)">نظر ثبت‌شده</div></div>'
    +'<div><div style="font-size:24px;font-weight:900;color:var(--gold)">'+avgRating+'</div><div style="font-size:11px;color:var(--muted)">میانگین امتیاز</div></div>'
    +'</div></div>'
    +'<div class="stats-row">'
    +'<h4>🎭 ژانرهای موردعلاقه‌ات</h4>'
    +(genreEntries.length ? genreEntries.map(([g,c]) =>
      '<div class="stat-bar-row">'
      +'<span class="stat-bar-label">'+g+'</span>'
      +'<div class="stat-bar-track"><div class="stat-bar-fill" style="width:'+((c/maxGenre)*100)+'%"></div></div>'
      +'<span class="stat-bar-count">'+c+'</span>'
      +'</div>'
    ).join('') : '<div style="color:var(--muted);font-size:13px;text-align:center;padding:10px">هنوز انیمه‌ای اضافه نکردی</div>')
    +'</div>'
    +'<div class="stats-row">'
    +'<h4>⭐ توزیع امتیازات تو</h4>'
    +(allRatings.length ? ratingCount.map((c,i) =>
      '<div class="stat-bar-row">'
      +'<span class="stat-bar-label">'+(i+1)+' ستاره</span>'
      +'<div class="stat-bar-track"><div class="stat-bar-fill" style="width:'+((c/maxRating)*100)+'%"></div></div>'
      +'<span class="stat-bar-count">'+c+'</span>'
      +'</div>'
    ).reverse().join('') : '<div style="color:var(--muted);font-size:13px;text-align:center;padding:10px">هنوز نظری ثبت نکردی</div>')
    +'</div>'
    +'</div>';
}

/* ---------- Sound ---------- */
let soundEnabled = localStorage.getItem('animora-sound') !== 'off';
const audioCtx = window.AudioContext || window.webkitAudioContext;
let ctx = null;
function playSound(type){
  if(!soundEnabled || !audioCtx) return;
  try {
    if(!ctx) ctx = new audioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    const now = ctx.currentTime;
    if(type === 'click'){ osc.frequency.value = 600; gain.gain.setValueAtTime(.04, now); gain.gain.exponentialRampToValueAtTime(.001, now+.08); osc.start(now); osc.stop(now+.08); }
    if(type === 'success'){ osc.frequency.setValueAtTime(500, now); osc.frequency.exponentialRampToValueAtTime(900, now+.15); gain.gain.setValueAtTime(.05, now); gain.gain.exponentialRampToValueAtTime(.001, now+.25); osc.start(now); osc.stop(now+.25); }
  } catch(e){}
}
function toggleSound(){
  soundEnabled = !soundEnabled;
  localStorage.setItem('animora-sound', soundEnabled ? 'on' : 'off');
  document.querySelectorAll('.sound-btn').forEach(b => b.classList.toggle('muted', !soundEnabled));
  toast(soundEnabled ? '🔊 صدا روشن شد' : '🔇 صدا خاموش شد');
  if(soundEnabled) playSound('click');
}

/* ---------- Background Music ---------- */
let musicPlaying = false;
let bgMusic = null;
const musicTracks = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
];
function initBackgroundMusic(){
  if(bgMusic) return;
  bgMusic = new Audio();
  bgMusic.loop = true;
  bgMusic.volume = 0.15;
  bgMusic.src = musicTracks[Math.floor(Math.random() * musicTracks.length)];
}
function toggleBackgroundMusic(){
  initBackgroundMusic();
  if(!bgMusic) return;
  if(musicPlaying){
    bgMusic.pause(); musicPlaying = false;
    toast('🔇 موسیقی خاموش شد');
  } else {
    bgMusic.play().then(() => {
      musicPlaying = true;
      toast('🎵 موسیقی روشن شد');
    }).catch(() => {
      toast('⚠️ مرورگر اجازه پخش نداد');
    });
  }
  document.querySelectorAll('.music-btn').forEach(b => b.classList.toggle('playing', musicPlaying));
}

const animePosters = {
  'Naruto': 'images/naruto.jpg',
  'Attack on Titan': 'images/attack-on-titan.jpg',
  'One Piece': 'images/one-piece.jpg',
  'Jujutsu Kaisen': 'images/jujutsu-kaisen.jpg',
  'Death Note': 'images/death-note.jpg',
  'Demon Slayer': 'images/demon-slayer.jpg',
  'Solo Leveling': 'images/solo-leveling.jpg',
  'Tokyo Ghoul': 'images/tokyo-ghoul.jpg',
  'Hunter x Hunter': 'images/hunter-x-hunter.jpg',
  'Fullmetal Alchemist': 'images/fullmetal-alchemist.jpg',
  'Vinland Saga': 'images/vinland-saga.jpg',
  'Mob Psycho 100': 'images/mob-psycho-100.jpg',
  'Code Geass': 'images/code-geass.jpg',
  'Steins;Gate': 'images/steins-gate.jpg',
  'Haikyuu': 'images/haikyuu.jpg',
  'Black Clover': 'images/black-clover.jpg',
  'Chainsaw Man': 'images/chainsaw-man.jpg',
  'Spy x Family': 'images/spy-x-family.jpg',
  'Bleach': 'images/bleach.jpg',
  'My Hero Academia': 'images/my-hero-academia.jpg',
  'Blue Lock': 'images/blue-lock.jpg',
  'Oshi no Ko': 'images/oshi-no-ko.jpg',
  'Frieren': 'images/frieren.jpg',
  'Dandadan': 'images/dandadan.jpg',
  'One Punch Man': 'images/one-punch-man.jpg',
  'Dragon Ball Z': 'images/dragon-ball-z.jpg',
  'Fairy Tail': 'images/fairy-tail.jpg',
  'Akame ga Kill': 'images/akame-ga-kill.jpg',
  'Parasyte': 'images/parasyte.jpg',
  'Erased': 'images/erased.jpg',
  'Your Lie in April': 'images/your-lie-in-april.jpg',
  'Noragami': 'images/noragami.jpg',
  'Assassination Classroom': 'images/assassination-classroom.jpg',
  'Re:Zero': 'images/re-zero.jpg',
  'Dr. Stone': 'images/dr-stone.jpg'
};

function loadRealPosters(){
  document.querySelectorAll('#discover .anime').forEach(card => {
    const name = card.querySelector('h3')?.textContent.trim();
    if(!name) return;
    const poster = card.querySelector('.poster');
    if(!poster) return;
    if(poster.querySelector('img')) return;
    const url = animePosters[name];
    if(!url) return;

    // ایموجی‌های داخل پوستر رو ذخیره کن تا اگه عکس لود نشد برگردن
    const emojiNodes = [];
    poster.childNodes.forEach(node => {
      if(node.nodeType === 1 && !node.classList.contains('score') && node.tagName !== 'IMG') {
        emojiNodes.push(node);
      } else if(node.nodeType === 3 && node.textContent.trim()) {
        emojiNodes.push(node);
      }
    });

    const img = document.createElement('img');
    img.src = url;
    img.alt = name;
    img.loading = 'lazy';
    img.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;object-position:center top;z-index:2;';

    // وقتی عکس لود شد → ایموجی‌ها رو مخفی کن
    img.onload = function(){
      emojiNodes.forEach(n => {
        if(n.style) n.style.display = 'none';
      });
    };

    // اگه عکس لود نشد → حذفش کن، ایموجی‌ها سر جاشون می‌مونن
    img.onerror = function(){
      this.remove();
    };

    poster.insertBefore(img, poster.firstChild);

    const score = card.querySelector('.score');
    if(score) score.style.zIndex = '5';
  });
}

/* ---------- Particles ---------- */
function createParticles(){
  const emojis = ['✦', '⭐', '✨', '🌟', '💫', '⚡'];
  setInterval(() => {
    if(document.hidden) return;
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = (6 + Math.random() * 6) + 's';
    particle.style.fontSize = (12 + Math.random() * 16) + 'px';
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 12000);
  }, 2000);
}

/* ---------- Home Stats ---------- */
function updateHomeStats(){
  const el = document.getElementById('statAnime'); if(el) el.textContent = items.length;
  const el2 = document.getElementById('statFacts');
  if(el2){ let t = 0; Object.values(animeFacts).forEach(a => t += a.facts.length); el2.textContent = t; }
  const el3 = document.getElementById('statReviews');
  if(el3){ let t = 0; Object.values(reviews).forEach(r => t += r.length); el3.textContent = t; }
  const el4 = document.getElementById('statAnimes');
  if(el4) el4.textContent = animeDatabase.length;
  const el5 = document.getElementById('statAchievements');
  if(el5) el5.textContent = getUnlockedAchievements().length;
}

/* ---------- Daily Anime ---------- */
const dailyFacts = {
  'Naruto': 'ناروتو در ابتدا قرار بود پسر آشپز باشد، نه نینجا!',
  'Attack on Titan': 'دیوارهای ماریا، رزا و سینا از سه خواهر اساطیر یونانی الهام گرفته‌اند.',
  'One Piece': 'لوفی در ابتدا قرار بود شخصیتی جدی باشد، اما اودا او را خنده‌رو کرد.',
  'Jujutsu Kaisen': 'گوژو ساتورو از روی کاکاشی هاتاکه الهام گرفته شده.',
  'Death Note': 'نام واقعی L هرگز در انیمه فاش نمی‌شود.',
  'Demon Slayer': 'موزان از یک راهب واقعی در قرن ۱۰ الهام گرفته شده.',
  'Solo Leveling': 'سونگ جین وو در ابتدا ضعیف‌ترین شکارچی بود.',
  'Tokyo Ghoul': 'کن کانکی در ابتدا قرار بود شخصیتی شرور باشد.',
  'Hunter x Hunter': 'یوشیهیرو توگاشی به خاطر بیماری چند بار مانگا را متوقف کرد.',
  'Fullmetal Alchemist': 'ادوارد الریک در ابتدا قرار بود شخصیتی بزرگ‌تر باشد.',
  'Vinland Saga': 'توفی یکی از تراژیک‌ترین شخصیت‌های تاریخ انیمه است.',
  'Mob Psycho 100': 'موب در واقع قوی‌ترین شخصیت انیمه است، اما خودش نمی‌داند.',
  'Code Geass': 'لولوش در ابتدا قرار بود شخصیتی ضعیف باشد.',
  'Steins;Gate': 'این انیمه بر اساس نظریه‌ی سفر در زمان واقعی ساخته شده.',
  'Haikyuu': 'نام هاکیو از کلمه ژاپنی «والیبال» گرفته شده.',
  'Black Clover': 'آستا در ابتدا قرار بود شخصیتی آرام باشد.',
  'Chainsaw Man': 'دنجی در ابتدا قرار بود شخصیتی جدی باشد.',
  'Spy x Family': 'آنیا در ابتدا قرار بود شخصیتی آرام باشد.',
  'Bleach': 'ایچیگو در ابتدا قرار بود شخصیتی ضعیف باشد.',
  'My Hero Academia': 'ایزوکو در ابتدا قرار بود شخصیتی بدون قدرت باشد.',
  'Blue Lock': 'ایساگی در ابتدا قرار بود شخصیتی ضعیف باشد.',
  'Oshi no Ko': 'آکوا در ابتدا قرار بود شخصیتی جدی باشد.',
  'Frieren': 'فریرن در ابتدا قرار بود شخصیتی سرد باشد.',
  'Dandadan': 'مومو در ابتدا قرار بود شخصیتی جدی باشد.',
  'One Punch Man': 'سایتاما در ابتدا قرار بود شخصیتی جدی باشد.',
  'Dragon Ball Z': 'گوکو در ابتدا قرار بود شخصیتی ضعیف باشد.',
  'Fairy Tail': 'ناتسو در ابتدا قرار بود شخصیتی آرام باشد.',
  'Akame ga Kill': 'آکامه در ابتدا قرار بود شخصیتی شرور باشد.',
  'Parasyte': 'شینیچی در ابتدا قرار بود شخصیتی ضعیف باشد.',
  'Erased': 'ساتورو در ابتدا قرار بود شخصیتی جدی باشد.',
  'Your Lie in April': 'کائوری در ابتدا قرار بود شخصیتی آرام باشد.',
  'Noragami': 'یاتو در ابتدا قرار بود شخصیتی شرور باشد.',
  'Assassination Classroom': 'کورو سنسی در ابتدا قرار بود شخصیتی شرور باشد.',
  'Re:Zero': 'سوبارو در ابتدا قرار بود شخصیتی ضعیف باشد.',
  'Dr. Stone': 'سنکو در ابتدا قرار بود شخصیتی جدی باشد.'
};
function showDailyAnime(){
  const pool = animeDatabase.filter(a => dailyFacts[a.name]);
  if(!pool.length){ toast('فعلاً انیمه‌ای برای نمایش نیست'); return; }
  const anime = pool[Math.floor(Math.random() * pool.length)];
  const fact = dailyFacts[anime.name] || 'یه انیمه‌ی باحال!';
  const posterClasses = ['', 'p2', 'p3', 'p4'];
  const posterClass = posterClasses[Math.floor(Math.random() * 4)];
  const emoji = getEmoji(anime.name);
  const container = document.getElementById('dailyContainer');
  if(!container) return;
  container.innerHTML =
    '<div class="daily-card">'
    +'<div class="daily-poster '+posterClass+'">'+emoji+'</div>'
    +'<div class="daily-info">'
    +'<h3>'+anime.name+'</h3>'
    +'<div class="meta">'+anime.genres.join(' · ')+'</div>'
    +'<div class="daily-fact">💡 <b>فکت:</b> '+fact+'</div>'
    +'<div class="daily-actions">'
    +'<button class="secondary" onclick="addAnime(\''+anime.name+'\')">+ افزودن به لیست</button>'
    +'<button class="secondary" onclick="openReview(\''+anime.name+'\')">⭐ نظر و امتیاز</button>'
    +'<button class="secondary" onclick="selectFactAnime(\''+anime.name+'\');switchTab(\'facts\')">🧠 فکت‌ها</button>'
    +'</div>'
    +'</div>'
    +'</div>';
}

/* ---------- News ---------- */
const newsData = [
  {emoji:'🎬', tag:'جدید', title:'فصل جدید Jujutsu Kaisen تایید شد', text:'استودیو MAPPA رسماً اعلام کرد که فصل سوم جوجوتسو کایسن در حال ساخت است.', date:'امروز'},
  {emoji:'🔥', tag:'پرفروش', title:'Demon Slayer رکورد فروش شکست', text:'فیلم جدید شیطان‌کش رکورد فروش بلیط در ژاپن را جابه‌جا کرد.', date:'دیروز'},
  {emoji:'⚔️', tag:'پایان', title:'Attack on Titan: فصل آخر', text:'فصل آخر Attack on Titan با استقبال بی‌نظیر طرفداران مواجه شد.', date:'۲ روز پیش'},
  {emoji:'🌊', tag:'ادامه', title:'One Piece همچنان ادامه دارد', text:'انیمه One Piece با بیش از ۱۰۰۰ قسمت همچنان پخش می‌شود.', date:'۳ روز پیش'},
  {emoji:'👁️', tag:'فیلم', title:'فیلم جدید جوجوتسو', text:'فیلم سینمایی جدید جوجوتسو کایسن در راه است.', date:'۴ روز پیش'},
  {emoji:'🍥', tag:'کلاسیک', title:'Naruto در نتفلیکس', text:'انیمه ناروتو به‌زودی به نتفلیکس اضافه می‌شود.', date:'۵ روز پیش'},
  {emoji:'🧠', tag:'جدید', title:'Steins;Gate: فصل جدید؟', text:'شایعاتی درباره فصل جدید Steins;Gate منتشر شده است.', date:'۱ هفته پیش'},
  {emoji:'🏐', tag:'ورزشی', title:'Haikyuu فصل جدید', text:'فصل جدید هاکیو با کیفیت بالاتر در حال تولید است.', date:'۱ هفته پیش'}
];
function renderNews(){
  const container = document.getElementById('newsContainer');
  if(!container) return;
  container.innerHTML =
    '<div class="news-list">'
    + newsData.map(n =>
        '<div class="news-item">'
        +'<div class="news-emoji">'+n.emoji+'</div>'
        +'<div class="news-content">'
        +'<h4><span class="news-tag">'+n.tag+'</span>'+n.title+'</h4>'
        +'<p>'+n.text+'</p>'
        +'<span class="news-date">📅 '+n.date+'</span>'
        +'</div>'
        +'</div>'
      ).join('')
    +'</div>';
}

/* ---------- Calendar ---------- */
const calendarData = {
  'شنبه': ['Black Clover 2nd Season', 'Tokyo Revengers: Santen Sensou-hen', 'Shuiro no Kamen'],
  'یکشنبه': ['One Piece', 'Ranma ½ (2024) 3rd Season', 'Dragon Ball Super: Beerus'],
  'دوشنبه': ['Doumo, Suki na Hito ni Horegusuri wo Irai sareta Majo desu.', 'Liar Game'],
  'سه‌شنبه': ['Shiotaiou no Satou-san ga Ore ni dake Amai'],
  'چهارشنبه': ['Tantei wa Mou, Shindeiru. Season 2', 'Kikansha no Mahou wa Tokubetsu desu 2nd Season'],
  'پنجشنبه': ['Tensei shitara Ken deshita 2', 'Tsuihou sareta Tensei Juukishi wa Game Chishiki de Musou suru'],
  'جمعه': ['Kusuriya no Hitorigoto (Zoku-hen)', 'Toaru Anbu no Item', 'Tougen Anki: Nikko Kegon no Taki-hen']
};
function renderCalendar(){
  const container = document.getElementById('calendarContainer');
  if(!container) return;
  container.innerHTML =
    '<div class="calendar-list">'
    + Object.entries(calendarData).map(([day, animes]) =>
        '<div class="calendar-day">'
        +'<div class="calendar-day-name">'+day+'</div>'
        +'<div class="calendar-animes">'
        + (animes.length ? animes.map(a => '<span class="calendar-anime">'+a+'</span>').join('') : '<span class="calendar-empty">—</span>')
        +'</div>'
        +'</div>'
      ).join('')
    +'</div>';
}

const minigameData = [
  {emojis:'🍥👊', answer:'Naruto'},
  {emojis:'⚔️👹', answer:'Attack on Titan'},
  {emojis:'🌊🏴‍☠️', answer:'One Piece'},
  {emojis:'👁️🖐️', answer:'Jujutsu Kaisen'},
  {emojis:'📓👻', answer:'Death Note'},
  {emojis:'🔥🗡️', answer:'Demon Slayer'},
  {emojis:'⚡💪', answer:'Solo Leveling'},
  {emojis:'👹🩸', answer:'Tokyo Ghoul'},
  {emojis:'🃏🎯', answer:'Hunter x Hunter'},
  {emojis:'🧪🤖', answer:'Fullmetal Alchemist'},
  {emojis:'🗡️⚔️', answer:'Vinland Saga'},
  {emojis:'👻🧠', answer:'Mob Psycho 100'},
  {emojis:'♟️🎭', answer:'Code Geass'},
  {emojis:'🧠⏰', answer:'Steins;Gate'},
  {emojis:'🏐⚡', answer:'Haikyuu'},
  {emojis:'🧙📗', answer:'Black Clover'},
  {emojis:'🪚👹', answer:'Chainsaw Man'},
  {emojis:'🕵️👨‍👩‍👧', answer:'Spy x Family'},
  {emojis:'⚔️👻', answer:'Bleach'},
  {emojis:'🦸💥', answer:'My Hero Academia'},
  {emojis:'⚽🔥', answer:'Blue Lock'},
  {emojis:'🌟🎤', answer:'Oshi no Ko'},
  {emojis:'🧝‍♀️🌿', answer:'Frieren'},
  {emojis:'👽👻', answer:'Dandadan'},
  {emojis:'👊😑', answer:'One Punch Man'},
  {emojis:'🐉⚡', answer:'Dragon Ball Z'},
  {emojis:'🧚🔥', answer:'Fairy Tail'},
  {emojis:'🗡️🩸', answer:'Akame ga Kill'},
  {emojis:'👽🖐️', answer:'Parasyte'},
  {emojis:'⏳👦', answer:'Erased'},
  {emojis:'🎹🌸', answer:'Your Lie in April'},
  {emojis:'⚔️🐱', answer:'Noragami'},
  {emojis:'🔫🐙', answer:'Assassination Classroom'},
  {emojis:'⏰💀', answer:'Re:Zero'},
  {emojis:'🧪🪨', answer:'Dr. Stone'},
  {emojis:'🍥🌀', answer:'Naruto'},
  {emojis:'⚔️🏰', answer:'Attack on Titan'},
  {emojis:'🌊⚓', answer:'One Piece'},
  {emojis:'👁️🌀', answer:'Jujutsu Kaisen'},
  {emojis:'📓✍️', answer:'Death Note'},
  {emojis:'🔥🌊', answer:'Demon Slayer'},
  {emojis:'⚡👑', answer:'Solo Leveling'},
  {emojis:'👹🎭', answer:'Tokyo Ghoul'},
  {emojis:'🃏🕷️', answer:'Hunter x Hunter'},
  {emojis:'🧪⚗️', answer:'Fullmetal Alchemist'},
  {emojis:'🗡️🛡️', answer:'Vinland Saga'},
  {emojis:'👻💥', answer:'Mob Psycho 100'},
  {emojis:'♟️👑', answer:'Code Geass'},
  {emojis:'🧠📱', answer:'Steins;Gate'},
  {emojis:'🏐🔥', answer:'Haikyuu'}
];
let currentMinigame = null, minigameScore = 0, minigameAnswered = false;
function initMinigame(){
  const all = [...minigameData].sort(() => Math.random() - 0.5);
  currentMinigame = all[0];
  minigameAnswered = false;
  const wrongs = minigameData.filter(m => m.answer !== currentMinigame.answer).sort(() => Math.random() - 0.5).slice(0,3).map(m => m.answer);
  const options = [currentMinigame.answer, ...wrongs].sort(() => Math.random() - 0.5);
  const container = document.getElementById('minigameContainer');
  if(!container) return;
  container.innerHTML =
    '<div class="minigame-box">'
    +'<div class="minigame-emoji">'+currentMinigame.emojis+'</div>'
    +'<div class="minigame-question">این کدوم انیمه است؟ 🤔</div>'
    +'<div class="minigame-options">'+ options.map(opt => '<button class="minigame-option" onclick="answerMinigame(this, \''+opt+'\')">'+opt+'</button>').join('') +'</div>'
    +'<div class="minigame-result" id="minigameResult"></div>'
    +'<div class="minigame-score">⭐ امتیاز: <b>'+minigameScore+'</b></div>'
    +'<button class="primary minigame-next" onclick="initMinigame()">سؤال بعدی ←</button>'
    +'</div>';
}
function answerMinigame(btn, chosen){
  if(minigameAnswered) return;
  minigameAnswered = true;
  const buttons = document.querySelectorAll('.minigame-option');
  buttons.forEach(b => b.disabled = true);
  if(chosen === currentMinigame.answer){
    btn.classList.add('correct');
    minigameScore++;
    document.getElementById('minigameResult').innerHTML = '🎉 آفرین! درست بود!';
    document.getElementById('minigameResult').style.color = 'var(--gold)';
  } else {
    btn.classList.add('wrong');
    buttons.forEach(b => { if(b.textContent === currentMinigame.answer) b.classList.add('correct'); });
    document.getElementById('minigameResult').innerHTML = '❌ اشتباه بود! جواب: '+currentMinigame.answer;
    document.getElementById('minigameResult').style.color = '#ff8888';
  }
  const scoreEl = document.querySelector('.minigame-score b');
  if(scoreEl) scoreEl.textContent = minigameScore;
}

/* ============================================================
   📖 ANIME DESCRIPTIONS — خلاصه‌های ۵-۶ خطی کامل
   ============================================================ */
const animeDescriptions = {
  'Naruto': {
    short: 'پسری سرکش با روباهی درونش که می‌خواهد هوکاگه شود.',
    long: 'در دهکده‌ی برگ، پسر جوانی به نام ناروتو اوزوماکی زندگی می‌کند که روباه نه‌دم شیطانی درونش زندانی شده است. به همین دلیل تمام اهالی دهکده از او دوری می‌کنند و او را طرد کرده‌اند. ناروتو که از تنهایی خسته شده، سوگند می‌خورد روزی قوی‌ترین نینجای دهکده یعنی هوکاگه شود تا همه به او احترام بگذارند. او در تیم ۷ کنار ساسکه و ساکورا و زیر نظر کاکاشی آموزش می‌بیند و با دوستی، رقابت و مبارزه‌های سخت بزرگ می‌شود. در این مسیر با سازمان خطرناک آکاتسوکی روبه‌رو می‌شود و حقیقت تلخ درباره‌ی خانواده و دهکده‌اش را کشف می‌کند.',
    startTip: 'از قسمت ۱ شروع کن؛ فصل اول طولانیه اما ارزشش رو داره. می‌تونی قسمت‌های فیلر رو رد کنی.'
  },
  'Attack on Titan': {
    short: 'بشریت پشت دیوارها در برابر غول‌های آدم‌خوار.',
    long: 'انسانیت برای فرار از دست غول‌های آدم‌خوار عظیم‌الجثه‌ای به نام تیتان، درون سه دیوار غول‌پیکر محاصره شده است. ارن یگر پسری است که آرزو دارد روزی به گروه شناسایی بپیوندد و از دیوارها محافظت کند. اما در یک روز سرنوشت‌ساز، دیوار شکسته می‌شود و ارن شاهد قتل عام خانواده‌اش می‌شود. او سوگند می‌خورد تمام تیتان‌ها را نابود کند و انتقام بگیرد. در این راه با رازهای هولناکی درباره‌ی ماهیت واقعی تیتان‌ها، دیوارها و تاریخ بشریت روبه‌رو می‌شود. داستان به تدریج از یک نبرد ساده به یک درام سیاسی و فلسفی درباره‌ی آزادی، قربانی و حقیقت تبدیل می‌شود.',
    startTip: 'از قسمت ۱ شروع کن. فصل اول کمی ترسناک و خشن است اما داستانش فوق‌العاده‌ست.'
  },
  'One Piece': {
    short: 'دزد دریایی کلاه‌حصیری در جستجوی گنج افسانه‌ای.',
    long: 'در دنیایی پر از دزدان دریایی، مونکی دی لوفی پسری است که آرزو دارد پادشاه دزدان دریایی شود. او کلاه حصیری معروف خود را از شانکس، یکی از چهار امپراتور دریا، به یادگار دارد. لوفی میوه‌ی گومو گومو را خورده و بدنش خاصیت لاستیکی پیدا کرده است. او با خدمه‌ای از شخصیت‌های متفاوت مثل زورو شمشیرزن، نامی ناوبر، سانجی آشپز و چوپر پزشک، سوار کشتی سانی می‌شود. هدف آن‌ها پیدا کردن گنج افسانه‌ای وان پیس است که پادشاه پیشین دزدان دریایی، گلد راجر، پنهان کرده است. در این سفر طولانی با دشمنان قدرتمندی مثل دریاسالارها، هفت warlords و امپراتورها روبه‌رو می‌شوند.',
    startTip: 'انیمه‌ای طولانیه (۱۰۰۰+ قسمت) اما هر فصل یه ماجرای جداست. از قسمت ۱ شروع کن.'
  },
  'Jujutsu Kaisen': {
    short: 'دانش‌آموزی که میزبان روح یک لعنت‌شده می‌شود.',
    long: 'یوجی ایتادوری دانش‌آموز دبیرستانی است که برای نجات دوستش، انگشت یک لعنت درجه‌ویژه را می‌خورد. این انگشت متعلق به ریومن سوکونا، پادشاه لعنت‌ها، است و حالا یوجی میزبان روح او شده است. یوجی به مدرسه‌ی فنی جوجوتسو می‌رود تا نزد گوجو ساتورو، قوی‌ترین جوجوتسوکار جهان، آموزش ببیند. او باید بقیه‌ی انگشت‌های سوکونا را پیدا کند تا بتواند سوکونا را برای همیشه نابود کند. در این راه با مگومی فوگاساکی، نوبارا کوجیساکی و جوجوتسوکارهای دیگر همراه می‌شود. اما سازمان‌های لعنت‌شده و شخصیت‌های شروری مثل ماهیتو و گتو، نقشه‌های خطرناکی برای نابودی بشریت دارند.',
    startTip: 'از قسمت ۱ شروع کن. فصل اول ۲۴ قسمته و داستانش سریع شروع می‌شه.'
  },
  'Death Note': {
    short: 'دفتری که هر اسمی در آن نوشته شود، می‌میرد.',
    long: 'لایت یاگامی دانش‌آموز نابغه‌ای است که یک دفتر مرگ مرموز پیدا می‌کند. هر کسی که نامش در این دفتر نوشته شود، در عرض ۴۰ ثانیه می‌میرد. لایت تصمیم می‌گیرد از این قدرت برای پاک کردن دنیا از جنایتکاران استفاده کند و خود را خدای دنیای جدید بنامد. اما در مقابل او کارآگاه مرموز و نابغه‌ای به نام L قرار می‌گیرد که قصد دارد قاتل را پیدا کند. نبرد ذهنی و روانی بین لایت و L به یکی از هیجان‌انگیزترین داستان‌های تاریخ انیمه تبدیل می‌شود. هر دو طرف در تلاش‌اند هویت دیگری را کشف کنند و در این راه از هیچ نقشه‌ای دریغ نمی‌کنند. سرنوشت دنیا در گرو این بازی فکری خطرناک است.',
    startTip: 'از قسمت ۱ شروع کن. این انیمه ۳۷ قسمته و پایانش یکی از بهترین‌های تاریخه.'
  },
  'Demon Slayer': {
    short: 'پسری که برای نجات خواهرش شیطان‌کش می‌شود.',
    long: 'تانجیرو کامادو پسری مهربان است که با خانواده‌اش در کوهستان زندگی می‌کند. یک شب که برای فروش زغال به شهر می‌رود، خانواده‌اش توسط شیاطین قتل‌عام می‌شوند. تنها بازمانده‌ی حادثه، خواهرش نزوکو است که به شیطان تبدیل شده اما هنوز بخشی از انسانیتش را حفظ کرده است. تانجیرو سوگند می‌خورد راهی برای تبدیل خواهرش به انسان پیدا کند. او به سپاه شیطان‌کش‌ها می‌پیوندد و زیر نظر اوروکوداکی ساکونجی، استاد تنفس آب، آموزش می‌بیند. در این سفر با زنیتسو (تنفس رعد) و اینوسکه (تنفس جانور) دوست می‌شود و با شیاطین ماه و موزان، پادشاه شیاطین، روبه‌رو می‌شود.',
    startTip: 'از قسمت ۱ شروع کن. انیمیشنش فوق‌العاده‌ست و هر فصل کوتاه‌تر از بقیه‌ست.'
  },
  'Solo Leveling': {
    short: 'ضعیف‌ترین شکارچی که قدرتی مرموز به دست می‌آورد.',
    long: 'در دنیایی که دروازه‌هایی به سیاه‌چال‌های پر از هیولا باز شده، شکارچی‌ها برای پاکسازی آن‌ها استخدام می‌شوند. سونگ جین وو ضعیف‌ترین شکارچی رتبه E است که برای تأمین هزینه‌ی درمان مادرش وارد سیاه‌چال‌ها می‌شود. در یک سیاه‌چال مرموز، او تقریباً می‌میرد اما با یک سیستم مرموز بازمی‌گردد که به او اجازه می‌دهد سطحش را بالا ببرد. او تنها کسی است که می‌تواند قدرت‌هایش را ارتقا دهد و قوی‌تر شود. حالا او با سایه‌هایش که سربازان وفادار او هستند، به شکارچی‌های قدرتمند و تهدیدهای بزرگ‌تر از سیاه‌چال‌ها می‌پردازد. راز پشت این سیستم و گذشته‌ی دنیا به تدریج فاش می‌شود.',
    startTip: 'از قسمت ۱ شروع کن. فصل اول ۱۲ قسمته و خیلی سریع اوج می‌گیره.'
  },
  'Tokyo Ghoul': {
    short: 'دانش‌آموزی که نیمه‌انسان نیمه‌غول می‌شود.',
    long: 'کن کانکی دانش‌آموز خجالتی است که عاشق کتاب خواندن و دختری به نام ریزه است. در یک قرار ملاقات، ریزه به او حمله می‌کند و معلوم می‌شود او یک غول است. در حین حادثه، اندام‌های غول به کن پیوند زده می‌شود و او تبدیل به نیمه‌انسان نیمه‌غول می‌شود. حالا کن باید بین دنیای انسان‌ها و غول‌ها زندگی کند و از خوردن گوشت انسان متنفر است. او به کافه‌ی آنتیک می‌پیوندد که پاتوق غول‌های صلح‌جو است. اما سازمان CCG که شکارچی غول‌هاست، به دنبال او می‌آید و در این راه کن با هویت جدیدش و تراژدی‌های دنیای غول‌ها روبه‌رو می‌شود. داستان تاریک و پر از خشونت است و به مسائل هویت و inhumanity می‌پردازد.',
    startTip: 'از قسمت ۱ شروع کن. فضای تاریک و خشن داره — مناسب همه نیست.'
  },
  'Hunter x Hunter': {
    short: 'پسری در جستجوی پدرش که شکارچی شده.',
    long: 'گون فریکس پسری است که در جزیره‌ی کوچکی زندگی می‌کند و آرزو دارد شکارچی شود تا پدرش جین را پیدا کند. شکارچی‌ها افرادی هستند که به دنبال چیزهای کمیاب، گنج‌ها، مجرمان و مکان‌های ناشناخته می‌گردند. گون در آزمون شکارچی با کیلوا زولدیک (قاتل حرفه‌ای)، کوراپیکا (انتقام‌جوی خاندان کوروتا)، لئوریو (دکتر آینده) و هیسوکا (دلقک مرموز) آشنا می‌شود. در این راه با قدرت نن، انرژی حیاتی که با تمرین به دست می‌آید، آشنا می‌شود. داستان به تدریج از یک ماجراجویی ساده به یک درام پیچیده درباره‌ی دوستی، انتقام و ماهیت قدرت تبدیل می‌شود. نویسنده‌ی آن، یوشیهیرو توگاشی، به خاطر بیماری چند بار مانگا را متوقف کرده اما داستان همچنان ادامه دارد.',
    startTip: 'از قسمت ۱ شروع کن. نسخه ۲۰۱۱ رو ببین — کیفیتش بهتره. ۱۴۸ قسمته.'
  },
  'Fullmetal Alchemist': {
    short: 'دو برادر در جستجوی سنگ فیلسوف.',
    long: 'ادوارد و آلفونس الریک دو برادر کیمیاگر هستند که در تلاش برای زنده کردن مادرشان، قانون مقدس کیمیاگری را می‌شکنند. در نتیجه ادوارد پای چپ و دست راستش را از دست می‌دهد و آلفونس کل بدنش را از دست می‌دهد و روحش در یک زره زندانی می‌شود. آن‌ها به دنبال سنگ فیلسوف می‌گردند تا بدن‌هایشان را بازگردانند. در این راه با هومونکولوس‌ها، موجودات مصنوعی ساخته‌شده از سنگ، و نقشه‌های شوم آن‌ها برای تبدیل کشور آمستریس به سنگ فیلسوف روبه‌رو می‌شوند. داستان به بررسی موضوعاتی مثل علم، اخلاق، جنگ و بهای پیشرفت می‌پردازد. پایان داستان یکی از بهترین و کامل‌ترین پایان‌های تاریخ انیمه است.',
    startTip: 'از قسمت ۱ شروع کن. نسخه Brotherhood رو ببین — ۶۴ قسمته و پایانش عالیه.'
  },
  'Vinland Saga': {
    short: 'جنگجویی وایکینگ در جستجوی انتقام و معنا.',
    long: 'تورفین پسری وایکینگ است که پدرش ثورس، جنگجوی افسانه‌ای، توسط آشلاد، رهبر گروهی از جنگجویان، کشته می‌شود. تورفین سوگند می‌خورد انتقام پدرش را بگیرد و به گروه آشلاد می‌پیوندد. او در این راه بزرگ می‌شود و جنگاوری ماهر می‌شود، اما به تدریج معنای واقعی انتقام و جنگ را زیر سؤال می‌برد. داستان به بررسی موضوعات عمیقی مثل فلسفه‌ی صلح، معنای زندگی و بهای خشونت می‌پردازد. فصل اول اکشن و خونین است، اما فصل دوم به یک درام فلسفی و آرام درباره‌ی کشاورزی، عشق و بخشش تبدیل می‌شود. این انیمه یکی از عمیق‌ترین آثار تاریخ انیمه است.',
    startTip: 'از قسمت ۱ شروع کن. فصل اول اکشن، فصل دوم فلسفی‌تره.'
  },
  'Mob Psycho 100': {
    short: 'پسری با قدرت‌های روانی که نمی‌خواهد از آن‌ها استفاده کند.',
    long: 'شیگئو کاگیاما، که دوستانش او را موب صدا می‌زنند، پسری است که قدرت‌های روانی عظیمی دارد. اما او نمی‌خواهد از این قدرت‌ها استفاده کند و می‌خواهد زندگی عادی یک نوجوان را داشته باشد. موب در دفتر ریتسو، یک شارلاتان که خود را استاد معنوی جا می‌زند، کار می‌کند و به او در شکار ارواح کمک می‌کند. در این راه با گروه‌های مختلفی از کاربران روانی، از جمله هفت شاخه‌ی یک سازمان مرموز، روبه‌رو می‌شود. موب باید یاد بگیرد که قدرت‌هایش را کنترل کند و در عین حال انسانیتش را حفظ کند. داستان ترکیبی از کمدی، اکشن و پیام‌های عمیق درباره‌ی خودشناسی و ارزش‌های انسانی است.',
    startTip: 'از قسمت ۱ شروع کن. کمدی و اکشن با هم — ۳ فصل کوتاه.'
  },
  'Code Geass': {
    short: 'شاهزاده‌ای تبعیدی با قدرت کنترل ذهن.',
    long: 'در دنیایی که امپراتوری بریتانیا بیشتر کشورهای جهان را فتح کرده، ژاپن به عنوان «منطقه ۱۱» مستعمره شده است. لولوش لامپرژ، شاهزاده‌ی تبعیدی بریتانیا، در ژاپن زندگی می‌کند و در یک حادثه قدرت مرموزی به نام گیس به دست می‌آورد. این قدرت به او اجازه می‌دهد به هر کسی دستور بدهد و آن شخص بدون اراده آن را اجرا کند. لولوش با نقاب «زیرو» گروهی از شورشیان ژاپنی را رهبری می‌کند تا امپراتوری بریتانیا را سرنگون کند. اما در مقابل او دوست دوران کودکی‌اش، سوزاکو کوروگی، قرار می‌گیرد که به ارتش بریتانیا پیوسته است. داستان به بررسی موضوعات پیچیده‌ای مثل سیاست، اخلاق، قربانی و انقلاب می‌پردازد.',
    startTip: 'از قسمت ۱ شروع کن. ۵۰ قسمته و یکی از بهترین پایان‌های تاریخ انیمه رو داره.'
  },
  'Steins;Gate': {
    short: 'دانشمندی که می‌تواند به گذشته پیام بفرستد.',
    long: 'رینتارو اوکابه، یک دانشمند خودخوانده و عجیب، همراه با دوستانش در یک آپارتمان کوچک در آکیهابارا روی پروژه‌های عجیب کار می‌کند. آن‌ها به طور تصادفی دستگاهی می‌سازند که می‌تواند پیام‌های متنی به گذشته بفرستد. رینتارو متوجه می‌شود که با تغییر گذشته، می‌تواند سرنوشت را عوض کند. اما هر تغییر در گذشته عواقب خطرناکی دارد و رینتارو به تدریج متوجه می‌شود که در یک حلقه‌ی زمانی گیر افتاده است. او باید برای نجات دوستانش و جلوگیری از یک فاجعه‌ی بزرگ، بارها و بارها زمان را تغییر دهد. داستان به بررسی مفاهیم پیچیده‌ای مثل سفر در زمان، خطوط زمانی موازی و بهای تغییر سرنوشت می‌پردازد.',
    startTip: 'از قسمت ۱ شروع کن. نیمه اولش آرومه اما نیمه دوم فوق‌العاده‌ست.'
  },
  'Haikyuu': {
    short: 'تیمی از والیبال که می‌خواهد قهرمان شود.',
    long: 'شویو هیناتا پسری کوتاه‌قد است که با دیدن بازی «پادشاه کوچک» در تلویزیون، عاشق والیبال می‌شود. او در دبیرستان به تیم والیبال کاراسونو می‌پیوندد و با کاگه‌یاما، پسر نابغه‌ای که به او «پادشاه زمین» می‌گویند، هم‌تیمی می‌شود. هیناتا با وجود قد کوتاهش، پرش فوق‌العاده‌ای دارد و با کاگه‌یاما یک حمله‌ی سریع و غیرقابل پیش‌بینی را ابداع می‌کنند. تیم کاراسونو به تدریج قوی‌تر می‌شود و با تیم‌های قدرتمندی مثل آئوبا جوسای، دیتِکو و شيراتوری‌زاوا روبه‌رو می‌شود. داستان درباره‌ی رشد شخصیت‌ها، دوستی، رقابت سالم و عشق به ورزش است. این انیمه یکی از بهترین انیمه‌های ورزشی تاریخ محسوب می‌شود.',
    startTip: 'از قسمت ۱ شروع کن. ۴ فصل و ۸۵ قسمته. یکی از بهترین انیمه‌های ورزشی.'
  },
  'Black Clover': {
    short: 'پسری بدون جادو که می‌خواهد جادوگر شود.',
    long: 'در دنیایی که همه مردم می‌توانند از جادو استفاده کنند، آستا پسری است که بدون هیچ جادویی به دنیا آمده است. او در یتیم‌خانه‌ای در حاشیه‌ی پادشاهی کلور بزرگ شده و آرزو دارد پادشاه جادوگران شود. در مراسم اعطای کتاب جادو، آستا کتابی با جادوی ضدجادو دریافت می‌کند که متعلق به شیطان است. او با یونو، رقیب و دوست دوران کودکی‌اش که جادوی باد دارد، وارد گروه گاوهای سیاه، یکی از گروه‌های شوالیه‌های جادویی، می‌شود. آستا با تلاش و پشتکار و بدون تسلیم شدن، با دشمنان قدرتمندی مثل چشم‌های سپید و شیاطین روبه‌رو می‌شود. داستان درباره‌ی تلاش، دوستی و شکستن محدودیت‌هاست.',
    startTip: 'از قسمت ۱ شروع کن. ۱۷۰ قسمته — کمی طولانیه اما داستانش قویه.'
  },
  'Chainsaw Man': {
    short: 'پسر فقیری که با شیطان‌ها قرارداد می‌بندد.',
    long: 'دنجی پسری فقیر و بدهکار است که برای پرداخت بدهی‌های پدرش، به عنوان شکارچی شیطان‌ها کار می‌کند. او با شیطان اره‌ای به نام پوچیتا قرارداد بسته و از او برای کشتن شیطان‌ها استفاده می‌کند. اما در یک حادثه، دنجی توسط یک شیطان کشته می‌شود و پوچیتا بدن خود را به او می‌دهد تا دنجی به عنوان «مرد اره‌ای» دوباره زنده شود. حالا دنجی عضو سازمان امنیت عمومی است و با همکارانی مثل ماکیمای مرموز، آکی هایاکاوا و پاور کار می‌کند. داستان پر از خشونت، خون و طنز سیاه است و به بررسی موضوعاتی مثل فقر، آرزو و ماهیت انسانیت می‌پردازد. انیمه با استقبال بی‌نظیری مواجه شد و فصل دوم آن در حال ساخت است.',
    startTip: 'از قسمت ۱ شروع کن. ۱۲ قسمته، سریع و خشن — مناسب همه نیست.'
  },
  'Spy x Family': {
    short: 'جاسوسی که خانواده‌ای جعلی می‌سازد.',
    long: 'در دنیایی که کشورها در آستانه‌ی جنگ هستند، جاسوسی به نام لویید فورجر مأموریت دارد به یک خانواده‌ی جعلی نفوذ کند و از یک سیاستمدار مهم محافظت کند. او باید در مدت کوتاهی همسر و فرزند پیدا کند. همسر او یور بریار، یک قاتل حرفه‌ای است که به طور تصادفی با او ازدواج می‌کند و دخترخوانده‌شان آنیا، دختری است که می‌تواند ذهن افراد را بخواند. هیچ‌کدام از این سه نفر از هویت واقعی دیگری خبر ندارند. داستان ترکیبی از کمدی، اکشن و لحظات گرم خانوادگی است. آنیا با شیطنت‌هایش و لویید با تلاش‌هایش برای ایفای نقش پدری، موقعیت‌های خنده‌داری می‌سازند. این انیمه یکی از محبوب‌ترین و پرطرفدارترین انیمه‌های اخیر است.',
    startTip: 'از قسمت ۱ شروع کن. کمدی و اکشن با هم — ۲۵ قسمته و خیلی بامزه‌ست.'
  },
  'Bleach': {
    short: 'نوجوانی که شینگامی می‌شود.',
    long: 'ایچیگو کوروساکی نوجوانی است که می‌تواند ارواح را ببیند. یک شب، شینگامی‌ای به نام روکیا کوتسوکی برای شکار یک هولو (روح شیطانی) به شهر او می‌آید. در نبردی سخت، روکیا زخمی می‌شود و برای نجات ایچیگو، قدرت‌های خود را به او منتقل می‌کند. ایچیگو تبدیل به شینگامی جایگزین می‌شود و باید از انسان‌ها در برابر هولوها محافظت کند و ارواح را به سول سوسایتی بفرستد. او به تدریج با دوستانش، از جمله چاد، اوریهیمه و ایشیدا، در این ماموریت‌ها همراه می‌شود. داستان به تدریج پیچیده‌تر می‌شود و ایچیگو با دشمنان قدرتمندی مثل سوسوکه آیزن روبه‌رو می‌شود. انیمه یکی از سه‌گانه‌ی معروف «بیگ تری» (در کنار ناروتو و وان پیس) است.',
    startTip: 'از قسمت ۱ شروع کن. ۳۶۶ قسمته — طولانیه اما داستانش قویه. فصل آخر رو حتماً ببین.'
  },
  'My Hero Academia': {
    short: 'پسری بدون قدرت در دنیای ابرقهرمانان.',
    long: 'در دنیایی که ۸۰ درصد جمعیت قدرت‌های فوق‌العاده دارند، ایزوکو میدوریا پسری است که بدون هیچ قدرتی به دنیا آمده. اما او آرزو دارد مثل آلمایت، قهرمان شماره یک، یک ابرقهرمان شود. در یک حادثه، آلمایت ایزوکو را نجات می‌دهد و قدرت خود، One For All، را به او منتقل می‌کند. ایزوکو وارد دبیرستان قهرمانی U.A. می‌شود و در کلاس 1-A با دوستان و رقبایی مثل باکوگو، تودوروکی و اوراراکا آشنا می‌شود. او باید قدرت جدیدش را کنترل کند و با دشمنان قدرتمندی مثل گروه شیطان‌ها و آلمایت‌فور‌وان روبه‌رو شود. داستان درباره‌ی رشد، دوستی و معنای واقعی قهرمانی است.',
    startTip: 'از قسمت ۱ شروع کن. ۶ فصل و ۱۳۸ قسمته. مناسب نوجوانان.'
  },
  'Blue Lock': {
    short: 'پروژه‌ای برای پیدا کردن بهترین مهاجم جهان.',
    long: 'پس از شکست تیم ملی فوتبال ژاپن در جام جهانی، فدراسیون فوتبال ژاپن پروژه‌ای به نام Blue Lock را راه‌اندازی می‌کند. هدف این پروژه، ایجاد یک مهاجم خودخواه و گلزن است که بتواند ژاپن را به قهرمانی جهان برساند. ۳۰۰ بازیکن جوان از سراسر ژاپن به یک زندان بزرگ دعوت می‌شوند تا در رقابت‌های سختی شرکت کنند. یوایچی ایساگی، مهاجم تیم دبیرستان، یکی از این بازیکنان است. در این پروژه، بازیکنان باید با هم رقابت کنند و تنها بهترین‌ها باقی بمانند. داستان درباره‌ی خودخواهی، رقابت، فشار روانی و تلاش برای رسیدن به قله‌ی فوتبال است. این انیمه یکی از محبوب‌ترین انیمه‌های ورزشی اخیر است.',
    startTip: 'از قسمت ۱ شروع کن. ۲۴ قسمته. ورزشی و هیجان‌انگیز.'
  },
  'Oshi no Ko': {
    short: 'دوقلوهایی که رازهای دنیای آیدول‌ها را کشف می‌کنند.',
    long: 'گورو آمایا، پزشک متخصص زایمان، طرفدار سرسخت آیدول افسانه‌ای آی هوشینو است. وقتی آی برای زایمان به بیمارستان او می‌آید، گورو به قتل می‌رسد و به عنوان نوزاد دوقلوی آی، به نام آکوا، دوباره متولد می‌شود. خواهر دوقلوی او، روبی، نیز در واقع روح یک بیمار دیگر است. آی هوشینو مدت کوتاهی بعد از تولد بچه‌ها کشته می‌شود و آکوا و روبی سوگند می‌خورند قاتل مادرشان را پیدا کنند. آن‌ها وارد دنیای سرگرمی و آیدول‌ها می‌شوند تا به این هدف برسند. داستان به بررسی تاریکی‌های صنعت سرگرمی، دروغ‌ها و نقاب‌هایی که افراد می‌گذارند می‌پردازد. این انیمه یکی از بحث‌برانگیزترین و جذاب‌ترین انیمه‌های اخیر است.',
    startTip: 'از قسمت ۱ شروع کن. ۱۱ قسمته. درام و معمایی — پایانش غافلگیرکننده‌ست.'
  },
  'Frieren': {
    short: 'جادوگری که بعد از مرگ دوستانش سفر می‌کند.',
    long: 'فریرن، یک جادوگر الف که هزاران سال عمر می‌کند، یکی از اعضای گروه قهرمانانی بود که پادشاه شیاطین را شکست دادند. بعد از مرگ هیمل، قهرمان گروه، فریرن متوجه می‌شود که چقدر زمان کوتاهی را با دوستانش گذرانده و چقدر از آن‌ها نمی‌دانسته. او سفری جدید را آغاز می‌کند تا دنیا را بشناسد و معنای زندگی و دوستی را بفهمد. در این سفر با فِرن، شاگردش، و اشتارک، جنگجوی جوان، همراه می‌شود. داستان آرام و فلسفی است و به بررسی موضوعاتی مثل زمان، فقدان، خاطرات و ارزش لحظه‌ها می‌پردازد. این انیمه یکی از تحسین‌شده‌ترین و زیباترین انیمه‌های سال‌های اخیر است.',
    startTip: 'از قسمت ۱ شروع کن. ۲۸ قسمته. آرام و فلسفی — برای وقتایی که حوصله‌ی اکشن نداری.'
  },
  'Dandadan': {
    short: 'دختری که به ارواح اعتقاد دارد و پسری که به بیگانه‌ها.',
    long: 'مومو آیاسه، دختری که به ارواح و فراطبیعی اعتقاد دارد، و اوکاکون، پسری که به بیگانه‌ها و بشقاب‌پرنده‌ها اعتقاد دارد، در یک مدرسه با هم آشنا می‌شوند. آن‌ها با هم شرط می‌بندند و در نهایت هر دو با پدیده‌های عجیبی روبه‌رو می‌شوند. داستان پر از ماجراهای عجیب و غریب، موجودات فراطبیعی و بیگانه‌هاست. در این راه، آن‌ها با دوستان جدیدی آشنا می‌شوند و با دشمنان قدرتمندی روبه‌رو می‌شوند. داستان ترکیبی از کمدی، اکشن، عاشقانه و فانتزی است و سبک منحصربه‌فردی دارد. این انیمه یکی از پرانرژی‌ترین و بامزه‌ترین انیمه‌های اخیر است.',
    startTip: 'از قسمت ۱ شروع کن. ۱۲ قسمته. بامزه و پرانرژی.'
  },
  'One Punch Man': {
    short: 'قهرمانی که با یک مشت همه را شکست می‌دهد.',
    long: 'سایتاما مردی است که بعد از سه سال تمرین شدید، قدرت مطلق به دست آورده است. او می‌تواند هر دشمنی را با یک مشت شکست دهد. اما این قدرت برای او خسته‌کننده شده و به دنبال هیجان و دشمنی است که بتواند با او بجنگد. سایتاما به عنوان یک قهرمان حرفه‌ای ثبت‌نام می‌کند و با شاگردش جینوس، یک سایبورگ، در انجمن قهرمانان فعالیت می‌کند. داستان پر از اکشن، کمدی و طنز است و به بررسی موضوعاتی مثل قدرت، شهرت و معنای قهرمانی می‌پردازد. انیمه با استقبال بی‌نظیری مواجه شد و فصل دوم آن نیز پخش شده است.',
    startTip: 'از قسمت ۱ شروع کن. ۲ فصل و ۲۴ قسمته. کمدی و اکشن.'
  },
  'Dragon Ball Z': {
    short: 'جنگجویی که از سیاره‌ای دیگر به زمین آمده.',
    long: 'گوکو، جنگجویی که از سیاره‌ی سیایان به زمین آمده، همراه با دوستانش از زمین در برابر دشمنان قدرتمند محافظت می‌کند. داستان با ورود برادر گوکو، رادیتز، آغاز می‌شود و راز گذشته‌ی گوکو فاش می‌شود. گوکو و دوستانش با دشمنان قدرتمندی مثل فریزا، سل، و بوو روبه‌رو می‌شوند. در این راه، گوکو به قدرت‌های جدیدی مثل سوپر سیایان دست پیدا می‌کند. داستان پر از مبارزه‌های نفس‌گیر، دوستی و تلاش برای محافظت از عزیزان است. این انیمه یکی از کلاسیک‌ترین و محبوب‌ترین انیمه‌های تاریخ است و تأثیر زیادی بر فرهنگ انیمه داشته است.',
    startTip: 'از قسمت ۱ شروع کن. ۲۹۱ قسمته. کلاسیک و پرانرژی.'
  },
  'Fairy Tail': {
    short: 'گیلد جادوگری که به دنبال پدرش می‌گردد.',
    long: 'لوسی هارتفیلیا، جادوگری که آرزو دارد عضو گیلد افسانه‌ای Fairy Tail شود، با ناتسو دراگنیل، جادوگر آتش و اژدهاکش، آشنا می‌شود. ناتسو او را به گیلد می‌آورد و لوسی به عنوان جادوگر ستاره‌ها به گیلد می‌پیوندد. آن‌ها با هم‌تیمی‌هایشان، گری، ارزا، وندی و بقیه، ماموریت‌های مختلفی را انجام می‌دهند. گیلد Fairy Tail به خاطر قدرت و دوستی‌اش معروف است و اعضایش همیشه در کنار هم می‌ایستند. داستان پر از ماجراهای جادویی، دوستی و مبارزه با دشمنان قدرتمند است. این انیمه یکی از محبوب‌ترین انیمه‌های ماجراجویی و فانتزی است.',
    startTip: 'از قسمت ۱ شروع کن. ۳۲۸ قسمته. پرانرژی و خنده‌دار.'
  },
  'Akame ga Kill': {
    short: 'گروهی از قاتلان که با فساد می‌جنگند.',
    long: 'تاتسومی پسری از روستایی فقیر است که برای پیدا کردن پول به پایتخت می‌رود. او در آنجا با فساد و ظلم اشراف روبه‌رو می‌شود و تصمیم می‌گیرد به گروهی از قاتلان به نام Night Raid بپیوندد. این گروه قصد دارد وزیر اعظم فاسد و حامیانش را سرنگون کند. اعضای Night Raid هر کدام سلاح‌های افسانه‌ای خاصی به نام Teigu دارند. داستان پر از اکشن، خون و تراژدی است و مرگ شخصیت‌های اصلی یکی از ویژگی‌های بارز آن است. این انیمه یکی از تلخ‌ترین و احساسی‌ترین انیمه‌های اکشن است.',
    startTip: 'از قسمت ۱ شروع کن. ۲۴ قسمته. تراژیک و هیجان‌انگیز.'
  },
  'Parasyte': {
    short: 'پسری که دستش با یک انگل بیگانه یکی می‌شود.',
    long: 'شینیچی ایزومی نوجوانی است که در یک شب، انگل بیگانه‌ای به نام میگی وارد بدنش می‌شود. میگی قصد دارد مغز شینیچی را تصاحب کند اما در آخرین لحظه، به دست راست او منتقل می‌شود. حالا شینیچی و میگی باید در کنار هم زندگی کنند و با انگل‌های دیگری که مغز انسان‌ها را تصاحب کرده‌اند، بجنگند. داستان به بررسی موضوعات عمیقی مثل هویت، انسانیت، بقا و معنای زندگی می‌پردازد. شینیچی به تدریج تغییر می‌کند و با مسائل اخلاقی پیچیده‌ای روبه‌رو می‌شود. این انیمه یکی از فلسفی‌ترین و ترسناک‌ترین انیمه‌های علمی‌تخیلی است.',
    startTip: 'از قسمت ۱ شروع کن. ۲۴ قسمته. ترسناک و فلسفی.'
  },
  'Erased': {
    short: 'مردی که به گذشته سفر می‌کند تا قتل‌ها را جلوگیری کند.',
    long: 'ساتورو فوجینوما، مردی ۲۹ ساله و مانگاکای ناموفق، توانایی عجیبی دارد: هر وقت اتفاق بدی در اطرافش می‌افتد، او به چند دقیقه قبل برمی‌گردد. یک روز، مادرش به قتل می‌رسد و ساتورو به طور تصادفی به دوران دبیرستانش، ۱۸ سال قبل، برمی‌گردد. او متوجه می‌شود که می‌تواند از قتل‌های زنجیره‌ای دختران در شهرش جلوگیری کند. ساتورو باید قاتل را پیدا کند و جان دوستانش را نجات دهد. داستان پر از تعلیق، معما و احساسات است و به بررسی موضوعاتی مثل گناه، مسئولیت و امید می‌پردازد.',
    startTip: 'از قسمت ۱ شروع کن. ۱۲ قسمته. معمایی و احساسی.'
  },
  'Your Lie in April': {
    short: 'پیانیستی که دیگر نمی‌تواند موسیقی بنوازد.',
    long: 'کوسی آریما، پیانیست نابغه‌ای بود که در مسابقات مختلف برنده می‌شد. اما بعد از مرگ مادرش، او توانایی شنیدن صدای پیانو را از دست می‌دهد و دیگر نمی‌تواند بنوازد. یک روز، کائوری میازونو، ویولونیست پرانرژی و آزاد، وارد زندگی او می‌شود. کائوری کوسی را متقاعد می‌کند که دوباره به دنیای موسیقی برگردد. داستان درباره‌ی عشق، موسیقی، فقدان و رشد شخصیت است. این انیمه یکی از احساسی‌ترین و زیباترین انیمه‌های عاشقانه است و پایان آن یکی از تأثیرگذارترین پایان‌های تاریخ انیمه محسوب می‌شود.',
    startTip: 'از قسمت ۱ شروع کن. ۲۲ قسمته. احساسی و عاشقانه.'
  },
  'Noragami': {
    short: 'خدایی که می‌خواهد معبد خودش را بسازد.',
    long: 'یاتو خدایی است که آرزو دارد معبد خودش را بسازد و شناخته شود. او برای این کار، کارهای پاره‌وقت انجام می‌دهد و هر بار ۵ ین می‌گیرد. یک روز، او با هیوری، دختری که روحش از بدنش جدا شده، آشنا می‌شود. یاتو هیوری را استخدام می‌کند تا در کارهایش به او کمک کند. آن‌ها با هم با ارواح و شیاطین مختلفی روبه‌رو می‌شوند. داستان پر از اکشن، فانتزی، کمدی و لحظات احساسی است. این انیمه یکی از محبوب‌ترین انیمه‌های فانتزی است.',
    startTip: 'از قسمت ۱ شروع کن. ۲ فصل و ۲۵ قسمته. اکشن، فانتزی و کمدی.'
  },
  'Assassination Classroom': {
    short: 'کلاسی که باید معلمشان را بکشند.',
    long: 'کلاس ۳-E، بدترین کلاس دبیرستان کونوگیگائوکا، معلم جدیدی به نام کورو سنسی دارد. کورو سنسی یک موجود زردرنگ و مرموز است که قدرت‌های فوق‌العاده‌ای دارد. او اعلام می‌کند که تا یک سال دیگر زمین را نابود می‌کند، مگر اینکه دانش‌آموزان کلاس ۳-E او را بکشند. دولت ژاپن به دانش‌آموزان سلاح‌های مخصوصی می‌دهد تا کورو سنسی را از بین ببرند. اما کورو سنسی به عنوان معلم، به دانش‌آموزان کمک می‌کند تا در درس‌هایشان پیشرفت کنند. داستان ترکیبی از کمدی، اکشن و احساسات است و به بررسی موضوعاتی مثل آموزش، دوستی و ارزش زندگی می‌پردازد.',
    startTip: 'از قسمت ۱ شروع کن. ۲ فصل و ۴۷ قسمته. بامزه و احساسی.'
  },
  'Re:Zero': {
    short: 'پسری که هر بار می‌میرد و به عقب برمی‌گردد.',
    long: 'سوبارو ناتسوکی، پسری معمولی، به طور ناگهانی به دنیایی فانتزی منتقل می‌شود. در آنجا با دختری نیمه‌الف به نام امیلیا آشنا می‌شود و تصمیم می‌گیرد به او کمک کند. اما سوبارو متوجه می‌شود که توانایی عجیبی دارد: هر بار که می‌میرد، به زمان مشخصی برمی‌گردد. این توانایی به او اجازه می‌دهد تا اشتباهاتش را جبران کند و از مرگ‌های بیشتر جلوگیری کند. اما هر بار مردن، فشار روانی زیادی به او وارد می‌کند. داستان به بررسی موضوعات عمیقی مثل مرگ، ترس، عشق و معنای زندگی می‌پردازد. این انیمه یکی از محبوب‌ترین و بحث‌برانگیزترین انیمه‌های اخیر است.',
    startTip: 'از قسمت ۱ شروع کن. ۲ فصل و ۵۰ قسمته. درام و روان‌شناختی.'
  },
  'Dr. Stone': {
    short: 'دانشمندی که می‌خواهد تمدن را بازسازی کند.',
    long: 'سنکو ایشیگامی، دانشمند نابغه‌ی دبیرستانی، در روزی که قصد داشت به دوستش اعلام عشق کند، توسط یک پرتو مرموز به مدت ۳۷۰۰ سال تبدیل به سنگ شد. وقتی از سنگ خارج می‌شود، متوجه می‌شود که تمام بشریت به سنگ تبدیل شده‌اند. سنکو تصمیم می‌گیرد با استفاده از علم، تمدن انسانی را از نو بسازد. او با دوستش تایجو، که به خاطر قدرت بدنی‌اش زودتر از سنگ خارج شده، متحد می‌شود. آن‌ها با چالش‌های مختلفی مثل ساخت وسایل، تولید غذا و مبارزه با دشمنان روبه‌رو می‌شوند. داستان درباره‌ی علم، پیشرفت، دوستی و امید به آینده است.',
    startTip: 'از قسمت ۱ شروع کن. ۳ فصل و ۷۱ قسمته. علمی‌تخیلی و آموزشی.'
  }
};

/* ---------- Render All Cards ---------- */
function renderAllCards(){
  const container = document.getElementById('allCards');
  if(!container) return;
  container.innerHTML = animeDatabase.map(a => {
    const posterClass = ['', 'p2', 'p3', 'p4'][Math.floor(Math.random() * 4)];
    const emoji = getEmoji(a.name);
    const imdb = getImdbRating(a.name);
    const score = imdb ? imdb.toFixed(1) : '8.0';
    const scoreLabel = imdb ? 'IMDb ' : '★ ';
    return `
      <article class="anime">
        <div class="poster ${posterClass}">
          <span class="score">${scoreLabel}${score}</span>
          ${emoji}
        </div>
        <div class="info">
          <h3>${a.name}</h3>
          <div class="meta">${a.genres.join(' · ')}</div>
          <button onclick="addAnime('${a.name}')">+ افزودن به لیست من</button>
          <button onclick="openReview('${a.name}')">⭐ نظر و امتیاز</button>
          <button onclick="openDescription('${a.name}')" style="background:color-mix(in srgb,var(--purple) 15%,transparent);border-color:color-mix(in srgb,var(--purple) 40%,transparent);">📖 خلاصه</button>
          <div class="meta rating-label"></div>
        </div>
      </article>
    `;
  }).join('');
  setTimeout(loadRealPosters, 100);
  setTimeout(updateRatingLabels, 200);
}

function openDescription(name){
  const desc = animeDescriptions[name];
  if(!desc){ toast('توضیحی برای این انیمه ثبت نشده'); return; }
  const anime = animeDatabase.find(a => a.name === name) || {name: name, genres: []};
  const posterClasses = ['', 'p2', 'p3', 'p4'];
  const posterClass = posterClasses[Math.floor(Math.random() * 4)];
  const emoji = getEmoji(name);
  const list = reviews[name] || [];
  let avg = 0;
  if(list.length){ avg = list.reduce((s,r) => s + Number(r.rating), 0) / list.length; }
  document.getElementById('dialog').innerHTML =
    '<div class="review-title"><div><span>📖</span> <strong>' + escapeHTML(name) + '</strong></div><button class="close-x" onclick="closeModal()">✕</button></div>' +
    '<div class="desc-hero">' +
      '<div class="desc-poster ' + posterClass + '">' + emoji + '</div>' +
      '<div class="desc-info">' +
        '<h3>' + escapeHTML(name) + '</h3>' +
        '<div class="meta">' + (anime.genres ? anime.genres.join(' · ') : '') + '</div>' +
        (avg ? '<span class="desc-score">⭐ ' + avg.toFixed(1) + ' از ۱۰ · ' + list.length + ' نظر</span>' : '<span class="desc-score">هنوز امتیازی ثبت نشده</span>') +
      '</div>' +
    '</div>' +
    '<div class="desc-body">' + desc.long + '</div>' +
    '<div class="desc-tags">' + (anime.genres ? anime.genres.map(g => '<span class="desc-tag">' + escapeHTML(g) + '</span>').join('') : '') + '</div>' +
    '<div class="desc-actions">' +
      '<button class="primary" onclick="addAnime(\'' + name + '\');closeModal();">+ افزودن به لیست</button>' +
      '<button class="secondary" onclick="closeModal();openReview(\'' + name + '\')">⭐ نظر و امتیاز</button>' +
      '<button class="secondary" onclick="closeModal();selectFactAnime(\'' + name + '\');switchTab(\'facts\')">🧠 فکت‌ها</button>' +
    '</div>' +
    '<div class="desc-tip">💡 <b>نکته شروع:</b> ' + desc.startTip + '</div>';
  document.getElementById('modal').classList.add('show');
}

/* ---------- Slider & Home Rows ---------- */
let currentSlide = 0;
let slideInterval = null;

function initSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  // وصل کردن بنرهای افقی به اسلایدر
  const bannerMap = [
    'images/banner-jjk.jpg',
    'images/banner-aot.jpg',
    'images/banner-onepiece.jpg',
    'images/banner-demonslayer.jpg'
  ];

  slides.forEach((slide, i) => {
    if (bannerMap[i]) {
      slide.style.backgroundImage = `url('${bannerMap[i]}')`;
    }
  });

  const dotsContainer = document.getElementById('sliderDots');
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dot.onclick = () => goToSlide(i);
      dotsContainer.appendChild(dot);
    });
  }
  startSlideAuto();
}
function goToSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.slider-dots span');
  if (!slides.length) return;
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  slides[index].classList.add('active');
  if (dots[index]) dots[index].classList.add('active');
  currentSlide = index;
}
function nextSlide() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  goToSlide((currentSlide + 1) % slides.length);
  restartSlideAuto();
}
function prevSlide() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  goToSlide((currentSlide - 1 + slides.length) % slides.length);
  restartSlideAuto();
}
function startSlideAuto() {
  if (slideInterval) clearInterval(slideInterval);
  slideInterval = setInterval(() => {
    const slides = document.querySelectorAll('.hero-slide');
    if (!slides.length) return;
    goToSlide((currentSlide + 1) % slides.length);
  }, 5000);
}
function restartSlideAuto() {
  if (slideInterval) clearInterval(slideInterval);
  startSlideAuto();
}

function renderAnimeRow(containerId, animes) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = animes.map(a => {
    const posterClass = ['', 'p2', 'p3', 'p4'][Math.floor(Math.random() * 4)];
    const emoji = getEmoji(a.name);
    const posterUrl = animePosters[a.name];
    const imdb = getImdbRating(a.name);
    const score = imdb ? imdb.toFixed(1) : '8.0';
    const scoreLabel = imdb ? 'IMDb ' : '★ ';
    return `
      <div class="anime-card-h" onclick="openDescription('${a.name}')">
        <div class="poster ${posterClass}">
          ${posterUrl ? `<img src="${posterUrl}" alt="${a.name}" loading="lazy" onerror="this.remove()">` : ''}
          <span class="score">${scoreLabel}${score}</span>
          ${emoji}
        </div>
        <div class="info">
          <h3>${a.name}</h3>
          <div class="meta">${(a.genres || []).join(' · ')}</div>
        </div>
      </div>
    `;
  }).join('');
}

function loadHomeRows() {
  if (typeof animeDatabase === 'undefined') return;
  const newest = [...animeDatabase].slice(-8).reverse();
  renderAnimeRow('rowNewest', newest);
  const top = [...animeDatabase].sort((a, b) => (getImdbRating(b.name) || 0) - (getImdbRating(a.name) || 0)).slice(0, 8);
  renderAnimeRow('rowTop', top);
  const requested = [...animeDatabase].sort(() => Math.random() - 0.5).slice(0, 8);
  renderAnimeRow('rowRequested', requested);
  const exciting = animeDatabase.filter(a => a.genres && a.genres.includes('اکشن')).slice(0, 8);
  renderAnimeRow('rowExciting', exciting);
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  loadHomeRows();
  renderAllCards();
  updateRatingLabels();
  renderList();
  renderFactsSelector();
  renderAchievements();
  renderFullStats();
  renderNews();
  renderCalendar();
  initMinigame();
  updateHomeStats();
  initGlobalSearch();
  createParticles();
  initBackgroundMusic();
  setTimeout(checkAchievements, 500);
  document.querySelectorAll('.sound-btn').forEach(b => b.classList.toggle('muted', !soundEnabled));
  document.addEventListener('click', e => { if(e.target.closest('button')) playSound('click'); });
});
