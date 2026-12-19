import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Menu, X, Code2, BrainCircuit, Workflow,
  PanelsTopLeft, Smartphone, ShoppingBag, Blocks, Sparkles, MoveUpRight,
  ChevronDown, Github, Linkedin, Mail, Cpu, Database, Layers3, Zap,
  MonitorSmartphone, ShieldCheck, Command, CircleDot
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1];
const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } }
};

const services = [
  { icon: Code2, n: "01", title: "Web tasarım & geliştirme", text: "Markanızı doğru anlatan, hızlı, erişilebilir ve mobil öncelikli dijital deneyimler." },
  { icon: BrainCircuit, n: "02", title: "Yapay zekâ & otomasyon", text: "Tekrarlanan işleri azaltan, veriyi anlamlandıran ve süreçleri hızlandıran çözümler." },
  { icon: Workflow, n: "03", title: "Özel yazılım sistemleri", text: "CRM, ERP, operasyon ve yönetim ihtiyaçlarınıza göre tasarlanan iş yazılımları." },
  { icon: Smartphone, n: "04", title: "Mobil uygulamalar", text: "İş akışlarınızı masaüstünden cebinize taşıyan tutarlı uygulama deneyimleri." },
  { icon: ShoppingBag, n: "05", title: "E-ticaret & POS", text: "Satış, ödeme, stok ve müşteri süreçlerini bir araya getiren sistemler." },
  { icon: Blocks, n: "06", title: "API & entegrasyon", text: "Kullandığınız platformları güvenilir ve sürdürülebilir biçimde birbirine bağlarız." },
];

const technologies = ["Laravel", "React", "TypeScript", "PHP", "JavaScript", "PostgreSQL", "MySQL", "REST API", "Tailwind CSS", "Linux", "Git"];

function MagneticLink({ href, children, secondary = false }) {
  return <a className={secondary ? "button button-ghost" : "button button-primary"} href={href}>{children}</a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Hizmetler", "#services"], ["Ürünler", "#products"], ["Yaklaşımımız", "#approach"], ["İletişim", "#contact"]];
  return (
    <header className="header">
      <div className="container nav">
        <a className="wordmark" href="#top" aria-label="kızıl.dev ana sayfa">kızıl<span>.dev</span></a>
        <nav className="desktop-nav">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        <a className="nav-cta" href="#contact">Bir proje konuşalım <ArrowUpRight size={15}/></a>
        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Menüyü aç/kapat">{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>{links.map(([label, href]) => <a onClick={() => setOpen(false)} key={href} href={href}>{label}<ArrowUpRight size={15}/></a>)}</motion.nav>}
    </header>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 650], [0, 125]);
  return (
    <section className="hero" id="top">
      <div className="hero-grid" />
      <motion.div className="orb orb-one" style={{ y }} />
      <motion.div className="orb orb-two" />
      <div className="container hero-inner">
        <motion.div className="eyebrow" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15, duration: .7 }}>
          <span className="status-dot" /> BAĞLANTILI DÜŞÜN. AKILLI GELİŞTİR.
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25, duration: .9, ease }}>
          Fikirlerinizi<br/><span className="gradient-text">teknolojiye</span> dönüştürün.
        </motion.h1>
        <motion.p className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55, duration: .8 }}>
          Yazılım, yapay zekâ ve otomasyonla işletmenizin bugünkü ihtiyaçlarına, yarının hedeflerine uygun dijital çözümler geliştiriyoruz.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7 }}>
          <MagneticLink href="#contact">Projenizi konuşalım <ArrowUpRight size={17}/></MagneticLink>
          <MagneticLink href="#services" secondary>Ne yapıyoruz? <ArrowRight size={16}/></MagneticLink>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, y: 45, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .8, duration: 1, ease }}>
          <div className="visual-top"><div className="window-dots"><i/><i/><i/></div><span>kizil.dev / studio</span><span className="live-label"><CircleDot size={9}/> SYSTEM ONLINE</span></div>
          <div className="visual-body">
            <div className="code-panel">
              <div className="code-sidebar"><span/><span/><span/><span/><span/><span/></div>
              <div className="code-content">
                <div className="code-line short"/><div className="code-line medium"/><div className="code-line long purple"/>
                <div className="code-gap"/>
                <div className="code-line medium blue"/><div className="code-line long"/><div className="code-line short pink"/>
                <div className="code-gap"/>
                <div className="code-line long purple"/><div className="code-line medium"/><div className="code-line long blue"/>
                <div className="code-gap"/>
                <div className="code-line short pink"/><div className="code-line medium"/><div className="code-line long purple"/>
              </div>
            </div>
            <div className="visual-info">
              <div className="mini-label">DIGITAL SYSTEMS / 001</div>
              <div className="visual-title">İşiniz için<br/><span className="gradient-text">tasarlandı.</span></div>
              <p>Farklı ihtiyaçlar. Tek bir akıllı yaklaşım.</p>
              <div className="visual-metrics"><div><strong>01</strong><small>Strateji</small></div><div><strong>02</strong><small>Tasarım</small></div><div><strong>03</strong><small>Geliştirme</small></div></div>
            </div>
          </div>
          <div className="visual-bottom"><span>CREATIVE ENGINEERING</span><span>DESIGNED TO EVOLVE ↗</span></div>
        </motion.div>
        <motion.a className="scroll-cue" href="#services" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>KEŞFET <ChevronDown size={14}/></motion.a>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title, accent, text }) {
  return <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .35 }}>
    <div className="section-kicker">{kicker}</div><h2>{title} <span className="gradient-text">{accent}</span></h2><p>{text}</p>
  </motion.div>;
}

