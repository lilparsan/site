/* =====================================================================
   EDIT YOUR SITE HERE  (links, phone, milestones, projects, translations)
   ===================================================================== */

/* 1) PAGE LINKS – file names or full URLs.
      On GitHub Pages: https://YOUR-USERNAME.github.io/YOUR-REPO/<file> */
const PAGES = {
  home:       'index.html',
  milestones: 'milestones.html',
  projects:   'projects.html',
  contact:    'contact.html'
};

/* 2) SOCIAL LINKS */
const SOCIALS = [
  { name:'GitHub',    url:'https://github.com/lilparsan',    icon:'github' },
  { name:'Instagram', url:'https://instagram.com/webparsan', icon:'instagram' },
  { name:'Telegram',  url:'https://t.me/webparsan',          icon:'telegram' }
];
const TELEGRAM_USERNAME = '@webparsan';
const TELEGRAM_URL      = 'https://t.me/webparsan';

/* 3) PHONE NUMBER (contact page) */
const PHONE_DISPLAY = '+98 903 556 6939 ';  // shown on the page
const PHONE_TEL     = '+989035566939';     // used by the Call button (no spaces)

/* 4) MILESTONES – ids refer to the texts in section 6 (m1t = tag, m1h = title, m1d = description).
      To add one, add 'm5' here and m5t / m5h / m5d rows below. */
const MILESTONES = ['m1','m2','m3','m4'];

/* 5) PROJECTS – [title, description, live URL, image path or '' (gradient), colour 1, colour 2]
      Screenshot example: put a file in assets/projects/ and write 'assets/projects/p1.jpg' (1200x700) */
const PROJECTS = [
  ['Kalite Kara',           'My first website I made for my dad, I was so excited to learn WordPress.',     'https://kalitekara.ir', 'assets/project/kalitekara.png', '#a9dfe0ff', '#6b9fa6'],
  ['IT Metaco',             'It was my second project, I made my first online shop that sells laptops.',         'https://itmetaco.com', 'assets/project/itmetaco.png', '#cde7e8', '#84ced1'],
  ['Barbod Institute',      'After that I made a website for my English institute, I have many memories from there :)',          'https://barbodinstitute.ir', 'assets/project/barbodinstitute.png', '#84ced1', '#c9a57a'],
  ['Mobile Saraei',         'This is another successful project I made for one of my clients that sells Chinese phones and accessories.',         'https://mobilesaraei.ir', 'assets/project/mobilesaraei.png', '#5fb3b8', '#d9e3e1']
];

