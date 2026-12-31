// Preencha para os botões de contato aparecerem no fim da página.
const CONTATO = {
  whatsapp: '', // só números, com país e DDD. Ex.: 5511999999999
  email: ''
};

const root = document.documentElement;

document.getElementById('theme').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('tema', next); } catch (e) {}
});

const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const setMenu = open => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

const links = [];
if (CONTATO.whatsapp) links.push(['Chamar no WhatsApp', `https://wa.me/${CONTATO.whatsapp}`]);
if (CONTATO.email) links.push(['Enviar e-mail', `mailto:${CONTATO.email}`]);
if (links.length) {
  document.getElementById('contacts').replaceChildren(...links.map(([label, href]) => {
    const a = document.createElement('a');
    a.className = 'btn btn-white';
    a.href = href;
    a.textContent = label;
    return a;
  }));
}

const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  items.forEach(el => io.observe(el));
} else {
  items.forEach(el => el.classList.add('in'));
}
