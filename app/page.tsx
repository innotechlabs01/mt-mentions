import Image from "next/image";
import {
  BadgeCheck,
  Beaker,
  Boxes,
  Building2,
  CheckCircle2,
  Factory,
  FlaskConical,
  Globe2,
  Handshake,
  Leaf,
  Link as LinkIcon,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap
} from "lucide-react";
import QuoteModal from "../components/QuoteModal";
import SiteHeader from "../components/SiteHeader";
import ScrollObserver from "../components/ScrollObserver";

const capabilities = [
  ["Ingredients & Product Development", Beaker],
  ["Global Ingredient Sourcing", Globe2],
  ["Supply Chain Management", Boxes],
  ["Custom Formulation Development", FlaskConical],
  ["Flavor Creation & Masking", Sparkles],
  ["Retail-Ready Packaging", PackageCheck]
];

const manufacturing = [
  {
    title: "Tablets",
    text: "Precision tablet compression with coated, chewable and custom shape options.",
    icon: Factory,
    image: "/sections/cap-tablets.jpg"
  },
  {
    title: "Capsules",
    text: "High-speed capsule filling for powders, blends and specialty formulations.",
    icon: BadgeCheck,
    image: "/sections/cap-capsules.jpg"
  },
  {
    title: "Stick Packs",
    text: "Single-serve powder, hydration and nutraceutical blend packaging.",
    icon: Zap,
    image: "/sections/cap-stickpacks.jpg"
  },
  {
    title: "Liquid Fill",
    text: "Custom liquids, shots, tinctures and wellness supplements.",
    icon: Leaf,
    image: "/sections/cap-liquid.jpg"
  }
];

const reasons = [
  ["End-to-End Expertise", "One partner from product ideation to final packaging.", Handshake],
  ["Flexible Manufacturing", "Support for startups, emerging brands and high-volume brands.", Factory],
  ["Supply Chain Experience", "Reliable sourcing and procurement strategies.", Truck],
  ["Custom Product Development", "Innovative formulations and flavor systems.", FlaskConical],
  ["Scalable Operations", "Built to grow with your product line.", Building2]
];

const process = [
  ["01", "Discovery", "Discuss goals, market fit and production requirements."],
  ["02", "Formulation", "Develop formulas, flavors and prototypes."],
  ["03", "Sourcing", "Secure ingredients and packaging materials."],
  ["04", "Manufacturing", "Produce with scalable production systems."],
  ["05", "Packaging", "Prepare retail-ready finished goods."],
  ["06", "Delivery", "Coordinate logistics and fulfillment support."]
];

const industries = [
  "Nutraceutical Brands",
  "Sports Nutrition Companies",
  "Functional Beverage Brands",
  "Wellness Startups",
  "Healthcare Product Companies",
  "Retail Private Label Brands",
  "E-commerce Supplement Companies"
];

