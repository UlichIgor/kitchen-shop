import { money } from "../data/catalog.js";

export default function Price({ product, size = "md" }) {
  const estimated = Boolean(product.priceEstimated);
  const sourceUrl = product.priceSourceUrl;
  const sourceName = product.priceSourceName || "Джерело ціни";
  const checkedAt = product.priceCheckedAt
    ? new Date(product.priceCheckedAt).toLocaleDateString("uk-UA")
    : "";

  return (
    <span className={`price price--${size}`}>
      <b>{product.priceOnRequest ? "Ціну уточнюйте" : money(product.price)}</b>
      {product.unit && <span className="price__unit"> / {product.unit}</span>}
      {estimated && <span className="price__unit"> · орієнтовна ціна</span>}
      {product.oldPrice && <s className="price__old">{money(product.oldPrice)}</s>}
      {estimated && (sourceUrl || product.priceReference || checkedAt) && (
        <span className="price__reference">
          {product.priceReference && <span>{product.priceReference}</span>}
          {sourceUrl && <a href={sourceUrl} target="_blank" rel="noopener noreferrer">{sourceName}</a>}
          {checkedAt && <span>Перевірено: {checkedAt}</span>}
        </span>
      )}
    </span>
  );
}
