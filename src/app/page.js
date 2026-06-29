"use client";

import "./index.css";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";

gsap.registerPlugin(ScrollTrigger);

const capabilitiesByLanguage = {
  EN: [
    {
      number: "01",
      title: "OEM Manufacturing",
      text: "Already have a design or sample? We help turn it into a bulk order with fabric, stitching, finishing, quality checks and packing.",
      tags: ["Cut & sew garments", "T-shirts, hoodies & knits", "Shirts, trousers & wovens", "Jackets & outerwear"],
      linkLabel: "Explore OEM / 01",
      image: "/atelier/quality-control.png",
      imageAlt: "Quality specialist measuring a finished garment",
    },
    {
      number: "02",
      title: "ODM Development",
      text: "Have an idea but no final product yet? We help create the style, choose fabric, make the sample and prepare it for bulk production.",
      tags: ["Style development", "Fabric selection", "Sample making", "Fit improvement"],
      linkLabel: "Explore ODM / 02",
      image: "/atelier/hero-innovation-v3.png",
      imageAlt: "Designer developing a technical garment prototype",
    },
    {
      number: "03",
      title: "Private Label Production",
      text: "Choose a ready garment style, add your brand label, packaging and details, then produce it under your own brand name.",
      tags: ["Ready base styles", "Custom brand labels", "Branded packaging", "Repeat orders"],
      linkLabel: "Explore Private Label / 03",
      image: "/atelier/product-range.png",
      imageAlt: "Private-label garment range on a studio rail",
    },
  ],
  RU: [
    {
      number: "01",
      title: "OEM производство",
      text: "Если у вас уже есть дизайн, образец или требования к изделию, мы берём заказ в производство: подбираем материалы, готовим образец, запускаем партию, проверяем качество и упаковываем для отгрузки.",
      tags: ["Пошив по вашему дизайну", "Футболки, худи и трикотаж", "Рубашки, брюки и тканые изделия", "Куртки и верхняя одежда"],
      linkLabel: "Обсудить OEM заказ / 01",
      image: "/atelier/quality-control.png",
      imageAlt: "Специалист проверяет готовое изделие перед упаковкой",
    },
    {
      number: "02",
      title: "ODM разработка",
      text: "Если у вас есть идея, но нет готового изделия, мы переводим её в производственный формат: разрабатываем модель, подбираем ткань, делаем образец и готовим изделие к серийному пошиву.",
      tags: ["Разработка модели под заказ", "Подбор ткани и фурнитуры", "Образец перед запуском партии", "Коррекция посадки и деталей"],
      linkLabel: "Обсудить ODM разработку / 02",
      image: "/atelier/hero-innovation-v3.png",
      imageAlt: "Разработка образца одежды перед запуском партии",
    },
    {
      number: "03",
      title: "Private Label производство",
      text: "Для брендов, которым нужно быстрее выйти на рынок: выбираете базовую модель, добавляете свои бирки, этикетки, упаковку и детали, а мы производим партию под вашим брендом.",
      tags: ["Готовые базовые модели", "Бирки и этикетки с вашим брендом", "Фирменная упаковка", "Повторные партии и дозапуски"],
      linkLabel: "Запустить Private Label / 03",
      image: "/atelier/product-range.png",
      imageAlt: "Модели одежды для производства под собственной маркой",
    },
  ],
  KY: [
    {
      number: "01",
      title: "OEM өндүрүшү",
      text: "Эгер сизде дизайн, үлгү же кийим боюнча талаптар бар болсо, биз заказды өндүрүшкө алабыз: материал тандап, үлгү даярдап, партияны тигип, сапатын текшерип жана жөнөтүүгө даярдайбыз.",
      tags: ["Сиздин дизайн боюнча тигүү", "Футболка, худи жана трикотаж", "Көйнөк, шым жана кездеме кийимдер", "Куртка жана сырт кийимдер"],
      linkLabel: "OEM заказды талкуулоо / 01",
      image: "/atelier/quality-control.png",
      imageAlt: "Адис даяр кийимди таңгактоодон мурун текшерип жатат",
    },
    {
      number: "02",
      title: "ODM иштеп чыгуу",
      text: "Эгер идеяңыз бар, бирок даяр продукт жок болсо, биз аны өндүрүшкө даяр форматка айландырабыз: моделин иштеп чыгып, кездеме тандап, үлгү жасап, партиялык тигүүгө даярдайбыз.",
      tags: ["Заказга ылайык модель иштеп чыгуу", "Кездеме жана фурнитура тандоо", "Партияга чейин үлгү даярдоо", "Өлчөмүн жана деталдарын оңдоо"],
      linkLabel: "ODM иштеп чыгууну талкуулоо / 02",
      image: "/atelier/hero-innovation-v3.png",
      imageAlt: "Партиялык өндүрүшкө чейин кийим үлгүсүн иштеп чыгуу",
    },
    {
      number: "03",
      title: "Private Label өндүрүшү",
      text: "Базарга тезирээк чыгышы керек болгон бренддер үчүн: базалык моделди тандап, өз биркаңызды, этикеткаңызды, таңгактоо жана деталдарды кошосуз. Биз партияны сиздин брендиңиз менен өндүрөбүз.",
      tags: ["Даяр базалык моделдер", "Сиздин бренд менен бирка жана этикетка", "Бренддик таңгактоо", "Кайталанган партиялар"],
      linkLabel: "Private Label баштоо / 03",
      image: "/atelier/product-range.png",
      imageAlt: "Өз бренди менен өндүрүү үчүн даяр кийим моделдери",
    },
  ],
};

