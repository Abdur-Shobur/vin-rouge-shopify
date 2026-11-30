/* Vin Rouge — small UI helpers (reveal animations, sticky ATC) */
(function () {
  const revealObs =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) {
                en.target.classList.add('in');
                revealObs.unobserve(en.target);
              }
            });
          },
          { rootMargin: '0px 0px -8% 0px' }
        )
      : null;

  function observeReveals() {
    document.querySelectorAll('.vr-reveal:not(.in)').forEach((el) => {
      if (revealObs) revealObs.observe(el);
      else el.classList.add('in');
    });
  }

  function initStickyBuy() {
    const sticky = document.querySelector('[data-vr-sticky]');
    const buy = document.querySelector('[data-vr-main-buy]');
    if (!sticky || !buy || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(([en]) => {
      const on = !en.isIntersecting && en.boundingClientRect.top < 0;
      sticky.classList.toggle('on', on);
      sticky.setAttribute('aria-hidden', String(!on));
    });
    obs.observe(buy);
    const stickyBtn = sticky.querySelector('[data-vr-sticky-add]');
    const mainBtn = buy.querySelector('[name="add"], .product-form__submit, button[type="submit"]');
    if (stickyBtn && mainBtn) {
      stickyBtn.addEventListener('click', () => mainBtn.click());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    observeReveals();
    initStickyBuy();
  });

  document.addEventListener('shopify:section:load', observeReveals);
})();
