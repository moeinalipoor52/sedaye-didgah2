const slides = [
  { title: "آیت‌الله روح‌الله خمینی", subtitle: "مروری بر زندگی و نقش او در تاریخ معاصر ایران" },
  { title: "آیت‌الله سیدعلی خامنه‌ای", subtitle: "نگاهی تاریخی به دوره‌ای از تحولات جمهوری اسلامی" },
  { title: "سیدمجتبی خامنه‌ای", subtitle: "معرفی چهره‌ها در چارچوب تاریخ معاصر" }
];
let current = 0;
const titleEl = document.getElementById("slide-title");
const subtitleEl = document.getElementById("slide-subtitle");
const dotsEl = document.getElementById("slide-dots");

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  titleEl.textContent = slides[current].title;
  subtitleEl.textContent = slides[current].subtitle;
  [...dotsEl.children].forEach((dot, i) => dot.classList.toggle("active", i === current));
}
slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "dot";
  dot.setAttribute("aria-label", `نمایش اسلاید ${i + 1}`);
  dot.addEventListener("click", () => showSlide(i));
  dotsEl.appendChild(dot);
});
document.getElementById("prev-slide").addEventListener("click", () => showSlide(current - 1));
document.getElementById("next-slide").addEventListener("click", () => showSlide(current + 1));
showSlide(0);

const form = document.getElementById("opinion-form");
const statusEl = document.getElementById("form-status");
form.addEventListener("submit", () => {
  statusEl.textContent = "در حال ارسال پیام…";
  setTimeout(() => {
    statusEl.textContent = "درخواست ارسال شد. برای اطمینان از ثبت، برگه مدیریتی را بررسی کنید.";
    form.reset();
  }, 1400);
});
