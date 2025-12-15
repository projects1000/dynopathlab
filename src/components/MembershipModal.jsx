
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Check, Shield, Lock } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const MembershipModal = ({ isOpen, onClose, initialTier = 'Premium' }) => {
  const [step, setStep] = useState(1);
  const [selectedTier, setSelectedTier] = useState(initialTier);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSelectedTier(initialTier);
    }
  }, [isOpen, initialTier]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onClose();
      toast({
        title: "Welcome to Diagnopath Labs! 🎉",
        description: `Your ${selectedTier} membership has been activated successfully. Check your email for details.`,
      });
    }, 2000);
  };

  const tiers = {
    Premium: { price: '4,999', color: 'amber' },
    Platinum: { price: '9,999', color: 'blue' }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-900 border-blue-500/20 text-white sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-amber-300 bg-clip-text text-transparent">
            {step === 1 ? 'Select Membership' : 'Secure Checkout'}
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            {step === 1 ? 'Choose the plan that suits your health needs.' : 'Complete your secure payment to activate.'}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          {step === 1 ? (
            <div className="space-y-4">
              {Object.entries(tiers).map(([tierName, details]) => (
                <div
                  key={tierName}
                  onClick={() => setSelectedTier(tierName)}
                  className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                    selectedTier === tierName
                      ? `border-${details.color}-500 bg-${details.color}-500/10`
                      : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-lg text-white">{tierName}</h3>
                      <p className="text-slate-400 text-sm">Annual Subscription</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-white">₹{details.price}</span>
                      <span className="text-slate-500 text-sm">/yr</span>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="pt-4">
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => setStep(2)}
                >
                  Continue to Payment
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-slate-800/50 p-4 rounded-lg mb-4 border border-blue-500/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-300">Selected Plan</span>
                  <button type="button" onClick={() => setStep(1)} className="text-blue-400 text-sm hover:underline">Change</button>
                </div>
                <div className="flex justify-between items-center font-bold text-white">
                  <span>{selectedTier} Membership</span>
                  <span>₹{tiers[selectedTier].price}/yr</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cardName" className="text-slate-300">Name on Card</Label>
                <Input id="cardName" required placeholder="John Doe" className="bg-slate-800 border-slate-700 text-white focus:border-blue-500" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cardNumber" className="text-slate-300">Card Number</Label>
                <div className="relative">
                  <Input id="cardNumber" required placeholder="0000 0000 0000 0000" className="bg-slate-800 border-slate-700 text-white pl-10 focus:border-blue-500" />
                  <CreditCard className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry" className="text-slate-300">Expiry</Label>
                  <Input id="expiry" required placeholder="MM/YY" className="bg-slate-800 border-slate-700 text-white focus:border-blue-500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv" className="text-slate-300">CVV</Label>
                  <Input id="cvv" required type="password" placeholder="123" className="bg-slate-800 border-slate-700 text-white focus:border-blue-500" />
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400 mt-4 justify-center">
                <Lock className="w-3 h-3" />
                <span>Payments are secure and encrypted</span>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white mt-4"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Processing...
                  </span>
                ) : (
                  `Pay ₹${tiers[selectedTier].price}`
                )}
              </Button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MembershipModal;
