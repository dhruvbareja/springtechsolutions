document.addEventListener("DOMContentLoaded", () => {

  /* ===============================
     MOBILE MENU
  =============================== */
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  menuBtn?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('hidden');
  });


  /* ===============================
     SMOOTH SCROLL
  =============================== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      const el = document.querySelector(href);

      if (!el) return;

      e.preventDefault();
      mobileMenu?.classList.add('hidden');
      el.scrollIntoView({ behavior: 'smooth' });
    });
  });


  /* ===============================
     NAV ACTIVE HIGHLIGHT
  =============================== */
  const navlinks = [...document.querySelectorAll('.navlink')];

  const sections = ['home', 'work', 'services', 'pricing', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const id = '#' + entry.target.id;

      navlinks.forEach(link => {
        link.classList.toggle('text-zinc-900', link.getAttribute('href') === id);
        link.classList.toggle('font-medium', link.getAttribute('href') === id);
      });
    });
  }, { rootMargin: '-50% 0px -45% 0px' });

  sections.forEach(s => navObserver.observe(s));


  /* ===============================
     REVEAL ANIMATION
  =============================== */
  const revealEls = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('reveal-in');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));
  const modal = document.getElementById("cardModal");
  const inner = document.getElementById("cardModalInner");
  const closeBtn = document.getElementById("closeModal");

  const titleEl = document.getElementById("modalTitle");
  const priceEl = document.getElementById("modalPrice");
  const featuresEl = document.getElementById("modalFeatures");
  const addonsEl = document.getElementById("modalAddons");

  document.querySelectorAll(".price-card").forEach(card => {
    card.addEventListener("click", () => {

      titleEl.textContent = card.dataset.title;
      priceEl.textContent = card.dataset.price;

      featuresEl.innerHTML = card.dataset.features
        .split("|")
        .map(f => `<li>✓ ${f}</li>`).join("");

      addonsEl.innerHTML = card.dataset.addons
        .split("|")
        .map(a => `<li>+ ${a}</li>`).join("");

      modal.classList.remove("opacity-0", "pointer-events-none");

      requestAnimationFrame(() => {
        inner.classList.remove("opacity-0", "scale-75", "translate-y-8");
        inner.classList.add("opacity-100", "scale-100", "translate-y-0");
      });
    });
  });

  closeBtn.addEventListener("click", () => {
    inner.classList.add("opacity-0", "scale-75", "translate-y-8");

    setTimeout(() => {
      modal.classList.add("opacity-0", "pointer-events-none");
    }, 250);
  });


  /* ===============================
     CONTACT FORM (REAL API)
  =============================== */
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    statusEl.textContent = "Sending...";

    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim()
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok || !data.ok) throw new Error();

      form.reset();
      statusEl.textContent = "Sent! We’ll reply soon 👍";

    } catch {
      statusEl.textContent = "Failed. Try again.";
    }
  });


  /* ===============================
     BUSINESS ADD-ONS TOGGLE
  =============================== */
  const toggle = document.getElementById("businessToggle");
  const extras = document.getElementById("businessExtras");

  toggle?.addEventListener("click", (e) => {
    e.stopPropagation(); // prevents card click bugs
    extras.classList.toggle("hidden");
  });

  /* ===============================
     FOOTER YEAR
  =============================== */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

});