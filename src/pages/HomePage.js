import React, { useEffect, useMemo } from "react";
import { PRODUCTS, getImage } from "../data/products";

function rankClass(rank) {
  if (rank === 1) return "gold";
  if (rank === 2) return "silver";
  if (rank === 3) return "bronze";
  return "";
}

function HomePage() {
  useEffect(() => {
    document.title = "楽天売れ筋プロテインランキングTOP10";
    const meta = document.getElementById("meta-desc");
    if (meta) {
      meta.setAttribute(
        "content",
        "楽天市場で人気のプロテイン売れ筋商品10点を比較したランキングです。特徴・香り・価格の目安をまとめて紹介し、各商品の楽天ページにもリンクしています。"
      );
    }
    window.scrollTo(0, 0);
  }, []);

  const sorted = useMemo(() => [...PRODUCTS].sort((a, b) => a.rank - b.rank), []);

  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">RAKUTEN PROTEIN RANKING</p>
          <h1>楽天売れ筋プロテインランキングTOP10</h1>
          <p className="lead">
            楽天市場で取り扱われているプロテインの中から、特徴・フレーバー・価格帯のバランスを見て10商品をランキング形式でまとめました。気になる商品は、商品名をタップすると特徴や香りの詳しい説明を確認できる商品ページに移動します。
          </p>
          <p className="lead">
            掲載している価格は変動する場合があるため参考価格としてご案内しています。最新の価格・在庫は各商品の楽天ページでご確認ください。
          </p>

          <div className="criteria">
            <div className="criteria-item">
              <div className="num">POINT 01</div>
              <div className="label">特徴・成分のバランス</div>
            </div>
            <div className="criteria-item">
              <div className="num">POINT 02</div>
              <div className="label">フレーバー・香りの豊富さ</div>
            </div>
            <div className="criteria-item">
              <div className="num">POINT 03</div>
              <div className="label">続けやすい価格帯</div>
            </div>
          </div>
        </div>
      </section>

      <section className="ranking-section">
        <div className="wrap">
          <ol className="ranking-list" aria-label="楽天プロテイン売れ筋ランキング">
            {sorted.map((p) => (
              <li key={p.id} className="rank-card spec-frame">
                <div className="rank-card-inner">
                  <div className={`rank-num ${rankClass(p.rank)}`}>
                    <span className="n">{p.rank}</span>
                    <span className="l">RANK</span>
                  </div>
                  <a className="rank-thumb" href={`#/product/${p.id}`} aria-label={`${p.name}の詳細を見る`}>
                    <img src={getImage(p)} alt={`${p.name}のパッケージ画像`} loading="lazy" />
                  </a>
                  <div className="rank-body">
                    <div className="brand">{p.brand}</div>
                    <h2 className="name">
                      <a href={`#/product/${p.id}`}>{p.name}</a>
                    </h2>
                    <p className="tagline">{p.tagline}</p>
                    <div className="chip-row">
                      {p.tags.map((t) => (
                        <span className="chip" key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="stat-row">
                      <div className="stat">
                        タイプ
                        <strong>{p.type}</strong>
                      </div>
                      <div className="stat">
                        参考価格
                        <strong>{p.price}</strong>
                      </div>
                      <a href={`#/product/${p.id}`} className="cta-link">
                        詳しく見る ›
                      </a>
                      <a
                        href={p.rakutenUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rakuten-btn rakuten-btn-small"
                      >
                        楽天で見る
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
