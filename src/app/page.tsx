import Link from "next/link";
import ProductCard from "@/components/products/ProductCard";
import { ArrowRight, Truck, Shield, RotateCcw, Headphones } from "lucide-react";

const featuredProducts = [
  {
    name: "Pro Elite Cricket Bat",
    slug: "pro-elite-cricket-bat",
    price: 4999,
    compareAtPrice: 7499,
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&h=600&fit=crop",
    sport: "Cricket",
    brand: "SportStore",
  },
  {
    name: "Match Day Football",
    slug: "match-day-football",
    price: 1299,
    compareAtPrice: 1999,
    image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=600&h=600&fit=crop",
    sport: "Football",
    brand: "SportStore",
  },
  {
    name: "Premium Yoga Mat",
    slug: "premium-yoga-mat",
    price: 899,
    compareAtPrice: null,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop",
    sport: "Gym",
    brand: "SportStore",
  },
  {
    name: "Carbon Fiber Badminton Racquet",
    slug: "carbon-fiber-badminton-racquet",
    price: 2499,
    compareAtPrice: 3499,
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&h=600&fit=crop",
    sport: "Badminton",
    brand: "SportStore",
  },
  {
    name: "Running Shoes Pro",
    slug: "running-shoes-pro",
    price: 3499,
    compareAtPrice: 5999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
    sport: "Running",
    brand: "SportStore",
  },
  {
    name: "Adjustable Dumbbells Set",
    slug: "adjustable-dumbbells-set",
    price: 5999,
    compareAtPrice: 8999,
    image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=600&h=600&fit=crop",
    sport: "Gym",
    brand: "SportStore",
  },
];

const categories = [
  { name: "Cricket", href: "/products?sport=cricket", emoji: "🏏" },
  { name: "Football", href: "/products?sport=football", emoji: "⚽" },
  { name: "Gym & Fitness", href: "/products?sport=gym", emoji: "💪" },
  { name: "Badminton", href: "/products?sport=badminton", emoji: "🏸" },
  { name: "Running", href: "/products?sport=running", emoji: "🏃" },
];

const features = [
  { icon: Truck, name: "Free Shipping", description: "On orders above ₹999" },
  { icon: Shield, name: "Genuine Products", description: "100% authentic gear" },
  { icon: RotateCcw, name: "Easy Returns", description: "7-day return policy" },
  { icon: Headphones, name: "24/7 Support", description: "We're here to help" },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Gear Up.
              <br />
              <span className="text-orange-500">Play Hard.</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-lg">
              Quality sports equipment at honest prices. From cricket bats to
              running shoes — everything you need, delivered to your doorstep.
            </p>
            <div className="mt-8 flex gap-4">
              <Link
                href="/products"
                className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors flex items-center gap-2"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?featured=true"
                className="border border-white/30 hover:bg-white/10 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
              >
                Best Sellers
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.name} className="flex items-center gap-3">
                <feature.icon className="h-8 w-8 text-orange-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {feature.name}
                  </p>
                  <p className="text-xs text-gray-500">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Sport */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Shop by Sport
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="bg-white rounded-xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-200 border border-gray-200"
              >
                <span className="text-4xl">{category.emoji}</span>
                <p className="mt-3 text-sm font-semibold text-gray-900">
                  {category.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Featured Products
            </h2>
            <Link
              href="/products"
              className="text-sm font-medium text-orange-600 hover:text-orange-700 flex items-center gap-1"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-orange-600 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Ready to level up your game?</h2>
          <p className="mt-4 text-lg text-orange-100">
            Join thousands of athletes who trust SportStore for their gear.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-block bg-white text-orange-600 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
