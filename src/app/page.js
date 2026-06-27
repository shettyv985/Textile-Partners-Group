"use client";

import "./index.css";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  {
    number: "01",
    title: "OEM Manufacturing",
    text: "Bring a complete tech pack and we manage sourcing, sampling, production, finishing and export-ready packing.",
    tags: ["Cut & sew", "Knits", "Wovens", "Outerwear"],
    image: "/atelier/quality-control.png",
    imageAlt: "Quality specialist measuring a finished garment",
  },
  {
    number: "02",
    title: "ODM Development",
    text: "Start with an idea. Our product team develops the silhouette, fabric, trims and construction into a production-ready style.",
    tags: ["Trend research", "Fabric R&D", "Pattern making", "Prototyping"],
    image: "/atelier/hero-innovation-v3.png",
    imageAlt: "Designer developing a technical garment prototype",
  },
  {
    number: "03",
    title: "Private Label",
    text: "Choose from proven base styles, customise the details and launch a considered collection on a shorter development path.",
    tags: ["Low-entry runs", "Custom labels", "Packaging", "Reorders"],
    image: "/atelier/product-range.png",
    imageAlt: "Private-label garment range on a studio rail",
  },
];

const process = [
  { title: "Brief", text: "Product, target price, quantities and delivery window.", image: "/atelier/product-range.png" },
  { title: "Develop", text: "Fabric options, pattern engineering and first prototype.", image: "/atelier/hero-innovation-v3.png" },
  { title: "Approve", text: "Fit, colour, trims and pre-production sample sign-off.", image: "/atelier/quality-control.png" },
  { title: "Produce", text: "Material inspection, cutting, sewing and inline QC.", image: "/atelier/hero-production-v2.png" },
  { title: "Deliver", text: "Final audit, packing and shipment documentation.", image: "/atelier/hero-studio.png" },
];

const productGroups = [
  { name: "Jersey", details: "T-shirts, polos, tanks", position: "72% center" },
  { name: "Fleece", details: "Hoodies, sweatshirts, joggers", position: "10% center" },
  { name: "Wovens", details: "Shirts, overshirts, trousers", position: "40% center" },
  { name: "Knitwear", details: "Pullovers, cardigans, polos", position: "92% center" },
];

