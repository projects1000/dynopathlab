
import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Star, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MembershipTiers = ({ onSelectTier }) => {

  const tiers = [
    {
      name: 'Premium',
      icon: Star,
      price: '4,999',
      period: 'year',
      gradient: 'from-amber-500 to-amber-600',
      bgGradient: 'from-amber-900/20 to-amber-800/20',
      borderColor: 'border-amber-500/30',
      features: [
        'Priority customer support',
        'Exclusive event access',
        'Monthly member gifts',
        '10% discount on services',
        'Mobile app access',
        'Member-only newsletter'
      ]
    },
    {
      name: 'Platinum',
      icon: Crown,
      price: '9,999',
      period: 'year',
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-900/20 to-blue-800/20',
      borderColor: 'border-blue-500/30',
      popular: true,
      features: [
        'All Premium benefits',
        '24/7 concierge service',
        'VIP lounge access',
        '20% discount on services',
        'Personal account manager',
        'Complimentary guest passes',
        'Early access to new features',
        'Annual luxury gift package'
      ]
    }
  ];

  return (
    <section className="py-20 px-4 bg-slate-900/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-amber-300 bg-clip-text text-transparent">
            Choose Your Tier
          </h2>
          <p className="text-slate-300 text-lg">Select the membership that fits your lifestyle</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, index) => {
            const IconComponent = tier.icon;
            return (
              <motion.div
                key={tier.name}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <div className={`bg-gradient-to-r ${tier.gradient} text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg`}>
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className={`relative bg-gradient-to-br ${tier.bgGradient} backdrop-blur-sm rounded-2xl border ${tier.borderColor} p-8 hover:border-opacity-60 transition-all duration-300 h-full flex flex-col ${tier.popular ? 'shadow-2xl scale-105' : ''}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-14 h-14 bg-gradient-to-br ${tier.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
                      <div className="text-slate-400 text-sm">Membership</div>
                    </div>
                  </div>

                  <div className="mb-8">
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-bold text-white">₹{tier.price}</span>
                      <span className="text-slate-400">/{tier.period}</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8 flex-grow">
                    {tier.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className={`mt-0.5 w-5 h-5 bg-gradient-to-br ${tier.gradient} rounded-full flex items-center justify-center flex-shrink-0`}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-slate-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    className={`w-full bg-gradient-to-r ${tier.gradient} hover:opacity-90 text-white transition-all duration-300 transform hover:scale-105`}
                    size="lg"
                    onClick={() => onSelectTier(tier.name)}
                  >
                    Select {tier.name}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MembershipTiers;
