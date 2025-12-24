import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import baseMockProducts, { allProducts } from '@/lib/products';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  ShoppingBag, 
  ChevronDown, 
  ArrowLeft, 
  Star, 
  Heart, 
  Search,
  SlidersHorizontal
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

// products are centralized in src/lib/products.js (imported above)

const CategoryPage = () => {
  const { categoryName } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const rawProducts = baseMockProducts[categoryName] || allProducts;
  const pageTitle = categoryName ? categoryName.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : "All Collections";

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...rawProducts].filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortBy === "low-high") result.sort((a, b) => a.price - b.price);
    if (sortBy === "high-low") result.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    // If 'featured', we don't need to sort, it uses the original order

    return result;
  }, [rawProducts, searchQuery, sortBy]);

  // Sort dropdown open state and click-outside handling
  const [sortOpen, setSortOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleDocClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleDocClick);
    return () => document.removeEventListener('mousedown', handleDocClick);
  }, []);

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-zinc-950 pt-24 pb-16">
      <div className="container px-4 mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <Link to="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-6 group">
            <ArrowLeft size={16} className="mr-2 transition-transform group-hover:-translate-x-1"/> Back to Gallery
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
                <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 uppercase italic">
                {pageTitle} <span className="text-primary/40 block md:inline text-3xl md:text-5xl not-italic tracking-normal">/ 2024</span>
                </h1>
                <p className="text-muted-foreground max-w-xl text-lg">
                Carefully curated {pageTitle.toLowerCase()} designed for modern elegance and superior comfort.
                </p>
            </div>
          </div>
        </motion.div>

        {/* Toolbar: Z-INDEX FIXED HERE */}
        <div className="relative z-30 flex flex-col md:flex-row items-center justify-between gap-4 mb-10 p-4 bg-white dark:bg-zinc-900 border rounded-3xl shadow-sm">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <Input 
              placeholder="Search products..." 
              className="pl-12 h-12 bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl focus-visible:ring-1"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div ref={menuRef} className="flex items-center gap-3 w-full md:w-auto relative">
            <span className="text-sm text-muted-foreground mr-2 hidden sm:inline font-medium">{filteredProducts.length} Items found</span>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button onClick={(e) => { e.preventDefault(); setSortOpen(s => !s); }} aria-expanded={sortOpen} aria-haspopup="menu" variant="outline" className="rounded-2xl h-12 flex-1 md:flex-none px-6 border-zinc-200 hover:bg-zinc-50 transition-all">
                  <SlidersHorizontal size={16} className="mr-2" />
                  <span className="capitalize font-semibold text-zinc-700 dark:text-zinc-300">Sort: {sortBy.replace('-', ' ')}</span>
                  <ChevronDown size={16} className="ml-2 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              {sortOpen && (
                <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 z-[100] shadow-2xl border-zinc-100">
                  <DropdownMenuItem className="rounded-xl cursor-pointer py-3 font-medium" onClick={() => { setSortBy("featured"); setSortOpen(false); }}>Featured</DropdownMenuItem>
                  <DropdownMenuItem className="rounded-xl cursor-pointer py-3 font-medium" onClick={() => { setSortBy("low-high"); setSortOpen(false); }}>Price: Low to High</DropdownMenuItem>
                  <DropdownMenuItem className="rounded-xl cursor-pointer py-3 font-medium" onClick={() => { setSortBy("high-low"); setSortOpen(false); }}>Price: High to Low</DropdownMenuItem>
                  <DropdownMenuItem className="rounded-xl cursor-pointer py-3 font-medium" onClick={() => { setSortBy("rating"); setSortOpen(false); }}>Highest Rated</DropdownMenuItem>
                </DropdownMenuContent>
              )}
            </DropdownMenu>
          </div>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode='wait'>
          {filteredProducts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="text-center py-20 border-2 border-dashed rounded-[3rem] bg-white/50"
            >
              <div className="bg-zinc-100 dark:bg-zinc-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag size={32} className="text-muted-foreground" />
              </div>
              <h2 className="text-xl font-bold mb-2">No matching items</h2>
              <p className="text-muted-foreground mb-6">Try adjusting your search or filters.</p>
              <Button onClick={() => setSearchQuery("")} variant="outline" className="rounded-full px-8">Clear Search</Button>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 relative z-10"
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const ProductCard = ({ product }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden m-3 rounded-[2rem]">
          <img  
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            src={product.Image}
          />
          
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            {/* Like button: toggles color and prevents navigation */}
            <Button size="icon" variant="secondary" className="rounded-full bg-white/90 backdrop-blur-md border-none shadow-sm hover:bg-primary hover:text-white transition-all duration-300" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
              <LikeButton productId={product.id} />
            </Button>
          </div>

          <div className="absolute top-4 left-4 flex gap-2">
            {product.tag && (
              <span className="bg-zinc-900/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">{product.tag}</span>
            )}
          </div>

          <div className="absolute bottom-4 inset-x-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
             <Button className="w-full rounded-2xl bg-white text-zinc-900 border-none hover:bg-zinc-100 font-bold h-12 shadow-xl">
                Quick View
             </Button>
          </div>
        </div>

        <div className="p-6 pt-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center text-[11px] bg-yellow-400/10 text-yellow-700 px-2 py-1 rounded-lg font-bold">
              <Star size={12} className="fill-yellow-500 mr-1" />
              {product.rating}
            </div>
            <span className="text-[11px] text-muted-foreground font-medium uppercase tracking-tighter">{product.reviews} reviews</span>
          </div>

          <h3 className="text-lg font-bold tracking-tight group-hover:text-primary transition-colors line-clamp-1 mb-3">{product.name}</h3>

          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-zinc-900 dark:text-zinc-100">${product.price}</span>
            </div>
            <Button size="icon" variant="ghost" className="rounded-full hover:bg-primary hover:text-white">
                <ShoppingBag size={18} />
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// Like button component (keeps local liked state per card)
const LikeButton = ({ productId }) => {
  const [isLiked, setIsLiked] = useState(false);
  return (
    <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIsLiked(s => !s); }} aria-pressed={isLiked} className="w-9 h-9 inline-flex items-center justify-center">
      <Heart size={18} className={isLiked ? "fill-red-500 text-red-500" : "text-zinc-600"} />
    </button>
  );
};

export default CategoryPage;