export default function Home() {
  const pageRef = useRef(null);
  const lenis = useLenis();
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [activeProduct, setActiveProduct] = useState(0);
  const [activeProcess, setActiveProcess] = useState(0);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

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
    const subject = encodeURIComponent(
      `Production enquiry — ${data.get("company") || "New project"}`
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nCompany: ${data.get("company")}\nEmail: ${data.get("email")}\nProduct: ${data.get("product")}\nQuantity: ${data.get("quantity")}\n\nProject details:\n${data.get("details")}`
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
          <button
            className="mobile-menu-trigger"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span><span></span>
          </button>
        </div>
        <a className="brand" href="#top" onClick={handleBackToTop} aria-label="Textile Partners Group home">
          <span className="brand-mark">TPG</span>
          <span className="brand-name">Textile Partners<br />Group</span>
        </a>
        <button
          className="menu-toggle desktop-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
      >
        <div className="menu-kicker">
          <span>Textile Partners Group</span>
          <span>Bishkek · Kyrgyzstan</span>
        </div>
        <nav aria-label="Menu navigation">
          {[
            ["Capabilities", "#capabilities"],
            ["Products", "#products"],
            ["Process", "#process"],
            ["Quality", "#quality"],
            ["Start a project", "#contact"],
          ].map(([label, href], index) => (
            <a href={href} onClick={() => setMenuOpen(false)} key={href}>
              <span>0{index + 1}</span>{label}
            </a>
          ))}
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
                <p className="eyebrow light">OEM / ODM + private label</p>
                <p className="hero-origin">Bishkek · Kyrgyzstan</p>
              </div>
              <h1>
                Design-led.
                <br />
                <em>Production-ready.</em>
              </h1>
            </div>
            <div className="hero-system-side">
              <span className="hero-index">TPG / 001</span>
              <p>
                Technical product development and dependable manufacturing for
                fashion brands that value precision.
              </p>
              <div className="hero-system-actions">
                <a className="hero-phone" href="tel:+996705457467">+996 705 457 467</a>
                <a href="#capabilities" className="round-link" aria-label="Explore capabilities">↓</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="buyer-strip" aria-label="Key manufacturing facts">
        <div><strong>300</strong><span>MOQ / style</span></div>
        <div><strong>4–8 wk</strong><span>Production lead time</span></div>
        <div><strong>100%</strong><span>Inline + final QC</span></div>
        <div><strong>Global</strong><span>Export support</span></div>
      </section>

      <section className="statement section-pad">
        <p className="eyebrow reveal">Built for growing brands</p>
        <h2 className="reveal">
          One manufacturing partner from first sketch to finished shipment.
          <span> Less friction. Better product. Clearer answers.</span>
        </h2>
        <div className="statement-notes reveal">
          <p>(01) Your product stays yours. All development is confidential.</p>
          <p>(02) Clear checkpoints keep quality, cost and timing visible.</p>
        </div>
      </section>

      <section className="capabilities section-pad" id="capabilities">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">What we do</p>
            <span className="count">/ 03</span>
          </div>
          <h2>Flexible models.<br />One accountable team.</h2>
        </div>
        <div className="capability-list">
          {capabilities.map((item) => (
            <article className="capability reveal" key={item.number} tabIndex="0">
              <span className="capability-number">/{item.number}</span>
              <div className="capability-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <div className="capability-aside">
                <div className="tag-list">
                  {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="capability-visual">
                  <img src={item.image} alt={item.imageAlt} />
                  <span>View capability / {item.number}</span>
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
            alt={`${productGroups[activeProduct].name} garment category`}
            style={{ objectPosition: productGroups[activeProduct].position }}
          />
          <span>{productGroups[activeProduct].name} / Product range</span>
        </div>
        <div className="products-copy">
          <p className="eyebrow reveal">Categories</p>
          <h2 className="reveal">Core products,<br />made your way.</h2>
          <p className="products-intro reveal">
            From everyday jersey to structured layers, every style can be
            adjusted around your fit, fabric, finish and commercial target.
          </p>
          <div className="product-list reveal">
            {productGroups.map((product, index) => (
              <button
                type="button"
                className={activeProduct === index ? "active" : ""}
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
            <p className="eyebrow">How it works</p>
            <span className="count">/ 05</span>
          </div>
          <h2>A clear route<br />from idea to order.</h2>
        </div>
        <div className="process-preview reveal">
          <img
            className="process-preview-backdrop"
            key={`${process[activeProcess].image}-backdrop`}
            src={process[activeProcess].image}
            alt=""
            aria-hidden="true"
          />
          <img
            className="process-preview-image"
            key={`${process[activeProcess].image}-foreground`}
            src={process[activeProcess].image}
            alt={`${process[activeProcess].title} stage of garment production`}
          />
          <div>
            <span>0{activeProcess + 1}</span>
            <p>{process[activeProcess].title}</p>
          </div>
        </div>
        <div className="process-list">
          {process.map((step, index) => (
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
          <p className="eyebrow reveal">Quality is a process</p>
          <h2 className="reveal">Measured at every stage, not only at the end.</h2>
          <p className="quality-text reveal">
            Materials are checked before cutting. Construction is reviewed
            inline. Finished pieces are audited against your approved sample,
            measurements and AQL requirements before packing.
          </p>
          <div className="quality-points reveal">
            <span>Fabric inspection</span>
            <span>Measurement audit</span>
            <span>Colour consistency</span>
            <span>Needle & seam checks</span>
            <span>Final AQL report</span>
          </div>
        </div>
        <div className="quality-media reveal">
          <img
            src="/atelier/quality-control.png"
            alt="Quality specialist measuring a sweatshirt against its specification"
          />
          <div className="image-note"><span>QC / 04</span><span>Pre-shipment audit</span></div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-heading reveal">
          <p className="eyebrow">Start a project</p>
          <h2>Tell us what<br />you want to make.</h2>
          <p>
            Share a tech pack, reference or simple idea. We’ll reply with the
            right questions and a realistic next step.
          </p>
          <div className="contact-direct">
            <a href="tel:+996705457467">+996 705 457 467</a>
            <a href="mailto:Tpgbishkek@yandex.ru">Tpgbishkek@yandex.ru</a>
          </div>
        </div>
        <form className="brief-form reveal" onSubmit={handleBrief}>
          <label>
            <span>Your name *</span>
            <input name="name" type="text" placeholder="Name" required />
          </label>
          <label>
            <span>Work email *</span>
            <input name="email" type="email" placeholder="name@company.com" required />
          </label>
          <label>
            <span>Company / brand</span>
            <input name="company" type="text" placeholder="Brand name" />
          </label>
          <label>
            <span>Product category</span>
            <select name="product" defaultValue="">
              <option value="" disabled>Select category</option>
              <option>Jersey</option>
              <option>Fleece</option>
              <option>Wovens</option>
              <option>Knitwear</option>
              <option>Multiple categories</option>
            </select>
          </label>
          <label>
            <span>Estimated quantity</span>
            <select name="quantity" defaultValue="">
              <option value="" disabled>Select quantity</option>
              <option>300–500 units</option>
              <option>500–1,500 units</option>
              <option>1,500–5,000 units</option>
              <option>5,000+ units</option>
            </select>
          </label>
          <label className="full-field">
            <span>Project details *</span>
            <textarea
              name="details"
              placeholder="Products, target date, market and anything else we should know."
              required
              rows="4"
            />
          </label>
          <button type="submit">
            Send project brief <span>↗</span>
          </button>
        </form>
      </section>

      <footer className="site-footer section-pad">
        <div className="company-details">
          <div className="company-details-heading">
            <span>Company details / Реквизиты</span>
            <h3>Textile Partners Group LLC</h3>
          </div>
          <dl>
            <div><dt>Legal name</dt><dd>ОсОО «Текстиль Партнерс Групп»</dd></div>
            <div><dt>Director</dt><dd>Ирина Борисовна Пророшина</dd></div>
            <div><dt>Registration</dt><dd>316176 – 3301 – ООО</dd></div>
            <div><dt>INN / OKPO</dt><dd>021 052 025 10 211 / 33907152</dd></div>
            <div className="company-address"><dt>Address</dt><dd>Kyrgyzstan, Chuy Region, Sokuluk District, Chat-Kel village, Raznoe Street</dd></div>
          </dl>
        </div>
        <div className="footer-bottom">
          <div><span>Enquiries</span><a href="mailto:Tpgbishkek@yandex.ru">Tpgbishkek@yandex.ru</a></div>
          <div><span>Call</span><a href="tel:+996705457467">+996 705 457 467</a></div>
          <div><span>Working worldwide</span><p>Kyrgyzstan / GMT +6</p></div>
          <div><span>Navigate</span><button className="back-to-top" type="button" onClick={handleBackToTop}>Back to top <span aria-hidden="true">↑</span></button></div>
          <p className="copyright">© 2026 Textile Partners Group LLC</p>
        </div>
      </footer>
    </main>
  );
}
