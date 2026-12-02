/* =====================================================================
   EDIT YOUR SITE HERE  (header, footer, links, milestones, projects)
   ===================================================================== */

/* 1) PAGE LINKS – change file names or full URLs. After uploading to GitHub Pages,
      each file is available at https://YOUR-USERNAME.github.io/YOUR-REPO/<file> */
const PAGES = {
  home:       'index.html',       // Home / hero
  milestones: 'milestones.html',  // Milestones page
  projects:   'projects.html',    // Projects page
  contact:    'contact.html'      // Contact page (Telegram)
};

/* 2) SOCIAL LINKS – replace with your real profiles */
const SOCIALS = [
  { name:'GitHub',    url:'https://github.com/parsanweb',      icon:'github' },
  { name:'Instagram', url:'https://instagram.com/parsanweb',   icon:'instagram' },
  { name:'Behance',   url:'https://behance.net/parsanweb',     icon:'behance' },
  { name:'Dribbble',  url:'https://dribbble.com/parsanweb',    icon:'dribbble' },
  { name:'Telegram',  url:'https://t.me/parsanweb',            icon:'telegram' }
];
const TELEGRAM_USERNAME = '@parsanweb';             // shown on the contact page
const TELEGRAM_URL      = 'https://t.me/parsanweb'; // "Open Telegram" button

/* 3) MILESTONES – add, remove or reorder items */
const MILESTONES = [
  ['From 2023',      'Started building with WordPress',  'Launched my first client sites and learned CMS-based web design from the ground up.'],
  ['Next step', 'Mastered Elementor Pro',           'Moved to visual page building: custom layouts, dynamic content and fast, responsive pages.'],
  ['Next step', 'Adopted Google Material design',   'Brought tonal color, clear type and consistent components into every project.'],
  ['Today',     'Custom visuals with Photoshop',    'Editing photos and crafting graphic elements so each site has its own identity.']
];

/* 4) PROJECTS – [title, description, live URL, image path (or '' for gradient), gradient colour 1, colour 2]
      To use a screenshot: put the file in assets/projects/ and write 'assets/projects/p1.jpg' (recommended 1200x700) */
