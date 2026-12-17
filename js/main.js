/**
 * Shared UI: menu, stubs, reveal, toast.
 */
(function () {
  const THEME_KEY = "mamyr-theme";
  // TODO: подключить Bitrix24 / email / Telegram webhook
  const LEAD_ENDPOINT = "";

  function toast(message) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  function initMobileNav() {
    const burger = document.querySelector("[data-burger]");
    const nav = document.querySelector("[data-mobile-nav]");
    const closeBtn = document.querySelector("[data-mobile-close]");
    if (!burger || !nav) return;
    if (!nav.id) nav.id = "mobile-nav";
    burger.setAttribute("aria-controls", nav.id);
    burger.setAttribute("aria-expanded", "false");
    nav.setAttribute("role", "dialog");
    nav.setAttribute("aria-modal", "true");
    const panel = nav.querySelector(".mobile-nav__panel") || nav;

    const focusable = () =>
      [...panel.querySelectorAll("a, button, input, select, textarea, [tabindex]")].filter(
        (el) => !el.hasAttribute("disabled") && el.tabIndex !== -1 && el.offsetParent !== null
      );

    let lastFocus = null;
    const open = () => {
      lastFocus = document.activeElement;
      nav.classList.add("is-open");
      burger.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      const items = focusable();
      if (items[0]) items[0].focus();
    };
    const shut = () => {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    burger.addEventListener("click", () => {
      if (nav.classList.contains("is-open")) shut();
      else open();
    });
    if (closeBtn) closeBtn.addEventListener("click", shut);
    nav.addEventListener("click", (e) => {
      if (e.target === nav) shut();
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", shut));
    document.addEventListener("keydown", (e) => {
      if (!nav.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        shut();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  function applyChromeLabels() {
    document.querySelectorAll("[data-burger]").forEach((el) => {
      el.setAttribute("aria-label", t("nav.menu", "Меню"));
    });
    document.querySelectorAll("[data-mobile-close]").forEach((el) => {
      el.setAttribute("aria-label", t("nav.close", "Закрыть"));
    });
    document.querySelectorAll(".header__phone-btn").forEach((el) => {
      el.setAttribute("aria-label", t("nav.call", "Позвонить"));
    });
    document.querySelectorAll("[data-theme-toggle]").forEach((el) => {
      el.setAttribute("aria-label", t("theme.toggle", "Переключить тему"));
    });
  }

  function t(key, fallback) {
    return (window.MamyrI18n && MamyrI18n.t(key)) || fallback;
  }

  function digitsOnly(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function formatPhone(value) {
    let d = digitsOnly(value);
    if (d.startsWith("8")) d = "7" + d.slice(1);
    if (!d.startsWith("7")) d = "7" + d;
    d = d.slice(0, 11);
    const p = d.slice(1);
    let out = "+7";
    if (p.length > 0) out += " (" + p.slice(0, 3);
    if (p.length >= 3) out += ")";
    if (p.length > 3) out += " " + p.slice(3, 6);
    if (p.length > 6) out += "-" + p.slice(6, 8);
    if (p.length > 8) out += "-" + p.slice(8, 10);
    return out;
  }

  function isValidPhone(value) {
    return /^7\d{10}$/.test(digitsOnly(value));
  }

  function sanitizeName(value) {
    return String(value || "")
      .replace(/[^\p{L}\s\-'.]/gu, "")
      .replace(/\s+/g, " ")
      .slice(0, 60);
  }

  function isValidName(value) {
    const v = String(value || "").trim();
    return v.length >= 2 && /^[\p{L}][\p{L}\s\-'.]*$/u.test(v);
  }

  function fieldControl(field) {
    if (!field) return null;
    if (field.matches("select[data-city-select]")) {
      return field.closest(".fancy-select") || field;
    }
    return field;
  }

  function setFieldError(form, name, message) {
    const field = form.querySelector('[name="' + name + '"]');
    const err = form.querySelector('[data-error-for="' + name + '"]');
    const control = fieldControl(field);
    if (control) {
      control.classList.toggle("is-invalid", !!message);
      control.setAttribute("aria-invalid", message ? "true" : "false");
    }
    if (err) {
      err.setAttribute("role", "alert");
      if (field) {
        if (!err.id) err.id = (field.id || name) + "-error";
        const described = (field.getAttribute("aria-describedby") || "")
          .split(/\s+/)
          .filter(Boolean);
        if (!described.includes(err.id)) described.push(err.id);
        field.setAttribute("aria-describedby", described.join(" "));
        const trigger = field.closest(".fancy-select") && field.closest(".fancy-select").querySelector(".fancy-select__trigger");
        if (trigger) trigger.setAttribute("aria-describedby", err.id);
      }
      if (message) {
        err.hidden = false;
        err.textContent = message;
      } else {
        err.hidden = true;
        err.textContent = "";
      }
    }
  }

  function clearFormErrors(form) {
    form.querySelectorAll("[data-error-for]").forEach((el) => {
      el.hidden = true;
      el.textContent = "";
    });
    form.querySelectorAll(".is-invalid").forEach((el) => {
      el.classList.remove("is-invalid");
      el.removeAttribute("aria-invalid");
    });
  }

  function validateField(form, field) {
    const type = field.getAttribute("data-validate");
    if (!type) return true;
    const value = field.value;
    let message = "";

    if (type === "name") {
      if (!String(value || "").trim()) message = t("err.nameRequired", "Укажите имя");
      else if (!isValidName(value)) message = t("err.nameInvalid", "Имя: только буквы, минимум 2 символа");
    } else if (type === "phone") {
      if (!digitsOnly(value) || digitsOnly(value) === "7") {
        message = t("err.phoneRequired", "Укажите телефон");
      } else if (!isValidPhone(value)) {
        message = t("err.phoneInvalid", "Формат: +7 (700) 000-00-00");
      }
    } else if (type === "city") {
      if (!value) message = t("err.cityRequired", "Выберите город");
    } else if (type === "message") {
      if (String(value || "").length > 500) {
        message = t("err.messageLong", "Комментарий слишком длинный");
      }
    }

    setFieldError(form, field.name, message);
    return !message;
  }

  function validateForm(form) {
    let ok = true;
    form.querySelectorAll("[data-validate]").forEach((field) => {
      if (!validateField(form, field)) ok = false;
    });
    return ok;
  }

  function initMasks() {
    document.querySelectorAll('[data-mask="phone"]').forEach((input) => {
      const apply = () => {
        const next = formatPhone(input.value);
        if (input.value !== next) input.value = next;
      };
      input.addEventListener("focus", () => {
        if (!input.value.trim()) input.value = "+7 (";
      });
      input.addEventListener("input", apply);
      input.addEventListener("blur", () => {
        const d = digitsOnly(input.value);
        if (!d || d === "7") input.value = "";
        else apply();
      });
      input.addEventListener("paste", (e) => {
        e.preventDefault();
        const text = (e.clipboardData || window.clipboardData).getData("text");
        input.value = formatPhone(text);
      });
    });

    document.querySelectorAll('[data-mask="name"]').forEach((input) => {
      input.addEventListener("input", () => {
        const next = sanitizeName(input.value);
        if (input.value !== next) input.value = next;
      });
    });
  }

  function resetFancySelects(form) {
    form.querySelectorAll("[data-city-select]").forEach((select) => {
      select.value = "";
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
  }

  function submitLead(payload) {
    console.info("lead", payload);
    if (!LEAD_ENDPOINT) {
      return Promise.resolve({ demo: true });
    }
    return fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then(function (res) {
      if (!res.ok) throw new Error("lead failed");
      return res.json().catch(function () {
        return {};
      });
    });
  }

  function initStubs() {
    document.querySelectorAll("[data-stub]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (el.tagName === "A" || el.type === "submit" || el.dataset.stub === "click") {
          e.preventDefault();
        }
        toast(t("toast.soon", "Скоро будет подключено"));
      });
    });

    document.querySelectorAll("form[data-demo-form]").forEach((form) => {
      form.querySelectorAll("[data-validate]").forEach((field) => {
        const eventName = field.tagName === "SELECT" ? "change" : "blur";
        field.addEventListener(eventName, () => validateField(form, field));
        if (field.matches('input, textarea')) {
          field.addEventListener("input", () => {
            if (field.classList.contains("is-invalid") || field.closest(".fancy-select.is-invalid")) {
              validateField(form, field);
            }
          });
        }
      });

      const demoNote = form.querySelector("[data-demo-note]");
      const debug = new URLSearchParams(location.search).get("debug") === "1";
      const showDemo = function () {
        if (!demoNote || LEAD_ENDPOINT || !debug) return;
        demoNote.hidden = false;
        demoNote.textContent = t("cta.demo", "Демо-режим: заявка не отправляется");
      };
      showDemo();
      document.addEventListener("mamyr:lang", showDemo);

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!validateForm(form)) {
          toast(t("toast.formError", "Проверьте поля формы"));
          const firstInvalid =
            form.querySelector(".is-invalid") ||
            form.querySelector('[aria-invalid="true"]');
          if (firstInvalid) {
            const focusable =
              firstInvalid.querySelector(".fancy-select__trigger") || firstInvalid;
            if (focusable.focus) focusable.focus();
          }
          return;
        }
        const button = form.querySelector('[type="submit"]');
        const payload = {};
        new FormData(form).forEach(function (value, key) {
          payload[key] = value;
        });
        if (button) {
          button.disabled = true;
          button.textContent = t("cta.sending", "Отправляем…");
        }
        submitLead(payload)
          .then(function () {
            toast(t("toast.sent", "Заявка принята. Спасибо!"));
            form.reset();
            clearFormErrors(form);
            resetFancySelects(form);
          })
          .catch(function () {
            toast(t("toast.fail", "Не удалось отправить, позвоните нам +7 (708) 708 88 11"));
          })
          .finally(function () {
            if (button) {
              button.disabled = false;
              button.textContent = t("cta.submit", "Отправить заявку");
            }
          });
      });
    });
  }

  function initCatalogSearch() {
    const input = document.querySelector("[data-catalog-search]");
    if (!input) return;
    const cards = () => document.querySelectorAll(".cats--puzzle .cat, #products .product-card");
    input.addEventListener("input", () => {
      const query = input.value.trim().toLowerCase();
      if (!query && window.MamyrDestinations) {
        MamyrDestinations.init(false);
        return;
      }
      cards().forEach((card) => {
        const text = card.textContent.replace(/\s+/g, " ").toLowerCase();
        card.hidden = query.length > 0 && !text.includes(query);
      });
    });
  }

  function initReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }

    const show = (el) => el.classList.add("is-in");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: [0, 0.01, 0.1], rootMargin: "40px 0px 40px 0px" }
    );

    nodes.forEach((n) => {
      const rect = n.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < vh * 0.96 && rect.bottom > 0) {
        show(n);
      } else {
        io.observe(n);
      }
    });
  }

  function markActiveNav() {
    let path = location.pathname.split("/").pop() || "index.html";
    if (path === "product.html" || path === "brand.html" || path === "promo.html") {
      path = "catalog.html";
    }
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const href = a.getAttribute("href");
      a.classList.toggle("is-active", href === path || (path === "" && href === "index.html"));
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const isDark = theme === "dark";
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      btn.dataset.themeState = isDark ? "dark" : "light";
      const label = btn.querySelector(".theme-toggle__label");
      const icon = btn.querySelector(".theme-toggle__icon");
      if (label) label.textContent = isDark ? t("theme.light", "Светлая") : t("theme.dark", "Тёмная");
      if (icon) icon.textContent = isDark ? "☀" : "☾";
    });
  }

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function preferredTheme() {
    const saved = readStorage(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
    return "light";
  }

  function initTheme() {
    applyTheme(preferredTheme());

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current =
          document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        writeStorage(THEME_KEY, next);
        applyTheme(next);
      });
    });
  }

  function initBranchPhones() {
    const list = window.MamyrBranches || [];
    document.querySelectorAll("[data-branch-phone]").forEach(function (link) {
      const branch = list.find(function (item) {
        return item.id === link.getAttribute("data-branch-phone");
      });
      if (!branch) return;
      link.textContent = branch.phone;
      link.setAttribute("href", "tel:" + branch.phoneHref);
    });
  }

  function initSocial() {
    const social = window.MamyrSocial || {};
    document.querySelectorAll("[data-social]").forEach(function (link) {
      const url = social[link.getAttribute("data-social")] || "";
      if (!url) return;
      link.href = url;
    });
  }

  /* Всплывающая подсказка «Написать в WhatsApp» у телефонов (контакты, филиалы, карта).
     На устройствах без hover — компактная кнопка WhatsApp под номером. */
  function initWhatsAppHint() {
    const TARGETS = '.contact-phone a[href^="tel:"], [data-wa], .map-popup a[href^="tel:"]';
    const ICON =
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.5 14.4c-.3-.1-1.6-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.6-.8-2.7-1.5-3.7-3.3-.3-.5.3-.4.8-1.5.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.3.8 3.1.7.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.1-1.3-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.7 14.9L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>';
    const label = () => t("wa.write", "Написать в WhatsApp");
    const digitsOf = (el) => {
      const own = el.getAttribute("data-wa");
      if (own) return own.replace(/\D/g, "");
      return (el.getAttribute("href") || "").replace(/\D/g, "");
    };
    const waUrl = (el) => {
      const digits = digitsOf(el);
      return digits ? "https://wa.me/" + digits : "";
    };

    /* Сенсорные экраны: кнопка под номером на карточках контактов */
    const canHover = window.matchMedia("(hover: hover)").matches;
    const chips = [];
    document.querySelectorAll('.contact-phone a[href^="tel:"]').forEach((link) => {
      const chip = document.createElement("a");
      chip.className = "contact-phone__wa";
      chip.target = "_blank";
      chip.rel = "noopener";
      chip.href = waUrl(link);
      chip.innerHTML = ICON + "<span></span>";
      link.insertAdjacentElement("afterend", chip);
      chips.push(chip);
    });
    const paintChips = () => chips.forEach((chip) => (chip.lastChild.textContent = label()));
    paintChips();
    document.addEventListener("mamyr:lang", paintChips);

    if (!canHover) return;

    const hint = document.createElement("a");
    hint.className = "wa-hint";
    hint.target = "_blank";
    hint.rel = "noopener";
    hint.setAttribute("role", "tooltip");
    hint.innerHTML = ICON + "<span></span>";
    document.body.appendChild(hint);

    let current = null;
    let hideTimer = 0;

    const hide = () => {
      clearTimeout(hideTimer);
      hint.classList.remove("is-open");
      current = null;
    };
    const scheduleHide = () => {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hide, 220);
    };
    const show = (el) => {
      const url = waUrl(el);
      if (!url) return;
      clearTimeout(hideTimer);
      current = el;
      hint.href = url;
      hint.lastChild.textContent = label();
      hint.classList.add("is-open");
      const r = el.getBoundingClientRect();
      const w = hint.offsetWidth;
      const h = hint.offsetHeight;
      const gap = 10;
      const above = r.top - h - gap >= 8;
      const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
      hint.dataset.pos = above ? "top" : "bottom";
      hint.style.left = Math.round(left) + "px";
      hint.style.top = Math.round(above ? r.top - h - gap : r.bottom + gap) + "px";
      hint.style.setProperty("--arrow-x", Math.round(r.left + r.width / 2 - left) + "px");
    };

    document.addEventListener("mouseover", (e) => {
      const el = e.target.closest ? e.target.closest(TARGETS) : null;
      if (el) show(el);
      else if (e.target === hint || hint.contains(e.target)) clearTimeout(hideTimer);
    });
    document.addEventListener("mouseout", (e) => {
      if (!current) return;
      const to = e.relatedTarget;
      if (to && (current.contains(to) || hint.contains(to))) return;
      if (e.target.closest && (e.target.closest(TARGETS) === current || hint.contains(e.target))) scheduleHide();
    });
    document.addEventListener("focusin", (e) => {
      const el = e.target.closest ? e.target.closest(TARGETS) : null;
      if (el) show(el);
    });
    document.addEventListener("focusout", (e) => {
      if (current && e.target.closest && e.target.closest(TARGETS) === current) scheduleHide();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hide();
    });
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide, { passive: true });
    document.addEventListener("mamyr:lang", () => {
      hint.lastChild.textContent = label();
    });
  }

  function initLeadPrefill() {
    const id = new URLSearchParams(location.search).get("product");
    const field = document.querySelector('form[data-demo-form] [name="message"]');
    if (!id || !field || !window.MamyrDestinations || !MamyrDestinations.getProduct) return;
    const fill = function () {
      const item = MamyrDestinations.getProduct(id);
      if (!item || !item.title) return;
      const code = (window.MamyrI18n && MamyrI18n.getLang()) || "ru";
      const title = item.title[code] || item.title.ru || "";
      const prefix = t("prod.interest", "Интересует: ");
      if (!field.value || field.dataset.prefill === "1") {
        field.value = prefix + title;
        field.dataset.prefill = "1";
      }
    };
    fill();
    document.addEventListener("mamyr:lang", fill);
  }

  function initSmartTopbar() {
    const topbar = document.querySelector(".topbar");
    if (!topbar) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let lastY = window.scrollY || 0;
    let hidden = false;
    let queued = false;
    const hideAfter = 56;
    const deltaMin = 4;

    const syncTopbarHeight = () => {
      const wasHidden = document.documentElement.classList.contains("is-topbar-hidden");
      if (wasHidden) document.documentElement.classList.remove("is-topbar-hidden");
      const h = Math.round(topbar.getBoundingClientRect().height) || 40;
      document.documentElement.style.setProperty("--topbar-h", `${h}px`);
      if (wasHidden) document.documentElement.classList.add("is-topbar-hidden");
    };

    const update = () => {
      queued = false;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      if (window.matchMedia("(min-width: 961px)").matches) {
        hidden = false;
        document.documentElement.classList.remove("is-topbar-hidden");
        lastY = y;
        return;
      }
      const delta = y - lastY;

      if (y <= 12) hidden = false;
      else if (delta > deltaMin && y > hideAfter) hidden = true;
      else if (delta < -deltaMin) hidden = false;

      document.documentElement.classList.toggle("is-topbar-hidden", hidden);
      lastY = y;
    };

    syncTopbarHeight();
    window.addEventListener(
      "scroll",
      () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(update);
      },
      { passive: true }
    );
    window.addEventListener("resize", syncTopbarHeight, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    if (window.MamyrI18n) MamyrI18n.init();
    initBranchPhones();
    initSocial();
    initWhatsAppHint();
    initLeadPrefill();
    applyChromeLabels();
    document.addEventListener("mamyr:lang", () => {
      applyChromeLabels();
      applyTheme(document.documentElement.getAttribute("data-theme") || "light");
    });
    initMobileNav();
    initSmartTopbar();
    initMasks();
    initStubs();
    initCatalogSearch();
    initReveal();
    markActiveNav();
    if (window.MamyrMap) MamyrMap.init();
  });

  window.MamyrUI = { toast };
})();
