// Minimal, dependency-free interactions.
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* nav border on scroll */
const nav = document.querySelector(".nav");
const onScroll = () => nav?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* gentle fade-up reveals */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      const siblings = Array.from(el.parentElement?.querySelectorAll(":scope > [data-reveal]") ?? []);
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 4) * 70}ms`;
      el.classList.add("is-in");
      io.unobserve(el);
    });
  },
  { rootMargin: "0px 0px -8% 0px" },
);
document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

/* count-up numbers */
document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
  const target = parseFloat(el.dataset.count!);
  const decimals = parseInt(el.dataset.decimals || "0");
  const suffix = el.dataset.suffix || "";
  const show = (v: number) => (el.textContent = v.toFixed(decimals) + suffix);
  if (reduced) return show(target);
  const obs = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1400, 1);
      show(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  obs.observe(el);
});

/* contact form via Formspree (no backend) */
const form = document.getElementById("contact-form") as HTMLFormElement | null;
form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = form.querySelector("button")!;
  const status = document.getElementById("form-status")!;
  btn.disabled = true;
  status.textContent = "Sending…";
  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = "Thanks! I'll reply within 24 hours.";
  } catch {
    status.textContent = "Something went wrong. Please email me directly.";
  } finally {
    btn.disabled = false;
  }
});

/* code editor: reveal lines one by one with a caret */
const editor = document.getElementById("editor");
if (editor) {
  const lines = Array.from(editor.querySelectorAll<HTMLElement>(".code-line"));
  const caret = document.createElement("span");
  caret.className = "caret";
  if (reduced) {
    lines[lines.length - 1].appendChild(caret);
  } else {
    lines.forEach((l) => (l.style.visibility = "hidden"));
    let i = 0;
    const step = () => {
      if (i >= lines.length) return;
      lines[i].style.visibility = "visible";
      lines[i].appendChild(caret);
      i++;
      setTimeout(step, 110 + Math.random() * 120);
    };
    setTimeout(step, 500);
  }
}

/* live Dhaka clock */
const clock = document.getElementById("clock");
if (clock) {
  const tick = () =>
    (clock.textContent = new Date().toLocaleTimeString("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
    }));
  tick();
  setInterval(tick, 10_000);
}

/* tabs */
document.querySelectorAll<HTMLElement>('[role="tablist"]').forEach((list) => {
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        const panel = document.getElementById(t.getAttribute("aria-controls")!)!;
        panel.hidden = !on;
        if (on) panel.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
      });
    }),
  );
});
