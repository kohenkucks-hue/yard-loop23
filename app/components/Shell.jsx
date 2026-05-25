import Link from 'next/link'
import MobileNav from './MobileNav'
import { publicPages, isVisible } from '../lib/content'


export function StyleInjector({ c }) {
  const b = c?.brand || {}
  const bg = c?.bgColors || {}
  const ts = c?.textStyles || {}
  const hFont = b.headingFont || 'Outfit'
  const bFont = b.bodyFont || 'DM Sans'
  const allFonts = [...new Set([hFont, bFont, ...Object.values(ts).map(s=>s?.font).filter(Boolean)])]
  const googleUrl = 'https://fonts.googleapis.com/css2?family=' +
    allFonts.map(f => f.replace(/ /g, '+') + ':wght@400;500;600;700;800;900').join('&family=') + '&display=swap'

  // Every color in the palette becomes a CSS variable
  const vars = [
    // Core brand palette
    b.primary         && `--navy:${b.primary}`,
    b.green           && `--green:${b.green}`,
    b.lime            && `--lime:${b.lime}`,
    b.gold            && `--gold:${b.gold}`,
    b.cream           && `--cream:${b.cream}`,
    b.ink             && `--ink:${b.ink}`,
    // Fonts
    `--fontHeading:'${hFont}'`,
    `--fontBody:'${bFont}'`,
    // Text color overrides
    b.textHeading     && `--colorHeading:${b.textHeading}`,
    b.textBody        && `--colorBody:${b.textBody}`,
    b.textMuted       && `--colorMuted:${b.textMuted}`,
    b.textOnDark      && `--colorOnDark:${b.textOnDark}`,
    b.textSubOnDark   && `--colorSubOnDark:${b.textSubOnDark}`,
    // Button colors
    b.btnBg           && `--btnBg:${b.btnBg}`,
    b.btnText         && `--btnText:${b.btnText}`,
    b.btnHover        && `--btnHover:${b.btnHover}`,
    // Nav colors
    b.navBg           && `--navBg:${b.navBg}`,
    b.navText         && `--navText:${b.navText}`,
    b.navLinkHover    && `--navLinkHover:${b.navLinkHover}`,
    // Alert bar
    b.alertBg         && `--alertBg:${b.alertBg}`,
    b.alertText       && `--alertText:${b.alertText}`,
    // Footer
    b.footerBg        && `--footerBg:${b.footerBg}`,
    b.footerText      && `--footerText:${b.footerText}`,
    b.footerLink      && `--footerLink:${b.footerLink}`,
    // Section backgrounds
    b.heroBg          && `--heroBg:${b.heroBg}`,
    b.bandBg          && `--bandBg:${b.bandBg}`,
    b.cardBg          && `--cardBg:${b.cardBg}`,
    b.pageBg          && `--pageBg:${b.pageBg}`,
    // Accent / highlight
    b.accent          && `--accent:${b.accent}`,
    b.highlight       && `--highlight:${b.highlight}`,
    b.border          && `--border:${b.border}`,
  ].filter(Boolean).join(';')

  // Section background overrides from bgColors panel
  const bgCSS = [
    bg.hero         && `.hero{background:${bg.hero}!important}`,
    bg.pain         && `.pain{background:${bg.pain}!important}`,
    bg.split        && `.split{background:${bg.split}!important}`,
    bg.band         && `.band{background:${bg.band}!important}`,
    bg.pointPricing && `.section.muted{background:${bg.pointPricing}!important}`,
    bg.services     && `.section:not(.pain):not(.split):not(.muted):not(.pricingBlock){background:${bg.services}}`,
    bg.pricing      && `.pricingBlock{background:${bg.pricing}!important}`,
    bg.testimonials && `.testimonials{background:${bg.testimonials}!important}`,
    bg.finalCta     && `.offer,.finalCta{background:${bg.finalCta}!important}`,
    bg.nav          && `.nav{background:${bg.nav}!important}`,
    bg.footer       && `footer{background:${bg.footer}!important}`,
    bg.pageHero     && `.pageHero,.contractorHero{background:${bg.pageHero}!important}`,
    bg.cards        && `.card,.feature,.mini,.miniCard,.stepCard,.serviceCard{background:${bg.cards}!important}`,
    bg.alert        && `.alert{background:${bg.alert}!important}`,
    bg.contactForm  && `.contactForm{background:${bg.contactForm}!important}`,
    bg.gallery      && `.gallerySection{background:${bg.gallery}!important}`,
    bg.estimator    && `.estimatorGrid{background:${bg.estimator}!important}`,
  ].filter(Boolean).join('\n')

  const gaId = b.gaId?.trim()
  return <>
    {gaId && <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}/>
      <script dangerouslySetInnerHTML={{__html:`
        window.dataLayer=window.dataLayer||[];
        function gtag(){dataLayer.push(arguments);}
        gtag('js',new Date());
        gtag('config','${gaId}',{page_path:window.location.pathname});
      `}}/>
    </>}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link href={googleUrl} rel="stylesheet" />
    <style>{`
      :root{${vars}}

      /* Fonts */
      h1,h2,h3,h4,h5,h6{font-family:var(--fontHeading,'Outfit'),ui-sans-serif,sans-serif;color:var(--colorHeading,var(--navy,#071a2f))}
      b,strong,.eyebrow{font-family:var(--fontHeading,'Outfit'),ui-sans-serif,sans-serif}
      body{font-family:var(--fontBody,'DM Sans'),ui-sans-serif,sans-serif;color:var(--ink,#0d1f30)}

      /* Text colors */
      .subhead,.lead,.feature p,.card p,.faqItem p,.pricingBlock p,.baCaption,.galleryCaption p,
      .contactPage p,.policyCard p,.stepCard p,.miniCard p{color:var(--colorBody,#1e3a4f)}
      .brand small,.baLabel,.formNote,.editCardHint{color:var(--colorMuted,#3a5266)}
      .band h1,.band h2,.pageHero h1,.offer h2,.finalCta h2,
      .contractorHero h1{color:var(--colorOnDark,#ffffff)!important}
      .band p,.steps p,.pageHero p,.offer p,.finalCta p,
      .contractorHero p{color:var(--colorSubOnDark,#d4eaf8)!important}

      /* Buttons */
      .pill,.btn,.saveBtn{background:var(--btnBg,linear-gradient(135deg,var(--green,#2f7d32),var(--lime,#9fd45a)));color:var(--btnText,#fff)}
      .btn.ghost{background:rgba(255,255,255,.84);color:var(--navy,#071a2f)}

      /* Nav */
      .nav{background:var(--navBg,rgba(255,255,255,.97))}
      .navLinks a{color:var(--navText,#0c223f)}
      .navLinks a:hover{color:var(--navLinkHover,var(--green,#2f7d32))}
      .brand b{color:var(--navText,var(--navy,#071a2f))}

      /* Alert */
      .alert{background:var(--alertBg,var(--green,#2f7d32));color:var(--alertText,#fff)}

      /* Footer */
      footer{background:var(--footerBg,#04101d)}
      .footerBrand b,.footerCol h4{color:var(--footerText,#fff)}
      .footerContact a,.footerCol a{color:var(--footerLink,#c8dfe8)}

      /* Cards */
      .card,.feature,.mini,.miniCard,.stepCard,.serviceCard,.policyCard{background:var(--cardBg,rgba(255,255,255,.86))}

      /* Band / dark sections */
      .band{background:var(--bandBg,var(--navy,#071a2f))}

      /* Hero */
      .hero{background:var(--heroBg,radial-gradient(ellipse at 5% 0%,#e3f5d8 0%,#fff 36%,#f3f7fb 100%))}

      /* Accent colors */
      .eyebrow{color:var(--accent,var(--green,#2f7d32))}
      .eyebrow::before{background:var(--accent,var(--green,#2f7d32))}
      .band .eyebrow{color:var(--highlight,var(--lime,#9fd45a))}
      .band .eyebrow::before{background:var(--highlight,var(--lime,#9fd45a))}
      .rangeValue{color:var(--highlight,var(--lime,#9fd45a))}
      .steps b{color:var(--gold,#d9a441)}

      /* Borders */
      .card,.feature,.mini,.miniCard,.stepCard{border-color:var(--border,rgba(7,26,47,.09))}

      ${bgCSS}
    `}</style>
  </>
}


