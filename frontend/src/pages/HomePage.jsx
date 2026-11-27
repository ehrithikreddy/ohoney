import { Link } from 'react-router-dom'
import { products, SHIPPING } from '@ohoney/shared/catalog.js'
import { formatINR } from '@ohoney/shared/pricing.js'
import { site } from '../content/site.js'
import Seo from '../seo/Seo.jsx'
import { organizationSchema } from '../seo/schema.js'
import ProductArt from '../components/ProductArt.jsx'
import AddToCartButton from '../components/AddToCartButton.jsx'
import './HomePage.css'

const singles = products.filter((p) => p.colour)
const sampler = products.find((p) => !p.colour)

export default function HomePage() {
  return (
    <>
      <Seo path="/" jsonLd={[organizationSchema()]} />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__text">
          <p className="hero__eyebrow">A LITTLE WILD. A LOT WONDERFUL.</p>
          <h1 id="hero-title">A little more <em>golden.</em></h1>
          <p className="lede">
            Meet raw honey with a sense of place. Three distinctive flavours from South India, made for slowing down and savouring the everyday.
          </p>
          <div className="hero__actions">
            <Link to="/shop" className="btn btn--primary">Shop honey</Link>
            <Link to="/about" className="link-quiet">Read our story</Link>
          </div>
          <p className="hero__note muted">
            A little sweetness, delivered. Free delivery from {formatINR(SHIPPING.freeFrom)}.
          </p>
        </div>

        <div className="hero__panel">
          <img src="/images/honey-editorial.jpg" alt="Golden honey dripping from a wooden dipper into a jar" fetchPriority="high" />
          <span className="hero__seal" aria-hidden="true">SLOW DOWN<br />&amp; SAVOUR<br />✳</span>
          <span className="hero__caption">A taste of the good stuff <span>↗</span></span>
        </div>
      </section>

      <div className="honey-ribbon" aria-hidden="true"><div>FROM FLOWER TO SPOON ✳ RAW HONEY ✳ A LITTLE EVERYDAY JOY ✳ FROM FLOWER TO SPOON ✳ RAW HONEY ✳ A LITTLE EVERYDAY JOY ✳</div></div>

      <section className="section" aria-labelledby="range-title">
        <div className="container">
          <header className="range-head">
            <div><p className="section-kicker">THE HONEY COLLECTION / 01—03</p><h2 id="range-title">Different flowers.<br /><em>Different magic.</em></h2></div>
            <p className="muted">
              Honey takes its colour and flavour from the flowers the bees visit. Lighter honeys tend
              to be mild and floral; darker ones are usually stronger.
            </p>
          </header>
          <p className="range-photo-note muted">Photography is illustrative; actual packaging may differ.</p>

          <ol role="list" className="range">
            {singles.map((p, i) => (
              <li key={p.sku} className="range__row">
                <Link to={`/shop/${p.slug}`} className="range__art" tabIndex={-1} aria-hidden="true">
                  <ProductArt product={p} decorative />
                  <span className="range__number">0{i + 1} / 03</span>
                </Link>
                <div className="range__body">
                  <p className="range__origin muted">{p.origin}</p>
                  <h3 className="range__name"><Link to={`/shop/${p.slug}`}>{p.name}</Link></h3>
                  <p className="range__character">{p.character}</p>
                  <p className="range__desc">{p.summary}</p>
                  <p className="range__price">
                    <strong>{formatINR(p.price)}</strong> <span className="muted">for {p.size}</span>
                  </p>
                  <div className="range__actions">
                    <AddToCartButton product={p} />
                    <Link to={`/shop/${p.slug}`} className="link-quiet">
                      Details<span className="visually-hidden"> about {p.name}</span>
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="taste-guide" aria-labelledby="taste-title">
        <div className="container taste-guide__inner">
          <div className="taste-guide__intro">
            <p className="section-kicker">FIND YOUR FAVOURITE</p>
            <h2 id="taste-title">A little guide to <em>your kind of honey.</em></h2>
            <p>From delicate and floral to deep and earthy, there’s a spoonful for every kind of day.</p>
            <Link to="/shop" className="link-quiet">Explore the collection ↗</Link>
          </div>
          <ol className="taste-guide__list" role="list">
            {singles.map((p, i) => (
              <li key={p.sku}>
                <span className="taste-guide__swatch" style={{ backgroundColor: p.colour.base }} aria-hidden="true" />
                <div><span className="taste-guide__index">0{i + 1} / {p.region}</span><h3><Link to={`/shop/${p.slug}`}>{p.name}</Link></h3><p>{p.character} · {p.size}</p></div>
                <Link className="taste-guide__arrow" to={`/shop/${p.slug}`} aria-label={`Explore ${p.name}`}>↗</Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="origin-strip" aria-label="Discover the range">
        <div className="container origin-strip__inner">
          <span className="origin-strip__mark" aria-hidden="true">✳</span>
          <p>Three places. Three personalities.<br /><em>One beautiful little ritual.</em></p>
          <Link to="/about" className="link-quiet">Get to know us <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      {sampler && (
        <section className="gift on-dark" aria-labelledby="gift-title">
          <div className="container gift__inner">
            <div className="gift__art"><ProductArt product={sampler} decorative /></div>
            <div className="gift__body">
              <h2 id="gift-title">Can’t choose? Try all three.</h2>
              <p className="muted">{sampler.description}</p>
              <p className="range__price">
                <strong>{formatINR(sampler.price)}</strong> <span className="muted">for {sampler.size}</span>
              </p>
              <div className="range__actions">
                <AddToCartButton product={sampler} />
                <Link to={`/shop/${sampler.slug}`}>About the sampler</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="film-section" aria-labelledby="film-title">
        <div className="container film-section__inner">
          <div className="film-section__copy">
            <p className="section-kicker">A MOMENT FOR THE GOOD STUFF</p>
            <h2 id="film-title">Take the <em>slow pour.</em></h2>
            <p>Some things are better unhurried. Take a moment to watch honey do what honey does best.</p>
            <Link to="/shop" className="link-quiet">Find your favourite honey →</Link>
          </div>
          <video className="film-section__video" controls playsInline preload="none" poster="/images/honey-editorial.jpg" aria-label="Stock footage of honey dripping into a jar">
            <source src="/video/honey-pour.mp4" type="video/mp4" />
            Your browser does not support video.
          </video>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <h2 id="how-title" className="how-title">How ordering works</h2>
          <ol className="steps">
            <li>
              <h3>Choose your honey</h3>
              <p className="muted">Delivery is free on orders of {formatINR(SHIPPING.freeFrom)} or more, otherwise {formatINR(SHIPPING.flatFee)}.</p>
            </li>
            <li>
              <h3>Place your order</h3>
              <p className="muted">Choose your available payment method at checkout.</p>
            </li>
            <li>
              <h3>We confirm and deliver</h3>
              <p className="muted">We call or WhatsApp you to confirm, then deliver within {site.deliveryTime}.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="home-faq" aria-labelledby="home-faq-title">
        <div className="container home-faq__inner">
          <div><p className="section-kicker">THE LITTLE DETAILS</p><h2 id="home-faq-title">Good to <em>know.</em></h2><p>Everything you need to feel good about your next spoonful.</p><Link to="/faq" className="link-quiet">All questions ↗</Link></div>
          <div className="home-faq__questions">
            <details><summary>How much is delivery?</summary><p>Delivery is free on orders of {formatINR(SHIPPING.freeFrom)} or more. Below that, delivery costs {formatINR(SHIPPING.flatFee)}.</p></details>
            <details><summary>Why has my honey crystallised?</summary><p>Raw honey can crystallise naturally over time. Stand the closed jar in warm water to soften it.</p></details>
            <details><summary>How long will my order take?</summary><p>Most orders arrive within {site.deliveryTime} after confirmation. We’ll contact you to confirm before dispatch.</p></details>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="trade-title">
        <div className="container trade">
          <div>
            <h2 id="trade-title">Buying for a shop, restaurant or gifting?</h2>
            <p className="muted">We supply businesses across India. Tell us what you need and we’ll send prices.</p>
          </div>
          <Link to="/wholesale" className="btn btn--secondary">Make a wholesale enquiry</Link>
        </div>
      </section>
    </>
  )
}
