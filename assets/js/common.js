// ===== izyomart: الأكواد المشتركة بين كل الصفحات =====
// شريط العروض المتحرك. عدّل النصوص هنا فتتغير في كل الصفحات.
(() => {
  if (!document.getElementById("elegantText")) return;

  //تغيير حركة و مضمون النص

  const texts = [
    '<i class="fa-solid fa-fire"></i> %  خصومات تصل إلى 40',
    '<i class="fa-solid fa-bolt"></i>! عروض  لفترة محدودة،الحق قبل النفاد',
    '<i class="fa-solid fa-truck-fast"></i> توصيل سريع حتى باب منزلك',
    '<i class="fa-solid fa-money-bill-wave"></i> الدفع عند الاستلام، تسوّق بكل اطمئنان',
    '<i class="fa-solid fa-gift"></i> عروض جديدة كل يوم، لا تفوّتها!'

  ];

  // تأثيرات الحركة
  const effects = [
    // انزلاق للأعلى
    { out: "translateY(-100%)", in: "translateY(100%)" },
    // انزلاق جانبي
    { out: "translateX(-60px)", in: "translateX(60px)" },
    // تكبير قافز
    { out: "scale(0.8)", in: "scale(1.25)" },
    // قلب ثلاثي الأبعاد
    { out: "perspective(600px) rotateX(90deg)", in: "perspective(600px) rotateX(-90deg)" }
  ];

  const el = document.getElementById("elegantText");
  const visible = { opacity: 1, transform: "none" };
  let index = 0;
  let step = 0;
  let paused = false;

  function shakeIcon() {
    el.querySelector("i")?.animate(
      [
        { transform: "scale(1) rotate(0)" },
        { transform: "scale(1.4) rotate(-15deg)" },
        { transform: "scale(1.4) rotate(15deg)" },
        { transform: "scale(1.2) rotate(-8deg)" },
        { transform: "scale(1) rotate(0)" }
      ],
      { duration: 600, delay: 300 }
    );
  }

  async function changeText() {
    const effect = effects[step++ % effects.length];

    // خروج النص الحالي
    const exit = el.animate(
      [visible, { opacity: 0, transform: effect.out }],
      { duration: 300, easing: "ease-in", fill: "forwards" }
    );
    await exit.finished;

    index = (index + 1) % texts.length;
    el.innerHTML = texts[index];

    // دخول النص الجديد بحركة مرنة
    el.animate(
      [{ opacity: 0, transform: effect.in }, visible],
      { duration: 500, easing: "cubic-bezier(.2, 1.4, .4, 1)" }
    );
    exit.cancel();
    shakeIcon();
  }

  el.innerHTML = texts[0];
  shakeIcon();

  el.addEventListener("mouseenter", () => (paused = true));
  el.addEventListener("mouseleave", () => (paused = false));

  setInterval(() => {
    if (!paused && !document.hidden) changeText();
  }, 3000);
})();
