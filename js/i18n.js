/**
 * Simple RU / KZ i18n for the МАМЫР mockup.
 */
(function (global) {
  const dict = {
    ru: {
      "nav.home": "Главная",
      "nav.catalog": "Каталог",
      "nav.about": "О компании",
      "nav.contacts": "Контакты",
      "nav.request": "Оставить заявку",
      "nav.menu": "Меню",
      "nav.close": "Закрыть",
      "nav.call": "Позвонить",
      "theme.toggle": "Переключить тему",
      "theme.dark": "Тёмная",
      "theme.light": "Светлая",
      "top.regions": "Все регионы",
      "top.almaty": "Алматы",
      "top.astana": "Астана",
      "logo.tag": "Группа компаний",
      "hero.brand": "МАМЫР",
      "hero.brandTag": "Группа компаний",
      "hero.title": "Мы храним тепло вашего дома",
      "hero.lead":
        "Крупнейший в Казахстане поставщик тепло-, паро-, гидро- и звукоизоляционных материалов из СНГ, Европы и Казахстана.",
      "hero.catalog": "Открыть каталог",
      "hero.request": "Оставить заявку",
      "hero.stat1": "год основания",
      "hero.stat2": "городов Казахстана — филиалы и региональные склады",
      "hero.stat3": "участников рынка",
      "hero.stat4": "лет на рынке",
      "cats.eyebrow": "Продукция",
      "cats.title": "Каталог материалов",
      "cats.lead": "Выберите категорию — менеджер поможет с подбором и наличием по городу.",
      "search.ph": "Найти материал",
      "cats.open": "Открыть",
      "cat.stone": "Каменная вата",
      "cat.glass": "Стекловолокно",
      "cat.geo": "Геотекстиль",
      "cat.vapor": "Паро-влагоизоляция",
      "cat.xps": "XPS",
      "cat.rubber": "Каучуковая изоляция",
      "cat.tech": "Техническая изоляция",
      "cat.izodom": "Изодом / Стеклоткани",
      "cat.cover": "Укрывные материалы",
      "cat.dowel": "Дюбели и крепёж",
      "cat.other": "Сопутствующие товары",
      "promo.kicker": "Акция месяца",
      "promo.more": "Смотреть условия",
      "promo.term1": "Складские позиции URSA для кровли и фасада: GEO, TERRA и PUREONE.",
      "promo.term2": "Цена и объём зависят от города. Условия подтверждает менеджер филиала.",
      "promo.term3": "Отгрузка со склада филиала.",
      "promo.catalogUrsa": "Каталог URSA",
      "wa.write": "Написать в WhatsApp",
      "promo.ursa": "Теплоизоляция для кровли и фасада — выгодные условия на складские позиции",
      "promo.izoterm": "Минплита со склада в вашем городе",
      "promo.techno": "Техническая изоляция под объект",
      "promo.penoplex": "XPS для фундамента и пола",
      "promo.ecover": "Каменная вата для частного дома",
      "promo.isospan": "Мембраны и плёнки в наличии",
      "why.eyebrow": "Почему МАМЫР",
      "why.title": "Надёжный партнёр строительного рынка",
      "why.lead": "Прямые поставки, склады в регионах и техническая поддержка.",
      "why.f1t": "Склады в регионах",
      "why.f1d": "Филиалы и региональные склады, отгрузка из вашего города.",
      "why.f2t": "Прямые поставки",
      "why.f2d": "Материалы из СНГ, Европы и Казахстана без лишних посредников.",
      "why.f3t": "Техническая поддержка",
      "why.f3d": "Поможем с подбором, расчётом количества и комплектацией.",
      "map.eyebrow": "География",
      "map.title": "Филиалы по Казахстану",
      "map.lead":
        "Наведите или нажмите на точку — откроются контакты филиала.",
      "map.cities": "городов присутствия",
      "map.warehouse": "склад в каждом городе",
      "map.delivery": "поставка по РК",
      "map.all": "Все контакты",
      "map.close": "Закрыть",
      "map.branchBadge": "Филиал МАМЫР",
      "cta.title": "Нужна консультация по материалу?",
      "cta.lead": "Оставьте заявку — менеджер свяжется и подскажет наличие по вашему городу.",
      "cta.name": "Ваше имя",
      "cta.phone": "Телефон",
      "cta.city": "Город",
      "cta.cityPh": "Выберите город",
      "cta.msg": "Комментарий",
      "cta.submit": "Отправить заявку",
      "cta.note": "Мы свяжемся с вами в ближайшее время.",
      "cta.sending": "Отправляем…",
      "cta.demo": "Демо-режим: заявка не отправляется",
      "toast.soon": "Раздел обновляется",
      "toast.sent": "Заявка принята. Спасибо!",
      "toast.formError": "Проверьте поля формы",
      "toast.fail": "Не удалось отправить, позвоните нам +7 (708) 708 88 11",
      "cats.empty": "Позиции этой категории уточняйте у менеджера вашего города. Полный список доступен по запросу.",
      "cats.call": "Позвонить",
      "cats.demo": "Демонстрационная позиция. Полный список — по запросу.",
      "err.nameRequired": "Укажите имя",
      "err.nameInvalid": "Имя: только буквы, минимум 2 символа",
      "err.phoneRequired": "Укажите телефон",
      "err.phoneInvalid": "Формат: +7 (700) 000-00-00",
      "err.cityRequired": "Выберите город",
      "err.messageLong": "Комментарий слишком длинный",
      "footer.about":
        "Тепло-, паро-, гидро- и звукоизоляционные материалы для строительства с 1996 года.",
      "history.eyebrow": "С 1996 года",
      "history.title": "История компании",
      "history.lead": "Как МАМЫР вырос из алматинской компании в сеть филиалов и складов по Казахстану.",
      "history.all": "Вся история",
      "footer.company": "Компания",
      "footer.products": "Продукция",
      "footer.contacts": "Контакты",
      "footer.copy": "© МАМЫР. Все права защищены.",
      "page.contacts.title": "Контакты",
      "page.contacts.lead":
        "Единый контакт-центр и филиалы в 11 городах Казахстана.",
      "page.contacts.call": "Единый контакт-центр",
      "page.contacts.email": "Электронная почта",
      "page.contacts.branches": "Филиалы",
      "page.contacts.mapLead":
        "Выберите город на карте или в списке — увидите адрес и телефон.",
      "page.about.title": "О компании",
      "page.about.lead":
        "Группа компаний МАМЫР — крупнейший поставщик изоляционных материалов в Казахстане.",
      "page.about.p1":
        "Основанная в 1996 году, группа компаний МАМЫР поставляет высококачественные тепло-, паро-, гидро- и звукоизоляционные материалы из СНГ, Европы и Казахстана: URSA, Baswool, Эковер, Izoterm, Технониколь, Пеноплэкс, Misot-Flex, Изоспан и другие.",
      "page.about.p2":
        "Благодаря представительствам в 11 городах мы обеспечиваем прямую поставку практически в любой населённый пункт. Консультации, расчёт количества материала и техническая поддержка — часть нашей работы.",
      "page.about.p3":
        "Мы работаем со строительными компаниями, торговыми точками и частными заказчиками. Наш принцип — экологичность, экономичность и качество.",
      "page.catalog.title": "Каталог",
      "page.catalog.lead":
        "Категории продукции. Цены и наличие — по запросу у менеджера вашего города.",
      "products.title": "Популярные позиции",
      "products.related": "Похожие материалы",
      "products.lead":
        "Наличие и цену уточнит менеджер вашего города.",
      "prod.price": "Цена по запросу",
      "prod.more": "Подробнее",
      "prod.ask": "Узнать наличие",
      "prod.call": "Позвонить",
      "prod.whatsapp": "WhatsApp",
      "prod.missing": "Товар не найден",
      "prod.missingLead": "Такой позиции нет. Откройте каталог и выберите материал.",
      "prod.interest": "Интересует: ",
      "brand.cat": "Категория: ",
      "prod.back": "В каталог",
      "prod.note":
        "Цена и наличие зависят от города. Менеджер филиала подскажет актуальные условия и сроки поставки.",
      "prod.detail.lead":
        "Каменная вата IZOTERM со склада МАМЫР: стены, перекрытия и кровля. Стабильная геометрия, удобный раскрой, наличие по городам.",
      "prod.spec.density": "Плотность",
      "prod.spec.lambda": "λD",
      "prod.spec.size": "Размер",
      "prod.spec.pack": "В упаковке",
      "prod.1.title": "IZOTERM минплита",
      "prod.1.text": "Каменная вата со склада — стены, кровля и перегородки.",
      "prod.2.title": "Технониколь Техно",
      "prod.2.text": "Техническая изоляция для трубопроводов и оборудования.",
      "prod.3.title": "Пеноплэкс Фундамент",
      "prod.3.text": "XPS для цоколя, пола и отмостки.",
      "prod.4.title": "MISOT FLEX",
      "prod.4.text": "Каучуковая изоляция для инженерных систем.",
      "prod.ursa.title": "URSA GEO",
      "prod.ursa.text": "Рулонная теплоизоляция на основе стекловолокна для кровли и фасада.",
      "stub.badge": "Заглушка",
    },
    kz: {
      "nav.home": "Басты бет",
      "nav.catalog": "Каталог",
      "nav.about": "Компания туралы",
      "nav.contacts": "Байланыс",
      "nav.request": "Өтінім қалдыру",
      "nav.menu": "Мәзір",
      "nav.close": "Жабу",
      "nav.call": "Қоңырау шалу",
      "theme.toggle": "Тақырыпты ауыстыру",
      "theme.dark": "Қараңғы",
      "theme.light": "Жарық",
      "top.regions": "Барлық өңірлер",
      "top.almaty": "Алматы",
      "top.astana": "Астана",
      "logo.tag": "Компаниялар тобы",
      "hero.brand": "МАМЫР",
      "hero.brandTag": "Компаниялар тобы",
      "hero.title": "Үйіңіздің жылуын сақтаймыз",
      "hero.lead":
        "Қазақстандағы ең ірі жылу-, бу-, гидро- және дыбыс оқшаулау материалдарының жеткізушісі — ТМД, Еуропа және Қазақстаннан.",
      "hero.catalog": "Каталогты ашу",
      "hero.request": "Өтінім қалдыру",
      "hero.stat1": "құрылған жылы",
      "hero.stat2": "Қазақстан қаласы — филиалдар мен өңірлік қоймалар",
      "hero.stat3": "нарық қатысушысы",
      "hero.stat4": "жыл нарықта",
      "cats.eyebrow": "Өнімдер",
      "cats.title": "Материалдар каталогы",
      "cats.lead": "Санатты таңдаңыз — менеджер қала бойынша таңдауға көмектеседі.",
      "search.ph": "Материал іздеу",
      "cats.open": "Ашу",
      "cat.stone": "Тас мақта",
      "cat.glass": "Шыны талшық",
      "cat.geo": "Геотекстиль",
      "cat.vapor": "Бу-ылғал оқшаулау",
      "cat.xps": "XPS",
      "cat.rubber": "Каучук оқшаулау",
      "cat.tech": "Техникалық оқшаулау",
      "cat.izodom": "Изодом / Шыны мата",
      "cat.cover": "Жабын материалдар",
      "cat.dowel": "Дюбель және бекіткіш",
      "cat.other": "Қосалқы тауарлар",
      "promo.kicker": "Айдың акциясы",
      "promo.more": "Шарттарын көру",
      "promo.term1": "Шатыр мен фасадқа арналған URSA қойма позициялары: GEO, TERRA және PUREONE.",
      "promo.term2": "Баға мен көлем қалаға байланысты. Шарттарды филиал менеджері растайды.",
      "promo.term3": "Филиал қоймасынан жөнелту.",
      "promo.catalogUrsa": "URSA каталогы",
      "wa.write": "WhatsApp-қа жазу",
      "promo.ursa": "Шатыр мен фасадқа жылу оқшаулау — қоймадағы позицияларға тиімді шарттар",
      "promo.izoterm": "Қалаңыздағы қоймадан минплита",
      "promo.techno": "Нысанға техникалық оқшаулау",
      "promo.penoplex": "Іргетас пен еденге XPS",
      "promo.ecover": "Жеке үйге тас мақта",
      "promo.isospan": "Мембраналар мен үлдірлер бар",
      "why.eyebrow": "Неге МАМЫР",
      "why.title": "Құрылыс нарығының сенімді серіктесі",
      "why.lead": "Тікелей жеткізу, өңірлік қоймалар және техникалық қолдау.",
      "why.f1t": "Өңірлердегі қоймалар",
      "why.f1d": "Филиалдар мен өңірлік қоймалар, жөнелту өз қалаңыздан.",
      "why.f2t": "Тікелей жеткізу",
      "why.f2d": "ТМД, Еуропа және Қазақстан материалдары артық делдалсыз.",
      "why.f3t": "Техникалық қолдау",
      "why.f3d": "Таңдау, мөлшер есебі және жинақтауға көмектесеміз.",
      "map.eyebrow": "География",
      "map.title": "Қазақстан бойынша филиалдар",
      "map.lead": "Нүктеге апарыңыз немесе басыңыз — филиал байланысы ашылады.",
      "map.cities": "қалада бармыз",
      "map.warehouse": "әр қалада қойма",
      "map.delivery": "ҚР бойынша жеткізу",
      "map.all": "Барлық байланыс",
      "map.close": "Жабу",
      "map.branchBadge": "МАМЫР филиалы",
      "cta.title": "Материал бойынша кеңес керек пе?",
      "cta.lead": "Өтінім қалдырыңыз — менеджер қалаңыз бойынша бар-жоғын айтады.",
      "cta.name": "Атыңыз",
      "cta.phone": "Телефон",
      "cta.city": "Қала",
      "cta.cityPh": "Қаланы таңдаңыз",
      "cta.msg": "Пікір",
      "cta.submit": "Өтінім жіберу",
      "cta.note": "Жақын уақытта сізбен байланысамыз.",
      "cta.sending": "Жіберілуде…",
      "cta.demo": "Демо-режим: өтінім жіберілмейді",
      "toast.soon": "Бөлім жаңартылып жатыр",
      "toast.sent": "Өтінім қабылданды. Рақмет!",
      "toast.formError": "Форма өрістерін тексеріңіз",
      "toast.fail": "Жіберу сәтсіз аяқталды, бізге қоңырау шалыңыз +7 (708) 708 88 11",
      "cats.empty": "Бұл санаттың позицияларын қалаңыздағы менеджерден нақтылаңыз. Толық тізім сұраныс бойынша.",
      "cats.call": "Қоңырау шалу",
      "cats.demo": "Көрсетілім позициясы. Толық тізім — сұраныс бойынша.",
      "err.nameRequired": "Атыңызды жазыңыз",
      "err.nameInvalid": "Аты: тек әріптер, кемінде 2 таңба",
      "err.phoneRequired": "Телефонды жазыңыз",
      "err.phoneInvalid": "Формат: +7 (700) 000-00-00",
      "err.cityRequired": "Қаланы таңдаңыз",
      "err.messageLong": "Пікір тым ұзын",
      "footer.about":
        "1996 жылдан бері құрылыс үшін жылу-, бу-, гидро- және дыбыс оқшаулау материалдары.",
      "history.eyebrow": "1996 жылдан",
      "history.title": "Компания тарихы",
      "history.lead": "МАМЫР Алматыдағы компаниядан Қазақстан бойынша филиалдар мен қоймалар желісіне қалай өсті.",
      "history.all": "Толық тарих",
      "footer.company": "Компания",
      "footer.products": "Өнімдер",
      "footer.contacts": "Байланыс",
      "footer.copy": "© МАМЫР. Барлық құқықтар қорғалған.",
      "page.contacts.title": "Байланыс",
      "page.contacts.lead":
        "Бірыңғай байланыс орталығы және Қазақстанның 11 қаласындағы филиалдар.",
      "page.contacts.call": "Бірыңғай байланыс орталығы",
      "page.contacts.email": "Электрондық пошта",
      "page.contacts.branches": "Филиалдар",
      "page.contacts.mapLead":
        "Картадан немесе тізімнен қаланы таңдаңыз — мекенжай мен телефон көрінеді.",
      "page.about.title": "Компания туралы",
      "page.about.lead":
        "МАМЫР компаниялар тобы — Қазақстандағы оқшаулау материалдарының ең ірі жеткізушісі.",
      "page.about.p1":
        "1996 жылы құрылған МАМЫР ТМД, Еуропа және Қазақстаннан жоғары сапалы жылу-, бу-, гидро- және дыбыс оқшаулау материалдарын жеткізеді: URSA, Baswool, Эковер, Izoterm, Технониколь, Пеноплэкс, Misot-Flex, Изоспан және басқалары.",
      "page.about.p2":
        "11 қаладағы өкілдіктер арқылы кез келген елді мекенге тікелей жеткіземіз. Кеңес, материал есебі және техникалық қолдау — жұмысымыздың бөлігі.",
      "page.about.p3":
        "Құрылыс компанияларымен, сауда нүктелерімен және жеке тапсырыс берушілермен жұмыс істейміз. Принципіміз — экологиялық тазалық, үнемділік және сапа.",
      "page.catalog.title": "Каталог",
      "page.catalog.lead":
        "Өнім санаттары. Баға мен бар-жоғы — қалаңыздың менеджерінен сұраңыз.",
      "products.title": "Танымал позициялар",
      "products.related": "Ұқсас материалдар",
      "products.lead":
        "Бар-жоғы мен бағаны қалаңыздың менеджері айтады.",
      "prod.price": "Баға сұраныс бойынша",
      "prod.more": "Толығырақ",
      "prod.ask": "Бар-жоғын білу",
      "prod.call": "Қоңырау шалу",
      "prod.whatsapp": "WhatsApp",
      "prod.missing": "Тауар табылмады",
      "prod.missingLead": "Мұндай позиция жоқ. Каталогты ашып, материалды таңдаңыз.",
      "prod.interest": "Қызықтырады: ",
      "brand.cat": "Санат: ",
      "prod.back": "Каталогқа",
      "prod.note":
        "Баға мен бар-жоғы қалаға байланысты. Филиал менеджері өзекті шарттар мен мерзімді айтады.",
      "prod.detail.lead":
        "МАМЫР қоймасындағы IZOTERM тас мақтасы: қабырға, жабын және шатыр. Тұрақты геометрия, ыңғайлы кесу, қалалар бойынша бар.",
      "prod.spec.density": "Тығыздық",
      "prod.spec.lambda": "λD",
      "prod.spec.size": "Өлшем",
      "prod.spec.pack": "Қаптамада",
      "prod.1.title": "IZOTERM минплита",
      "prod.1.text": "Қоймадағы тас мақта — қабырға, шатыр және қалқа.",
      "prod.2.title": "Технониколь Техно",
      "prod.2.text": "Құбырлар мен жабдыққа техникалық оқшаулау.",
      "prod.3.title": "Пеноплэкс Фундамент",
      "prod.3.text": "Цоколь, еден және отмосткаға XPS.",
      "prod.4.title": "MISOT FLEX",
      "prod.4.text": "Инженерлік жүйелерге каучук оқшаулау.",
      "prod.ursa.title": "URSA GEO",
      "prod.ursa.text": "Шатыр мен фасадқа арналған шыны талшықты орамды жылу оқшаулау.",
      "stub.badge": "Уақытша",
    },
  };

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

  let lang = readStorage("mamyr-lang") || "ru";

  function lookup(key) {
    if (dict[lang] && Object.prototype.hasOwnProperty.call(dict[lang], key)) {
      return dict[lang][key];
    }
    if (dict.ru && Object.prototype.hasOwnProperty.call(dict.ru, key)) {
      return dict.ru[key];
    }
    return null;
  }

  function t(key) {
    const val = lookup(key);
    return val == null ? key : val;
  }

  function apply(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = lookup(key);
      if (val == null) return; // keep HTML fallback, never show raw keys
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        if (el.hasAttribute("placeholder")) el.placeholder = val;
      } else {
        el.textContent = val;
      }
    });
    scope.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = lookup(key);
      if (val != null) el.placeholder = val;
    });
    scope.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const val = lookup(key);
      if (val != null) el.setAttribute("aria-label", val);
    });
    document.documentElement.lang = lang === "kz" ? "kk" : "ru";
    document.querySelectorAll(".lang__btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });
    document.dispatchEvent(new CustomEvent("mamyr:lang", { detail: { lang } }));
  }

  function setLang(next) {
    if (!dict[next]) return;
    lang = next;
    writeStorage("mamyr-lang", lang);
    apply();
  }

  function getLang() {
    return lang;
  }

  function init() {
    document.querySelectorAll(".lang__btn").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });
    apply();
  }

  global.MamyrI18n = { t, apply, setLang, getLang, init };
})(window);
