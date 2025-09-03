// Theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');
window.addEventListener('scroll', () => {
  for (let r of reveals) {
    const windowHeight = window.innerHeight;
    const revealTop = r.getBoundingClientRect().top;
    if (revealTop < windowHeight - 100) {
      r.classList.add('active');
    }
  }
});

// Progress bars
const skillSection = document.getElementById('skills');
window.addEventListener('scroll', () => {
  if (skillSection.getBoundingClientRect().top < window.innerHeight - 100) {
    document.querySelectorAll('.progress div').forEach(bar => {
      bar.style.width = bar.dataset.progress + "%";
    });
  }
});

// Modal
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const closeModal = document.getElementById('closeModal');

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    modalTitle.textContent = card.dataset.title;
    modalDesc.textContent = card.dataset.desc;
    modal.style.display = 'flex';
  });
});

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Form validation
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (name.length < 2) {
    formStatus.textContent = "Имя слишком короткое!";
    return;
  }
  if (!email.includes('@')) {
    formStatus.textContent = "Некорректный email!";
    return;
  }
  if (message.length < 10) {
    formStatus.textContent = "Сообщение должно быть длиннее!";
    return;
  }
  formStatus.textContent = "Сообщение отправлено!";
  form.reset();
});
// Плавный скролл для меню
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({
      behavior: 'smooth'
    });
  });
});