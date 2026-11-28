
import React, { useState } from "react";

export default function App() {
  const [lang, setLang] = useState("ar");
  const [search, setSearch] = useState("");

  const ar = lang === "ar";

  const categories = [
    ["🚗", "سيارات", "Cars"],
    ["🏠", "عقارات", "Real Estate"],
    ["📱", "هواتف", "Phones"],
    ["💻", "إلكترونيات", "Electronics"],
    ["🛋️", "أثاث", "Furniture"],
    ["👕", "ملابس", "Clothes"],
    ["🐾", "حيوانات", "Animals"],
    ["🔧", "خدمات", "Services"]
  ];

  const products = [
    { name: "iPhone 15 Pro", price: "185,000 دج", place: "الجزائر العاصمة", icon: "📱" },
    { name: "Renault Clio 4", price: "195 مليون", place: "وهران", icon: "🚗" },
    { name: "شقة للبيع", price: "1,200 مليون", place: "قسنطينة", icon: "🏠" },
    { name: "غسالة Samsung", price: "65,000 دج", place: "عين الدفلى", icon: "🧺" }
  ];

  return (
    <main dir={ar ? "rtl" : "ltr"}>
      <header>
        <div className="top">
          <h1>DZ <span>Market</span></h1>
          <button onClick={() => setLang(ar ? "fr" : "ar")}>
            {ar ? "FR" : "عربي"}
          </button>
        </div>

        <p>{ar ? "سوق الجزائر بين يديك" : "Le marché algérien à portée de main"}</p>

        <input
          placeholder={ar ? "ابحث عن منتج..." : "Rechercher un produit..."}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </header>

      <section>
        <h2>{ar ? "الأقسام" : "Catégories"}</h2>
        <div className="categories">
          {categories.map((c, i) => (
            <button className="category" key={i}>
              <span>{c[0]}</span>
              {ar ? c[1] : c[2]}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="heading">
          <h2>{ar ? "أحدث الإعلانات" : "Dernières annonces"}</h2>
        </div>

        <div className="products">
          {products.filter(p => p.name.toLowerCase().includes(search.toLowerCase())).map((p, i) => (
            <article className="product" key={i}>
              <div className="product-image">{p.icon}</div>
              <div className="product-info">
                <h3>{p.name}</h3>
                <strong>{p.price}</strong>
                <small>📍 {p.place}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <button className="add">
        + {ar ? "أضف إعلانك" : "Déposer une annonce"}
      </button>

      <nav>
        <span>🏠<small>{ar ? "الرئيسية" : "Accueil"}</small></span>
        <span>❤️<small>{ar ? "المفضلة" : "Favoris"}</small></span>
        <span>➕<small>{ar ? "إضافة" : "Ajouter"}</small></span>
        <span>👤<small>{ar ? "حسابي" : "Compte"}</small></span>
      </nav>
    </main>
  );
}