function Services() {
  return <section className="section services-section" id="services"><div className="container">
    <SectionHeading kicker="YETENEKLERİMİZ" title="Teknoloji, doğru" accent="kurgulandığında." text="Her projeye aynı çözümü uygulamıyoruz. Önce ihtiyacı anlıyor, sonra en doğru dijital yapıyı tasarlıyoruz."/>
    <div className="service-grid">{services.map((item, i) => <motion.article className="service-card" key={item.n} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} transition={{ delay: (i % 3) * .08 }}>
      <div className="card-top"><span className="service-icon"><item.icon size={21}/></span><span className="card-number">{item.n}</span></div>
      <h3>{item.title}</h3><p>{item.text}</p><div className="card-arrow"><ArrowUpRight size={17}/></div>
    </motion.article>)}</div>
  </div></section>;
}

function Products() {
  return <section className="section products-section" id="products"><div className="container">
    <SectionHeading kicker="KIZIL.DEV LAB" title="Kendi ürünlerimizi" accent="geliştiriyoruz." text="Müşterilerimiz için çözümler üretirken, kendi teknoloji ürünlerimizi de geliştiriyor ve büyütüyoruz."/>
    <div className="product-grid">
      <motion.article className="product-card sahalink" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <div className="product-meta"><span>01 / FIELD OPERATIONS</span><span className="product-pill">PRODUCT IN DEVELOPMENT</span></div>
        <div className="product-content"><div className="product-symbol"><Workflow size={31}/></div><h3>sahalink<span>.</span></h3><p>Saha ekipleri, servis operasyonları ve işletme süreçleri için bağlantılı yönetim platformu.</p><a href="#contact">Ürünü keşfet <ArrowUpRight size={16}/></a></div>
        <div className="product-orbit orbit-a"/><div className="product-orbit orbit-b"/>
      </motion.article>
      <motion.article className="product-card izora" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <div className="product-meta"><span>02 / SAAS VENTURES</span><span className="product-pill">IN OUR LAB</span></div>
        <div className="product-content"><div className="product-symbol"><Sparkles size={31}/></div><h3>izora<span>.</span></h3><p>Modern işletmelerin dijital ihtiyaçlarına odaklanan yeni nesil ürün vizyonu.</p><a href="#contact">Yakında daha fazlası <ArrowUpRight size={16}/></a></div>
        <div className="product-orbit orbit-a"/><div className="product-orbit orbit-b"/>
      </motion.article>
    </div>
  </div></section>;
}

