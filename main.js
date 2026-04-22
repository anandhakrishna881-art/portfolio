(function () {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  const done = () => loader.classList.add('done');
  if (document.readyState === 'complete') {
    setTimeout(done, 900);
  } else {
    window.addEventListener('load', () => setTimeout(done, 600));
    setTimeout(done, 2200);
  }
})();


const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}


const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
}
function closeMobile() {
  if (!hamburger || !mobileMenu) return;
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('active');
  document.body.style.overflow = '';
}

const modal      = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const closeBtn   = document.getElementById('closeModal');

function openModal(src) {
  if (!modal || !modalVideo) return;
  modalVideo.src = src;
  modal.classList.add('active');
  modalVideo.play().catch(() => {});
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  if (!modal || !modalVideo) return;
  modal.classList.remove('active');
  modalVideo.pause();
  modalVideo.src = '';
  document.body.style.overflow = '';
}
if (closeBtn) closeBtn.addEventListener('click', closeModal);
if (modal)    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); } });

document.querySelectorAll('.work-card[data-src]').forEach(card => {
  card.addEventListener('click', () => openModal(card.dataset.src));
});

const videoObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const vid = entry.target;
    if (entry.isIntersecting) {
      if (vid.getAttribute('data-src') && !vid.src) {
        vid.src = vid.getAttribute('data-src');
      }
      vid.play().catch(() => {});
      const skel = vid.parentElement.querySelector('.vid-skeleton');
      if (skel) skel.remove();
    } else {
      vid.pause();
    }
  });
}, { threshold: 0.25 });

document.querySelectorAll('.work-thumb video').forEach(v => {
  videoObserver.observe(v);
  v.addEventListener('canplay', () => {
    const skel = v.parentElement.querySelector('.vid-skeleton');
    if (skel) skel.style.opacity = '0';
    setTimeout(() => { if (skel && skel.parentNode) skel.remove(); }, 300);
  });
});

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.07, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

function staggerObserve(selector, delay) {
  const items = document.querySelectorAll(selector);
  if (!items.length) return;
  const obs = new IntersectionObserver((entries) => {
    let i = 0;
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * delay);
        i++;
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  items.forEach(el => obs.observe(el));
}
staggerObserve('.skill-item.fade-in', 55);
staggerObserve('.social-link.fade-in', 50);
staggerObserve('.brand-logo.fade-in', 70);

(function () {
  const lb     = document.createElement('div');
  lb.id        = 'globalLightbox';
  lb.style.cssText = 'display:none;position:fixed;inset:0;z-index:3000;background:rgba(8,8,8,0.97);backdrop-filter:blur(16px);align-items:center;justify-content:center;padding:2rem;';
  lb.innerHTML = `
    <button id="glbClose" style="position:absolute;top:1.5rem;right:1.5rem;background:transparent;border:1px solid rgba(240,236,228,0.1);color:rgba(240,236,228,0.5);font-size:1rem;width:40px;height:40px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.3s;font-family:'Space Mono',monospace;">✕</button>
    <div style="max-width:min(90vw,900px);max-height:90vh;display:flex;align-items:center;justify-content:center;">
      <img id="glbImg" style="max-width:100%;max-height:90vh;object-fit:contain;display:block;border:1px solid rgba(240,236,228,0.06);" src="" alt="">
    </div>`;
  document.body.appendChild(lb);

  const glbImg   = lb.querySelector('#glbImg');
  const glbClose = lb.querySelector('#glbClose');

  function openLb(src, alt) {
    glbImg.src = src; glbImg.alt = alt || '';
    lb.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.style.display = 'none';
    document.body.style.overflow = '';
  }

  glbClose.addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb || e.target === lb.children[1]) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
  glbClose.addEventListener('mouseenter', () => { glbClose.style.color = 'var(--accent)'; glbClose.style.borderColor = 'var(--accent)'; });
  glbClose.addEventListener('mouseleave', () => { glbClose.style.color = 'rgba(240,236,228,0.5)'; glbClose.style.borderColor = 'rgba(240,236,228,0.1)'; });

  document.querySelectorAll('.gallery-item, .poster-card').forEach(item => {
    const img = item.querySelector('img');
    if (!img) return;
    item.style.cursor = 'zoom-in';
    item.addEventListener('click', () => openLb(img.src, img.alt));
  });
})();

if (window.matchMedia('(pointer:fine)').matches) {
  const line = document.createElement('div');
  line.style.cssText = 'position:fixed;pointer-events:none;z-index:9999;width:1px;height:50px;background:linear-gradient(to bottom,transparent,rgba(212,175,122,0.3),transparent);transform:translateX(-50%);opacity:0;transition:opacity 0.3s;';
  document.body.appendChild(line);
  let visible = false;
  document.addEventListener('mousemove', e => {
    line.style.top  = (e.clientY - 25) + 'px';
    line.style.left = e.clientX + 'px';
    if (!visible) { line.style.opacity = '1'; visible = true; }
  });
  document.addEventListener('mouseleave', () => { line.style.opacity = '0'; visible = false; });
}
document.querySelectorAll('img').forEach(img => {
  if (img.complete) {
    img.classList.add('loaded');
  } else {
    img.addEventListener('load', () => img.classList.add('loaded'));
  }
});