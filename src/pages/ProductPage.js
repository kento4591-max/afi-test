import React, { useEffect } from "react";
import { PRODUCTS, getImage } from "../data/products";
import Stars from "../components/Stars";

function ProductPage({ id }) {
  const product = PRODUCTS.find((p) => String(p.id) === String(id));

  useEffect(() => {
    if (!product) return;
    document.title = `${product.name}（${product.brand}）の特徴と香りを解説｜プロテインおすすめランキング`;
    const meta = document.getElementById("meta-desc");
    if (meta) {
      meta.setAttribute("content", `${product.name}の特徴、スペック、香りの説明をまとめて紹介。${product.tagline}`);
    }
    window.scrollTo(0, 0);
  }, [product]);

  if (!product) {
    return (
      <main>
        <div className="wrap not-found">
          <h1>商品が見つかりませんでした</h1>
          <p>お探しの商品ページは存在しないか、削除された可能性があります。</p>
          <a className="back-btn" href="#/">← ランキング一覧に戻る</a>
        </div>
      </main>
    );
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <main>
      <div className="wrap">
        <p className="breadcrumb">
          <a href="#/">ランキング一覧</a> ／ {product.name}
        </p>

        <div className="product-hero">
          <div>
            <img src={getImage(product)} alt={`${product.name}のパッケージ画像`} />
          </div>
          <div>
            <span className="rank-tag">総合 {product.rank}位</span>
            <div className="brand">{product.brand}</div>
            <h1>{product.name}</h1>
            <p className="tagline">{product.tagline}</p>

            <div className="price-box">
              <span className="price">¥{product.price.toLocaleString()}</span>
              <span className="unit">／ {product.volume}</span>
            </div>

            <Stars score={product.score} />

            <div className="chip-row" style={{ marginTop: 14 }}>
              {product.tags.map((t) => (
                <span className="chip" key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        <h2 className="section-title">特徴</h2>
        <div className="spec-frame">
          <ul className="feature-list">
            {product.features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>

        <h2 className="section-title">香りについて</h2>
        <div className="spec-frame aroma-card">
          <span className="quote-mark">SCENT NOTE</span>
          <p>{product.aroma}</p>
        </div>

        <h2 className="section-title">商品スペック</h2>
        <div className="spec-frame">
          <table className="spec-table">
            <tbody>
              <tr>
                <th>タイプ</th>
                <td>{product.type}</td>
              </tr>
              <tr>
                <th>内容量</th>
                <td>{product.volume}</td>
              </tr>
              <tr>
                <th>タンパク質量（1食あたり）</th>
                <td>{product.proteinPerServing}g</td>
              </tr>
              <tr>
                <th>カロリー（1食あたり）</th>
                <td>{product.kcalPerServing}kcal</td>
              </tr>
              <tr>
                <th>参考価格</th>
                <td>¥{product.price.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="section-title">こんな人におすすめ</h2>
        <div className="spec-frame recommend-box">
          <p>{product.name}は、特に次のような人に向いています。</p>
          <ul>
            {product.recommendFor.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>

        <a className="back-btn" href="#/">← ランキング一覧に戻る</a>
      </div>

      <section className="related-section">
        <div className="wrap">
          <h2 className="section-title">他のおすすめプロテインも見る</h2>
          <div className="related-grid">
            {related.map((p) => (
              <a className="related-card" href={`#/product/${p.id}`} key={p.id}>
                <img src={getImage(p)} alt={`${p.name}のパッケージ画像`} loading="lazy" />
                <div className="rc-body">
                  <div className="rc-rank">RANK {p.rank}</div>
                  <div className="rc-name">{p.name}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductPage;
