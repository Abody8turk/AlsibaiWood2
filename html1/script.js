// فتح/إغلاق قائمة الجوال
const header = document.querySelector('.site-header');
const btn = document.querySelector('.menu-toggle');

if (btn) {
  btn.addEventListener('click', () => {
    const isOpen = header.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

// سنة الفوتر
const y = document.getElementById('y');
if (y) y.textContent = new Date().getFullYear();