/* 6) TRANSLATIONS – [key, English, فارسی, العربية]. {y} = current year. */
const LANGS = [['en','English'],['fa','فارسی'],['ar','العربية']];
const DICT = [
 ['name','Parsan','پارسان','بارسان'],
 ['home','Home','خانه','الرئيسية'],
 ['milestones','Milestones','نقاط عطف','المحطات المهمة'],
 ['projects','Projects','پروژه‌ها','المشاريع'],
 ['contact','Contact','تماس','تواصل'],
 ['language','Language','زبان','اللغة'],
 ['theme','Toggle light / dark theme','تغییر پوستهٔ روشن / تاریک','تبديل الوضع الفاتح / الداكن'],
 ['home_title','Parsan — WordPress & Elementor Pro Web Designer','پارسان — طراح وب‌سایت وردپرس و المنتور پرو','بارسان — مصمم مواقع ووردبريس وإلمنتور برو'],
 ['badge','Available for new projects','آمادهٔ همکاری در پروژه‌های جدید','متاح لمشاريع جديدة'],
 ['intro','I build stunning WordPress websites with Elementor Pro, designed with Google Material UI principles and polished in Photoshop. Making the web clearer and more beautiful since 2023.','من وب‌سایت‌های خیره‌کنندهٔ وردپرس را با المنتور پرو می‌سازم؛ طراحی‌شده بر پایهٔ اصول متریال دیزاین گوگل و پرداخت‌شده با فتوشاپ. از سال ۲۰۲۳ در مسیر ساختن وبی روشن‌تر و زیباتر.','أصمّم مواقع ووردبريس مذهلة باستخدام إلمنتور برو، وفق مبادئ Material Design من جوجل، وأصقلها بفوتوشوب. منذ عام 2023 وأنا أجعل الويب أوضح وأجمل.'],
 ['cta1','View my projects','مشاهدهٔ پروژه‌ها','عرض مشاريعي'],
 ['cta2','Get in touch','ارتباط با من','تواصل معي'],
 ['chip1','WordPress','وردپرس','ووردبريس'],
 ['chip2','Elementor Pro','المنتور پرو','إلمنتور برو'],
 ['chip3','Material UI','متریال یوآی','Material UI'],
 ['chip4','Photoshop','فتوشاپ','فوتوشوب'],
 ['ms_sub','The path from first WordPress theme to a full design workflow.','مسیری از نخستین قالب وردپرس تا یک روند کاری کامل در طراحی.','رحلة من أول قالب ووردبريس إلى سير عمل تصميم متكامل.'],
 ['pr_sub1','Five recent builds.','پنج پروژهٔ اخیر.','خمسة من مشاريعي الأخيرة.'],
 ['pr_sub2','Selected builds. Each Live badge opens the website.','نمونه‌کارهای منتخب. هر نشان «آنلاین» وب‌سایت را باز می‌کند.','أعمال مختارة. تفتح شارة «مباشر» الموقع.'],
 ['live','Live','آنلاین','مباشر'],
 ['connect_h','Let’s build something together','بیایید با هم چیزی بسازیم','لنبنِ شيئًا معًا'],
 ['connect_p','Find me on these platforms.','مرا در این شبکه‌ها پیدا کنید.','تجدونني على هذه المنصات.'],
 ['contact_page','Contact page','صفحهٔ تماس','صفحة التواصل'],
 ['say_hello','Say hello','سلام بگویید','ألقِ التحية'],
 ['contact_p','The fastest way to reach me is Telegram. Tell me about your website and I will reply as soon as I can.','سریع‌ترین راه ارتباط با من تلگرام است. دربارهٔ وب‌سایتتان بگویید تا در نخستین فرصت پاسخ دهم.','أسرع طريقة للتواصل معي هي تلغرام. أخبرني عن موقعك وسأردّ عليك في أقرب وقت.'],
 ['open_tg','Open Telegram','باز کردن تلگرام','فتح تلغرام'],
 ['copy','Copy username','کپی نام کاربری','نسخ اسم المستخدم'],
 ['copied','Copied','کپی شد','تم النسخ'],
 ['user_label','Username:','نام کاربری:','اسم المستخدم:'],
 ['phone_label','Phone','شمارهٔ تماس','رقم الهاتف'],
 ['call','Call me','تماس تلفنی','اتصل بي'],
 ['bub1','Hi Parsan! I need a new website.','سلام پارسان! یک وب‌سایت جدید می‌خواهم.','مرحبًا بارسان! أحتاج إلى موقع جديد.'],
 ['bub2','Hello! Tell me about your project.','سلام! دربارهٔ پروژه‌تان بگویید.','أهلًا! حدّثني عن مشروعك.'],
 ['others','Other places to find me','مرا در جاهای دیگر هم ببینید','أماكن أخرى تجدونني فيها'],
 ['rights','© {y} Parsan. All rights reserved.','© {y} پارسان. همهٔ حقوق محفوظ است.','© {y} بارسان. جميع الحقوق محفوظة.'],
 ['top','Back to top','بازگشت به بالا','العودة إلى الأعلى'],
 ['m1t','2023','۲۰۲۳','2023'],
 ['m1h','Started building with WordPress','شروع کار با وردپرس','بداية العمل مع ووردبريس'],
 ['m1d','Launched my first client sites and learned CMS-based web design from the ground up.','نخستین وب‌سایت‌های مشتریان را راه‌اندازی کردم و طراحی وب مبتنی بر CMS را از پایه آموختم.','أطلقتُ أولى مواقع العملاء وتعلّمتُ تصميم الويب المبني على أنظمة إدارة المحتوى من الأساس.'],
 ['m2t','Next step','گام بعدی','الخطوة التالية'],
 ['m2h','Mastered Elementor Pro','تسلط بر المنتور پرو','إتقان إلمنتور برو'],
 ['m2d','Moved to visual page building: custom layouts, dynamic content and fast, responsive pages.','به صفحه‌سازی بصری روی آوردم: چیدمان‌های سفارشی، محتوای پویا و صفحه‌های سریع و واکنش‌گرا.','انتقلتُ إلى بناء الصفحات بصريًا: تخطيطات مخصّصة ومحتوى ديناميكي وصفحات سريعة ومتجاوبة.'],
 ['m3t','Next step','گام بعدی','الخطوة التالية'],
 ['m3h','Adopted Google Material design','به‌کارگیری متریال دیزاین گوگل','اعتماد Material Design من جوجل'],
 ['m3d','Brought tonal color, clear type and consistent components into every project.','رنگ‌های هم‌خانواده، تایپوگرافی روشن و اجزای یکپارچه را وارد همهٔ پروژه‌ها کردم.','أدخلتُ الألوان المتدرجة والخطوط الواضحة والمكوّنات المتسقة في كل مشروع.'],
 ['m4t','Today','امروز','اليوم'],
 ['m4h','Custom visuals with Photoshop','تصاویر اختصاصی با فتوشاپ','عناصر بصرية مخصّصة بفوتوشوب'],
 ['m4d','Editing photos and crafting graphic elements so each site has its own identity.','ویرایش عکس و ساخت عناصر گرافیکی تا هر وب‌سایت هویت خاص خودش را داشته باشد.','أحرّر الصور وأصمّم العناصر الرسومية ليحمل كل موقع هويته الخاصة.']
];

