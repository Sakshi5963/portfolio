const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;
const heroTitle = document.querySelector('.hero-copy h1');

navToggle?.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

document.querySelectorAll('.nav-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') {
  body.classList.add('dark');
  themeToggle.textContent = '☀️';
}

themeToggle?.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
});

const typingText = "Hi There, I'm Sakshi Randive";
const typingSpeed = 90;
let typedIndex = 0;
const fullText = typingText;
const animatedTitle = heroTitle;
animatedTitle.textContent = '';

const subtitleElement = document.querySelector('.typed-text');
const subtitleText = 'Web Developer & Frontend Developer';
let subtitleIndex = 0;

function typeTitle() {
  if (typedIndex < fullText.length) {
    animatedTitle.textContent += fullText.charAt(typedIndex);
    typedIndex += 1;
    setTimeout(typeTitle, typingSpeed);
  }
}

function typeSubtitle() {
  if (!subtitleElement) return;
  if (subtitleIndex < subtitleText.length) {
    subtitleElement.textContent += subtitleText.charAt(subtitleIndex);
    subtitleIndex += 1;
    setTimeout(typeSubtitle, 90);
  }
}

typeTitle();
typeSubtitle();

window.addEventListener('scroll', () => {
  document.querySelectorAll('section').forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8 && rect.bottom > 0) {
      section.classList.add('reveal');
    }
  });
});

const contactForm = document.querySelector('#contact-form');
const formMessage = contactForm?.querySelector('.form-message');

const submitButton = contactForm?.querySelector('button[type="submit"]');

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get('name')?.toString().trim();
  const email = formData.get('email')?.toString().trim();
  const message = formData.get('message')?.toString().trim();

  if (!name || !email || !message) {
    if (formMessage) {
      formMessage.textContent = 'Please fill in all fields.';
      formMessage.classList.add('error');
      formMessage.classList.remove('success');
    }
    return;
  }

  if (formMessage) {
    formMessage.textContent = 'Sending message...';
    formMessage.classList.remove('success', 'error');
  }
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
  }

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Submission failed');
    }

    if (formMessage) {
      formMessage.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
      formMessage.classList.add('success');
      formMessage.classList.remove('error');
    }
    contactForm.reset();
    if (submitButton) {
      submitButton.textContent = 'Sent';
    }
  } catch (error) {
    if (formMessage) {
      formMessage.textContent = 'Unable to send message. Please try again later.';
      formMessage.classList.add('error');
      formMessage.classList.remove('success');
    }
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Send Message';
    }
    console.error(error);
  }
});

const scrollTopBtn = document.querySelector('.scroll-top-btn');

scrollTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  if (!scrollTopBtn) return;
  scrollTopBtn.classList.toggle('hidden', window.scrollY < 300);
});

window.dispatchEvent(new Event('scroll'));
