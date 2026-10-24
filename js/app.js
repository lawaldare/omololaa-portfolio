// Initialize Lucide icons
lucide.createIcons();

// Dynamic year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const header = document.querySelector('header');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Smooth Scroll for Navigation Links with Fixed Header Offset
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');

    // Close mobile menu if open
    mobileMenu.classList.add('hidden');

    // Scroll to very top if clicking logo (href="#")
    if (targetId === '#') {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
      return;
    }

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  });
});

// Add shadow to navbar on scroll & highlight active section link
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('header nav a[href^="#"]');

window.addEventListener('scroll', () => {
  // 1. Navbar subtle shadow when scrolled
  if (window.scrollY > 16) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // 2. Active section state in desktop nav
  let currentSection = '';
  const scrollPosition = window.scrollY + header.offsetHeight + 120;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute('href').substring(1);
    // Skip styling the pill button ("Let's Talk")
    if (href === 'contact') return;

    if (href === currentSection) {
      link.classList.add('text-accent', 'font-semibold');
      link.classList.remove('text-stone-600');
    } else {
      link.classList.remove('text-accent', 'font-semibold');
      link.classList.add('text-stone-600');
    }
  });
});
