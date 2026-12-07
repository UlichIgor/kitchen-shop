import { Link } from "react-router-dom";
import { useCatalog } from "../context/CatalogContext.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { useEffect } from "react";
import { setPageSeo } from "../utils/seo.js";

export default function Home() {
  const { products: PRODUCTS, sections: SECTIONS, loading, error } = useCatalog();
  const sale = PRODUCTS.filter((p) => p.oldPrice).slice(0, 4);

  useEffect(() => {
    setPageSeo({ title: "Розумний дім та сучасні рішення | Kitchen Shop", description: "Kitchen Shop — товари для розумного дому: освітлення, датчики безпеки, відеоспостереження, кліматичні пристрої та системи автоматизації. Також двері, вікна й товари для дому." });
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <span className="hero__eyebrow">KITCHEN SHOP · SMART LIVING</span>
          <h1>Твій дім. Твої правила. Розумні технології.</h1>
          <p>
            Створи простір, який думає разом із тобою: керуй світлом, безпекою та кліматом
            зі смартфона. Відкрий для себе новий рівень щоденного комфорту.
          </p>
          <div className="hero__actions">
            <Link to="/catalog/smart-home" className="btn btn--light">Обрати для розумного дому <span aria-hidden="true">↗</span></Link>
            <Link to="/catalog" className="btn btn--ghost btn--hero-ghost">Усі товари</Link>
          </div>
          <div className="hero__note"><strong>SMART HOME</strong><span>Освітлення · Безпека · Клімат · Автоматизація</span></div>
        </div>
      </section>

      <section className="smart-intro">
        <div className="container smart-intro__inner">
          <div className="smart-intro__copy">
            <span className="smart-intro__eyebrow">SMART HOME COLLECTION</span>
            <h2>Комфорт, який працює за тебе.</h2>
            <p>Почни з одного пристрою або побудуй цілісну екосистему. Підбирай сумісні рішення для освітлення, безпеки та мікроклімату.</p>
            <Link to="/catalog/smart-home" className="smart-intro__link">Перейти до розумного дому <span>↗</span></Link>
          </div>
          <div className="smart-orbit" aria-hidden="true">
            <span className="smart-orbit__ring smart-orbit__ring--one"></span>
            <span className="smart-orbit__ring smart-orbit__ring--two"></span>
            <span className="smart-orbit__core">⌂</span>
            <span className="smart-orbit__node smart-orbit__node--light">✦</span>
            <span className="smart-orbit__node smart-orbit__node--shield">◇</span>
            <span className="smart-orbit__node smart-orbit__node--climate">°</span>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="section__title">Категорії магазину</h2>
        {loading && <p className="page__lead">Оновлюємо каталог із бази даних…</p>}
        {error && <p className="account-notice" role="status">{error}</p>}
        <div className="sections">
          {SECTIONS.map((s) => (
            <article className="sec-card" key={s.id}>
              <Link to={`/catalog/${s.id}`} className="sec-card__head">
                <span className="sec-card__emoji" aria-hidden="true">{s.emoji}</span>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </Link>
              <ul className="sec-card__list">
                {s.subsections.map((sub) => (
                  <li key={sub.id}>
                    <Link to={`/catalog/${s.id}/${sub.id}`}>
                      <span aria-hidden="true">{sub.emoji}</span> {sub.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {PRODUCTS.some((p) => p.section === "smart-home") && (
        <section className="container section smart-products">
          <div className="smart-products__heading">
            <div><span className="smart-intro__eyebrow">ПІДБІРКА ДЛЯ ТВОЄЇ ОСЕЛІ</span><h2 className="section__title">Популярне для розумного дому</h2></div>
            <Link to="/catalog/smart-home" className="smart-intro__link">Уся колекція ↗</Link>
          </div>
          <div className="grid">
            {PRODUCTS.filter((p) => p.section === "smart-home").slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {sale.length > 0 && (
        <section className="container section">
          <h2 className="section__title">Вигідні пропозиції</h2>
          <div className="grid">
            {sale.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className="container section perks">
        <div className="perk"><span>🧭</span><b>Зручний каталог</b><p>Розділи та підрозділи допоможуть знайти потрібний товар.</p></div>
        <div className="perk"><span>🔎</span><b>Пошук і фільтри</b><p>Шукайте товари, сортуйте їх за ціною та переглядайте акції.</p></div>
        <div className="perk"><span>🛒</span><b>Кошик</b><p>Вибрані товари зберігаються у вашому браузері.</p></div>
        <div className="perk"><span>ℹ️</span><b>Демо-магазин</b><p>Контакти й умови продажу потрібно налаштувати перед запуском.</p></div>
      </section>
    </>
  );
}
