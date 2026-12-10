import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCatalog } from "../context/CatalogContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import ProductImage from "../components/ProductImage.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Price from "../components/Price.jsx";
import NotFound from "./NotFound.jsx";
import { setPageSeo } from "../utils/seo.js";

export default function Product() {
  const { id } = useParams();
  const { products: PRODUCTS, sections: SECTIONS, loading } = useCatalog();
  const product = PRODUCTS.find((item) => String(item.id) === String(id));
  const { add, openCart } = useCart();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [id]);

  useEffect(() => {
    if (!product) return;
    const description = `${product.name}. ${product.desc} Характеристики та замовлення в Kitchen Shop.`.slice(0, 300);
    setPageSeo({ title: product.name, description, path: `#/product/${id}`, type: "product" });
  }, [id, product]);

  if (!product && loading) return <div className="container page"><p>Завантажуємо товар…</p></div>;
  if (!product) return <NotFound />;

  const section = SECTIONS.find((item) => item.id === product.section) || null;
  const sub = section?.subsections.find((item) => item.id === product.sub) || null;
  const related = PRODUCTS.filter((p) => p.sub === product.sub && p.id !== product.id).slice(0, 4);

  return (
    <div className="container page">
      <Breadcrumbs
        items={[
          { label: "Каталог", to: "/catalog" },
          ...(section ? [{ label: section.name, to: `/catalog/${section.id}` }] : []),
          ...(sub ? [{ label: sub.name, to: `/catalog/${section.id}/${sub.id}` }] : []),
          { label: product.name },
        ]}
      />

      <div className="product">
        <ProductImage product={product} className="product__img" />

        <div className="product__info">
          <span className="card__cat">{sub?.name || section?.name || "Каталог"}</span>
          <h1 className="page__title">{product.name}</h1>
          <Price product={product} size="lg" />
          <p className="product__desc">{product.desc}</p>
          {product.priceReference && <p className="product__desc product__price-note">{product.priceReference}</p>}

          {!product.priceOnRequest && !product.catalogOnly && <div className="product__buy">
            <div className="qty qty--lg">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Менше">−</button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Більше">+</button>
            </div>
            <button
              type="button"
              className="btn"
              onClick={() => {
                add(product.id, qty);
                openCart();
              }}
            >
              {product.priceEstimated ? "Замовити" : "Додати в кошик"}
            </button>
          </div>}

          {product.priceOnRequest && <p className="product__desc">Щоб дізнатися актуальну вартість, зв’яжіться з нами для консультації.</p>}
          {product.catalogOnly && <p className="product__availability-note">Ціна наведена як орієнтир з українських магазинів. Наявність і можливість онлайн-замовлення потрібно підтвердити перед покупкою.</p>}

          {product.compatibility?.length > 0 && (
            <section className="product__compatibility">
              <h2 className="product__h">Сумісність та підключення</h2>
              <ul>{product.compatibility.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          )}

          {product.specs?.length > 0 && (
            <>
              <h2 className="product__h">Характеристики</h2>
              <table className="specs">
                <tbody>
                  {product.specs.map(([k, v]) => (
                    <tr key={k}>
                      <th>{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <h2 className="section__title">Схожі товари</h2>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