const processSections = {
  EN: {
    eyebrow: "How it works",
    count: "Order journey",
    first: "Your order moves with a plan.",
    second: "From first details to packed shipment.",
    imageAltPrefix: "Garment production stage",
    steps: [
      { title: "Define", text: "We understand your product, quantity, fabric needs, price target and delivery timeline.", image: "/atelier/product-range.png" },
      { title: "Sample", text: "Materials, fit and construction are tested through a sample before bulk production.", image: "/atelier/hero-innovation-v3.png" },
      { title: "Approve", text: "Fabric, colour, labels, trims, fit and packing details are confirmed before production starts.", image: "/atelier/process-approve-wide.png" },
      { title: "Produce", text: "The order moves through cutting, stitching, finishing and in-line quality checks.", image: "/atelier/hero-production-v2.png" },
      { title: "Ship", text: "Final QC, packing and shipment documents are prepared before dispatch.", image: "/atelier/hero-studio.png" },
    ],
  },
  RU: {
    eyebrow: "Как мы работаем",
    count: "Путь заказа",
    first: "Заказ движется по чёткому плану.",
    second: "От первых вводных до готовой отгрузки.",
    imageAltPrefix: "Этап швейного производства",
    steps: [
      { title: "Определяем", text: "Уточняем тип изделия, объём заказа, ткань, целевую цену и сроки поставки.", image: "/atelier/product-range.png" },
      { title: "Делаем образец", text: "Проверяем материалы, посадку и конструкцию изделия на образце перед запуском партии.", image: "/atelier/hero-innovation-v3.png" },
      { title: "Утверждаем", text: "Ткань, цвет, бирки, фурнитура, посадка и упаковка подтверждаются до начала производства.", image: "/atelier/process-approve-wide.png" },
      { title: "Производим", text: "Заказ проходит раскрой, пошив, отделку и контроль качества в процессе производства.", image: "/atelier/hero-production-v2.png" },
      { title: "Отгружаем", text: "Финальная проверка, упаковка и документы для отгрузки готовятся перед отправкой.", image: "/atelier/hero-studio.png" },
    ],
  },
  KY: {
    eyebrow: "Кантип иштейбиз",
    count: "Заказдын жолу",
    first: "Заказ так план менен жүрөт.",
    second: "Алгачкы маалыматтан даяр жөнөтүүгө чейин.",
    imageAltPrefix: "Кийим өндүрүшүнүн этабы",
    steps: [
      { title: "Тактайбыз", text: "Продукт түрүн, заказ көлөмүн, кездеме талабын, максаттуу бааны жана жеткирүү мөөнөтүн тактайбыз.", image: "/atelier/product-range.png" },
      { title: "Үлгү жасайбыз", text: "Партиялык өндүрүшкө чейин материал, өлчөм жана тигүү түзүлүшү үлгү аркылуу текшерилет.", image: "/atelier/hero-innovation-v3.png" },
      { title: "Бекитебиз", text: "Кездеме, түс, бирка, фурнитура, өлчөм жана таңгактоо өндүрүш башталганга чейин бекитилет.", image: "/atelier/process-approve-wide.png" },
      { title: "Өндүрөбүз", text: "Заказ кесүү, тигүү, бүтүрүү иштеринен жана өндүрүш учурундагы сапат текшерүүдөн өтөт.", image: "/atelier/hero-production-v2.png" },
      { title: "Жөнөтөбүз", text: "Финалдык текшерүү, таңгактоо жана жөнөтүү документтери отправкага чейин даярдалат.", image: "/atelier/hero-studio.png" },
    ],
  },
};

