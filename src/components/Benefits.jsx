
import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Users, Sparkles, Shield, Calendar, Trophy } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Gift,
      title: 'Exclusive Rewards',
      description: 'Enjoy premium gifts, special offers, and luxury perks throughout the year',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Users,
      title: 'VIP Community',
      description: 'Connect with like-minded elite members at exclusive networking events',
      gradient: 'from-amber-500 to-amber-600'
    },
    {
      icon: Sparkles,
      title: 'Priority Access',
      description: 'Get first access to new services, events, and premium features',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Shield,
      title: 'Premium Support',
      description: '24/7 dedicated concierge service for all your needs and requests',
      gradient: 'from-amber-500 to-amber-600'
    },
    {
      icon: Calendar,
      title: 'Special Events',
      description: 'Invitations to exclusive member-only events and experiences',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Trophy,
      title: 'Prestige Status',
      description: 'Recognized status symbol with premium benefits at partner locations',
      gradient: 'from-amber-500 to-amber-600'
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-amber-300 bg-clip-text text-transparent">
            Member Benefits
          </h2>
          <p className="text-slate-300 text-lg">Discover what makes our membership extraordinary</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <motion.div
                key={index}
                className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:border-blue-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${benefit.gradient} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-slate-400">{benefit.description}</p>
                
                {/* Decorative gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