const PROJECTS = [
  ['Lorem Studio',    'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.', '#', '', '#84ced1', '#2f8f94'],
  ['Ipsum Store',     'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',     '#', '', '#a9dfe0', '#6b9fa6'],
  ['Dolor Agency',    'Duis aute irure dolor in reprehenderit in voluptate velit esse.',         '#', '', '#cde7e8', '#84ced1'],
  ['Amet Journal',    'Excepteur sint occaecat cupidatat non proident, sunt in culpa.',          '#', '', '#84ced1', '#c9a57a'],
  ['Consectetur Co.', 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem.',         '#', '', '#5fb3b8', '#d9e3e1']
];

/* ===================== Shared components (no need to edit below) ===================== */
const ICON = n => `https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/${n}.svg`;
const here = location.pathname.split('/').pop() || 'index.html';
const nav = (href,label) => `<a class="rounded-full px-4 py-2 hover:bg-sec ${here===href?'bg-sec':''}" href="${href}">${label}</a>`;

/* HEADER – logo = assets/logo.png (change the file to change the logo) */
document.getElementById('site-header').outerHTML = `
<header class="sticky top-0 z-40 border-b border-line/60" style="background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(14px)">
  <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
    <a href="${PAGES.home}" class="flex items-center gap-2 font-semibold tracking-tight" aria-label="Parsan home">
      <span class="grid h-9 w-9 place-items-center rounded-xl bg-pric text-onpric"><span class="logo-mark" style="width:1.4rem;height:1.4rem"></span></span>
      Parsan
    </a>
    <nav class="hidden items-center gap-1 text-sm font-medium md:flex" aria-label="Main">
      ${nav(PAGES.milestones,'Milestones')}${nav(PAGES.projects,'Projects')}${nav(PAGES.contact,'Contact')}
    </nav>
    <div class="flex items-center gap-2">
      <button id="theme" class="grid h-10 w-10 place-items-center rounded-full bg-sec text-onsec state" aria-label="Switch to dark theme">
        <svg id="ico-moon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        <svg id="ico-sun" class="hidden" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <button id="menu" class="grid h-10 w-10 place-items-center rounded-full bg-sec text-onsec md:hidden" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </div>
  <nav id="drawer" class="hidden border-t border-line/60 px-5 pb-4 pt-2 md:hidden" aria-label="Mobile">
    <a class="block rounded-2xl px-4 py-3 font-medium hover:bg-sec" href="${PAGES.milestones}">Milestones</a>
    <a class="block rounded-2xl px-4 py-3 font-medium hover:bg-sec" href="${PAGES.projects}">Projects</a>
    <a class="block rounded-2xl px-4 py-3 font-medium hover:bg-sec" href="${PAGES.contact}">Contact</a>
  </nav>
</header>`;

/* FOOTER */
document.getElementById('site-footer').outerHTML = `
<footer class="border-t border-line/60">
  <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-mute sm:flex-row">
    <p>© ${new Date().getFullYear()} Parsan. All rights reserved.</p>
    <a href="#top" class="rounded-full bg-sec px-4 py-2 font-medium text-onsec">Back to top</a>
  </div>
</footer>`;

/* MILESTONES list */
document.querySelectorAll('[data-milestones]').forEach(el => el.innerHTML = MILESTONES.map(([t,h,d]) => `
  <li class="relative">
    <span class="absolute -left-[2.6rem] top-2 h-4 w-4 rounded-full bg-pri ring-4 ring-bg"></span>
    <div class="rounded-3xl bg-surf p-6 md:p-8"><p class="text-sm font-semibold text-pri">${t}</p>
    <h3 class="mt-1 text-xl font-semibold">${h}</h3><p class="mt-2 max-w-2xl text-mute">${d}</p></div>
  </li>`).join(''));

/* PROJECT cards (Live badge bottom-right) */
document.querySelectorAll('[data-projects]').forEach(el => el.innerHTML = PROJECTS.map(([t,d,u,img,a,b]) => `
  <article class="flex flex-col overflow-hidden rounded-[1.75rem] bg-surf">
    ${img ? `<img src="${img}" alt="${t} screenshot" loading="lazy" class="h-44 w-full object-cover">`
          : `<div class="thumb h-44" style="--c1:${a};--c2:${b}"></div>`}
    <div class="flex flex-1 flex-col p-6">
      <h3 class="text-xl font-semibold">${t}</h3>
      <p class="mt-2 flex-1 text-mute">${d}</p>
      <div class="mt-6 flex justify-end">
        <a href="${u}" target="_blank" rel="noopener" class="state inline-flex items-center gap-2 rounded-full bg-pri px-4 py-2 text-sm font-semibold text-onpri" aria-label="${t} live site"><span class="dot"></span>Live</a>
      </div>
    </div>
  </article>`).join(''));

/* SOCIAL icons */
document.querySelectorAll('[data-socials]').forEach(el => el.innerHTML = SOCIALS.map(s => `
  <li><a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}" class="state grid h-14 w-14 place-items-center rounded-2xl bg-bg text-pri transition hover:-translate-y-1 hover:rounded-full" style="--i:url(${ICON(s.icon)})"><span class="ico"></span></a></li>`).join(''));

/* Contact page values */
document.querySelectorAll('[data-tg-url]').forEach(a => a.href = TELEGRAM_URL);
document.querySelectorAll('[data-tg-name]').forEach(e => e.textContent = TELEGRAM_USERNAME);
document.querySelectorAll('[data-copy]').forEach(b => b.onclick = async () => {
  try { await navigator.clipboard.writeText(TELEGRAM_USERNAME); b.textContent = 'Copied'; setTimeout(()=>b.textContent='Copy username',1800); } catch(e){}
});

/* Theme: follows system, remembers choice */
const root=document.documentElement,btn=document.getElementById('theme');
function setTheme(t){root.dataset.theme=t;
 document.getElementById('ico-moon').classList.toggle('hidden',t==='dark');
 document.getElementById('ico-sun').classList.toggle('hidden',t==='light');
 btn.setAttribute('aria-label',t==='dark'?'Switch to light theme':'Switch to dark theme');}
let saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
setTheme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
btn.onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';setTheme(t);try{localStorage.setItem('theme',t)}catch(e){}};

/* Mobile menu */
const m=document.getElementById('menu'),d=document.getElementById('drawer');
m.onclick=()=>{const o=d.classList.toggle('hidden');m.setAttribute('aria-expanded',String(!o))};
