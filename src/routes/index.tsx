import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, ShieldCheck, Tag, Gem, Headset, Star } from "lucide-react";
import { categories, heroImage, filterProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/store";
export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { category?: string; q?: string; all?: boolean } => ({
    ...(typeof s["category"] === "string" ? { category: s["category"] } : {}),
    ...(typeof s["q"] === "string" ? { q: s["q"] } : {}),
    ...(s["all"] === true || s["all"] === "true" ? { all: true } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Sakhi Shrungar — Cosmetics, Jewellery & Beauty Accessories" },
      {
        name: "description",
        content:
          "Discover Indian cosmetics, jewellery, bangles and hair accessories. Shop your favourites and order with Sakhi Shrungar on WhatsApp.",
      },
      { property: "og:title", content: "Sakhi Shrungar — Beauty Begins With You" },
      {
        property: "og:description",
        content: "Beautiful collections for your everyday style and festive celebrations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: Home,
});
function Home() {
  const search = Route.useSearch();
  const category = categories.some((c) => c.name === search.category) ? search.category! : "All";
  const shown = filterProducts(category, search.q ?? "", search.all);
  return (
    <main>
      <section className="hero" id="home">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <Sparkles size={14} />
              Festive & Everyday Shrungar
            </span>
            <h1>
              Beauty Begins
              <br />
              With You.
            </h1>
            <p>
              Explore beautiful collections of cosmetics, jewellery and accessories that celebrate your unique style.
            </p>
            <div className="hero-buttons">
              <Link className="button primary" to="/" search={{ all: true }} hash="featured-products">
                Shop Now
              </Link>
              <a className="button outline" href="#categories">
                Explore Collections
              </a>
            </div>
          </div>
          <img
            className="hero-photo"
            src={heroImage}
            alt="Curated magenta lipstick, gold kundan jhumkas, bridal bangles and pearl hair clips on cream silk"
            width="760"
            height="440"
            fetchPriority="high"
          />
        </div>
      </section>
      <section className="wrap section" id="categories">
        <div className="section-heading">
          <div>
            <h2>Shop By Categories</h2>
            <p>Curated essentials across four signature collections for daily wear and festive celebrations.</p>
          </div>
          <Link className="text-link" to="/" search={{ all: true }} hash="featured-products">
            View All Products →
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <article className="category-card" key={c.name}>
              <Link to="/" search={{ category: c.name, all: true }} hash="featured-products">
                <img src={c.image} alt={`${c.name} collection`} loading="lazy" width="320" height="240" />
              </Link>
              <h3>{c.name}</h3>
              <p>
                {c.lines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </p>
              <Link
                className="button outline"
                to="/"
                search={{ category: c.name, all: true }}
                hash="featured-products"
                aria-label={`Explore ${c.name}`}
              >
                Explore
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="featured section" id="featured-products">
        <div className="wrap">
          <div className="section-heading product-heading">
            <div>
              <h2>{search.all || search.q ? "Shop Our Collection" : "Featured Products"}</h2>
              <p>Handpicked bestsellers loved for their rich finish, comfort, and lasting quality.</p>
            </div>
            <div className="filters" role="group" aria-label="Filter featured products by category">
              {["All", ...categories.map((c) => c.name)].map((c) => (
                <Link
                  key={c}
                  className={"filter " + (c === category ? "active" : "")}
                  aria-current={c === category ? "true" : undefined}
                  to="/"
                  search={{
                    ...(c !== "All" ? { category: c } : {}),
                    ...(search.q ? { q: search.q } : {}),
                    ...(search.all ? { all: true } : {}),
                  }}
                  hash="featured-products"
                >
                  {c}
                </Link>
              ))}
            </div>
          </div>
          {search.q && (
            <div className="search-results">
              Results for “{search.q}” · {shown.length} products{" "}
              <Link to="/" search={{ all: true }} hash="featured-products">
                Clear Search
              </Link>
            </div>
          )}
          <div className="product-grid">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {!shown.length && (
            <div className="empty">
              <h3>No products found</h3>
              <p>Try a different search or explore all four collections.</p>
              <Link className="button primary" to="/" search={{ all: true }} hash="featured-products">
                View All Products
              </Link>
            </div>
          )}
        </div>
      </section>
      <section className="wrap section">
        <div className="promo">
          <div>
            <h2>Your Beauty, Your Style!</h2>
            <p>Discover something beautiful for every occasion.</p>
          </div>
          <Link className="button light" to="/" search={{ all: true }} hash="featured-products">
            Shop Now
          </Link>
        </div>
      </section>
      <section className="wrap why">
        <div className="center-heading">
          <h2>Why Choose Us?</h2>
          <p>Thoughtfully curated Indian beauty and jewellery essentials crafted for comfort and confidence.</p>
        </div>
        <div className="why-grid">
          {[
            {
              icon: ShieldCheck,
              title: "Quality Products",
              text: "Carefully selected beauty essentials and jewellery for your everyday and festive wardrobe.",
            },
            {
              icon: Tag,
              title: "Affordable Prices",
              text: "Clear ₹ pricing and thoughtfully curated finds so festive and daily styling stay effortless.",
            },
            {
              icon: Gem,
              title: "Beautiful Collections",
              text: "Coordinated shades, kundan sets, bangles, and hair accessories designed to pair together.",
            },
            {
              icon: Headset,
              title: "Customer Support",
              text: "Friendly shade matching, sizing help, and order assistance via WhatsApp.",
            },
          ].map((v) => (
            <article className="why-card" key={v.title}>
              <span className="feature-icon">
                <v.icon size={22} />
              </span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="testimonials section">
        <div className="wrap">
          <div className="center-heading">
            <h2>Loved by Women Across India</h2>
            <p>A little inspiration from our community · Illustrative testimonials</p>
          </div>
          <div className="testimonial-grid">
            {[
              {
                name: "Ananya Sharma",
                place: "Jaipur, Rajasthan",
                text: "Ordered the Rani Gold bridal bangles and the Velvet Magenta lipstick for my sister’s sangeet. Both looked rich and stayed comfortable all evening.",
              },
              {
                name: "Sayali Pawar Deshmukh",
                place: "Pune, Maharashtra",
                text: "The Kundan Pearl Jhumkas are lightweight enough for office wear yet festive for family pujas. WhatsApp order confirmation was super quick.",
              },
              {
                name: "Meera Nair",
                place: "Kochi, Kerala",
                text: "Love having my silk scrunchies, pearl hair clips, and kajal in one store. The packaging feels like opening a thoughtful gift.",
              },
            ].map((t) => (
              <article key={t.name} className="testimonial-card">
                <div className="stars" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={16} />
                  ))}
                </div>
                <p>“{t.text}”</p>
                <h3>{t.name}</h3>
                <small>{t.place}</small>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="about-us" className="wrap section">
        <div className="about-card">
          <div>
            <span className="overline">OUR STORY</span>
            <h2>About Sakhi Shrungar</h2>
            <p>
              Sakhi Shrungar is your destination for Indian cosmetics, handcrafted-inspired jewellery, traditional and
              designer bangles, and everyday hair accessories. Born from the joy of getting ready—whether for a quiet
              morning at work or a grand wedding celebration—we bring together beautiful essentials at welcoming prices.
            </p>
          </div>
          <div className="stats">
            {[
              ["4", "Signature Collections"],
              ["Everyday", "& Festive Style"],
              ["With Care", "Curated for You"],
              ["Pan-India", "WhatsApp Ordering"],
            ].map(([n, l]) => (
              <div key={n}>
                <strong>{n}</strong>
                <small>{l}</small>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