const qualitySections = {
  EN: {
    eyebrow: "Quality is a process",
    title: "Measured at every stage, not only at the end.",
    text: "Materials are checked before cutting. Construction is reviewed inline. Finished pieces are audited against your approved sample, measurements and AQL requirements before packing.",
    checks: [
      "Fabric inspection",
      "Measurement audit",
      "Colour consistency",
      "Needle & seam checks",
      "Final AQL report",
    ],
    imageAlt: "Quality specialist measuring a sweatshirt against its specification",
    imageNote: "Pre-shipment audit",
  },
  RU: {
    eyebrow: "Контроль качества",
    title: "Качество контролируется на каждом этапе",
    text: "Проверка проходит не только в конце производства. Материалы проверяются перед раскроем, качество пошива контролируется в процессе, а готовые изделия сверяются с утверждённым образцом, замерами и AQL-требованиями перед упаковкой.",
    checks: [
      "Проверка ткани перед раскроем",
      "Контроль замеров",
      "Стабильность цвета",
      "Проверка игл и швов",
      "Финальный AQL-отчёт",
    ],
    imageAlt: "Специалист по качеству проверяет замеры готового изделия",
    imageNote: "Предотгрузочная проверка",
  },
  KY: {
    eyebrow: "Сапатты көзөмөлдөө",
    title: "Сапат ар бир этапта көзөмөлдөнөт",
    text: "Текшерүү өндүрүштүн аягында гана жүргүзүлбөйт. Кездеме кесүүдөн мурун текшерилет, тигүү сапаты процесс учурунда көзөмөлдөнөт, ал эми даяр кийимдер таңгактоодон мурун бекитилген үлгү, өлчөмдөр жана AQL талаптары менен салыштырылат.",
    checks: [
      "Кездемени кесүүдөн мурун текшерүү",
      "Өлчөмдөрдү текшерүү",
      "Түстүн туруктуулугу",
      "Ийне жана тигиш текшерүүсү",
      "Финалдык AQL отчет",
    ],
    imageAlt: "Сапат адиси даяр кийимдин өлчөмдөрүн текшерип жатат",
    imageNote: "Жөнөтүүгө чейинки текшерүү",
  },
};

const contactSections = {
  EN: {
    eyebrow: "Start a project",
    titleFirst: "Tell us what",
    titleSecond: "you want to make.",
    intro: "Send your design, sample photo, reference, or basic idea. We’ll review it and guide you on the next production step.",
    fields: {
      name: "Your name *",
      namePlaceholder: "Name",
      email: "Work email *",
      company: "Company / brand",
      companyPlaceholder: "Brand name",
      product: "Product category",
      productPlaceholder: "Select category",
      quantity: "Estimated quantity",
      quantityPlaceholder: "Select quantity",
      details: "Project details *",
      detailsPlaceholder: "Products, target date, market and anything else we should know.",
    },
    productOptions: ["Jersey", "Fleece", "Wovens", "Knitwear", "Multiple categories"],
    quantityOptions: ["300–500 units", "500–1,500 units", "1,500–5,000 units", "5,000+ units"],
    submit: "Send project brief",
    mailSubject: "Production enquiry",
    newProject: "New project",
    mailLabels: { name: "Name", company: "Company", email: "Email", product: "Product", quantity: "Quantity", details: "Project details" },
  },
  RU: {
    eyebrow: "Обсудить заказ",
    titleFirst: "Расскажите, что вы хотите произвести.",
    titleSecond: "",
    intro: "Отправьте дизайн, фото образца, референс или простую идею. Мы изучим запрос и подскажем следующий шаг по производству.",
    fields: {
      name: "Ваше имя *",
      namePlaceholder: "Имя",
      email: "Рабочая почта *",
      company: "Компания / бренд",
      companyPlaceholder: "Название бренда",
      product: "Категория продукта",
      productPlaceholder: "Выберите категорию",
      quantity: "Примерное количество",
      quantityPlaceholder: "Выберите количество",
      details: "Детали заказа *",
      detailsPlaceholder: "Продукты, желаемая дата, рынок продаж и всё, что нам нужно знать.",
    },
    productOptions: ["Трикотаж", "Флис", "Тканые изделия", "Вязаные изделия", "Несколько категорий"],
    quantityOptions: ["300–500 шт.", "500–1 500 шт.", "1 500–5 000 шт.", "5 000+ шт."],
    submit: "Отправить запрос на производство",
    mailSubject: "Запрос на производство",
    newProject: "Новый заказ",
    mailLabels: { name: "Имя", company: "Компания", email: "Почта", product: "Продукт", quantity: "Количество", details: "Детали заказа" },
  },
  KY: {
    eyebrow: "Заказды талкуулоо",
    titleFirst: "Эмне өндүргүңүз келгенин айтып бериңиз.",
    titleSecond: "",
    intro: "Дизайн, үлгүнүн сүрөтүн, референс же жөнөкөй идеяңызды жөнөтүңүз. Биз сурооңузду карап чыгып, өндүрүш боюнча кийинки кадамды сунуштайбыз.",
    fields: {
      name: "Атыңыз *",
      namePlaceholder: "Атыңыз",
      email: "Жумуш почтасы *",
      company: "Компания / бренд",
      companyPlaceholder: "Бренддин аты",
      product: "Продукт категориясы",
      productPlaceholder: "Категорияны тандаңыз",
      quantity: "Болжолдуу саны",
      quantityPlaceholder: "Санын тандаңыз",
      details: "Заказ тууралуу маалымат *",
      detailsPlaceholder: "Продукттар, каалаган дата, сатуу рыногу жана биз билишибиз керек болгон башка маалыматтар.",
    },
    productOptions: ["Трикотаж", "Флис", "Кездеме кийимдер", "Токулган кийимдер", "Бир нече категория"],
    quantityOptions: ["300–500 даана", "500–1 500 даана", "1 500–5 000 даана", "5 000+ даана"],
    submit: "Өндүрүш суроо-талабын жөнөтүү",
    mailSubject: "Өндүрүш суроо-талабы",
    newProject: "Жаңы заказ",
    mailLabels: { name: "Аты", company: "Компания", email: "Почта", product: "Продукт", quantity: "Саны", details: "Заказ тууралуу маалымат" },
  },
};

