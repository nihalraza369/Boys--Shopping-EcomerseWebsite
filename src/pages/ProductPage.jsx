import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  ShoppingCart, 
  Star, 
  CheckCircle, 
  Truck, 
  ArrowLeft, 
  Minus, 
  Plus, 
  Heart, 
  Share2,
  ShieldCheck
} from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { toast } from '@/components/ui/use-toast';
import { addItem as addCartItem } from '@/lib/cart';
import { getProductById, allProducts } from '@/lib/products';


const ProductPage = () => {
  const { productId } = useParams();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  const product = getProductById(productId) || allProducts[0] || { id: productId, name: 'Product', price: 0, description: '', Image: '', sizes: [], colors: [], category: '' };

  // If product id is missing render a simple message (prevents blank page from thrown errors)
  if (!product || !product.id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Product not found</h2>
          <p className="text-muted-foreground">The product you're looking for doesn't exist.</p>
          <div className="mt-4">
            <Link to="/" className="text-primary underline">Back to home</Link>
          </div>
        </div>
      </div>
    );
  }

  // Scroll to top on load
  useEffect(() => { window.scrollTo(0, 0); }, [productId]);

  // set default size/color if not selected
  useEffect(() => {
    if (!selectedSize && product.sizes && product.sizes.length > 0) setSelectedSize(product.sizes[0]);
    if (!selectedColor && product.colors && product.colors.length > 0) setSelectedColor(product.colors[0]);
  }, [product, selectedSize, selectedColor]);

  const updateQuantity = (type) => {
    if (type === 'plus') setQuantity(q => q + 1);
    else if (type === 'minus' && quantity > 1) setQuantity(q => q - 1);
  };

  const navigate = useNavigate();

  const addToCart = ({ redirectToCheckout = false } = {}) => {
    const item = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.Image || product.imgKey || '',
      quantity,
      size: selectedSize || (product.sizes && product.sizes[0]) || '',
      color: selectedColor || (product.colors && product.colors[0]) || '',
    };

    addCartItem(item);
    toast({ title: 'Added to cart', description: `${item.name} x${item.quantity} added` });

    if (redirectToCheckout) {
      navigate('/checkout');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 pt-24 pb-20">
      <div className="container mx-auto px-4">
        
        {/* Navigation */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
              <Link to={`/category/${product.category || ''}`} className="capitalize hover:text-primary transition-colors">
            {product.category ? product.category.replace('-', ' ') : 'Category'}
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium truncate">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">
          
          {/* Left: Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-zinc-100 dark:bg-zinc-900 group">
              <img
                src={product.Image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className="absolute top-6 right-6 p-3 rounded-full bg-white/80 backdrop-blur-md shadow-lg transition-transform active:scale-90"
              >
                <Heart size={20} className={isLiked ? "fill-red-500 text-red-500" : "text-zinc-600"} />
              </button>
              <Badge className="absolute top-6 left-6 bg-black text-white px-4 py-1.5 rounded-full text-xs tracking-widest uppercase">
                Premium Collection
              </Badge>
            </div>
            
            {/* Image Thumbnails (Optional/Placeholder) */}
            <div className="grid grid-cols-4 gap-4">
               {[1,2,3,4].map((i) => (
                 <div key={i} className={`aspect-square rounded-2xl overflow-hidden border-2 cursor-pointer transition-all ${i === 1 ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                    <img src={product.Image} alt="thumbnail" className="w-full h-full object-cover" />
                 </div>
               ))}
            </div>
          </motion.div>

          {/* Right: Product Details */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 text-zinc-900 dark:text-zinc-50">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center px-3 py-1 bg-yellow-400/10 text-yellow-600 rounded-full text-sm font-bold">
                  <Star size={16} className="fill-yellow-500 mr-1" />
                  {product.rating}
                </div>
                <span className="text-muted-foreground text-sm font-medium border-l pl-4">
                  {product.reviews} Verified Reviews
                </span>
              </div>
            </div>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-4xl font-black text-primary">${product.price}</span>
              <span className="text-xl text-muted-foreground line-through opacity-50">$89.00</span>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold uppercase tracking-widest text-xs">Select Size</span>
                <button className="text-xs underline text-muted-foreground">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {(product.sizes || []).map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 min-w-[3rem] px-4 rounded-xl border-2 font-bold transition-all ${
                      selectedSize === size 
                      ? 'border-primary bg-primary text-white shadow-lg shadow-primary/20' 
                      : 'border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="mb-8">
              <span className="font-bold uppercase tracking-widest text-xs block mb-4">Color: {selectedColor}</span>
              <div className="flex gap-4">
                {(product.colors || []).map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-4 transition-all ${
                      selectedColor === color ? 'border-primary scale-110 shadow-lg' : 'border-zinc-100 dark:border-zinc-800'
                    }`}
                    style={{ backgroundColor: color.toLowerCase().replace(' ', '') }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 rounded-2xl p-1 bg-zinc-50 dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800">
                  <Button variant="ghost" size="icon" className="rounded-xl" onClick={() => updateQuantity('minus')}>
                    <Minus size={16} />
                  </Button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <Button variant="ghost" size="icon" className="rounded-xl" onClick={() => updateQuantity('plus')}>
                    <Plus size={16} />
                  </Button>
                </div>
                <Button onClick={() => addToCart({ redirectToCheckout: false })} size="lg" className="flex-1 rounded-2xl h-14 text-md font-bold bg-white text-primary border border-zinc-200 shadow-md hover:shadow-lg transition-transform active:scale-95 dark:bg-white/5 dark:text-white" aria-label="Add to Bag">
                  <ShoppingCart size={20} className="mr-2" /> Add to Bag
                </Button>
              </div>
              
              <Button onClick={() => addToCart({ redirectToCheckout: true })} size="lg" className="w-full rounded-2xl h-14 border-2 bg-white text-primary font-bold shadow-sm hover:shadow-md dark:bg-white/5 dark:text-white" aria-label="Buy It Now">
                Buy It Now
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 pt-8 border-t">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-green-50/50 dark:bg-green-500/5">
                <CheckCircle className="text-green-600 mt-1" size={20} />
                <div>
                  <p className="font-bold text-sm">Secure Checkout</p>
                  <p className="text-xs text-muted-foreground">Your data is always protected</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-500/5">
                <Truck className="text-blue-600 mt-1" size={20} />
                <div>
                  <p className="font-bold text-sm">Express Delivery</p>
                  <p className="text-xs text-muted-foreground">Estimated: 2-4 business days</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products Section */}
        <div className="mt-32 pt-16 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-black tracking-tight mb-2">You Might Also Like</h2>
              <p className="text-muted-foreground text-lg">Specially selected based on your style</p>
            </div>
            <Link to="/category/all">
              <Button variant="link" className="font-bold text-primary p-0">View All Collections <ArrowLeft className="rotate-180 ml-2" size={16}/></Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {allProducts.filter(p => p.id !== product.id).slice(0, 4).map((item) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                 <Link to={`/product/${item.id}`} className="block">
                  <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-4 bg-zinc-100">
                    <img 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      src={item.Image} 
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-bold text-zinc-900 dark:text-zinc-100 mb-1 group-hover:text-primary transition-colors">{item.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-lg">${item.price}</span>
                    <div className="flex items-center text-[10px] font-bold uppercase text-muted-foreground bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
                      <Star size={10} className="fill-yellow-500 text-yellow-500 mr-1" />
                      {item.rating}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;