const compliance = [
  "GMP-Oriented Processes",
  "Supplier Verification",
  "Batch Traceability",
  "Production Documentation",
  "Quality Control Procedures",
  "FDA Registered Facility"
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MT Whitelabel LLC",
  url: "https://mtwhitelabelllc.com",
  logo: "https://mtwhitelabelllc.com/mt-whitelabel-reference.jpeg",
  description:
    "End-to-end nutraceutical manufacturing, formulation, sourcing, supply chain management and retail-ready packaging services.",
  areaServed: "Global",
  knowsAbout: [
    "Nutraceutical Manufacturing",
    "Private Label Supplements",
    "White Label Manufacturing",
    "Stick Pack Manufacturing",
    "Tablet Manufacturing",
    "Capsule Filling",
    "Blister Packaging"
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Formulation Development" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Contract Manufacturing" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Retail-Ready Packaging" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Global Ingredient Sourcing" } }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">MT Whitelabel LLC</p>
            <h1>Your End-to-End Nutraceutical <span className="accent">Manufacturing</span> Partner</h1>
            <p>
              From ingredient sourcing and custom formulations to manufacturing and retail-ready packaging,
              we help brands bring innovative health and wellness products to market efficiently and at scale.
            </p>
            <div className="actions">
              <QuoteModal label="Request a Quote" />
              <QuoteModal label="Schedule a Consultation" variant="secondary" intent="consultation" />
            </div>
            <div className="proof-row" aria-label="Quality highlights">
              <span><ShieldCheck size={18} /> GMP-Oriented Processes</span>
              <span><BadgeCheck size={18} /> FDA Registered Facility</span>
              <span><Globe2 size={18} /> Global Sourcing</span>
              <span><Factory size={18} /> Scalable Production</span>
            </div>
          </div>
          <div className="hero-media">
            <Image
              src="/sections/hero-lab.jpg"
              alt="Nutraceutical manufacturing laboratory with technicians and production equipment"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 52vw"
            />
          </div>
        </section>

        <section className="section intro reveal" id="about">
          <p className="eyebrow">What We Do</p>
          <h2>Full-Service Solutions for Health & Wellness Brands</h2>
          <p className="section-lead">
            MT Whitelabel LLC specializes in comprehensive nutraceutical and healthcare product development.
            Whether you are launching a new brand or scaling an existing line, we simplify the process from
            concept to shelf.
          </p>
          <div className="capability-grid reveal-children">
            {capabilities.map(([title, Icon]) => (
              <article className="mini-card" key={title as string}>
                <Icon size={27} />
                <h3>{title as string}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal" id="services">
          <p className="eyebrow">Manufacturing Capabilities</p>
          <h2>Advanced Manufacturing Solutions</h2>
          <p className="section-lead">
            We manufacture a wide range of nutraceutical and healthcare products using scalable, quality-focused systems.
          </p>
          <div className="manufacturing-grid reveal-children">
            {manufacturing.map(({ title, text, icon: Icon, image }) => (
              <article className="image-card" key={title}>
                <div className="card-image">
                  <Image src={image} alt={`${title} manufacturing capability`} fill sizes="25vw" />
                </div>
                <span className="card-icon"><Icon size={20} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="packaging reveal">
          <div>
            <p className="eyebrow">Packaging Solutions</p>
            <h2>Complete Packaging Solutions</h2>
            <p>
              Retail-ready packaging designed to protect your product and strengthen your brand presence.
            </p>
            <ul className="two-col-list">
              {["Blister Packaging", "Clamshell Packaging", "Bottle Filling", "Labeling & Shrink Sleeving", "POS Display Packaging", "Secondary Cartoning", "Retail Display Design"].map((item) => (
                <li key={item}><CheckCircle2 size={16} /> {item}</li>
              ))}
            </ul>
            <QuoteModal label="Explore Packaging Options" intent="packaging" />
          </div>
          <div className="packaging-visual">
            <Image src="/sections/packaging.jpg" alt="Retail-ready nutraceutical packaging visual" fill sizes="42vw" />
          </div>
        </section>

        <section className="section reveal" id="why-us">
          <p className="eyebrow">Why Brands Partner With Us</p>
          <h2>Why Choose <span>MT Whitelabel LLC?</span></h2>
          <div className="reason-grid">
            {reasons.map(([title, text, Icon]) => (
              <article className="mini-card reason" key={title as string}>
                <Icon size={25} />
                <h3>{title as string}</h3>
                <p>{text as string}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="process-band reveal" id="process">
          <div className="process-image">
            <Image src="/sections/process-lab.jpg" alt="Laboratory and manufacturing process" fill sizes="42vw" />
          </div>
          <div className="process-content">
            <p className="eyebrow">Our Process</p>
            <h2>How We Work</h2>
            <div className="timeline">
              {process.map(([number, title, text]) => (
                <article key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="split-section reveal" id="industries">
          <article>
            <p className="eyebrow">Industries Served</p>
            <h2>Industries We Support</h2>
            <ul>
              {industries.map((item) => (
                <li key={item}><CheckCircle2 size={17} /> {item}</li>
              ))}
            </ul>
            <div className="split-image">
              <Image src="/sections/industries.jpg" alt="Nutraceutical products and wellness ingredients" fill sizes="30vw" />
            </div>
          </article>
          <article id="quality">
            <p className="eyebrow">Quality & Compliance</p>
            <h2>Quality You Can Trust</h2>
            <ul>
              {compliance.map((item) => (
                <li key={item}><CheckCircle2 size={17} /> {item}</li>
              ))}
            </ul>
            <div className="split-image">
              <Image src="/sections/quality.jpg" alt="Quality control inspection for supplement capsules" fill sizes="25vw" />
            </div>
          </article>
        </section>

        <section className="cta reveal" id="contact">
          <div className="cta-image">
            <Image src="/sections/cta-products.jpg" alt="MT Whitelabel packaged supplements" fill sizes="35vw" />
          </div>
          <div>
            <h2>Ready to Build Your Next Product?</h2>
            <p>
              Partner with MT Whitelabel LLC for sourcing, formulation, manufacturing and packaging solutions
              tailored to your business.
            </p>
            <div className="actions">
              <QuoteModal label="Request a Quote" />
              <QuoteModal label="Schedule a Consultation" variant="secondary" intent="consultation" />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <a className="brand" href="#top">
            <span>MT</span>
            <small>Whitelabel LLC</small>
          </a>
          <p>Your trusted end-to-end manufacturing partner for innovative nutraceutical and wellness brands.</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <h3>Contact Us</h3>
          <span className="contact-line"><Phone size={16} /> +1 (800) 000-0000</span>
          <a href="mailto:hello@mtwhitelabelllc.com"><LinkIcon size={16} /> Email Address</a>
          <a href="#contact"><Building2 size={16} /> Facility Address</a>
        </div>
        <div className="footer-image">
          <Image src="/sections/footer-facility.jpg" alt="MT Whitelabel production facility" fill sizes="12vw" />
        </div>
      </footer>
      <div className="copyright">© 2026 MT Whitelabel LLC. All rights reserved.</div>
      <ScrollObserver />
    </>
  );
}
