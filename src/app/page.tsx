"use client";

import React, { useState, useEffect } from "react";
import { 
  X, 
  Star, 
  ShoppingBag, 
  Loader2, 
  Plus, 
  Minus, 
  Trash2, 
  Check,
  Sparkles,
  ArrowRight,
  Eye,
  Search
} from "lucide-react";

// Types Definition
export type ProductCategory = 
  | "mascara" 
  | "palette" 
  | "powder" 
  | "lipstick" 
  | "nailpolish" 
  | "ckone" 
  | "coconoir"
  | "jadore" 
  | "gucci" 
  | "dolce";

export interface Product {
  id: number;
  title: string;
  description: string;
  originalPrice: string;
  salePrice: string;
  category: ProductCategory;
  rating: number;
  reviews: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
}

// Exact Products List
const products: Product[] = [
  {
    id: 1,
    title: "Essence Mascara Lash Princess",
    description:
      "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
    originalPrice: "$9.99",
    salePrice: "$9.99",
    category: "mascara",
    rating: 4.8,
    reviews: 245,
  },
  {
    id: 2,
    title: "Eyeshadow Palette with Mirror",
    description:
      "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.",
    originalPrice: "$19.99",
    salePrice: "$19.99",
    category: "palette",
    rating: 4.6,
    reviews: 189,
  },
  {
    id: 3,
    title: "Powder Canister",
    description:
      "The Powder Canister is a finely milled setting powder designed to set makeup and control shine. With a lightweight and translucent formula, it provides a smooth and matte finish.",
    originalPrice: "$14.99",
    salePrice: "$14.99",
    category: "powder",
    rating: 4.7,
    reviews: 112,
  },
  {
    id: 4,
    title: "Red Lipstick",
    description:
      "The Red Lipstick is a classic and bold choice for adding a pop of color to your lips. With a creamy and pigmented formula, it provides a vibrant and long-lasting finish.",
    originalPrice: "$12.99",
    salePrice: "$12.99",
    category: "lipstick",
    rating: 4.9,
    reviews: 320,
  },
  {
    id: 5,
    title: "Red Nail Polish",
    description:
      "The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails. With a quick-drying and chip-resistant formula, it provides a professional-looking finish.",
    originalPrice: "$8.99",
    salePrice: "$8.99",
    category: "nailpolish",
    rating: 4.5,
    reviews: 98,
  },
  {
    id: 6,
    title: "Calvin Klein CK One",
    description:
      "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It combines citrus notes with subtle florals for a versatile and iconic fragrance.",
    originalPrice: "$49.99",
    salePrice: "$49.99",
    category: "ckone",
    rating: 4.9,
    reviews: 410,
  },
  {
    id: 7,
    title: "Chanel Coco Noir Eau De",
    description:
      "Coco Noir by Chanel is an elegant and mysterious fragrance, featuring notes of grapefruit, rose, and patchouli. Perfect for sophisticated evening wear.",
    originalPrice: "$129.99",
    salePrice: "$129.99",
    category: "coconoir",
    rating: 5.0,
    reviews: 530,
  },
  {
    id: 8,
    title: "Dior J'adore",
    description:
      "J'adore by Dior is a luxurious and floral fragrance, known for its blend of ylang-ylang, rose, and jasmine. An iconic scent that exudes sophistication.",
    originalPrice: "$89.99",
    salePrice: "$89.99",
    category: "jadore",
    rating: 4.8,
    reviews: 375,
  },
  {
    id: 9,
    title: "Gucci Bloom Eau de",
    description:
      "Gucci Bloom is a rich floral scent designed to capture the spirit of contemporary, diverse, and authentic women. Notes of tuberose and jasmine create a richly floral scent.",
    originalPrice: "$79.99",
    salePrice: "$79.99",
    category: "gucci",
    rating: 4.7,
    reviews: 215,
  },
  {
    id: 10,
    title: "Dolce & Gabbana Light Blue",
    description:
      "Light Blue by Dolce & Gabbana is a stunning, overwhelming, and irresistible fragrance evoking the spirit of the Mediterranean summer.",
    originalPrice: "$74.99",
    salePrice: "$74.99",
    category: "dolce",
    rating: 4.6,
    reviews: 180,
  },
];

