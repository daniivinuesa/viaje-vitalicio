// Viaje Vitalicio — interacciones ligeras

(() => {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  // Fondo de la navegación al hacer scroll
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Menú móvil
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Aparición suave de elementos al entrar en pantalla
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      io.observe(el);
    });
  } else {
    items.forEach((el) => el.classList.add("is-visible"));
  }

  // Formulario de contacto (sin backend: validación y mensaje de confirmación)
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = form.nombre;
    const email = form.email;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

    nombre.classList.toggle("is-invalid", !nombre.value.trim());
    email.classList.toggle("is-invalid", !emailOk);

    if (!nombre.value.trim() || !emailOk) {
      msg.textContent = "Por favor, indícanos tu nombre y un email válido.";
      msg.className = "form__msg is-error";
      return;
    }

    const primerNombre = nombre.value.trim().split(" ")[0];
    msg.textContent = `¡Gracias, ${primerNombre}! Te escribiremos en menos de 24 horas para empezar a diseñar tu viaje.`;
    msg.className = "form__msg is-success";
    form.reset();
  });

  // Año actual en el footer
  document.getElementById("year").textContent = new Date().getFullYear();
})();