/* ===================== Engine (no need to edit below) ===================== */
const I18N={en:{},fa:{},ar:{}};
DICT.forEach(([k,e,f,a])=>{I18N.en[k]=e;I18N.fa[k]=f;I18N.ar[k]=a});
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const root=document.documentElement;
let lang=store.get('lang')||'en';
const t=k=>(I18N[lang]&&I18N[lang][k])||I18N.en[k]||k;
const ICON=n=>`https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/${n}.svg`;
const here=location.pathname.split('/').pop()||'index.html';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const svg=(d,x='')=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${x}>${d}</svg>`;
const IC={
  home:'<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
  milestones:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  projects:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
  contact:'<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1.1-4.4A8 8 0 1 1 21 12z"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'
};

/* SVG filter used by the liquid-glass refraction (Chromium) */
if(!document.getElementById('lg')) document.body.insertAdjacentHTML('afterbegin',
 `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lg" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="3" result="n"/><feGaussianBlur in="n" stdDeviation="2" result="b"/><feDisplacementMap in="SourceGraphic" in2="b" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`);

function dock(){
  const tab=k=>{const on=here===PAGES[k]||(k==='home'&&here==='index.html');
    return `<a href="${PAGES[k]}" aria-label="${t(k)}" ${on?'aria-current="page"':''} class="tab flex h-10 items-center gap-2 rounded-full px-3 md:px-4 ${on?'bg-pri text-onpri':'text-ink hover:bg-sec'}">${svg(IC[k])}<span class="hidden md:inline">${t(k)}</span></a>`};
  return `
  <nav class="glass glass-lens pointer-events-auto flex items-center gap-1 rounded-full p-1.5 text-sm font-semibold" aria-label="Main">
    <!-- LOGO: assets/logo.png (class logo-mark) -->
    <a href="${PAGES.home}" aria-label="${t('name')}" class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pric text-onpric"><img class="logo-mark" src="assets/logo.png" alt=""></a>
    ${tab('home')}${tab('milestones')}${tab('projects')}${tab('contact')}
    <span class="mx-1 h-6 w-px bg-line" aria-hidden="true"></span>
    <button data-act="lang" aria-label="${t('language')}" aria-haspopup="true" class="tab grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-sec">${svg(IC.globe)}</button>
    <button data-act="theme" aria-label="${t('theme')}" class="tab grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-sec"><span class="i-moon">${svg(IC.moon)}</span><span class="i-sun">${svg(IC.sun)}</span></button>
  </nav>
  <div id="langmenu" class="glass glass-lens pointer-events-auto fixed bottom-24 left-1/2 w-48 -translate-x-1/2 flex-col gap-1 rounded-3xl p-2" role="menu">
    ${LANGS.map(([c,n])=>`<button role="menuitem" data-act="setlang" data-lang="${c}" lang="${c}" class="tab flex items-center justify-between rounded-2xl px-4 py-3 text-start font-semibold ${c===lang?'bg-pri text-onpri':'hover:bg-sec'}"><span>${n}</span>${c===lang?'✓':''}</button>`).join('')}
  </div>`;
}

function motionInit(first){
  if(reduce||!window.Motion) return;
  const {animate,hover,inView,stagger}=Motion, sign=root.dir==='rtl'?-1:1, sp={type:'spring',stiffness:320,damping:20};
  document.querySelectorAll('.ms-card').forEach(card=>{
    const dot=card.parentElement.querySelector('.ms-dot'), tag=card.querySelector('.ms-tag');
    hover(card,()=>{
      animate(card,{x:10*sign,scale:1.02},sp); animate(dot,{scale:1.9},sp); animate(tag,{x:6*sign},sp);
      return ()=>{animate(card,{x:0,scale:1},sp); animate(dot,{scale:1},sp); animate(tag,{x:0},sp)};
    });
  });
  if(first) document.querySelectorAll('[data-milestones] > li, [data-projects] > article').forEach((el,i)=>{
    el.style.opacity=0;
    inView(el,()=>{animate(el,{opacity:[0,1],y:[28,0]},{delay:(i%3)*.08,duration:.7,ease:[.2,0,0,1]})},{margin:'0px 0px -10% 0px'});
  });
}