function Approach() {
  const steps = [{n:"01",title:"Anlarız",desc:"İş hedefinizi, kullanıcılarınızı ve gerçek ihtiyacı tanımlarız."},{n:"02",title:"Tasarl arız".replace(" ",""),desc:"Basit, anlaşılır ve ölçeklenebilir bir deneyim kurgularız."},{n:"03",title:"Geliştiririz",desc:"Doğru teknolojiyle güvenilir ve sürdürülebilir sistemi inşa ederiz."},{n:"04",title:"İyileştiririz",desc:"Yayın sonrası ölçer, destekler ve birlikte geliştiririz."}];
  return <section className="section approach-section" id="approach"><div className="container approach-layout">
    <div><div className="section-kicker">ÇALIŞMA MODELİMİZ</div><h2>Küçük ekip.<br/><span className="gradient-text">Büyük fikirler.</span></h2><p className="approach-copy">Az katmanlı iletişim, doğrudan sorumluluk ve ihtiyaca göre şekillenen teknik mimari. Bizim için iyi iş, karmaşık görünmek değil; doğru çalışmaktır.</p><div className="approach-note"><Zap size={16}/> Gereksiz karmaşa değil, yerinde teknoloji.</div></div>
    <div className="steps">{steps.map((s,i)=><motion.div className="step" key={s.n} variants={reveal} initial="hidden" whileInView="show" viewport={{ once:true }} transition={{delay:i*.08}}><span>{s.n}</span><div><h3>{s.title}</h3><p>{s.desc}</p></div><ArrowUpRight size={17}/></motion.div>)}</div>
  </div></section>;
}

function Tech() {
  const icons = [Code2, Layers3, Cpu, Database, ShieldCheck, MonitorSmartphone];
  return <section className="section tech-section"><div className="container tech-layout">
    <div><div className="section-kicker">TEKNOLOJİ TERCİHLERİMİZ</div><h2>Sağlam temel.<br/><span className="gradient-text">Esnek gelecek.</span></h2><p>Projeye göre şekillenen, bakımı kolay ve büyümeye hazır altyapılar kuruyoruz. Teknolojiyi moda olduğu için değil, doğru olduğu için seçiyoruz.</p></div>
    <div className="tech-panel">{technologies.map((t,i)=>{const Icon=icons[i%icons.length];return <div className="tech-item" key={t}><Icon size={16}/><span>{t}</span></div>})}</div>
  </div></section>;
}

function Contact() {
  return <section className="section contact-section" id="contact"><div className="container">
    <motion.div className="contact-box" variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}}>
      <div className="contact-glow"/>
      <div className="section-kicker">BİRLİKTE ÜRETELİM</div><h2>Bir fikriniz varsa,<br/><span className="gradient-text">konuşalım.</span></h2>
      <p>İhtiyacınızı anlatın. Fikrinizi çalışan, büyüyebilen bir dijital çözüme dönüştürmek için ilk adımı birlikte atalım.</p>
      <a className="button button-primary" href="mailto:merhaba@kizil.dev">Bize ulaşın <ArrowUpRight size={17}/></a>
      <div className="contact-decoration"><Command size={110}/></div>
    </motion.div>
  </div></section>;
}

function Footer() {
  return <footer className="footer"><div className="container footer-inner"><div><a className="wordmark" href="#top">kızıl<span>.dev</span></a><p>Fikirden teknolojiye.</p></div><div className="footer-right"><a href="#services">Hizmetler</a><a href="#products">Ürünler</a><a href="#contact">İletişim</a><span>© {new Date().getFullYear()} kızıl.dev</span></div></div></footer>;
}

export default function App() {
  return <><Header/><main><Hero/><Services/><Products/><Approach/><Tech/><Contact/></main><Footer/></>;
}
