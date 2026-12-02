const WHATSAPP = '5569984107044';
const MESSAGE = 'Eu amei o presente! Quero resgatar meu desconto de R$ 50.';
document.getElementById('wa').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MESSAGE)}`;

const vid = document.getElementById('vid');
const fallback = document.getElementById('fallback');
const sound = document.getElementById('sound');

const label = () => { sound.textContent = vid.muted ? 'Ativar som' : 'Som ligado'; };

vid.addEventListener('error', () => fallback.classList.add('show'));
vid.addEventListener('loadeddata', () => fallback.classList.remove('show'));
setTimeout(() => { if (vid.readyState < 2) fallback.classList.add('show'); }, 1500);

// Tenta iniciar já com som. Se o navegador bloquear, inicia mudo
// e liga o som no primeiro toque da pessoa em qualquer lugar da página.
vid.muted = false;
vid.play().then(label).catch(() => {
  vid.muted = true;
  vid.play().catch(() => fallback.classList.add('show'));
  label();
  const unlock = (e) => {
    if (e.target === sound) return;
    vid.muted = false;
    vid.play().catch(() => {});
    label();
    ['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(t => document.removeEventListener(t, unlock));
  };
  ['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(t => document.addEventListener(t, unlock));
});

sound.addEventListener('click', () => {
  vid.muted = !vid.muted;
  vid.play().catch(() => {});
  label();
});

// O vídeo some suavemente conforme a página desce.
const wrap = document.querySelector('.video-wrap');
addEventListener('scroll', () => {
  const p = Math.min(scrollY / (wrap.offsetHeight * 0.7), 1);
  vid.style.opacity = 1 - p * 0.85;
}, { passive: true });