// Official Shadcnblocks Isometric 3D Cube Logo Icon
function ShadcnBlocksLogo() {
  return (
    <svg viewBox="0 0 100 100" className="w-6 h-6 shrink-0 transition-transform group-hover:scale-105" fill="currentColor">
      <path d="M50 8 L90 28 L50 48 L10 28 Z" fill="#111827" />
      <path d="M10 28 L50 48 L50 92 L10 72 Z" fill="#374151" />
      <path d="M50 48 L90 28 L90 72 L50 92 Z" fill="#1F2937" />
      <line x1="25" y1="35" x2="25" y2="79" stroke="#ffffff" strokeWidth="2.5" opacity="0.3" />
      <line x1="37" y1="41" x2="37" y2="85" stroke="#ffffff" strokeWidth="2.5" opacity="0.3" />
      <line x1="63" y1="41" x2="63" y2="85" stroke="#ffffff" strokeWidth="2.5" opacity="0.15" />
      <line x1="75" y1="35" x2="75" y2="79" stroke="#ffffff" strokeWidth="2.5" opacity="0.15" />
    </svg>
  );
}

// Vector Graphics Renderer for Product Artworks
function RenderProductGraphic({ category }: { category: Product["category"] }) {
  switch (category) {
    case "mascara":
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full max-h-44">
          <rect x="52" y="38" width="18" height="105" rx="5" fill="#151b26" />
          <path d="M57 58 C62 58 66 52 61 46" stroke="#4ade80" strokeWidth="2.5" fill="none" />
          <path d="M57 75 C62 75 66 69 61 63" stroke="#4ade80" strokeWidth="2.5" fill="none" />
          <path d="M57 92 C62 92 66 86 61 80" stroke="#4ade80" strokeWidth="2.5" fill="none" />
          <text x="61" y="115" fill="#4ade80" fontSize="7" fontWeight="bold" textAnchor="middle">Lash</text>
          <rect x="88" y="22" width="12" height="121" rx="4" fill="#0f172a" />
          <line x1="94" y1="22" x2="94" y2="60" stroke="#334155" strokeWidth="3" />
          <ellipse cx="94" cy="30" rx="5" ry="12" fill="#1e293b" />
        </svg>
      );
    case "palette":
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full max-h-44">
          <path d="M25 45 L135 25 L145 90 L35 110 Z" fill="#2d3748" />
          <path d="M30 48 L130 30 L138 85 L38 103 Z" fill="#e2e8f0" opacity="0.9" />
          <path d="M25 45 L135 25 L130 20 L20 40 Z" fill="#1a202c" />
          <rect x="35" y="105" width="110" height="40" rx="4" fill="#1a202c" />
          <circle cx="50" cy="125" r="9" fill="#9b2c2c" />
          <circle cx="72" cy="125" r="9" fill="#dd6b20" />
          <circle cx="94" cy="125" r="9" fill="#d69e2e" />
          <circle cx="116" cy="125" r="9" fill="#3182ce" />
          <circle cx="138" cy="125" r="9" fill="#805ad5" />
        </svg>
      );
    case "powder":
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full max-h-44">
          <ellipse cx="80" cy="95" rx="46" ry="22" fill="#2d3748" />
          <ellipse cx="80" cy="91" rx="43" ry="19" fill="#4a5568" />
          <ellipse cx="80" cy="87" rx="38" ry="15" fill="#e2e8f0" />
          <ellipse cx="80" cy="52" rx="46" ry="22" fill="#1a202c" />
          <ellipse cx="80" cy="48" rx="40" ry="17" fill="#cbd5e0" opacity="0.85" />
        </svg>
      );
    case "lipstick":
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full max-h-44">
          <rect x="82" y="70" width="28" height="65" rx="5" fill="#1a202c" />
          <rect x="84" y="48" width="24" height="24" fill="#d69e2e" />
          <path d="M86 48 L86 25 Q86 18 98 18 Q106 18 106 28 L106 48 Z" fill="#e53e3e" />
          <rect x="42" y="78" width="28" height="57" rx="5" fill="#2d3748" />
          <rect x="42" y="70" width="28" height="10" rx="2" fill="#1a202c" />
        </svg>
      );
    case "nailpolish":
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full max-h-44">
          <rect x="62" y="65" width="40" height="65" rx="10" fill="#e53e3e" />
          <rect x="70" y="25" width="24" height="42" rx="4" fill="#1a202c" />
          <rect x="62" y="65" width="40" height="20" rx="5" fill="#feb2b2" opacity="0.25" />
        </svg>
      );
    case "ckone":
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full max-h-44">
          <path d="M55 58 C55 45 68 42 68 42 L68 32 L92 32 L92 42 C92 42 105 45 105 58 L105 125 C105 133 97 138 80 138 C63 138 55 133 55 125 Z" fill="#f7fafc" stroke="#cbd5e0" strokeWidth="2.5" />
          <rect x="73" y="20" width="14" height="13" rx="2" fill="#cbd5e0" />
          <text x="80" y="80" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#718096" fontFamily="sans-serif">ck</text>
          <text x="80" y="93" textAnchor="middle" fontSize="8" fill="#a0aec0" letterSpacing="1">one</text>
        </svg>
      );
    case "coconoir":
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full max-h-44">
          <rect x="52" y="48" width="56" height="80" rx="5" fill="#111827" />
          <rect x="68" y="26" width="24" height="22" rx="2" fill="#111827" />
          <rect x="74" y="18" width="12" height="10" rx="1" fill="#d69e2e" />
          <rect x="60" y="68" width="40" height="40" fill="#000" stroke="#d69e2e" strokeWidth="1.5" />
          <text x="80" y="84" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#fff">COCO</text>
          <text x="80" y="92" textAnchor="middle" fontSize="5" fill="#d69e2e">NOIR</text>
          <text x="80" y="100" textAnchor="middle" fontSize="5" fill="#fff">CHANEL</text>
        </svg>
      );
    case "jadore":
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full max-h-44">
          <path d="M80 50 C65 75 58 95 58 115 C58 130 68 138 80 138 C92 138 102 130 102 115 C102 95 95 75 80 50 Z" fill="#fef08a" opacity="0.85" stroke="#facc15" strokeWidth="1.5" />
          <rect x="75" y="24" width="10" height="28" rx="2" fill="#d69e2e" />
          <line x1="75" y1="30" x2="85" y2="30" stroke="#fef08a" strokeWidth="1" />
          <line x1="75" y1="35" x2="85" y2="35" stroke="#fef08a" strokeWidth="1" />
          <line x1="75" y1="40" x2="85" y2="40" stroke="#fef08a" strokeWidth="1" />
          <circle cx="80" cy="20" r="7" fill="#fef08a" stroke="#d69e2e" strokeWidth="1.5" />
        </svg>
      );
    case "gucci":
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full max-h-44">
          <rect x="54" y="45" width="52" height="85" rx="4" fill="#fbcfe8" stroke="#f472b6" strokeWidth="1.5" />
          <rect x="68" y="28" width="24" height="18" rx="2" fill="#fbcfe8" stroke="#f472b6" strokeWidth="1.5" />
          <rect x="62" y="65" width="36" height="45" fill="#fff" stroke="#111827" strokeWidth="1" />
          <text x="80" y="86" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#111827">GUCCI</text>
          <text x="80" y="95" textAnchor="middle" fontSize="5" fill="#6b7280">BLOOM</text>
        </svg>
      );
    case "dolce":
      return (
        <svg viewBox="0 0 160 160" className="w-full h-full max-h-44">
          <rect x="52" y="48" width="56" height="80" rx="8" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" />
          <rect x="66" y="32" width="28" height="16" fill="#fef08a" />
          <circle cx="80" cy="22" r="10" fill="#000" />
          <text x="80" y="85" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#0369a1">DOLCE &amp; GABBANA</text>
          <text x="80" y="95" textAnchor="middle" fontSize="6" fill="#0284c7">light blue</text>
        </svg>
      );
  }
}