const footerSections = {
  EN: {
    details: "Company details / Реквизиты",
    company: "Textile Partners Group LLC",
    labels: {
      legalName: "Legal name",
      director: "Director",
      registration: "Registration",
      tax: "INN / OKPO",
      address: "Address",
      enquiries: "Enquiries",
      call: "Call",
      worldwide: "Working worldwide",
      navigate: "Navigate",
      backToTop: "Back to top",
    },
    address: "Kyrgyzstan, Chuy Region, Sokuluk District, Chat-Kel village, Raznoe Street",
    location: "Kyrgyzstan / GMT +6",
  },
  RU: {
    details: "Company details / Реквизиты компании",
    company: "Textile Partners Group LLC",
    labels: {
      legalName: "Юридическое название",
      director: "Директор",
      registration: "Регистрация",
      tax: "ИНН / ОКПО",
      address: "Адрес",
      enquiries: "Запросы",
      call: "Телефон",
      worldwide: "Работаем по всему миру",
      navigate: "Навигация",
      backToTop: "Наверх",
    },
    address: "Кыргызстан, Чуйская область, Сокулукский район, село Чат-Кель, улица Разное",
    location: "Кыргызстан / GMT +6",
  },
  KY: {
    details: "Компаниянын реквизиттери",
    company: "Textile Partners Group LLC",
    labels: {
      legalName: "Юридикалык аталышы",
      director: "Директор",
      registration: "Каттоо",
      tax: "ИНН / ОКПО",
      address: "Дарек",
      enquiries: "Сурамдар",
      call: "Телефон",
      worldwide: "Дүйнө жүзү боюнча иштейбиз",
      navigate: "Багыттоо",
      backToTop: "Жогору кайтуу",
    },
    address: "Кыргызстан, Чүй облусу, Сокулук району, Чат-Көл айылы, Разное көчөсү",
    location: "Кыргызстан / GMT +6",
  },
};

const productSections = {
  EN: {
    eyebrow: "Product Categories",
    first: "Product categories ready for bulk production.",
    second: "Customised for your brand.",
    intro: "From daily basics to structured pieces, each product can be produced around your required fabric, fit, finishing, quantity and brand details.",
    rangeLabel: "Product range",
    imageAltPrefix: "Garment category",
    groups: [
      { name: "Jersey", details: "T-shirts, polos, tank tops and everyday knit essentials.", position: "72% center" },
      { name: "Fleece", details: "Hoodies, sweatshirts, joggers and comfort-focused casualwear.", position: "10% center" },
      { name: "Wovens", details: "Shirts, overshirts, trousers and clean structured garments.", position: "40% center" },
      { name: "Knitwear", details: "Pullovers, cardigans, knitted polos and seasonal layering pieces.", position: "92% center" },
    ],
  },
  RU: {
    eyebrow: "Категории продукции",
    first: "Категории одежды, готовые для оптового производства.",
    second: "Адаптируем под ваш бренд.",
    intro: "От базовых моделей до более структурированных изделий, каждая позиция может быть произведена под нужную ткань, посадку, отделку, объём заказа и брендовые детали.",
    rangeLabel: "Ассортимент",
    imageAltPrefix: "Категория одежды",
    groups: [
      { name: "Трикотаж", details: "Футболки, поло, майки и повседневные базовые изделия.", position: "72% center" },
      { name: "Флис", details: "Худи, свитшоты, джоггеры и комфортная повседневная одежда.", position: "10% center" },
      { name: "Тканые изделия", details: "Рубашки, овершоты, брюки и структурированные модели.", position: "40% center" },
      { name: "Вязаные изделия", details: "Пуловеры, кардиганы, вязаные поло и сезонные слои.", position: "92% center" },
    ],
  },
  KY: {
    eyebrow: "Продукт категориялары",
    first: "Партиялык өндүрүшкө даяр кийим категориялары.",
    second: "Сиздин брендиңизге ылайыкташтырабыз.",
    intro: "Күнүмдүк базалык кийимдерден тартып түзүмдүү моделдерге чейин, ар бир продукт керектүү кездеме, отурум, бүтүрүү иштери, заказ көлөмү жана бренд деталдары боюнча өндүрүлөт.",
    rangeLabel: "Продукт ассортименти",
    imageAltPrefix: "Кийим категориясы",
    groups: [
      { name: "Трикотаж", details: "Футболка, поло, майка жана күнүмдүк базалык кийимдер.", position: "72% center" },
      { name: "Флис", details: "Худи, свитшот, джоггер жана ыңгайлуу күнүмдүк кийимдер.", position: "10% center" },
      { name: "Кездеме кийимдер", details: "Көйнөк, овершот, шым жана түзүмдүү моделдер.", position: "40% center" },
      { name: "Токулган кийимдер", details: "Пуловер, кардиган, токулган поло жана сезондук катмар кийимдер.", position: "92% center" },
    ],
  },
};