export function arr(x){ return Array.isArray(x) ? x : [] }
export function money(n){ return `$${Number(n || 0).toLocaleString()}` }
export function phoneHref(phone=''){ return 'tel:' + String(phone).replace(/[^0-9+]/g,'') }

export function Img({ src, label, className='' }){
  if(src) return <img className={className} src={src} alt={label || ''} loading="lazy" />
  return <div className={`imgPh ${className}`}>{label || 'Add image in admin'}</div>
}

export function SiteNav({ c }){
  const links = publicPages(c)
  return <>
    {c.alertEnabled !== false && c.alert && <div className="alert" role="banner">{c.alert}</div>}
    <header className="nav">
      <Link className="brand" href="/">
        <div className={`logoMark ${c.brand.logoImage?'withLogo':''}`}>{c.brand.logoImage ? <img src={c.brand.logoImage} alt={c.brand.name} width={52} height={52}/> : c.brand.logoText}</div>
        <span><b>{c.brand.name}</b><small>{c.brand.tagline}</small></span>
      </Link>
      <nav className="navLinks" aria-label="Main navigation">
        {links.slice(0,6).map(l => <Link href={l.href} key={l.key} prefetch={true}>{l.label}</Link>)}
        <Link className="pill" href={isVisible(c,'estimate') ? '/estimate' : '/contact'} prefetch={true}>Get Quote</Link>
      </nav>
      <MobileNav links={links} c={c}/>
    </header>
  </>
}

