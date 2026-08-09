import React, { useEffect, useMemo } from "react";
import { PRODUCTS, getImage } from "../data/products";
import Stars from "../components/Stars";

function rankClass(rank) {
  if (rank === 1) return "gold";
  if (rank === 2) return "silver";
  if (rank === 3) return "bronze";
  return "";
}

function HomePage() {
  useEffect(() => {
    document.title = "プロテインおすすめ人気ランキング10選【2026年最新版】";
    const meta = document.getElementById("meta-desc");
    if (meta) {
      meta.setAttribute(
        "content",
        "市販プロテイン10商品を、溶けやすさ・味・コスパの観点で比較したおすすめ人気ランキングです。ホエイ・ソイ・ピープロテインまで幅広く紹介します。"
      );
    }
    window.scrollTo(0, 0);
  }, []);

  const sorted = useMemo(() => [...PRODUCTS].sort((a, b) => a.rank - b.rank), []);

  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">PROTEIN RANKING 2026</p>
          <h1>プロテインおすすめ人気ランキング10選【2026年最新版】</h1>
          <p className="lead">
            数あるプロテインの中から、溶けやすさ・味の飲みやすさ・コストパフォーマンスの3つを軸に比較した、おすすめ人気ランキングです。ホエイプロテインだけでなく、ソイプロテインやピープロテインといった植物性タイプも含めて紹介しているので、体質や目的に合わせて選び方の参考にしてください。
          </p>
          <p className="lead">
            気になる商品名をタップすると、特徴・スペック・香りの詳しい説明を確認できる商品ページに移動します。
          </p>

          <div className="criteria">
            <div className="criteria-item">
              <div className="num">POINT 01</div>
              <div className="label">溶けやすさ</div>
            </div>
            <div className="criteria-item">
              <div className="num">POINT 02</div>
              <div className="label">味・香りの飲みやすさ</div>
            </div>
            <div className="criteria-item">
              <div className="num">POINT 03</div>
              <div className="label">続けやすい価格</div>
            </div>
          </div>
        </div>
      </section>

      <section className="ranking-section">
        <div className="wrap">
          <ol className="ranking-list" aria-label="プロテイン人気ランキング">
            {sorted.map((p) => (
              <li key={p.id}>
                <a
                  className="rank-card spec-frame"
                  href={`#/product/${p.id}`}
                  aria-label={`${p.rank}位 ${p.name} の詳細を見る`}
                >
                  <div className="rank-card-inner">
                    <div className={`rank-num ${rankClass(p.rank)}`}>
                      <span className="n">{p.rank}</span>
                      <span className="l">RANK</span>
                    </div>
                    <div className="rank-thumb">
                      <img src={getImage(p)} alt={`${p.name}のパッケージ画像`} loading="lazy" />
                    </div>
                    <div className="rank-body">
                      <div className="brand">{p.brand}</div>
                      <h2 className="name">{p.name}</h2>
                      <p className="tagline">{p.tagline}</p>
                      <div className="chip-row">
                        {p.tags.map((t) => (
                          <span className="chip" key={t}>{t}</span>
                        ))}
                      </div>
                      <div className="stat-row">
                        <div className="stat">
                          評価
                          <strong><Stars score={p.score} /></strong>
                        </div>
                        <div className="stat">
                          参考価格
                          <strong>¥{p.price.toLocaleString()}</strong>
                        </div>
                        <div className="stat">
                          タンパク質/食
                          <strong>{p.proteinPerServing}g</strong>
                        </div>
                        <span className="cta-link">商品を詳しく見る ›</span>
                      </div>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