const heroOrigins = {
  EN: "Bishkek · Kyrgyzstan",
  RU: "Бишкек · Кыргызстан",
  KY: "Бишкек · Кыргызстан",
};

const heroHeadlines = {
  EN: { first: "APPAREL PRODUCTION", second: "FOR BRANDS." },
  RU: { first: "ПРОИЗВОДСТВО ОДЕЖДЫ", second: "ДЛЯ БРЕНДОВ." },
  KY: { first: "БРЕНДДЕР ҮЧҮН", second: "КИЙИМ ӨНДҮРҮҮ." },
};

const heroDescriptions = {
  EN: "Reliable apparel manufacturing for fashion brands, wholesalers and retailers that need quality, clear timelines and dependable production.",
  RU: "Швейное производство в Бишкеке для брендов, оптовиков и ритейлеров: от техпака и образца до оптового пошива, контроля качества и подготовки к отгрузке.",
  KY: "Бишкектеги тигүү өндүрүшү бренддер, дүң сатуучулар жана ритейлерлер үчүн: техпак жана үлгүдөн баштап, партиялык тигүү, сапатты көзөмөлдөө жана жөнөтүүгө даярдоого чейин.",
};

const heroQuoteLabels = {
  EN: "Request Bulk Production Quote",
  RU: "Запросить расчёт партии",
  KY: "Өндүрүш баасын суроо",
};

const heroActions = {
  EN: {
    primary: "Request a production quote",
    secondary: "See how we work",
    note: "MOQ from 300 pcs · Export-ready order support",
  },
  RU: {
    primary: "Рассчитать производство",
    secondary: "Как мы работаем",
    note: "MOQ от 300 шт. · Поддержка экспортных заказов",
  },
  KY: {
    primary: "Өндүрүш баасын алуу",
    secondary: "Кантип иштейбиз",
    note: "MOQ 300 даанадан · Экспорттук заказдарды колдоо",
  },
};

const menuTranslations = {
  EN: {
    title: "Menu",
    close: "Close",
    openLabel: "Open menu",
    closeLabel: "Close menu",
    navigationLabel: "Menu navigation",
    origin: "Bishkek · Kyrgyzstan",
    links: ["Capabilities", "Products", "Process", "Quality", "Discuss an order"],
  },
  RU: {
    title: "Меню",
    close: "Закрыть",
    openLabel: "Открыть меню",
    closeLabel: "Закрыть меню",
    navigationLabel: "Навигация по меню",
    origin: "Бишкек · Кыргызстан",
    links: ["Производственные возможности", "Продукция", "Процесс", "Качество", "Обсудить заказ"],
  },
  KY: {
    title: "Меню",
    close: "Жабуу",
    openLabel: "Менюну ачуу",
    closeLabel: "Менюну жабуу",
    navigationLabel: "Меню навигациясы",
    origin: "Бишкек · Кыргызстан",
    links: ["Өндүрүш мүмкүнчүлүктөрү", "Продукциялар", "Процесс", "Сапат", "Заказды талкуулоо"],
  },
};

const productionStatementEyebrows = {
  EN: "Production built around your order",
  RU: "Производство под ваш заказ",
  KY: "Заказыңызга ылайык уюштурулган өндүрүш",
};

const productionStatementCopy = {
  EN: {
    first: "From approved sample to bulk production.",
    second: "Costing, checkpoints, QC and export-ready packing handled",
    secondTail: "in one flow.",
  },
  RU: {
    first: "От утверждённого образца к оптовому производству.",
    second: "Расчёт стоимости, контрольные этапы, QC и экспортная упаковка в одном производственном процессе.",
  },
  KY: {
    first: "Бекитилген үлгүдөн партиялык өндүрүшкө чейин.",
    second: "Бааны эсептөө, этаптык көзөмөл, QC жана экспортко даяр таңгактоо бир өндүрүш процессинде.",
  },
};

const capabilitiesHeadings = {
  EN: {
    eyebrow: "Manufacturing solutions",
    first: "From product idea to bulk production.",
    second: "One factory team keeps the order moving.",
  },
  RU: {
    eyebrow: "Форматы производства",
    first: "Выберите формат работы под ваш заказ.",
    second: "От образца и расчёта до партии, контроля качества и отгрузки.",
  },
  KY: {
    eyebrow: "Өндүрүш форматтары",
    first: "Заказыңызга ылайыктуу өндүрүш форматын тандаңыз.",
    second: "Үлгү жана баалоодон баштап, партия, сапат текшерүү жана жөнөтүүгө чейин.",
  },
};

