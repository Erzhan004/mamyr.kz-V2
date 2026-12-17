/**
 * Kazakhstan branches map — SVG + hover/click popup.
 */
(function (global) {
  const MAP_SRC = "assets/map/kazakhstan.svg";

  function getLang() {
    return (global.MamyrI18n && MamyrI18n.getLang()) || "ru";
  }

  function branchById(id) {
    return (global.MamyrBranches || []).find((b) => b.id === id);
  }

  function formatPopup(branch) {
    const lang = getLang();
    const closeLabel = (global.MamyrI18n && MamyrI18n.t("map.close")) || "Закрыть";
    const badge =
      (global.MamyrI18n && MamyrI18n.t("map.branchBadge")) || "Филиал МАМЫР";
    const name = branch.name[lang] || branch.name.ru;
    const address = branch.address[lang] || branch.address.ru;
    return (
      '<button type="button" class="map-popup__close" aria-label="' +
      closeLabel +
      '">×</button>' +
      '<span class="map-popup__badge">' +
      badge +
      "</span>" +
      '<div class="map-popup__city">' +
      name +
      "</div>" +
      '<div class="map-popup__row">' +
      address +
      "</div>" +
      '<div class="map-popup__row map-popup__row--link">' +
      (branch.whatsapp
        ? '<a href="' +
          branch.whatsapp +
          '" target="_blank" rel="noopener">' +
          branch.phone +
          " · WhatsApp</a>"
        : '<a href="tel:' + branch.phoneHref + '">' + branch.phone + "</a>") +
      "</div>" +
      '<div class="map-popup__row map-popup__row--link"><a href="mailto:' +
      branch.email +
      '">' +
      branch.email +
      "</a></div>"
    );
  }

  function enhanceMarkers(svg) {
    if (!svg) return;
    const ns = "http://www.w3.org/2000/svg";
    svg.querySelectorAll(".kz-marker").forEach(function (marker) {
      if (marker.querySelector(".kz-marker__pulse")) return;
      const dot = marker.querySelector(".kz-marker__dot");
      if (!dot) return;
      const cx = dot.getAttribute("cx");
      const cy = dot.getAttribute("cy");
      const pulse = document.createElementNS(ns, "circle");
      pulse.setAttribute("class", "kz-marker__pulse");
      pulse.setAttribute("cx", cx);
      pulse.setAttribute("cy", cy);
      pulse.setAttribute("r", "8");
      marker.insertBefore(pulse, dot);
    });
  }

  function buildFancySelect(select) {
    if (!select || select.dataset.fancy === "1") return null;

    const wrap = document.createElement("div");
    wrap.className = "fancy-select";
    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(select);

    select.classList.add("fancy-select__native");
    select.setAttribute("tabindex", "-1");
    select.dataset.fancy = "1";
    select.setAttribute("aria-hidden", "true");

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "fancy-select__trigger";
    trigger.setAttribute("role", "combobox");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    const fieldLabel = select.id && document.querySelector('label[for="' + select.id + '"]');
    if (fieldLabel) {
      if (!fieldLabel.id) fieldLabel.id = select.id + "-label";
      trigger.setAttribute("aria-labelledby", fieldLabel.id);
    }

    const label = document.createElement("span");
    label.className = "fancy-select__label";
    trigger.appendChild(label);

    const chevron = document.createElement("span");
    chevron.className = "fancy-select__chevron";
    chevron.setAttribute("aria-hidden", "true");
    trigger.appendChild(chevron);

    const list = document.createElement("div");
    list.className = "fancy-select__list";
    list.setAttribute("role", "listbox");
    list.hidden = true;

    wrap.appendChild(trigger);
    wrap.appendChild(list);

    let open = false;

    function syncFromSelect() {
      const selected = select.options[select.selectedIndex];
      const text = selected ? selected.textContent : "";
      label.textContent = text;
      wrap.classList.toggle("is-placeholder", !select.value);
      list.querySelectorAll(".fancy-select__option").forEach(function (btn) {
        const active = btn.dataset.value === select.value;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    function renderOptions() {
      list.innerHTML = "";
      Array.prototype.forEach.call(select.options, function (opt) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "fancy-select__option";
        btn.setAttribute("role", "option");
        btn.dataset.value = opt.value;
        btn.textContent = opt.textContent;
        if (!opt.value) btn.classList.add("is-placeholder-option");
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          select.value = opt.value;
          select.dispatchEvent(new Event("change", { bubbles: true }));
          syncFromSelect();
          setOpen(false);
          trigger.focus();
        });
        list.appendChild(btn);
      });
      syncFromSelect();
    }

    function placeList() {
      wrap.classList.remove("is-drop-up");
      if (!open) return;
      const rect = trigger.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      if (spaceBelow < 220 && spaceAbove > spaceBelow) {
        wrap.classList.add("is-drop-up");
      }
    }

    function setOpen(next) {
      open = next;
      wrap.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      list.hidden = !open;
      if (open) {
        placeList();
        const active =
          list.querySelector(".fancy-select__option.is-active") ||
          list.querySelector(".fancy-select__option");
        if (active) active.focus({ preventScroll: true });
      } else {
        wrap.classList.remove("is-drop-up");
      }
    }

    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      setOpen(!open);
    });

    trigger.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(true);
      }
    });

    list.addEventListener("keydown", function (e) {
      const items = Array.prototype.slice.call(
        list.querySelectorAll(".fancy-select__option")
      );
      const idx = items.indexOf(document.activeElement);
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        trigger.focus();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = items[Math.min(items.length - 1, idx + 1)] || items[0];
        next.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = items[Math.max(0, idx - 1)] || items[0];
        prev.focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        if (items[0]) items[0].focus();
      } else if (e.key === "End") {
        e.preventDefault();
        if (items.length) items[items.length - 1].focus();
      }
    });

    document.addEventListener("click", function (e) {
      if (!wrap.contains(e.target)) setOpen(false);
    });

    select.addEventListener("change", function () {
      syncFromSelect();
      wrap.classList.remove("is-invalid");
      wrap.removeAttribute("aria-invalid");
      const form = select.closest("form");
      const err =
        form && form.querySelector('[data-error-for="' + select.name + '"]');
      if (err) {
        err.hidden = true;
        err.textContent = "";
      }
    });

    return {
      wrap: wrap,
      renderOptions: renderOptions,
      syncFromSelect: syncFromSelect,
      setOpen: setOpen,
    };
  }

  function createMap(host) {
    if (!host) return null;

    const shell = document.createElement("div");
    shell.className = "map-shell";

    const canvas = document.createElement("div");
    canvas.className = "map-shell__canvas";

    const popup = document.createElement("div");
    popup.className = "map-popup";
    popup.setAttribute("role", "dialog");

    shell.appendChild(canvas);
    shell.appendChild(popup);
    host.appendChild(shell);

    let svg = null;
    let activeId = null;
    let pinned = false;
    let hideTimer = null;

    function clearActive() {
      if (!svg) return;
      svg.querySelectorAll(".kz-marker.is-active").forEach((m) => {
        m.classList.remove("is-active");
      });
    }

    function hidePopup() {
      popup.classList.remove("is-open");
      clearActive();
      activeId = null;
      pinned = false;
      document.querySelectorAll(".branch-card.is-active").forEach((c) => {
        c.classList.remove("is-active");
      });
    }

    function placePopup(marker) {
      const dot = marker.querySelector(".kz-marker__dot");
      if (!dot || !svg) return;
      const shellRect = shell.getBoundingClientRect();
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const pt = svg.createSVGPoint();
      pt.x = Number(dot.getAttribute("cx"));
      pt.y = Number(dot.getAttribute("cy"));
      const screen = pt.matrixTransform(ctm);
      const localX = screen.x - shellRect.left;
      const localY = screen.y - shellRect.top;
      const popW = popup.offsetWidth || 260;
      const popH = popup.offsetHeight || 140;
      let left = localX + 18;
      let top = localY - popH / 2;
      if (left + popW > shellRect.width - 12) left = localX - popW - 18;
      if (top < 12) top = 12;
      if (top + popH > shellRect.height - 12) top = shellRect.height - popH - 12;
      popup.style.left = Math.max(12, left) + "px";
      popup.style.top = top + "px";
    }

    function showBranch(id, options) {
      const pin = !!(options && options.pin);
      const branch = branchById(id);
      const marker = svg && svg.querySelector('.kz-marker[data-city-id="' + id + '"]');
      if (!branch || !marker) return false;

      clearTimeout(hideTimer);
      clearActive();
      marker.classList.add("is-active");
      activeId = id;
      pinned = pin;
      popup.innerHTML = formatPopup(branch);
      popup.classList.add("is-open");
      placePopup(marker);

      document.querySelectorAll(".branch-card").forEach((card) => {
        card.classList.toggle("is-active", card.dataset.cityId === id);
      });

      const closeBtn = popup.querySelector(".map-popup__close");
      if (closeBtn) {
        closeBtn.onclick = function (e) {
          e.stopPropagation();
          hidePopup();
        };
      }
      return true;
    }

    function scheduleHide() {
      if (pinned) return;
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hidePopup, 200);
    }

    function onMarkerActivate(id, pin) {
      if (pin && activeId === id && pinned) {
        hidePopup();
        return;
      }
      showBranch(id, { pin: pin });
    }

    async function load() {
      const res = await fetch(MAP_SRC);
      const text = await res.text();
      canvas.innerHTML = text;
      svg = canvas.querySelector("svg");
      if (!svg) return;
      enhanceMarkers(svg);

      svg.querySelectorAll(".kz-marker").forEach((marker) => {
        const id = marker.getAttribute("data-city-id");

        marker.addEventListener("mouseenter", function () {
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            showBranch(id, { pin: false });
          }
        });
        marker.addEventListener("mouseleave", scheduleHide);

        marker.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          onMarkerActivate(id, true);
          if (typeof marker.blur === "function") marker.blur();
          var active = document.activeElement;
          if (active && active.blur) active.blur();
        });

        marker.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onMarkerActivate(id, true);
          }
        });
      });

      popup.addEventListener("mouseenter", function () {
        clearTimeout(hideTimer);
      });
      popup.addEventListener("mouseleave", scheduleHide);

      document.addEventListener("click", function (e) {
        if (!pinned) return;
        if (e.target.closest(".kz-marker") || e.target.closest(".map-popup")) return;
        if (e.target.closest(".branch-card")) return;
        hidePopup();
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") hidePopup();
      });

      window.addEventListener("resize", function () {
        if (activeId) {
          const m = svg.querySelector('.kz-marker[data-city-id="' + activeId + '"]');
          if (m) placePopup(m);
        }
      });
    }

    document.addEventListener("mamyr:lang", function () {
      if (activeId) showBranch(activeId, { pin: pinned });
    });

    load().catch(function () {
      canvas.innerHTML =
        '<p style="padding:1rem;color:#5a645e">Карта временно недоступна</p>';
    });

    return {
      showBranch: function (id) {
        return showBranch(id, { pin: true });
      },
      hidePopup: hidePopup,
    };
  }

  function renderBranchList(listHost, mapApi) {
    if (!listHost || !global.MamyrBranches) return;

    function paint() {
      const lang = getLang();
      listHost.innerHTML = MamyrBranches.map(function (b) {
        return (
          '<button type="button" class="branch-card" data-city-id="' +
          b.id +
          '">' +
          '<div class="branch-card__city">' +
          (b.name[lang] || b.name.ru) +
          "</div>" +
          '<div class="branch-card__addr">' +
          (b.address[lang] || b.address.ru) +
          "</div>" +
          '<span class="branch-card__phone" data-wa="' +
          String(b.phoneHref || "").replace(/\D/g, "") +
          '">' +
          b.phone +
          (b.whatsapp ? " · WhatsApp" : "") +
          "</span></button>"
        );
      }).join("");

      listHost.querySelectorAll(".branch-card").forEach(function (card) {
        card.addEventListener("click", function () {
          if (mapApi) mapApi.showBranch(card.dataset.cityId);
          card.scrollIntoView({ block: "nearest", behavior: "smooth" });
        });
      });
    }

    paint();
    document.addEventListener("mamyr:lang", paint);
  }

  function fillCitySelect(select) {
    if (!select || !global.MamyrBranches) return;
    const fancy = buildFancySelect(select);

    function paint() {
      const lang = getLang();
      const current = select.value;
      const placeholder =
        (global.MamyrI18n && MamyrI18n.t("cta.cityPh")) || "Выберите город";
      select.innerHTML =
        '<option value="">' +
        placeholder +
        "</option>" +
        MamyrBranches.map(function (b) {
          return (
            '<option value="' +
            b.id +
            '">' +
            (b.name[lang] || b.name.ru) +
            "</option>"
          );
        }).join("");
      if (current) select.value = current;
      if (fancy) fancy.renderOptions();
    }

    paint();
    document.addEventListener("mamyr:lang", paint);
  }

  function init() {
    const mapHosts = document.querySelectorAll("[data-kz-map]");
    let mapApi = null;

    mapHosts.forEach(function (host) {
      const api = createMap(host);
      if (host.hasAttribute("data-kz-map-primary") || !mapApi) mapApi = api;
    });

    const list = document.querySelector("[data-branch-list]");
    if (list) renderBranchList(list, mapApi);
    document.querySelectorAll("[data-city-select]").forEach(fillCitySelect);
  }

  global.MamyrMap = { init: init, createMap: createMap, renderBranchList: renderBranchList };
})(window);
