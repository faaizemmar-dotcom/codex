/* Inked Clothes — section behaviours as custom elements.
   Safe to load more than once: each element is defined only if missing. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const define = (name, cls) => { if (!customElements.get(name)) customElements.define(name, cls); };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* One shared rAF scroll loop for every element that wants it. */
  const scrollers = new Set();
  let ticking = false;
  const tick = () => { ticking = false; scrollers.forEach((el) => el.onFrame()); };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', () => { scrollers.forEach((el) => el.measure && el.measure()); request(); });

  /* ---------- Floating cluster hero ---------- */
  class InkCluster extends HTMLElement {
    connectedCallback() {
      this.items = [...this.querySelectorAll('[data-depth]')];
      this.px = 0; this.py = 0;
      if (reduceMotion.matches) return;
      scrollers.add(this);
      this.onPointer = (e) => {
        const r = this.getBoundingClientRect();
        this.px = (e.clientX - r.left) / r.width - 0.5;
        this.py = (e.clientY - r.top) / r.height - 0.5;
        request();
      };
      if (window.matchMedia('(pointer: fine)').matches) this.addEventListener('pointermove', this.onPointer);
      request();
    }
    disconnectedCallback() { scrollers.delete(this); }
    onFrame() {
      const r = this.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const s = -r.top; // px scrolled past the top of the hero
      this.items.forEach((el) => {
        const d = parseFloat(el.dataset.depth) || 1;
        const y = s * d * -0.35 + this.py * d * -24;
        const x = this.px * d * -32 + s * d * (parseFloat(el.dataset.dir) || 0) * 0.12;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(s * d * 0.015).toFixed(2)}deg)`;
      });
    }
  }
  define('ink-cluster', InkCluster);

  /* ---------- Colour-swatch showcase ---------- */
  class InkShowcase extends HTMLElement {
    connectedCallback() {
      this.looks = [...this.querySelectorAll('[data-look]')];
      this.swatches = [...this.querySelectorAll('[data-swatch]')];
      this.titleEl = this.querySelector('[data-title-target]');
      this.price = this.querySelector('[data-price]');
      this.label = this.querySelector('[data-label]');
      this.link = this.querySelector('[data-link]');
      this.ghost = this.querySelector('[data-ghost]');
      this.swatches.forEach((btn, i) => btn.addEventListener('click', () => { this.stop(); this.show(i); }));
      this.addEventListener('keydown', (e) => {
        if (!['ArrowRight', 'ArrowLeft'].includes(e.key) || !e.target.matches('[data-swatch]')) return;
        e.preventDefault();
        const n = (this.index + (e.key === 'ArrowRight' ? 1 : -1) + this.looks.length) % this.looks.length;
        this.stop(); this.show(n); this.swatches[n].focus();
      });
      this.index = 0;
      const every = parseInt(this.dataset.autoplay, 10);
      if (every > 0 && !reduceMotion.matches && this.looks.length > 1) {
        this.timer = setInterval(() => this.show((this.index + 1) % this.looks.length), every * 1000);
        this.addEventListener('pointerenter', () => this.stop(), { once: true });
      }
    }
    disconnectedCallback() { this.stop(); }
    stop() { clearInterval(this.timer); }
    show(i) {
      this.index = i;
      const look = this.looks[i];
      this.looks.forEach((l, n) => l.classList.toggle('is-active', n === i));
      this.swatches.forEach((s, n) => s.setAttribute('aria-pressed', String(n === i)));
      const d = look.dataset;
      if (this.titleEl) this.titleEl.textContent = d.title;
      if (this.price) this.price.innerHTML = look.querySelector('template[data-price-html]').innerHTML;
      if (this.label) this.label.textContent = d.colour || '';
      if (this.link) this.link.href = d.url;
      if (this.ghost) this.ghost.textContent = d.title;
    }
  }
  define('ink-showcase', InkShowcase);

  /* ---------- Hanging rail: vertical scroll drives a horizontal 3D rail ---------- */
  class InkRail extends HTMLElement {
    connectedCallback() {
      this.stage = this.querySelector('.ink-rail__stage');
      this.track = this.querySelector('.ink-rail__track');
      this.items = [...this.querySelectorAll('.ink-garment')];
      this.progress = this.querySelector('.ink-rail__progress');
      this.tilt = parseFloat(this.dataset.tilt || '16');
      this.mq = () => this.setup();
      reduceMotion.addEventListener('change', this.mq);
      this.setup();
    }
    disconnectedCallback() { scrollers.delete(this); reduceMotion.removeEventListener('change', this.mq); }
    setup() {
      const pinned = !reduceMotion.matches && this.dataset.mode !== 'swipe';
      this.classList.toggle('is-static', !pinned);
      this.pinned = pinned;
      if (!pinned) {
        scrollers.delete(this);
        this.style.height = '';
        this.track.style.transform = '';
        this.items.forEach((el) => { el.style.transform = ''; });
        return;
      }
      scrollers.add(this);
      this.measure();
      request();
    }
    measure() {
      if (!this.pinned) return;
      this.distance = Math.max(0, this.track.scrollWidth - window.innerWidth);
      if (this.distance < 40) { this.dataset.mode = 'swipe'; this.setup(); return; }
      this.style.height = `${this.distance + window.innerHeight}px`;
    }
    onFrame() {
      const r = this.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const p = clamp(-r.top / (this.distance || 1), 0, 1);
      this.track.style.transform = `translate3d(${(-p * this.distance).toFixed(1)}px,0,0)`;
      if (this.progress) this.progress.style.setProperty('--p', p.toFixed(4));
      const mid = window.innerWidth / 2;
      this.items.forEach((el) => {
        const b = el.getBoundingClientRect();
        const off = clamp((b.left + b.width / 2 - mid) / mid, -1.4, 1.4);
        const depth = -Math.abs(off) * 120;
        el.style.transform = `rotateY(${(-off * this.tilt).toFixed(2)}deg) translateZ(${depth.toFixed(0)}px)`;
      });
    }
  }
  define('ink-rail', InkRail);

  /* ---------- Product form: options → variant, images, price, availability ---------- */
  const formatMoney = (cents, format) => {
    const fmt = (n, dec, t = ',', d = '.') => {
      const [i, f] = (n / 100).toFixed(dec).split('.');
      return i.replace(/\B(?=(\d{3})+(?!\d))/g, t) + (f ? d + f : '');
    };
    return (format || '{{amount}}').replace(/\{\{\s*(\w+)\s*\}\}/, (_, k) => ({
      amount: fmt(cents, 2),
      amount_no_decimals: fmt(cents, 0),
      amount_with_comma_separator: fmt(cents, 2, '.', ','),
      amount_no_decimals_with_comma_separator: fmt(cents, 0, '.'),
      amount_with_apostrophe_separator: fmt(cents, 2, "'"),
    }[k] ?? fmt(cents, 2)));
  };

  class InkProduct extends HTMLElement {
    connectedCallback() {
      const data = this.querySelector('script[data-product-json]');
      if (!data) return;
      this.product = JSON.parse(data.textContent);
      this.money = this.dataset.moneyFormat;
      this.form = this.querySelector('form[action*="/cart/add"]');
      this.idInput = this.form && this.form.querySelector('input[name="id"]');
      this.button = this.querySelector('[data-add]');
      this.buttonText = this.querySelector('[data-add-text]');
      this.priceEl = this.querySelector('[data-price]');
      this.slides = [...this.querySelectorAll('[data-media-id]')];
      this.thumbs = [...this.querySelectorAll('[data-thumb]')];
      this.fieldsets = [...this.querySelectorAll('[data-option-index]')];

      this.thumbs.forEach((t) => t.addEventListener('click', () => this.showMedia(t.dataset.thumb)));
      this.fieldsets.forEach((fs) => fs.addEventListener('change', () => this.update()));
      this.querySelectorAll('[data-qty]').forEach((b) => b.addEventListener('click', () => {
        const input = this.querySelector('input[name="quantity"]');
        input.value = Math.max(1, (parseInt(input.value, 10) || 1) + parseInt(b.dataset.qty, 10));
      }));
      this.markAvailability();
    }
    selected() {
      return this.fieldsets.map((fs) => {
        const c = fs.querySelector('input:checked');
        return c ? c.value : null;
      });
    }
    findVariant(opts) {
      return this.product.variants.find((v) => v.options.every((o, i) => opts[i] == null || o === opts[i]));
    }
    update() {
      const opts = this.selected();
      this.fieldsets.forEach((fs, i) => {
        const label = fs.querySelector('[data-selected-value]');
        if (label) label.textContent = opts[i] || '';
      });
      const v = this.findVariant(opts);
      this.markAvailability();
      if (!v) { this.setButton(false, this.dataset.textUnavailable); return; }
      if (this.idInput) this.idInput.value = v.id;
      this.setButton(v.available, v.available ? this.dataset.textAdd : this.dataset.textSoldOut);
      if (this.priceEl) {
        const cmp = v.compare_at_price && v.compare_at_price > v.price
          ? ` <s>${formatMoney(v.compare_at_price, this.money)}</s>` : '';
        this.priceEl.innerHTML = `<span>${formatMoney(v.price, this.money)}</span>${cmp}`;
      }
      if (v.featured_media) this.showMedia(String(v.featured_media.id));
      const url = new URL(window.location.href);
      url.searchParams.set('variant', v.id);
      window.history.replaceState({}, '', url);
    }
    setButton(enabled, text) {
      if (!this.button) return;
      this.button.disabled = !enabled;
      if (this.buttonText && text) this.buttonText.textContent = text;
    }
    markAvailability() {
      const opts = this.selected();
      this.fieldsets.forEach((fs, i) => {
        fs.querySelectorAll('input').forEach((input) => {
          const test = [...opts]; test[i] = input.value;
          const v = this.findVariant(test);
          input.classList.toggle('is-unavailable', !v || !v.available);
        });
      });
    }
    showMedia(id) {
      if (!this.slides.some((s) => s.dataset.mediaId === id)) return;
      this.slides.forEach((s) => s.classList.toggle('is-active', s.dataset.mediaId === id));
      this.thumbs.forEach((t) => t.setAttribute('aria-current', String(t.dataset.thumb === id)));
    }
  }
  define('ink-product', InkProduct);
})();