const manufacturingStats = {
  EN: {
    ariaLabel: "Key manufacturing facts",
    items: [
      { value: "300+ pcs", label: "Minimum order per style", detail: "Built for serious bulk production, not one-off pieces." },
      { value: "4 – 8 weeks", label: "Production lead time", detail: "From approved sample to finished bulk order." },
      { value: "2 - stage QC", label: "Checked during & after production", detail: "Inline checks plus final inspection before packing." },
      { value: "Export-ready", label: "Packing & shipping support", detail: "Prepared for CIS and international delivery." },
    ],
  },
  RU: {
    ariaLabel: "Ключевые данные производства",
    items: [
      { value: "300+ шт.", label: "Минимальный заказ на модель", detail: "Для брендов, которые запускают полноценную производственную партию." },
      { value: "4 – 8 недель", label: "Срок производства партии", detail: "От утверждённого образца до готового оптового заказа." },
      { value: "2 этапа QC", label: "Контроль во время и после пошива", detail: "Проверка в процессе производства и финальный контроль перед упаковкой." },
      { value: "Экспорт-ready", label: "Упаковка и поддержка отгрузки", detail: "Заказы готовятся для поставки в СНГ и международные рынки." },
    ],
  },
  KY: {
    ariaLabel: "Өндүрүш боюнча негизги маалыматтар",
    items: [
      { value: "300+ даана", label: "Бир модель үчүн минималдуу заказ", detail: "Толук партия менен иштеген бренддер жана дүң кардарлар үчүн." },
      { value: "4 – 8 жума", label: "Партияны өндүрүү мөөнөтү", detail: "Бекитилген үлгүдөн баштап даяр оптовый заказга чейин." },
      { value: "2 этап QC", label: "Тигүү учурунда жана аягында текшерүү", detail: "Өндүрүш учурунда текшерүү жана таңгактоого чейинки финалдык сапат көзөмөлү." },
      { value: "Экспортко даяр", label: "Таңгактоо жана жөнөтүү колдоосу", detail: "Заказдар КМШ жана эл аралык жеткирүүгө даярдалат." },
    ],
  },
};

