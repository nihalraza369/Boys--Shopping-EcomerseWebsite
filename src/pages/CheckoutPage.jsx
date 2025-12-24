import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  Lock, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  Info,
  ChevronRight,
  BadgeCheck
} from 'lucide-react';
import { Input } from "@/components/ui/input";
import { getCart, clearCart } from '@/lib/cart';
import { toast } from '@/components/ui/use-toast';

const CheckoutPage = () => {
  const [items, setItems] = useState([]);
  const [cardDetails, setCardDetails] = useState({ number: '', name: '', expiry: '', cvc: '' });
  const navigate = useNavigate();

  useEffect(() => {
    setItems(getCart());
    const handler = (e) => setItems(getCart());
    window.addEventListener('cartUpdated', handler);
    return () => window.removeEventListener('cartUpdated', handler);
  }, []);

  const subtotal = items.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    toast({ title: 'Payment Successful', description: 'Your order has been placed securely.' });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 pt-28 pb-20 overflow-x-hidden relative">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link to="/cart" className="inline-flex items-center text-sm font-bold text-zinc-500 hover:text-primary mb-6 transition-colors group">
            <ArrowLeft size={16} className="mr-2 transition-transform group-hover:-translate-x-1"/> Back to Cart
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-2">
                PAYMENT<span className="text-primary">.</span>
              </h1>
              <p className="text-zinc-500 text-lg flex items-center gap-2">
                <ShieldCheck size={18} className="text-green-500" /> Secure SSL Encrypted Checkout
              </p>
            </div>
            {/* Payment Network Logos */}
            <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-8" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-8" />
            </div>
          </div>
        </motion.div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-10">
            
            {/* STEP 1: Shipping */}
            <motion.section 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-zinc-900/40 backdrop-blur-xl border border-zinc-800 p-8 md:p-10 rounded-[3rem] shadow-2xl shadow-black/50"
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center font-black shadow-lg shadow-primary/20">1</div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">Delivery Address</h2>
                  <p className="text-zinc-500 text-sm">Where should we send your luxury items?</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 ml-1">Full Name</label>
                  <Input placeholder="Nihal Raza" className="rounded-2xl h-14 bg-zinc-950/50 border-zinc-800 focus:border-primary transition-all px-6" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 ml-1">Phone Number</label>
                  <Input placeholder="+92 300 1234567" className="rounded-2xl h-14 bg-zinc-950/50 border-zinc-800 focus:border-primary transition-all px-6" required />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 ml-1">Shipping Address</label>
                  <Input placeholder="Suite 404, Luxury Towers, Phase 6" className="rounded-2xl h-14 bg-zinc-950/50 border-zinc-800 focus:border-primary transition-all px-6" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 ml-1">City</label>
                  <Input placeholder="Karachi" className="rounded-2xl h-14 bg-zinc-950/50 border-zinc-800 focus:border-primary transition-all px-6" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 ml-1">Postal Code</label>
                  <Input placeholder="75500" className="rounded-2xl h-14 bg-zinc-950/50 border-zinc-800 focus:border-primary transition-all px-6" required />
                </div>
              </div>
            </motion.section>

            {/* STEP 2: Payment */}
            <motion.section 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-zinc-900/40 backdrop-blur-xl border border-zinc-800 p-8 md:p-10 rounded-[3rem] shadow-2xl shadow-black/50 overflow-hidden relative"
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-black shadow-lg shadow-indigo-500/20">2</div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">Payment Method</h2>
                  <p className="text-zinc-500 text-sm">All transactions are secure and encrypted.</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10 items-center">
                {/* Virtual Card Preview */}
                <div className="relative aspect-[1.58/1] w-full bg-gradient-to-br from-zinc-800 to-black rounded-3xl p-8 shadow-2xl border border-white/10 flex flex-col justify-between overflow-hidden group">
                   <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                      <CreditCard size={120} />
                   </div>
                   <div className="flex justify-between items-start">
                      <div className="w-12 h-10 bg-yellow-500/20 rounded-lg border border-yellow-500/50" /> {/* Chip */}
                      <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-6 invert" />
                   </div>
                   <div className="space-y-4 relative z-10">
                      <p className="text-xl md:text-2xl tracking-[0.2em] font-mono">
                        {cardDetails.number ? cardDetails.number : <span className="text-zinc-500">Card number</span>}
                      </p>
                      <div className="flex justify-between items-end">
                         <div>
                            <p className="text-[8px] uppercase tracking-widest text-zinc-500">Card Holder</p>
                            <p className="text-sm font-bold uppercase tracking-widest">{cardDetails.name || "YOUR NAME"}</p>
                         </div>
                         <div>
                            <p className="text-[8px] uppercase tracking-widest text-zinc-500">Expires</p>
                            <p className="text-sm font-bold tracking-widest">{cardDetails.expiry || "MM/YY"}</p>
                         </div>
                      </div>
                   </div>
                </div>

                {/* Card Inputs */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Cardholder Name</label>
                    <Input 
                      onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                      placeholder="NAME ON CARD" 
                      className="rounded-xl h-12 bg-zinc-950 border-zinc-800" required 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Card Number</label>
                    <div className="relative">
                      <Input 
                        onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                        placeholder="0000 0000 0000 0000" 
                        className="rounded-xl h-12 bg-zinc-950 border-zinc-800 pl-12" required 
                      />
                      <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Expiry</label>
                      <Input 
                        onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                        placeholder="MM / YY" 
                        className="rounded-xl h-12 bg-zinc-950 border-zinc-800" required 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">CVC</label>
                      <Input placeholder="•••" className="rounded-xl h-12 bg-zinc-950 border-zinc-800" required />
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>

          {/* Right Side: Order Summary */}
          <aside className="lg:col-span-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="sticky top-28 bg-zinc-900 border border-zinc-800 p-8 md:p-10 rounded-[3rem] shadow-2xl overflow-hidden"
            >
              {/* Animated background pulse for summary */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />

              <h2 className="text-2xl font-black mb-8 tracking-tight flex items-center gap-3">
                SUMMARY <BadgeCheck className="text-primary" size={24} />
              </h2>
              
              <div className="space-y-6 mb-10 max-h-[280px] overflow-y-auto pr-4 custom-scrollbar">
                {items.length === 0 ? (
                  <p className="text-zinc-500 italic">No items selected.</p>
                ) : (
                  items.map(item => (
                    <div key={item.id} className="flex gap-4 items-center group">
                      <div className="w-16 h-20 rounded-2xl overflow-hidden bg-zinc-800 flex-shrink-0 border border-zinc-700">
                        <img src={item.image || item.Image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-sm text-zinc-100 line-clamp-1 group-hover:text-primary transition-colors">{item.name}</h4>
                        <div className="flex justify-between items-center mt-1">
                           <span className="text-xs text-zinc-500">Qty: {item.quantity}</span>
                           <span className="text-sm font-black text-zinc-200">${item.price}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-4 border-t border-zinc-800 pt-8 mb-10">
                <div className="flex justify-between text-zinc-500 text-sm">
                  <span className="font-medium tracking-widest uppercase text-[10px]">Subtotal</span>
                  <span className="font-bold text-zinc-200">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-500 text-sm">
                  <span className="font-medium tracking-widest uppercase text-[10px]">Shipping Fee</span>
                  <span className="font-bold text-zinc-200">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-2xl font-black pt-6 border-t border-zinc-800">
                  <span className="tracking-tighter">TOTAL</span>
                  <span className="text-primary tracking-tighter">${total.toFixed(2)}</span>
                </div>
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full h-16 rounded-[1.5rem] bg-gradient-to-r from-primary via-indigo-600 to-primary bg-[length:200%_auto] hover:bg-right transition-all duration-500 text-white font-black text-lg shadow-2xl shadow-primary/30"
              >
                CONFIRM & PAY <ChevronRight size={20} className="ml-2" />
              </Button>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex flex-col items-center gap-2 text-center p-3 rounded-2xl bg-zinc-950/50 border border-zinc-800">
                  <ShieldCheck size={20} className="text-primary" />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-400">100% Secure</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center p-3 rounded-2xl bg-zinc-950/50 border border-zinc-800">
                  <Truck size={20} className="text-primary" />
                  <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-400">Fast Express</span>
                </div>
              </div>
            </motion.div>

            <p className="mt-6 text-center text-[10px] text-zinc-600 px-10 uppercase tracking-[0.2em] leading-relaxed">
              By clicking "Confirm & Pay", you agree to our premium terms of service and luxury return policy.
            </p>
          </aside>

        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;