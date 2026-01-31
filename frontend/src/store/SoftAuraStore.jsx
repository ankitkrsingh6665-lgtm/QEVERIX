import React, { useState, useEffect } from "react";

const categories = ["All", "SaaS Tools", "Quiz Apps", "Docs", "Courses", "Templates"];

export default function SoftAuraStore() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Fetch data from backend (Spring Boot / Node.js)
  useEffect(() => {
    fetch("http://localhost:8080/api/products") // 👈 your backend API endpoint
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 🧠 Filtered products by category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div
      className="min-h-screen text-white"
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)",
      }}
    >
      {/* 🌟 HERO BANNER */}
      <div className="pt-28 pb-20 text-center bg-gradient-to-b from-yellow-500/10 to-transparent">
        <h1 className="text-5xl font-extrabold text-yellow-500 mb-4 tracking-wide">
          Explore Our Marketplace
        </h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Discover developer-built tools, templates, and courses — designed to
          make your tech journey faster, smarter, and more powerful.
        </p>

        <div className="mt-8">
          <button
            onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}
            className="px-8 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition-all"
          >
            Browse Products 🚀
          </button>
        </div>
      </div>

      {/* 🧰 Category Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full border transition-all duration-300 ${
              selectedCategory === cat
                ? "bg-yellow-500 text-black border-yellow-500"
                : "border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 🔄 Loading or Error State */}
      {loading ? (
        <p className="text-center text-yellow-400 text-lg py-20">
          Loading products...
        </p>
      ) : error ? (
        <p className="text-center text-red-500 text-lg py-20">{error}</p>
      ) : (
        /* 📦 Product Grid */
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 px-6 md:px-16 pb-16">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-[#111] rounded-2xl border border-yellow-500/30 p-6 shadow-md hover:shadow-yellow-500/40 hover:scale-105 transform transition-all"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-20 h-20 mx-auto mb-4"
              />
              <h2 className="text-xl font-semibold text-yellow-400 mb-2 text-center">
                {product.name}
              </h2>
              <p className="text-gray-400 text-sm mb-4 text-center">
                {product.desc}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-yellow-500">
                  ₹{product.price}
                </span>
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="px-4 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 💸 CTA Section */}
      <div className="text-center pb-20">
        <h2 className="text-2xl font-semibold text-yellow-400 mb-4">
          Want to publish your own project?
        </h2>
        <button
          onClick={() => alert("Redirecting to Idea Hub...")}
          className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition"
        >
          Submit to Store
        </button>
      </div>

      {/* 🪟 Modal (View Details) */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-[#111] border border-yellow-500 rounded-xl p-6 w-[90%] md:w-[500px] text-center shadow-lg relative">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-3 right-4 text-yellow-500 text-2xl font-bold"
            >
              ×
            </button>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-24 h-24 mx-auto mb-4"
            />
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">
              {selectedProduct.name}
            </h2>
            <p className="text-gray-300 text-sm mb-4">
              {selectedProduct.details}
            </p>
            <p className="text-lg font-bold text-yellow-500 mb-4">
              ₹{selectedProduct.price}
            </p>
            <div className="flex justify-center gap-4">
              <a
                href={selectedProduct.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-transparent border border-yellow-500 text-yellow-500 rounded-lg hover:bg-yellow-500 hover:text-black transition"
              >
                View Demo
              </a>
              <button
                onClick={() => alert("Mock Razorpay — Coming Soon 🚀")}
                className="px-4 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