export function SiteFooter({ c }){
  const links = publicPages(c)
  return <footer>
    <div className="footerGrid">
      <div className="footerBrand">
        <div className="footerLogo"><div className={`footerLogoMark ${c.brand.logoImage?'withLogo':''}`}>{c.brand.logoImage ? <img src={c.brand.logoImage} alt={c.brand.name}/> : c.brand.logoText}</div><b>{c.brand.name}</b></div>
        <p>{c.brand.tagline}</p>
        <div className="footerContact"><a href={phoneHref(c.brand.phone)}>{c.brand.phone}</a><a href={`mailto:${c.brand.email}`}>{c.brand.email}</a>{c.brand.domain&&<a href={c.brand.domain.startsWith('http')?c.brand.domain:`https://${c.brand.domain}`} target="_blank" rel="noreferrer">{c.brand.domain.replace(/^https?:\/\//,'')}</a>}</div>
      </div>
      <div className="footerCol"><h4>Pages</h4>{links.slice(0,8).map(l => <Link href={l.href} key={l.key}>{l.label}</Link>)}{isVisible(c,'legal') && <Link href="/legal">Legal</Link>}</div>
      <div className="footerCol"><h4>Get Started</h4>{isVisible(c,'estimate') && <Link href="/estimate">Build Estimate</Link>}<Link href="/contact">Contact Yard Loop</Link><a href={phoneHref(c.brand.phone)}>Call Us</a>{isVisible(c,'contractor') && <Link href="/contractor">Contractor Partners</Link>}{c.googleReviewUrl && <a href={c.googleReviewUrl} target="_blank" rel="noreferrer">⭐ Leave a Google Review</a>}{(c.socialLinks||[]).filter(x=>x.enabled&&x.url).map(x=><a key={x.label} href={x.url.startsWith('http')?x.url:`https://${x.url}`} target="_blank" rel="noreferrer">{x.label}</a>)}</div>
    </div>
    <div className="footerBottom"><span>© {new Date().getFullYear()} {c.brand.name}. All rights reserved.</span><span>{c.brand.domain}</span></div>
  </footer>
}

export function FinalCta({ c }){
  return <section className="offer">{c.brand?.logoImage && <img className="ctaLogo" src={c.brand.logoImage} alt={c.brand.name}/>}<p className="eyebrow light">Next step</p><h2>{c.finalCta?.headline}</h2><p>{c.finalCta?.text}</p><Link className="btn" href="/estimate">{c.finalCta?.button}</Link></section>
}

export function HiddenPage(){
  return <main style={{padding:'80px 7vw',fontFamily:'system-ui'}}><h1>Page not active</h1><p>This Yard Loop module is currently hidden.</p></main>
}
