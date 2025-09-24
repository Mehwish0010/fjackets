import Navbar from "@/components/AdminNav";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import Image from "next/image";
import Link from "next/link";

const tips = [
  {
    id: 1,
    title: "Leather Cleaning",
    description:
      "Always clean your leather jackets with a soft, damp cloth. Avoid harsh chemicals.",
    img: "/cleaning_2_tips.jpeg", // Replace with your image
  },
  {
    id: 2,
    title: "Storage Tips",
    description:
      "Store jackets in a cool, dry place. Use padded hangers to maintain shape.",
    img: "/bags_tips3.webp",
  },
  {
    id: 3,
    title: "Avoid Sunlight",
    description:
      "Keep jackets away from direct sunlight to prevent fading and cracking.",
    img: "/avoid_sunlight_tips.jpeg",
  },
  {
    id: 4,
    title: "Conditioning Leather",
    description:
      "Use a quality leather conditioner every few months to maintain softness and shine.",
    img: "/tip_conditioning.jpeg",
  },
  {
    id: 5,
    title: "Zipper Care",
    description:
      "Lubricate metal zippers occasionally to prevent rusting and sticking.",
    img: "/zipper_bag_tips.jpeg",
  },
  {
    id: 6,
    title: "Avoid Water",
    description:
      "If your jacket gets wet, air dry it naturally. Never use direct heat.",
    img: "/avoid_tips.png",
  },
];

export default function CareAndTipsPage() {
  return (
    <div className="bg-white min-h-screen">
  
      {/* Top Banner */}
      <div className="bg-red-600 text-center text-white py-2 font-semibold text-sm">
        Free Shipping + Free Return & Exchange
      </div>

      {/* Header */}
      <header className="bg-gray-100 border-b border-gray-200 px-2 py-2">
        <div className="max-w-8xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Image
              src="/leftover_link.jpg"
              alt=" Logo"
              width={120}
              height={20}
            />
          </div>
          <div className="flex items-center space-x-4">
  <Link
    href="/shop"
    className="bg-black mr-10 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition"
  >
    Shop All
  </Link>
</div>


        </div>
      </header>

      {/* Promo Bar */}
      <section className="w-full">
        <div className="bg-[#001B52] text-white flex flex-wrap items-center justify-center text-center font-semibold text-lg py-3 px-4">
          <span className="mr-6">LIMITED TIME SPECIAL</span>
          <span className="bg-[#D31E37] px-4 py-1 font-bold text-white text-xl">
            UPTO 47% OFF
          </span>
          <span className="ml-6">
            EXTRA $25 OFF + FREE SHIPPING, CODE:{" "}
            <span className="font-bold">WD25</span>
          </span>
        </div>
      </section>
      {/* Hero Section */}
      <div className="relative bg-black text-white py-20 px-4">
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-4">
            <h1 className="text-4xl md:text-5xl font-extrabold">Care & Tips</h1>
            <p className="text-lg md:text-xl">
              Learn how to maintain your leather jackets to keep them looking new
              and stylish for years to come.
            </p>
            <Link
              href="/shop"
              className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition"
            >
              Shop Now
            </Link>
          </div>
          <div className="flex-1 relative w-full h-64 md:h-100">
            <Image
              src="/main2_tips.jpeg" // Replace with your hero image
              alt="Leather Care"
              fill
              className="object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Leather Care Tips
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {tips.map((tip) => (
            <div
              key={tip.id}
              className="bg-gray-50 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="relative w-full h-64">
                <Image
                  src={tip.img}
                  alt={tip.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {tip.title}
                </h3>
                <p className="text-gray-700">{tip.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#F5F5F5] py-12 text-center">
        <h3 className="text-2xl font-bold mb-4">
          Ready to Upgrade Your Wardrobe?
        </h3>
        <p className="text-gray-700 mb-6">
          Explore our premium collection of leather jackets and accessories.
        </p>
        <Link
          href="/shop"
          className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition"
        >
          Shop Now
        </Link>
      </div>
      <ProductCard/>
      <Footer/>
    </div>
  );
}
