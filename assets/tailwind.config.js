/* Tailwind theme: maps colour names to the CSS variables defined in style.css */
tailwind.config = { theme: { extend: {
  fontFamily: { sans: ['Inter','Vazirmatn','MiSans','system-ui','sans-serif'] },
  colors: {
    bg:'var(--bg)', surf:'var(--surf)', surf2:'var(--surf2)', ink:'var(--ink)', mute:'var(--mute)',
    pri:'var(--pri)', onpri:'var(--onpri)', pric:'var(--pric)', onpric:'var(--onpric)',
    sec:'var(--sec)', onsec:'var(--onsec)', ter:'var(--ter)', line:'var(--line)'
  }
}}};
