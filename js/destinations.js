/**
 * Category, brand and product destinations for the mockup.
 */
(function (global) {
  function lang() {
    return (global.MamyrI18n && MamyrI18n.getLang()) || "ru";
  }

  function pick(entry) {
    if (!entry) return "";
    return entry[lang()] || entry.ru || "";
  }

  const categories = {
    stone: {
      title: { ru: "Каменная вата", kz: "Тас мақта" },
      lead: {
        ru: "Минеральная плита для стен, кровли и перегородок. В каталоге 181 позиция.",
        kz: "Қабырға, шатыр және қалқаға арналған минералды плита. Каталогта 181 позиция.",
      },
    },
    glass: {
      title: { ru: "Стекловолокно", kz: "Шыны талшық" },
      lead: {
        ru: "Рулонная теплоизоляция на основе стекловолокна. В каталоге 67 позиций.",
        kz: "Шыны талшық негізіндегі орамды жылу оқшаулау. Каталогта 67 позиция.",
      },
    },
    geo: {
      title: { ru: "Геотекстиль", kz: "Геотекстиль" },
      lead: {
        ru: "Геотекстиль для дорожных и ландшафтных работ. В каталоге 3 позиции.",
        kz: "Жол және ландшафт жұмыстарына арналған геотекстиль. Каталогта 3 позиция.",
      },
    },
    vapor: {
      title: { ru: "Паро-влагоизоляция", kz: "Бу-ылғал оқшаулау" },
      lead: {
        ru: "Плёнки и мембраны для защиты от пара и влаги. В каталоге 43 позиции.",
        kz: "Бу мен ылғалдан қорғайтын үлдірлер мен мембраналар. Каталогта 43 позиция.",
      },
    },
    xps: {
      title: { ru: "XPS", kz: "XPS" },
      lead: {
        ru: "Экструдированный пенополистирол для фундамента, пола и цоколя. В каталоге 15 позиций.",
        kz: "Іргетас, еден және цокольге арналған экструдталған пенополистирол. Каталогта 15 позиция.",
      },
    },
    rubber: {
      title: { ru: "Каучуковая изоляция", kz: "Каучук оқшаулау" },
      lead: {
        ru: "Эластомерная изоляция для инженерных систем. В каталоге 7 позиций.",
        kz: "Инженерлік жүйелерге арналған эластомерлі оқшаулау. Каталогта 7 позиция.",
      },
    },
    tech: {
      title: { ru: "Техническая изоляция", kz: "Техникалық оқшаулау" },
      lead: {
        ru: "Маты и цилиндры для трубопроводов и оборудования. В каталоге 13 позиций.",
        kz: "Құбыр мен жабдыққа арналған төсеніштер мен цилиндрлер. Каталогта 13 позиция.",
      },
    },
    izodom: {
      title: { ru: "Изодом / Стеклоткани", kz: "Изодом / Шыны мата" },
      lead: {
        ru: "Стеклоткани и материалы линейки Изодом. В каталоге 8 позиций.",
        kz: "Шыны мата және Изодом желісінің материалдары. Каталогта 8 позиция.",
      },
    },
    cover: {
      title: { ru: "Укрывные материалы", kz: "Жабын материалдар" },
      lead: {
        ru: "Укрывные и мульчирующие материалы для стройки и участка. В каталоге 24 позиции.",
        kz: "Құрылыс пен учаскеге арналған жабын және мульча материалдары. Каталогта 24 позиция.",
      },
    },
    dowel: {
      title: { ru: "Дюбели и крепёж", kz: "Дюбель және бекіткіш" },
      lead: {
        ru: "Дюбели для крепления систем изоляции. В каталоге 9 позиций.",
        kz: "Оқшаулау жүйесін бекітуге арналған дюбельдер. Каталогта 9 позиция.",
      },
    },
    other: {
      title: { ru: "Сопутствующие товары", kz: "Қосалқы тауарлар" },
      lead: {
        ru: "Сетки, ленты, клеи и прочие комплектующие. В каталоге 21 позиция.",
        kz: "Торлар, таспалар, желімдер және басқа жинақтауыштар. Каталогта 21 позиция.",
      },
    },
  };

  const brands = {
    ursa: {
      title: "URSA",
      cat: "glass",
      image: "assets/images/real/cat-glass.webp",
      lead: {
        ru: "Стекловолокно URSA для кровли, фасада и перегородок: GEO, TERRA и PUREONE.",
        kz: "Шатыр, фасад және қалқаға арналған URSA шыны талшығы: GEO, TERRA және PUREONE.",
      },
      points: {
        ru: ["URSA GEO — универсальные плиты и рулоны", "URSA TERRA — фасад и перегородки", "URSA PUREONE — для жилых помещений"],
        kz: ["URSA GEO — әмбебап плиталар мен орамдар", "URSA TERRA — фасад және қалқа", "URSA PUREONE — тұрғын үйге"],
      },
    },
    izoterm: {
      title: "IZOTERM",
      cat: "stone",
      image: "assets/images/real/cat-stone.webp",
      lead: {
        ru: "Каменная вата IZOTERM со складов МАМЫР: плиты для стен, кровли и перегородок.",
        kz: "МАМЫР қоймасындағы IZOTERM тас мақтасы: қабырға, шатыр және қалқаға арналған плиталар.",
      },
      points: {
        ru: ["Минплита в наличии по городам", "Стены, кровля, перегородки", "Поставка со склада филиала"],
        kz: ["Қалалар бойынша минплита бар", "Қабырға, шатыр, қалқа", "Филиал қоймасынан жеткізу"],
      },
    },
    technonicol: {
      title: "Технониколь",
      cat: "tech",
      image: "assets/images/real/cat-tech.webp",
      lead: {
        ru: "Техническая изоляция Технониколь под объект: маты, цилиндры и комплектация.",
        kz: "Нысанға арналған Технониколь техникалық оқшаулауы: төсеніш, цилиндр және жинақтауыш.",
      },
      points: {
        ru: ["Маты прошивные для трубопроводов", "Цилиндры и полуцилиндры", "Подбор под объект менеджером филиала"],
        kz: ["Құбырға арналған тігілген төсеніштер", "Цилиндрлер мен жартылай цилиндрлер", "Филиал менеджері нысанға сай таңдайды"],
      },
    },
    penoplex: {
      title: "Пеноплэкс",
      cat: "xps",
      image: "assets/images/real/cat-xps.webp",
      lead: {
        ru: "XPS Пеноплэкс для фундамента, пола и отмостки.",
        kz: "Іргетас, еден және отмосткаға арналған Пеноплэкс XPS.",
      },
      points: {
        ru: ["Фундамент и цоколь", "Полы по грунту", "Складские позиции по городам"],
        kz: ["Іргетас және цоколь", "Топырақ бойынша еден", "Қалалардағы қойма позициялары"],
      },
    },
    ecover: {
      title: "Эковер",
      cat: "stone",
      image: "assets/images/real/cat-stone.webp",
      lead: {
        ru: "Каменная вата Эковер для частного дома: кровля, фасад и перегородки.",
        kz: "Жеке үйге арналған Эковер тас мақтасы: шатыр, фасад және қалқа.",
      },
      points: {
        ru: ["Общестроительная изоляция", "Кровельные и фасадные плиты", "Наличие уточняет филиал"],
        kz: ["Жалпы құрылыс оқшаулауы", "Шатыр және фасад плиталары", "Бар-жоғын филиал нақтылайды"],
      },
    },
    isospan: {
      title: "Изоспан",
      cat: "vapor",
      image: "assets/images/real/cat-vapor.webp",
      lead: {
        ru: "Мембраны и плёнки Изоспан: паро-, гидро- и ветрозащита.",
        kz: "Изоспан мембраналары мен үлдірлері: бу, гидро және желден қорғау.",
      },
      points: {
        ru: ["Паро-гидроизоляция", "Ветрозащитные мембраны", "Соединительные ленты"],
        kz: ["Бу-гидрооқшаулау", "Желден қорғайтын мембраналар", "Жалғау таспалары"],
      },
    },
  };

  const products = {
    izoterm: {
      brand: "IZOTERM",
      cat: "stone",
      image: "assets/images/real/prod-1.webp",
      title: { ru: "IZOTERM минплита", kz: "IZOTERM минплита" },
      lead: {
        ru: "Каменная вата IZOTERM со склада МАМЫР: стены, перекрытия и кровля.",
        kz: "МАМЫР қоймасындағы IZOTERM тас мақтасы: қабырға, жабын және шатыр.",
      },
      specs: {
        ru: [["Плотность", "15 кг/м³"], ["λD", "0,037 Вт/(м·К)"], ["Размер", "1230×610×50"], ["В упаковке", "10,51 м²"]],
        kz: [["Тығыздық", "15 кг/м³"], ["λD", "0,037 Вт/(м·К)"], ["Өлшем", "1230×610×50"], ["Қаптамада", "10,51 м²"]],
      },
    },
    ursa: {
      brand: "URSA",
      cat: "glass",
      image: "assets/images/real/cat-glass.webp",
      title: { ru: "URSA GEO", kz: "URSA GEO" },
      lead: {
        ru: "Рулонная теплоизоляция URSA на основе стекловолокна для кровли и фасада.",
        kz: "Шатыр мен фасадқа арналған шыны талшықты URSA орамды жылу оқшаулауы.",
      },
      specs: {
        ru: [["Линейка", "GEO"], ["Форма", "Рулон"], ["Назначение", "Кровля и фасад"], ["Наличие", "По городу"]],
        kz: [["Желі", "GEO"], ["Пішін", "Орам"], ["Мақсаты", "Шатыр және фасад"], ["Бар-жоғы", "Қала бойынша"]],
      },
    },
    techno: {
      brand: "Технониколь",
      cat: "tech",
      image: "assets/images/real/prod-2.webp",
      title: { ru: "Технониколь Техно", kz: "Технониколь Техно" },
      lead: {
        ru: "Техническая изоляция для трубопроводов и оборудования.",
        kz: "Құбыр мен жабдыққа арналған техникалық оқшаулау.",
      },
      specs: {
        ru: [["Тип", "Мат прошивной"], ["Бренд", "Технониколь"], ["Назначение", "Трубопроводы"], ["Наличие", "Под объект"]],
        kz: [["Түрі", "Тігілген төсеніш"], ["Бренд", "Технониколь"], ["Мақсаты", "Құбырлар"], ["Бар-жоғы", "Нысанға"]],
      },
    },
    penoplex: {
      brand: "Пеноплэкс",
      cat: "xps",
      image: "assets/images/real/prod-3.webp",
      title: { ru: "Пеноплэкс Фундамент", kz: "Пеноплэкс Фундамент" },
      lead: {
        ru: "XPS для цоколя, пола и отмостки.",
        kz: "Цоколь, еден және отмосткаға арналған XPS.",
      },
      specs: {
        ru: [["Тип", "XPS"], ["Серия", "Фундамент"], ["Назначение", "Цоколь и пол"], ["Наличие", "По городу"]],
        kz: [["Түрі", "XPS"], ["Серия", "Фундамент"], ["Мақсаты", "Цоколь және еден"], ["Бар-жоғы", "Қала бойынша"]],
      },
    },
    misot: {
      brand: "MISOT",
      cat: "rubber",
      image: "assets/images/real/prod-4.webp",
      title: { ru: "MISOT FLEX", kz: "MISOT FLEX" },
      lead: {
        ru: "Каучуковая изоляция для инженерных систем.",
        kz: "Инженерлік жүйелерге арналған каучук оқшаулау.",
      },
      specs: {
        ru: [["Тип", "Каучук"], ["Бренд", "Misot-Flex"], ["Назначение", "Инженерные системы"], ["Наличие", "По городу"]],
        kz: [["Түрі", "Каучук"], ["Бренд", "Misot-Flex"], ["Мақсаты", "Инженерлік жүйелер"], ["Бар-жоғы", "Қала бойынша"]],
      },
    },
    ecover: {
      brand: "Эковер",
      cat: "stone",
      image: "assets/images/real/cat-stone.webp",
      title: { ru: "Эковер", kz: "Эковер" },
      lead: {
        ru: "Каменная вата Эковер для частного дома.",
        kz: "Жеке үйге арналған Эковер тас мақтасы.",
      },
      specs: {
        ru: [["Тип", "Каменная вата"], ["Бренд", "Эковер"], ["Назначение", "Дом"], ["Наличие", "По городу"]],
        kz: [["Түрі", "Тас мақта"], ["Бренд", "Эковер"], ["Мақсаты", "Үй"], ["Бар-жоғы", "Қала бойынша"]],
      },
    },
    isospan: {
      brand: "Изоспан",
      cat: "vapor",
      image: "assets/images/real/cat-vapor.webp",
      title: { ru: "Изоспан", kz: "Изоспан" },
      lead: {
        ru: "Мембраны и плёнки Изоспан в наличии.",
        kz: "Изоспан мембраналары мен үлдірлері бар.",
      },
      specs: {
        ru: [["Тип", "Мембрана"], ["Бренд", "Изоспан"], ["Назначение", "Паро- и гидроизоляция"], ["Наличие", "По городу"]],
        kz: [["Түрі", "Мембрана"], ["Бренд", "Изоспан"], ["Мақсаты", "Бу және гидрооқшаулау"], ["Бар-жоғы", "Қала бойынша"]],
      },
    },
  };

  function applyCategory(scroll) {
    const view = document.querySelector("[data-category-view]");
    if (!view) return;
    const id = (location.hash || "").replace(/^#/, "");
    const cat = categories[id];
    document.querySelectorAll(".cat[data-cat]").forEach(function (card) {
      card.classList.toggle("is-current", !!cat && card.dataset.cat === id);
    });
    const title = view.querySelector("[data-category-title]");
    const lead = view.querySelector("[data-category-lead]");
    const productsHead = document.querySelector("#products .products-head");
    const productsTitle = document.querySelector("[data-products-title]");
    const grid = document.querySelector("#products .products");
    const cards = document.querySelectorAll("#products .product-card");
    if (!cat) {
      view.hidden = true;
      if (productsHead) productsHead.hidden = false;
      if (grid) grid.hidden = false;
      const emptyAll = document.querySelector("[data-category-empty]");
      if (emptyAll) emptyAll.hidden = true;
      cards.forEach(function (card) {
        card.hidden = false;
      });
      return;
    }
    view.hidden = false;
    if (title) title.textContent = pick(cat.title);
    if (lead) lead.textContent = pick(cat.lead);
    let shown = 0;
    cards.forEach(function (card) {
      const match = card.dataset.cat === id;
      card.hidden = !match;
      if (match) shown += 1;
    });
    if (productsTitle) productsTitle.textContent = pick(cat.title);
    if (productsHead) productsHead.hidden = false;
    let empty = document.querySelector("[data-category-empty]");
    if (!empty && grid && grid.parentElement) {
      empty = document.createElement("div");
      empty.className = "category-empty";
      empty.setAttribute("data-category-empty", "");
      empty.hidden = true;
      empty.innerHTML =
        '<p data-i18n="cats.empty"></p><div class="category-empty__actions">' +
        '<a class="btn btn--gold" href="#request" data-i18n="nav.request"></a>' +
        '<a class="btn btn--outline" href="tel:+77087088811" data-i18n="cats.call"></a></div>';
      grid.insertAdjacentElement("afterend", empty);
    }
    if (empty) {
      empty.hidden = shown !== 0;
      const note = empty.querySelector("p");
      const ask = empty.querySelector('[data-i18n="nav.request"]');
      const call = empty.querySelector('[data-i18n="cats.call"]');
      if (note) note.textContent = (global.MamyrI18n && MamyrI18n.t("cats.empty")) || "";
      if (ask) ask.textContent = (global.MamyrI18n && MamyrI18n.t("nav.request")) || "";
      if (call) call.textContent = (global.MamyrI18n && MamyrI18n.t("cats.call")) || "";
    }
    if (grid) grid.hidden = shown === 0;
    if (scroll) view.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function specRows(item) {
    if (!item || !item.specs) return [];
    if (Array.isArray(item.specs)) return item.specs;
    return item.specs[lang()] || item.specs.ru || [];
  }

  function renderRelated(currentId) {
    const grid = document.querySelector("[data-related]");
    if (!grid) return;
    const current = products[currentId];
    const ids = Object.keys(products).filter(function (key) {
      return key !== currentId;
    });
    ids.sort(function (a, b) {
      const aSame = current && products[a].cat === current.cat ? 0 : 1;
      const bSame = current && products[b].cat === current.cat ? 0 : 1;
      return aSame - bSame;
    });
    const more = (global.MamyrI18n && MamyrI18n.t("prod.more")) || "Подробнее";
    const price = (global.MamyrI18n && MamyrI18n.t("prod.price")) || "Цена по запросу";
    grid.innerHTML = ids.slice(0, 4).map(function (key) {
      const item = products[key];
      return (
        '<a class="product-card" href="product.html?id=' + key + '">' +
        '<span class="product-card__media"><img src="' + item.image + '" alt="" width="320" height="240" loading="lazy" decoding="async" /></span>' +
        '<span class="product-card__body">' +
        '<span class="product-card__brand">' + item.brand + "</span>" +
        '<span class="product-card__title">' + pick(item.title) + "</span>" +
        '<span class="product-card__text">' + pick(item.lead) + "</span>" +
        '<span class="product-card__foot"><span class="product-card__price">' + price + "</span>" +
        '<span class="product-card__cta">' + more + "</span></span></span></a>"
      );
    }).join("");
  }

  function applyProduct() {
    const root = document.querySelector("[data-product-page]");
    if (!root) return;
    const raw = new URLSearchParams(location.search).get("id");
    const id = raw || "izoterm";
    const item = products[id];
    const missing = root.querySelector("[data-product-missing]");
    const layout = root.querySelector(".product-layout");
    const relatedSection = document.querySelector("[data-related-section]");
    if (!item) {
      if (missing) missing.hidden = false;
      if (layout) layout.hidden = true;
      if (relatedSection) relatedSection.hidden = true;
      const missingTitle = (global.MamyrI18n && MamyrI18n.t("prod.missing")) || "Товар не найден";
      document.title = missingTitle + " — МАМЫР";
      return;
    }
    if (missing) missing.hidden = true;
    if (layout) layout.hidden = false;
    if (relatedSection) relatedSection.hidden = false;
    const cat = categories[item.cat];
    const image = root.querySelector("[data-product-image]");
    const title = root.querySelector("[data-product-title]");
    const lead = root.querySelector("[data-product-lead]");
    const crumb = root.querySelector("[data-product-cat]");
    const specs = root.querySelector("[data-product-specs]");
    const ask = root.querySelector("[data-product-ask]");
    if (image) {
      image.src = item.image;
      image.alt = pick(item.title);
    }
    root.querySelectorAll("[data-product-brand]").forEach(function (node) {
      node.textContent = item.brand;
    });
    if (title) title.textContent = pick(item.title);
    if (lead) lead.textContent = pick(item.lead);
    if (crumb) {
      crumb.textContent = cat ? pick(cat.title) : "";
      crumb.href = "catalog.html#" + item.cat;
    }
    if (ask) ask.href = "contacts.html?product=" + encodeURIComponent(id) + "#request";
    if (specs) {
      specs.innerHTML = specRows(item)
        .map(function (row) {
          return (
            '<div class="product-spec"><strong>' +
            row[0] +
            "</strong><span>" +
            row[1] +
            "</span></div>"
          );
        })
        .join("");
    }
    renderRelated(id);
    document.title = pick(item.title) + " — МАМЫР";
  }

  function applyBrand() {
    const root = document.querySelector("[data-brand-page]");
    if (!root) return;
    const id = new URLSearchParams(location.search).get("id") || "ursa";
    const item = brands[id] || brands.ursa;
    const cat = categories[item.cat];
    const title = root.querySelector("[data-brand-title]");
    const lead = root.querySelector("[data-brand-lead]");
    const image = root.querySelector("[data-brand-image]");
    const points = root.querySelector("[data-brand-points]");
    const catLink = root.querySelector("[data-brand-cat]");
    if (title) title.textContent = item.title;
    if (lead) lead.textContent = pick(item.lead);
    if (image) {
      image.src = item.image;
      image.alt = item.title;
    }
    if (points) {
      points.innerHTML = (item.points[lang()] || item.points.ru)
        .map(function (line) {
          return "<li>" + line + "</li>";
        })
        .join("");
    }
    if (catLink && cat) {
      catLink.href = "catalog.html#" + item.cat;
      catLink.textContent =
        ((global.MamyrI18n && MamyrI18n.t("brand.cat")) || "Категория: ") + pick(cat.title);
    }
    document.title = item.title + " — МАМЫР";
  }

  function init(scroll) {
    applyCategory(scroll);
    applyProduct();
    applyBrand();
  }

  document.addEventListener("DOMContentLoaded", function () {
    init(true);
  });
  window.addEventListener("hashchange", function () {
    applyCategory(true);
  });
  document.addEventListener("mamyr:lang", function () {
    init(false);
  });

  global.MamyrDestinations = {
    init: init,
    getProduct: function (id) {
      return products[id] || null;
    },
  };
})(window);