export default function Home() {
  const pageRef = useRef(null);
  const lenis = useLenis();
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [activeProduct, setActiveProduct] = useState(0);
  const [activeProcess, setActiveProcess] = useState(0);
  const productSection = productSections[language];
  const activeProductGroup = productSection.groups[activeProduct];
  const processSection = processSections[language];
  const activeProcessStep = processSection.steps[activeProcess];
  const qualitySection = qualitySections[language];
  const contactSection = contactSections[language];
  const footerSection = footerSections[language];
  const menuContent = menuTranslations[language];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
  }, [language]);

  useGSAP(
    () => {
      gsap.fromTo(
        ".hero-system-main > *, .hero-system-side > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.055,
          delay: 0.03,
          ease: "power4.out",
        }
      );

      gsap.to(".hero-media img", {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power4.out",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          }
        );
      });

    },
    { scope: pageRef }
  );

  const handleBrief = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const labels = contactSection.mailLabels;
    const subject = encodeURIComponent(
      `${contactSection.mailSubject} — ${data.get("company") || contactSection.newProject}`
    );
    const body = encodeURIComponent(
      `${labels.name}: ${data.get("name")}\n${labels.company}: ${data.get("company")}\n${labels.email}: ${data.get("email")}\n${labels.product}: ${data.get("product")}\n${labels.quantity}: ${data.get("quantity")}\n\n${labels.details}:\n${data.get("details")}`
    );
    window.location.href = `mailto:Tpgbishkek@yandex.ru?subject=${subject}&body=${body}`;
  };

  const handleBackToTop = (event) => {
    event?.preventDefault();
    setMenuOpen(false);

    if (lenis) {
      lenis.scrollTo(0, { duration: 0.7, force: true });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  return (
    <main ref={pageRef} className="garment-site">
      <header className="site-header">
        <div className="language-pill" role="group" aria-label="Choose language">
          {["EN", "RU", "KY"].map((item) => (
            <button
              type="button"
              key={item}
              className={language === item ? "active" : ""}
              aria-pressed={language === item}
              onClick={() => setLanguage(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <a className="brand" href="#top" onClick={handleBackToTop} aria-label="Textile Partners Group home">
          <span className="brand-mark">TPG</span>
          <span className="brand-name">Textile Partners<br />Group</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? menuContent.closeLabel : menuContent.openLabel}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span><span></span>
        </button>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        data-language={language}
      >
        <div className="menu-kicker">
          <span className="menu-title">{menuContent.title}</span>
          <span>Textile Partners Group</span>
          <span>{menuContent.origin}</span>
        </div>
        <nav aria-label={menuContent.navigationLabel}>
          {menuContent.links.map((label, index) => {
            const href = ["#capabilities", "#products", "#process", "#quality", "#contact"][index];

            return (
            <a href={href} onClick={() => setMenuOpen(false)} key={href}>
              <span>0{index + 1}</span>{label}
            </a>
            );
          })}
        </nav>
        <div className="menu-contact">
          <a href="tel:+996705457467">+996 705 457 467</a>
          <a href="mailto:Tpgbishkek@yandex.ru">Tpgbishkek@yandex.ru</a>
        </div>
      </div>

      <section className="hero" id="top">
        <div className="hero-media">
          <picture>
            <source media="(max-width: 640px)" srcSet="/atelier/hero-innovation-mobile-v4.png" />
            <img
              src="/atelier/hero-innovation-v3.png"
              alt="Apparel designer developing a burgundy technical garment in a premium innovation atelier"
            />
          </picture>
        </div>
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="hero-system">
            <div className="hero-system-main">
              <div className="hero-system-meta">
                <p className="eyebrow light">OEM / ODM + PRIVATE LABEL + CMT</p>
                <p className="hero-origin">{heroOrigins[language]}</p>
              </div>
              <h1 className={`hero-headline hero-headline-${language.toLowerCase()}`}>
                {heroHeadlines[language].first}
                <br />
                <em>{heroHeadlines[language].second}</em>
              </h1>
            </div>
            <div className="hero-system-side">
              <span className="hero-index">{heroQuoteLabels[language]}</span>
              <p>{heroDescriptions[language]}</p>
              <div className="hero-cta-group">
                <a className="hero-cta hero-cta-primary" href="#contact">
                  {heroActions[language].primary}<span aria-hidden="true">↗</span>
                </a>
                <a className="hero-cta hero-cta-secondary" href="#process">
                  {heroActions[language].secondary}<span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="hero-proof">
                <span aria-hidden="true"></span>
                <p>{heroActions[language].note}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-grid" aria-label={manufacturingStats[language].ariaLabel}>
        {manufacturingStats[language].items.map((item) => (
          <div className="stat-card" key={item.value}>
            <h3>{item.value}</h3>
            <p>{item.label}</p>
            <span>{item.detail}</span>
          </div>
        ))}
      </section>

      <section className="statement production-statement section-pad">
        <p className="eyebrow reveal statement-eyebrow">{productionStatementEyebrows[language]}</p>
        <h2 className={`reveal statement-title statement-title-${language.toLowerCase()}`}>
          {productionStatementCopy[language].first}
          <span>
            <br />{productionStatementCopy[language].second}
            {productionStatementCopy[language].secondTail && <><br />{productionStatementCopy[language].secondTail}</>}
          </span>
        </h2>
      </section>

      <section className="capabilities section-pad" id="capabilities">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">{capabilitiesHeadings[language].eyebrow}</p>
            <span className="count">/ OEM · ODM · Private Label</span>
          </div>
          <h2 className={`capabilities-heading capabilities-heading-${language.toLowerCase()}`}>
            {capabilitiesHeadings[language].first}
            <br />
            {capabilitiesHeadings[language].second}
          </h2>
        </div>
        <div className="capability-list">
          {capabilitiesByLanguage[language].map((item) => (
            <article className="capability reveal" key={item.number} tabIndex="0">
              <span className="capability-number">/{item.number}</span>
              <div className="capability-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <div className="capability-aside">
                <ul className="tag-list">
                  {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <div className="capability-visual">
                  <img src={item.image} alt={item.imageAlt} />
                  <a href="#contact">{item.linkLabel}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="products" id="products">
        <div className="products-media">
          <img
            key={activeProduct}
            src="/atelier/product-range.png"
            alt={`${productSection.imageAltPrefix}: ${activeProductGroup.name}`}
            style={{ objectPosition: activeProductGroup.position }}
          />
          <span>{activeProductGroup.name} / {productSection.rangeLabel}</span>
        </div>
        <div className="products-copy">
          <p className="eyebrow reveal">{productSection.eyebrow}</p>
          <h2 className="reveal products-heading">
            {productSection.first}<br />{productSection.second}
          </h2>
          <p className="products-intro reveal">{productSection.intro}</p>
          <div className="product-list reveal">
            {productSection.groups.map((product, index) => (
              <button
                type="button"
                className={`category-card ${activeProduct === index ? "active" : ""}`}
                key={product.name}
                onMouseEnter={() => setActiveProduct(index)}
                onFocus={() => setActiveProduct(index)}
                onClick={() => setActiveProduct(index)}
              >
                <span>0{index + 1}</span>
                <h3>{product.name}</h3>
                <p>{product.details}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="process section-pad" id="process">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">{processSection.eyebrow}</p>
            <span className="count">{processSection.count}</span>
          </div>
          <h2>{processSection.first}<br />{processSection.second}</h2>
        </div>
        <div className="process-preview reveal">
          <img
            className="process-preview-image"
            key={`${activeProcessStep.image}-foreground`}
            src={activeProcessStep.image}
            alt={`${processSection.imageAltPrefix}: ${activeProcessStep.title}`}
          />
          <div>
            <span>0{activeProcess + 1}</span>
            <p>{activeProcessStep.title}</p>
          </div>
        </div>
        <div className="process-list">
          {processSection.steps.map((step, index) => (
            <article
              className={`process-step reveal ${activeProcess === index ? "active" : ""}`}
              key={step.title}
              tabIndex="0"
              onMouseEnter={() => setActiveProcess(index)}
              onFocus={() => setActiveProcess(index)}
              onClick={() => setActiveProcess(index)}
            >
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <span className="step-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M7 7h10v10M7 17 17 7" />
                </svg>
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="quality section-pad" id="quality">
        <div className="quality-copy">
          <p className="eyebrow reveal">{qualitySection.eyebrow}</p>
          <h2 className={`reveal quality-heading quality-heading-${language.toLowerCase()}`}>
            {qualitySection.title}
          </h2>
          <p className="quality-text reveal">{qualitySection.text}</p>
          <ul className="quality-points reveal">
            {qualitySection.checks.map((check) => <li key={check}>{check}</li>)}
          </ul>
        </div>
        <div className="quality-media reveal">
          <img
            src="/atelier/quality-control.png"
            alt={qualitySection.imageAlt}
          />
          <div className="image-note"><span>QC / 04</span><span>{qualitySection.imageNote}</span></div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-heading reveal">
          <p className="eyebrow">{contactSection.eyebrow}</p>
          <h2 className={`contact-title contact-title-${language.toLowerCase()}`}>
            {contactSection.titleFirst}
            {contactSection.titleSecond && <><br />{contactSection.titleSecond}</>}
          </h2>
          <p className="contact-intro">{contactSection.intro}</p>
          <div className="contact-next" aria-label="What happens next">
            <p><span>01</span>{language === "EN" ? "We review product fit and feasibility" : language === "RU" ? "Проверяем продукт и возможности производства" : "Продуктту жана өндүрүш мүмкүнчүлүгүн текшеребиз"}</p>
            <p><span>02</span>{language === "EN" ? "We clarify fabric, MOQ and timing" : language === "RU" ? "Уточняем ткань, MOQ и сроки" : "Кездеме, MOQ жана мөөнөттү тактайбыз"}</p>
            <p><span>03</span>{language === "EN" ? "You receive a clear next-step plan" : language === "RU" ? "Вы получаете понятный план следующих шагов" : "Сиз кийинки кадамдардын так планын аласыз"}</p>
          </div>
          <div className="contact-direct">
            <a href="tel:+996705457467">+996 705 457 467</a>
            <a href="mailto:Tpgbishkek@yandex.ru">Tpgbishkek@yandex.ru</a>
          </div>
        </div>
        <form className="brief-form reveal" onSubmit={handleBrief}>
          <label>
            <span>{contactSection.fields.name}</span>
            <input name="name" type="text" placeholder={contactSection.fields.namePlaceholder} required />
          </label>
          <label>
            <span>{contactSection.fields.email}</span>
            <input name="email" type="email" placeholder="name@company.com" required />
          </label>
          <label>
            <span>{contactSection.fields.company}</span>
            <input name="company" type="text" placeholder={contactSection.fields.companyPlaceholder} />
          </label>
          <label>
            <span>{contactSection.fields.product}</span>
            <select name="product" defaultValue="">
              <option value="" disabled>{contactSection.fields.productPlaceholder}</option>
              {contactSection.productOptions.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label>
            <span>{contactSection.fields.quantity}</span>
            <select name="quantity" defaultValue="">
              <option value="" disabled>{contactSection.fields.quantityPlaceholder}</option>
              {contactSection.quantityOptions.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label className="full-field">
            <span>{contactSection.fields.details}</span>
            <textarea
              name="details"
              placeholder={contactSection.fields.detailsPlaceholder}
              required
              rows="4"
            />
          </label>
          <button type="submit">
            {contactSection.submit}
            <span className="submit-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M7 7h10v10M7 17 17 7" />
              </svg>
            </span>
          </button>
        </form>
      </section>

      <footer className="site-footer section-pad">
        <div className="company-details">
          <div className="company-details-heading">
            <span>{footerSection.details}</span>
            <h3>{footerSection.company}</h3>
          </div>
          <dl>
            <div><dt>{footerSection.labels.legalName}</dt><dd>ОсОО «Текстиль Партнерс Групп»</dd></div>
            <div><dt>{footerSection.labels.director}</dt><dd>Ирина Борисовна Пророшина</dd></div>
            <div><dt>{footerSection.labels.registration}</dt><dd>316176 – 3301 – ООО</dd></div>
            <div><dt>{footerSection.labels.tax}</dt><dd>021 052 025 10 211 / 33907152</dd></div>
            <div className="company-address"><dt>{footerSection.labels.address}</dt><dd>{footerSection.address}</dd></div>
          </dl>
        </div>
        <div className="footer-bottom">
          <div><span>{footerSection.labels.enquiries}</span><a href="mailto:Tpgbishkek@yandex.ru">Tpgbishkek@yandex.ru</a></div>
          <div><span>{footerSection.labels.call}</span><a href="tel:+996705457467">+996 705 457 467</a></div>
          <div><span>{footerSection.labels.worldwide}</span><p>{footerSection.location}</p></div>
          <div><span>{footerSection.labels.navigate}</span><button className="back-to-top" type="button" onClick={handleBackToTop}>{footerSection.labels.backToTop} <span aria-hidden="true">↑</span></button></div>
          <p className="copyright">© 2026 Textile Partners Group LLC</p>
        </div>
      </footer>
    </main>
  );
}