let firstRender=true;
function render(){
  root.lang=lang; root.dir=lang==='en'?'ltr':'rtl';
  document.getElementById('site-header').innerHTML=dock();
  document.getElementById('site-footer').innerHTML=`
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-mute sm:flex-row">
      <p>${t('rights').replace('{y}',new Date().getFullYear())}</p>
      <a href="#top" class="rounded-full bg-sec px-4 py-2 font-medium text-onsec">${t('top')}</a>
    </div>`;
  document.querySelectorAll('[data-milestones]').forEach(el=>el.innerHTML=MILESTONES.map(id=>`
    <li class="relative">
      <span class="ms-dot absolute -start-[2.6rem] top-2 h-4 w-4 rounded-full bg-pri ring-4 ring-bg"></span>
      <div class="ms-card rounded-3xl bg-surf p-6 md:p-8"><p class="ms-tag inline-block text-sm font-semibold text-pri">${t(id+'t')}</p>
      <h3 class="mt-1 text-xl font-semibold">${t(id+'h')}</h3><p class="mt-2 max-w-2xl text-mute">${t(id+'d')}</p></div>
    </li>`).join(''));
  document.querySelectorAll('[data-projects]').forEach(el=>el.innerHTML=PROJECTS.map(([n,d,u,img,a,b])=>`
    <article class="flex flex-col overflow-hidden rounded-[1.75rem] bg-surf">
      ${img?`<img src="${img}" alt="${n}" loading="lazy" class="h-44 w-full object-cover">`:`<div class="thumb h-44" style="--c1:${a};--c2:${b}"></div>`}
      <div class="flex flex-1 flex-col p-6">
        <h3 class="text-xl font-semibold" dir="ltr" style="text-align:start">${n}</h3>
        <p class="mt-2 flex-1 text-mute" dir="ltr" style="text-align:start">${d}</p>
        <div class="mt-6 flex justify-end">
          <a href="${u}" target="_blank" rel="noopener" class="state inline-flex items-center gap-2 rounded-full bg-pri px-4 py-2 text-sm font-semibold text-onpri"><span class="dot"></span>${t('live')}</a>
        </div>
      </div>
    </article>`).join(''));
  document.querySelectorAll('[data-socials]').forEach(el=>el.innerHTML=SOCIALS.map(s=>`
    <li><a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}" class="state grid h-14 w-14 place-items-center rounded-2xl bg-bg text-pri transition hover:-translate-y-1 hover:rounded-full" style="--i:url(${ICON(s.icon)})"><span class="ico"></span></a></li>`).join(''));
  document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
  document.querySelectorAll('[data-tg-url]').forEach(a=>a.href=TELEGRAM_URL);
  document.querySelectorAll('[data-tg-name]').forEach(e=>e.textContent=TELEGRAM_USERNAME);
  document.querySelectorAll('[data-phone]').forEach(e=>e.textContent=PHONE_DISPLAY);
  document.querySelectorAll('[data-phone-url]').forEach(a=>a.href='tel:'+PHONE_TEL);
  const pg=root.dataset.page; document.title=pg==='home'?t('home_title'):t(pg)+' — '+t('name');
  motionInit(firstRender); firstRender=false;
}

function setTheme(v,save){root.dataset.theme=v; if(save)store.set('theme',v)}
function setLang(l,save){lang=l; if(save)store.set('lang',l); render()}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]'), menu=document.getElementById('langmenu');
  if(!b){menu&&menu.classList.remove('open');return}
  if(b.dataset.act==='theme') setTheme(root.dataset.theme==='dark'?'light':'dark',true);
  if(b.dataset.act==='lang') menu.classList.toggle('open');
  if(b.dataset.act==='setlang') setLang(b.dataset.lang,true);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('langmenu')?.classList.remove('open')});
document.addEventListener('click',async e=>{ const b=e.target.closest('[data-copy]'); if(!b)return;
  try{await navigator.clipboard.writeText(TELEGRAM_USERNAME);b.textContent=t('copied');setTimeout(()=>b.textContent=t('copy'),1800)}catch(x){}});

/* Keep every open page/tab in sync with the chosen theme and language */
addEventListener('storage',e=>{ if(e.key==='theme'&&e.newValue)setTheme(e.newValue,false); if(e.key==='lang'&&e.newValue)setLang(e.newValue,false)});
addEventListener('pageshow',e=>{ if(e.persisted){setTheme(store.get('theme')||root.dataset.theme,false);setLang(store.get('lang')||'en',false)}});
setTheme(store.get('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),false);
render();