// Utility to parse numeric price from string format "$XX.YY"
const parsePrice = (priceStr: string): number => {
  return parseFloat(priceStr.replace(/[^0-9.-]+/g, "")) || 0;
};

export default function ProductsPage() {
  // Modal & Async Loading State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoadingModal, setIsLoadingModal] = useState<boolean>(false);

  // Cart & Drawer State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [modalQuantity, setModalQuantity] = useState<number>(1);
  const [isCheckingOut, setIsCheckingOut] = useState<boolean>(false);

  // UI Toast State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Toast Helper
  const triggerToast = (title: string, message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Open Product Modal with simulated 600ms loading effect
  const handleOpenProductModal = (product: Product) => {
    setSelectedProduct(product);
    setModalQuantity(1);
    setIsLoadingModal(true);

    // Simulated network/dataset loading delay
    const timer = setTimeout(() => {
      setIsLoadingModal(false);
    }, 600);

    return () => clearTimeout(timer);
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, quantityToAdd: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
      }
      return [...prev, { product, quantity: quantityToAdd }];
    });

    triggerToast(
      "Added to Cart",
      `${quantityToAdd}x ${product.title} added to your bag.`
    );
  };

  const handleUpdateQuantity = (productId: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (productId: number) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setIsCheckingOut(true);
    setTimeout(() => {
      setCartItems([]);
      setIsCheckingOut(false);
      setIsCartOpen(false);
      triggerToast("Order Placed!", "Thank you for your purchase.");
    }, 1500);
  };

  // Live Cart Computations
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + parsePrice(item.product.salePrice) * item.quantity,
    0
  );

  // Search filter
  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans relative selection:bg-black selection:text-white">
      {/* Toast Notification Container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-xs w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto bg-gray-900 text-white p-4 rounded-xl shadow-xl flex items-start space-x-3 border border-gray-800 animate-in fade-in slide-in-from-bottom-2 duration-300"
          >
            <div className="bg-emerald-500/20 text-emerald-400 p-1 rounded-full mt-0.5 shrink-0">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold">{toast.title}</h4>
              <p className="text-xs text-gray-300 mt-0.5">{toast.message}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navbar with Fixed Logo and Bag Counter */}
      <header className="border-b border-gray-100 bg-white sticky top-0 z-40 backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2.5 cursor-pointer group">
              <ShadcnBlocksLogo />
              <span className="font-bold text-base tracking-tight text-gray-900">
                Shadcnblocks.com
              </span>
            </div>

            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-600">
              <a href="#" className="hover:text-black transition-colors">
                Home
              </a>
              <a href="#" className="text-black font-semibold">
                Products
              </a>
              <a href="#" className="hover:text-black transition-colors">
                Dashboard
              </a>
              <a href="#" className="hover:text-black transition-colors">
                About
              </a>
            </nav>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-gray-800 transition-colors flex items-center space-x-2 shadow-sm active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart</span>
              {totalCartCount > 0 && (
                <span className="ml-1 px-2 py-0.5 text-xs font-extrabold text-black bg-white rounded-full">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Search Header Bar */}
      <div className="bg-gray-50 border-b border-gray-100 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Beauty & Fragrance Catalog</h1>
            <p className="text-xs text-gray-500 mt-0.5">Click on any product to open the detailed view modal with loading states.</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Main Product Grid */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => handleOpenProductModal(product)}
              className="group bg-white rounded-2xl border border-gray-200/80 p-5 flex flex-col justify-between cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="relative w-full h-52 mb-6 flex items-center justify-center bg-gray-50/50 rounded-xl overflow-hidden group-hover:bg-gray-50 transition-colors">
                  <div className="w-full h-full flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-300">
                    <RenderProductGraphic category={product.category} />
                  </div>
                  
                  {/* Quick View Hover Overlay */}
                  <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-3.5 py-1.5 bg-white text-gray-900 text-xs font-bold rounded-lg shadow-md flex items-center space-x-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-1 text-amber-500 text-xs font-semibold mb-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                  <span>{product.rating}</span>
                  <span className="text-gray-400 font-normal">
                    ({product.reviews})
                  </span>
                </div>

                <h3 className="font-bold text-base text-gray-900 mb-2 leading-tight group-hover:text-gray-600 transition-colors">
                  {product.title}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed mb-4 line-clamp-2">
                  {product.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-400 line-through">
                    {product.originalPrice}
                  </span>
                  <span className="text-sm font-bold text-gray-900">
                    {product.salePrice}
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(product, 1);
                  }}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-black hover:text-white text-gray-700 transition-colors"
                  title="Add to cart"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* POPUP MODAL WITH EXPLICIT ASYNC LOADING STATE */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 relative shadow-2xl overflow-hidden border border-gray-100 min-h-[460px] flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {isLoadingModal ? (
              /* Simulated Async Skeleton / Loading Screen State */
              <div className="flex-1 flex flex-col justify-center items-center py-12 space-y-5">
                <div className="w-full h-56 bg-gray-100 rounded-2xl animate-pulse flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />
                </div>
                <div className="w-full space-y-2">
                  <div className="w-3/4 h-6 bg-gray-200 rounded-md animate-pulse" />
                  <div className="w-1/3 h-4 bg-gray-100 rounded-md animate-pulse" />
                  <div className="w-full h-12 bg-gray-100 rounded-md animate-pulse mt-2" />
                </div>
                <div className="w-full h-10 bg-gray-200 rounded-xl animate-pulse" />
              </div>
            ) : (
              /* Loaded Modal Content */
              <div>
                <div className="flex justify-center items-center h-64 mb-6 bg-gray-50 rounded-2xl p-6">
                  <div className="w-full h-full max-h-56">
                    <RenderProductGraphic category={selectedProduct.category} />
                  </div>
                </div>

                <div className="flex items-center space-x-1 text-amber-500 mb-2 text-xs font-semibold">
                  <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                  <span>{selectedProduct.rating}</span>
                  <span className="text-gray-400 font-normal">
                    ({selectedProduct.reviews} reviews)
                  </span>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  {selectedProduct.title}
                </h2>
                <p className="text-xs text-gray-500 mb-6 leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Modal Actions */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-400 line-through">
                      {selectedProduct.originalPrice}
                    </span>
                    <span className="text-xl font-bold text-gray-900">
                      {selectedProduct.salePrice}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3">
                    {/* Quantity Selector inside Modal */}
                    <div className="flex items-center border border-gray-200 rounded-xl p-1 bg-gray-50">
                      <button
                        onClick={() => setModalQuantity((q) => Math.max(1, q - 1))}
                        className="p-1 rounded-lg hover:bg-white text-gray-600 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-gray-900">
                        {modalQuantity}
                      </span>
                      <button
                        onClick={() => setModalQuantity((q) => q + 1)}
                        className="p-1 rounded-lg hover:bg-white text-gray-600 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        handleAddToCart(selectedProduct, modalQuantity);
                        setSelectedProduct(null);
                      }}
                      className="bg-black text-white px-5 py-2.5 text-xs font-semibold rounded-xl hover:bg-gray-800 transition-colors shadow-sm flex items-center space-x-2 active:scale-95"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SLIDE-OUT CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-gray-100">
              
              {/* Drawer Header */}
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-gray-900" />
                  <h2 className="text-lg font-bold text-gray-900">Your Shopping Bag</h2>
                  <span className="text-xs text-gray-400 font-normal">
                    ({totalCartCount} items)
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-3">
                    <div className="p-4 bg-gray-50 rounded-full">
                      <ShoppingBag className="w-8 h-8 text-gray-300" />
                    </div>
                    <p className="text-sm font-semibold text-gray-600">Your bag is currently empty</p>
                    <p className="text-xs text-gray-400 max-w-xs">
                      Explore our products and select items to add to your order.
                    </p>
                  </div>
                ) : (
                  cartItems.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center space-x-4 p-3 bg-gray-50 rounded-2xl border border-gray-100"
                    >
                      <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center shrink-0 p-1">
                        <RenderProductGraphic category={product.category} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-gray-900 truncate">
                          {product.title}
                        </h4>
                        <p className="text-xs text-gray-500 mt-0.5 font-semibold">
                          {product.salePrice}
                        </p>

                        <div className="flex items-center space-x-2 mt-2">
                          <div className="flex items-center border border-gray-200 rounded-lg bg-white">
                            <button
                              onClick={() => handleUpdateQuantity(product.id, -1)}
                              className="p-1 hover:bg-gray-100 text-gray-600 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold text-gray-800">
                              {quantity}
                            </span>
                            <button
                              onClick={() => handleUpdateQuantity(product.id, 1)}
                              className="p-1 hover:bg-gray-100 text-gray-600 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => handleRemoveFromCart(product.id)}
                            className="p-1 text-red-400 hover:text-red-600 transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold text-gray-900">
                          ${(parsePrice(product.salePrice) * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              {/* Drawer Footer */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-gray-100 bg-white space-y-4">
                  <div className="flex justify-between text-sm font-extrabold text-gray-900">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    className="w-full py-3 bg-black text-white rounded-xl text-xs font-bold hover:bg-gray-800 transition-all flex items-center justify-center space-x-2 shadow-md active:scale-98 disabled:opacity-75"
                  >
                    {isCheckingOut ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Processing Order...</span>
                      </>
                    ) : (
                      <>
                        <span>Checkout</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
