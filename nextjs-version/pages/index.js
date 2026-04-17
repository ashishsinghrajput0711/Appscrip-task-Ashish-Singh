import { useState } from "react";
import Head from "next/head";
import Navbar from "../components/Navbar";
import ProductGrid from "../components/ProductGrid";
import Sidebar from "../components/Sidebar";

export default function Home({ products }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);

  // 🔥 FILTER + SEARCH
  let filteredProducts = products.filter((p) => {
    const matchCategory =
      selectedCategory === "all" || p.category === selectedCategory;

    const matchSearch = p.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchCategory && matchSearch;
  });

  // 🔥 SORT
  if (sortOption === "low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sortOption === "high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <>
      <Head>
        <title>Discover Our Products</title>
        <meta name="description" content="Shop best products online" />

        {/* 🔥 BASIC SCHEMA */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: "Discover Our Products",
              description: "Shop best products online with best prices",
              url: "https://your-site-url.com"
            }),
          }}
        />

        {/* 🔥 PRODUCT SCHEMA (ADVANCED) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              itemListElement: products.slice(0, 5).map((product, index) => ({
                "@type": "Product",
                position: index + 1,
                name: product.title,
                image: product.image,
                offers: {
                  "@type": "Offer",
                  price: product.price,
                  priceCurrency: "USD"
                }
              }))
            }),
          }}
        />
      </Head>

      {/* ✅ Navbar */}
      <Navbar setSearchTerm={setSearchTerm} />

      {/* Heading */}
      <h1 className="heading">DISCOVER OUR PRODUCTS</h1>

      {/* ✅ H2 for SEO */}
      <h2 className="subheading">Explore latest products</h2>

      {/* 🔽 Sort Dropdown */}
      <div className="sort-bar">
        <select onChange={(e) => setSortOption(e.target.value)}>
          <option value="">Sort By</option>
          <option value="low">Price Low to High</option>
          <option value="high">Price High to Low</option>
        </select>
      </div>

      {/* 🔥 Mobile Filter Button */}
      <div className="mobile-filter-btn">
        <button onClick={() => setShowFilter(true)}>Filters</button>
      </div>

      {/* Layout */}
      <div className="container">
        {/* Desktop Sidebar */}
        <div className="desktop-sidebar">
          <Sidebar setSelectedCategory={setSelectedCategory} />
        </div>

        {/* 🔥 Mobile Drawer */}
        {showFilter && (
          <div
            className="drawer-overlay"
            onClick={() => setShowFilter(false)}
          >
            <div
              className="drawer"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="close-btn"
                onClick={() => setShowFilter(false)}
              >
                ✖
              </button>

              <Sidebar setSelectedCategory={setSelectedCategory} />
            </div>
          </div>
        )}

        {/* Products */}
        <ProductGrid products={filteredProducts} />
      </div>
    </>
  );
}

// ✅ SSR
export async function getServerSideProps() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");

    if (!res.ok) {
      throw new Error("API failed");
    }

    const products = await res.json();

    return {
      props: { products },
    };
  } catch (error) {
    console.log("ERROR:", error);

    return {
      props: { products: [] },
    };
  }
}