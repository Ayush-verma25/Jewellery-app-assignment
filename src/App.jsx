import React, { useState } from "react";
import {
  Search,
  ShoppingCart,
  User,
  Heart,
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// Header Component
const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-[#1a3d3d] text-white">
      {/* Top Bar */}
      <div className="bg-[#0f2626] py-2 px-4 text-xs flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Phone size={12} />
            ORDER TRACKING
          </span>
        </div>
        <div className="hidden md:block">
          <span>Refer and earn extra discount</span>
        </div>
        <div className="flex items-center gap-1">
          <MapPin size={12} />
          <span>140406</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold">
              <span className="text-3xl">ω</span> GEMLAY
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Slim Sparkle Diamond Ring |"
                className="w-full px-4 py-2 rounded-full bg-white text-gray-800 pr-20"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#1a3d3d] p-2 rounded-full">
                <Search size={16} className="text-white" />
              </button>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button className="relative hidden md:block">
              <Heart size={24} />
              <span className="absolute -top-2 -right-2 bg-teal-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
            <button className="relative">
              <ShoppingCart size={24} />
              <span className="absolute -top-2 -right-2 bg-teal-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
            <button className="hidden md:block">
              <User size={24} />
            </button>
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-[#1a3d3d] border-t border-[#2d5555]">
        <div className="container mx-auto px-4">
          <div className="hidden md:flex items-center justify-center gap-8 py-3 text-sm">
            <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500">
              <span className="text-teal-500">★</span> New Arrivals
            </button>
            <a href="#" className="hover:text-teal-400">
              Rings
            </a>
            <a href="#" className="hover:text-teal-400">
              Earrings
            </a>
            <a href="#" className="hover:text-teal-400">
              Pendants
            </a>
            <a href="#" className="hover:text-teal-400">
              Bangles And Bracelets
            </a>
            <a href="#" className="hover:text-teal-400">
              Gold Coin & Bars
            </a>
            <a href="#" className="hover:text-teal-400">
              All Jewellery
            </a>
            <button className="ml-auto px-4 py-2 rounded-full border border-white">
              LIVE GOLD RATES
            </button>
            <button className="px-4 py-2 rounded-full bg-teal-600 text-white">
              JSP (10+1 Monthly Plan)
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

// Product Card Component
const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative aspect-square bg-gray-100 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 flex gap-1">
          <button className="bg-white p-1 rounded-full shadow">
            <Heart size={16} className="text-gray-600" />
          </button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-800 mb-2">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-lg font-bold text-teal-700">
              ₹{product.price.toLocaleString()}
            </span>
            {product.oldPrice && (
              <span className="text-sm text-gray-400 line-through ml-2">
                ₹{product.oldPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
        <button className="w-full bg-teal-600 text-white py-2 rounded-md hover:bg-teal-700 transition-colors">
          VIEW DETAILS
        </button>
      </div>
    </div>
  );
};

// Category Carousel Component
const CategoryCarousel = () => {
  const categories = [
    {
      name: "Engagement Rings",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400",
    },
    {
      name: "Cocktail Rings",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
    },
    {
      name: "Bands",
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400",
    },
    {
      name: "Helical & Wavy Rings",
      image:
        "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400",
    },
    {
      name: "Adjustable Rings",
      image:
        "https://images.unsplash.com/photo-1588444650973-d06c2b96f8bb?w=400",
    },
    {
      name: "Vanki & V-shaped",
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % (categories.length - 2));
  };

  const prev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + categories.length) % categories.length
    );
  };

  return (
    <div className="relative py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Engagement Rings
          </h2>
          <p className="text-gray-600">
            Explore an array of beautiful jewellery designed to suit every
            style.
          </p>
          <p className="text-gray-600">
            Shop your favourite categories and find the perfect piece to make
            any moment special.
          </p>
        </div>

        <div className="relative">
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-100"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="overflow-hidden">
            <div
              className="flex gap-4 transition-transform duration-300"
              style={{ transform: `translateX(-${currentIndex * 20}%)` }}
            >
              {categories.map((category, index) => (
                <div key={index} className="flex-none w-1/3 md:w-1/4 lg:w-1/6">
                  <div className="relative rounded-lg overflow-hidden group cursor-pointer">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                      <h3 className="text-white font-semibold text-sm">
                        {category.name}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-100"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

// Premium Ad Component
const PremiumAd = ({ title, subtitle, image, position }) => {
  return (
    <div
      className={`col-span-2 ${
        position === "left" ? "md:col-span-2" : "md:col-span-2"
      } rounded-lg overflow-hidden relative group cursor-pointer shadow-lg hover:shadow-2xl transition-shadow`}
    >
      <div className="relative h-full min-h-[300px]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
          <h3 className="text-white text-2xl md:text-3xl font-bold mb-2">
            {title}
          </h3>
          <p className="text-white/90 text-sm md:text-base mb-4">{subtitle}</p>
          <button className="bg-teal-600 text-white px-6 py-2 rounded-md hover:bg-teal-700 transition-colors w-fit">
            Explore Collection
          </button>
        </div>
      </div>
    </div>
  );
};

// Product Grid Component
const ProductGrid = () => {
  const products = [
    {
      id: 1,
      name: "Slim Sparkle Diamond Ring",
      price: 18450,
      oldPrice: 21500,
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400",
    },
    {
      id: 2,
      name: "Elegant Gold Band",
      price: 22300,
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400",
    },
    {
      id: 3,
      name: "Diamond Solitaire Ring",
      price: 45200,
      oldPrice: 52000,
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
    },
    {
      id: 4,
      name: "Rose Gold Delicate Ring",
      price: 16800,
      image:
        "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400",
    },
    {
      id: 5,
      name: "Classic Gold Ring",
      price: 19500,
      image:
        "https://images.unsplash.com/photo-1588444650973-d06c2b96f8bb?w=400",
    },
    {
      id: 6,
      name: "Twisted Band Ring",
      price: 24700,
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
    },
    {
      id: 7,
      name: "Gemstone Accent Ring",
      price: 28900,
      oldPrice: 32000,
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400",
    },
    {
      id: 8,
      name: "Modern Minimalist Ring",
      price: 15600,
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400",
    },
    {
      id: 9,
      name: "Vintage Pearl Ring",
      price: 32400,
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
    },
    {
      id: 10,
      name: "Infinity Diamond Ring",
      price: 27800,
      oldPrice: 31000,
      image:
        "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400",
    },
    {
      id: 11,
      name: "Floral Design Ring",
      price: 21500,
      image:
        "https://images.unsplash.com/photo-1588444650973-d06c2b96f8bb?w=400",
    },
    {
      id: 12,
      name: "Princess Cut Ring",
      price: 38900,
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
    },
    {
      id: 13,
      name: "Halo Diamond Ring",
      price: 42300,
      oldPrice: 48000,
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400",
    },
    {
      id: 14,
      name: "Three Stone Ring",
      price: 35600,
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400",
    },
    {
      id: 15,
      name: "Emerald Cut Ring",
      price: 41200,
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
    },
    {
      id: 16,
      name: "Cushion Cut Ring",
      price: 29800,
      image:
        "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400",
    },
  ];

  const premiumAds = [
    {
      title: "Solitaire Collection",
      subtitle: "Timeless elegance with certified diamonds",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
    },
    {
      title: "Bridal Collection",
      subtitle: "Make your special day unforgettable",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
    },
  ];

  return (
    <div className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* First 4 products */}
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {/* First Premium Ad */}
          <PremiumAd
            title={premiumAds[0].title}
            subtitle={premiumAds[0].subtitle}
            image={premiumAds[0].image}
            position="left"
          />

          {/* Next 6 products */}
          {products.slice(4, 10).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {/* Second Premium Ad */}
          <PremiumAd
            title={premiumAds[1].title}
            subtitle={premiumAds[1].subtitle}
            image={premiumAds[1].image}
            position="right"
          />

          {/* Remaining 6 products */}
          {products.slice(10, 16).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

// Sidebar Component
const Sidebar = () => {
  const [expandedSections, setExpandedSections] = useState({
    productType: true,
    price: true,
    material: true,
    weight: true,
    metalColor: true,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <aside className="w-64 bg-white p-6 rounded-lg shadow-md max-h-[calc(100vh-200px)] overflow-y-auto">
      {/* Product Type */}
      <div className="mb-6 border-b pb-4">
        <button
          onClick={() => toggleSection("productType")}
          className="flex items-center justify-between w-full font-bold text-gray-800 mb-4"
        >
          <span>PRODUCT TYPE</span>
          <span className="text-xl">
            {expandedSections.productType ? "−" : "+"}
          </span>
        </button>
        {expandedSections.productType && (
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Engagement Rings</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Wedding Bands</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Cocktail Rings</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Solitaire</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Eternity Rings</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Promise Rings</span>
            </label>
          </div>
        )}
      </div>

      {/* Price */}
      <div className="mb-6 border-b pb-4">
        <button
          onClick={() => toggleSection("price")}
          className="flex items-center justify-between w-full font-bold text-gray-800 mb-4"
        >
          <span>PRICE</span>
          <span className="text-xl">{expandedSections.price ? "−" : "+"}</span>
        </button>
        {expandedSections.price && (
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Under ₹10,000</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">₹10,000 - ₹20,000</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">₹20,000 - ₹30,000</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">₹30,000 - ₹50,000</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Above ₹50,000</span>
            </label>
          </div>
        )}
      </div>

      {/* Material */}
      <div className="mb-6 border-b pb-4">
        <button
          onClick={() => toggleSection("material")}
          className="flex items-center justify-between w-full font-bold text-gray-800 mb-4"
        >
          <span>MATERIAL</span>
          <span className="text-xl">
            {expandedSections.material ? "−" : "+"}
          </span>
        </button>
        {expandedSections.material && (
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Gold</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Diamond</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Platinum</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Silver</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Gemstone</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Pearl</span>
            </label>
          </div>
        )}
      </div>

      {/* Weight Range */}
      <div className="mb-6 border-b pb-4">
        <button
          onClick={() => toggleSection("weight")}
          className="flex items-center justify-between w-full font-bold text-gray-800 mb-4"
        >
          <span>WEIGHT RANGE</span>
          <span className="text-xl">{expandedSections.weight ? "−" : "+"}</span>
        </button>
        {expandedSections.weight && (
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">0-2 grams</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">2-5 grams</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">5-10 grams</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:text-teal-600">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <span className="text-sm">Above 10 grams</span>
            </label>
          </div>
        )}
      </div>

      {/* Metal Color */}
      <div className="mb-6 pb-4">
        <button
          onClick={() => toggleSection("metalColor")}
          className="flex items-center justify-between w-full font-bold text-gray-800 mb-4"
        >
          <span>METAL COLOR</span>
          <span className="text-xl">
            {expandedSections.metalColor ? "−" : "+"}
          </span>
        </button>
        {expandedSections.metalColor && (
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <div className="w-6 h-6 rounded-full bg-yellow-400 border-2 border-gray-300"></div>
              <span className="text-sm">Yellow Gold</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <div className="w-6 h-6 rounded-full bg-gray-300 border-2 border-gray-300"></div>
              <span className="text-sm">White Gold</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
              <input
                type="checkbox"
                className="rounded text-teal-600 focus:ring-teal-500"
              />
              <div className="w-6 h-6 rounded-full bg-pink-300 border-2 border-gray-300"></div>
              <span className="text-sm">Rose Gold</span>
            </label>
          </div>
        )}
      </div>

      <div className="flex gap-2 pt-4">
        <button className="flex-1 bg-white border border-teal-600 text-teal-600 py-2 rounded-md hover:bg-teal-50 transition-colors text-sm">
          Clear All
        </button>
        <button className="flex-1 bg-teal-600 text-white py-2 rounded-md hover:bg-teal-700 transition-colors text-sm">
          Apply
        </button>
      </div>
    </aside>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-[#1a3d3d] text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Contact Us */}
          <div>
            <h3 className="text-teal-400 font-bold mb-4">CONTACT US</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Phone size={16} className="mt-1" />
                <div>
                  <p>+91 98888 98866</p>
                  <p className="text-red-400">International: +91XXXXXXX</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail size={16} className="mt-1" />
                <p>info@gemlay.com</p>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-1" />
                <p>
                  Gemlay Jewels Private Limited
                  <br />
                  Unit No 15, Ground Floor, Jubilee
                  <br />
                  Junction, Mohali, 160062
                </p>
              </div>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-teal-400 font-bold mb-4">OUR SERVICES</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-teal-400">
                  Gold Rates
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Digital Gold
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Various Payment Method
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Financing Options
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Gemlay Assurance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Franchise Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Our Policies */}
          <div>
            <h3 className="text-teal-400 font-bold mb-4">OUR POLICIES</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-teal-400">
                  15-Day Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Free Shipping
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Lifetime Exchange Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Return And Refund Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Terms & Conditions On Offers
                </a>
              </li>
            </ul>
          </div>

          {/* Jewellery Knowledge */}
          <div>
            <h3 className="text-teal-400 font-bold mb-4">
              JEWELLERY KNOWLEDGE
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-teal-400">
                  Gold Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Diamond Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Jewellery Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Solitaire Diamond Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Gemstone Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Certification Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Jewellery Gifting
                </a>
              </li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h3 className="text-teal-400 font-bold mb-4">ABOUT US</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-teal-400">
                  Our Vision
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Why Gemlay?
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Our Team
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Reviews And Ratings
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400">
                  Press Release
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* App Download */}
        <div className="border-t border-[#2d5555] pt-6 mb-6">
          <p className="mb-4 text-sm">Download Our Application</p>
          <div className="flex gap-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="h-10"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
              alt="App Store"
              className="h-10"
            />
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-[#2d5555] pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© 2024 GEMLAY.COM . ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <span>FOLLOW US</span>
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-blue-600 p-2 rounded-full hover:bg-blue-700"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="#"
                className="bg-gradient-to-br from-purple-600 to-pink-500 p-2 rounded-full hover:from-purple-700 hover:to-pink-600"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="#"
                className="bg-red-600 p-2 rounded-full hover:bg-red-700"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="#"
                className="bg-red-500 p-2 rounded-full hover:bg-red-600"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0 text-xs">
            <a href="#" className="hover:text-teal-400">
              SITE MAP
            </a>
            <a href="#" className="hover:text-teal-400">
              PRIVACY POLICY
            </a>
            <a href="#" className="hover:text-teal-400">
              TERMS AND CONDITIONS
            </a>
            <a href="#" className="hover:text-teal-400">
              FAQs
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CategoryCarousel />
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-6">
          <div className="hidden lg:block">
            <Sidebar />
          </div>
          <div className="flex-1">
            <ProductGrid />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default App;
