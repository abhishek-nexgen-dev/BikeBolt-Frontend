import ProductCard from "../../../Product/Components/V1/ProductCard";

const products = [
  {
    id: "pp-301",
    name: "Motul 7100 10W40 4T Fully Synthetic (4L)",
    imageSrc:
      "https://images.pexels.com/photos/4489737/pexels-photo-4489737.jpeg?auto=compress&cs=tinysrgb&w=1200",
    originalPrice: 5299,
    discountPrice: 4699,
    rating: 4.8,
    reviewCount: 146,
    inStock: true,
    badges: ["Bestseller"],
  },
  {
    id: "pp-302",
    name: "NGK Iridium Spark Plug Pack (Set of 4)",
    imageSrc:
      "https://images.pexels.com/photos/5800554/pexels-photo-5800554.jpeg?auto=compress&cs=tinysrgb&w=1200",
    originalPrice: 2499,
    discountPrice: 1999,
    rating: 4.7,
    reviewCount: 92,
    inStock: true,
    badges: ["Hot pick"],
  },
  {
    id: "pp-303",
    name: "Bosch Premium Front Disc Rotor",
    imageSrc:
      "https://images.pexels.com/photos/5320529/pexels-photo-5320529.jpeg?auto=compress&cs=tinysrgb&w=1200",
    originalPrice: 8490,
    discountPrice: null,
    rating: 4.5,
    reviewCount: 34,
    inStock: false,
    badges: ["Waitlist"],
  },
  {
    id: "pp-304",
    name: "Pirelli Angel Scooter Tyre 120/70-12",
    imageSrc:
      "https://images.pexels.com/photos/745821/pexels-photo-745821.jpeg?auto=compress&cs=tinysrgb&w=1200",
    originalPrice: 6399,
    discountPrice: 5849,
    rating: 4.6,
    reviewCount: 58,
    inStock: true,
    badges: ["Fast ship"],
  },
  {
    id: "pp-305",
    name: "Yamaha Genuine Air Filter Kit",
    imageSrc:
      "https://images.pexels.com/photos/4488651/pexels-photo-4488651.jpeg?auto=compress&cs=tinysrgb&w=1200",
    originalPrice: 1899,
    discountPrice: 1499,
    rating: 4.8,
    reviewCount: 76,
    inStock: true,
    badges: ["OEM part"],
  },
  {
    id: "pp-306",
    name: "Castrol Power1 Ultimate 10W40 (1L) Pack of 6",
    imageSrc:
      "https://images.pexels.com/photos/1592260/pexels-photo-1592260.jpeg?auto=compress&cs=tinysrgb&w=1200",
    originalPrice: 5694,
    discountPrice: 4999,
    rating: 4.7,
    reviewCount: 121,
    inStock: true,
    badges: ["Bundle deal"],
  },
];

function PopularProducts() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Popular products
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
              Trusted by riders & workshops
            </h2>
          </div>

          <a
            href="#all-products"
            className="inline-flex items-center text-sm font-semibold text-slate-700 hover:text-black transition"
          >
            View all →
          </a>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              imageSrc={product.imageSrc}
              imageAlt={product.name}
              originalPrice={product.originalPrice}
              discountPrice={product.discountPrice}
              rating={product.rating}
              reviewCount={product.reviewCount}
              inStock={product.inStock}
              badges={product.badges}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularProducts;
