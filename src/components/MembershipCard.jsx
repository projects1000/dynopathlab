
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, QrCode, User, Calendar, Star, Microscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const MembershipCard = () => {
  const [selectedTier, setSelectedTier] = useState('platinum');
  const { toast } = useToast();

  const cardData = {
    platinum: {
      gradient: 'from-slate-900 via-blue-950 to-slate-900',
      accentGradient: 'from-blue-400 to-blue-600',
      memberName: 'John Anderson',
      memberId: 'DPL-PLT-8756',
      joinDate: 'January 2024',
      tier: 'PLATINUM HEALTH',
      icon: Crown,
      iconColor: 'text-blue-400'
    },
    premium: {
      gradient: 'from-slate-950 via-amber-950/50 to-slate-950',
      accentGradient: 'from-amber-400 to-amber-600',
      memberName: 'Sarah Williams',
      memberId: 'DPL-PRM-3421',
      joinDate: 'March 2024',
      tier: 'PREMIUM HEALTH',
      icon: Star,
      iconColor: 'text-amber-300'
    }
  };

  const currentCard = cardData[selectedTier];
  const IconComponent = currentCard.icon;

  const handleDownload = () => {
    toast({
      title: "Download Health Card",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-amber-300 bg-clip-text text-transparent">
            Your Digital Health ID
          </h2>
          <p className="text-slate-300 text-lg">Instant access to your medical history and benefits</p>
        </motion.div>

        <div className="flex justify-center gap-4 mb-12">
          <Button
            variant={selectedTier === 'platinum' ? 'default' : 'outline'}
            className={selectedTier === 'platinum' 
              ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' 
              : 'border-blue-500/50 text-blue-300 hover:bg-blue-500/10'
            }
            onClick={() => setSelectedTier('platinum')}
          >
            <Crown className="w-4 h-4 mr-2" />
            Platinum
          </Button>
          <Button
            variant={selectedTier === 'premium' ? 'default' : 'outline'}
            className={selectedTier === 'premium' 
              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white' 
              : 'border-amber-500/50 text-amber-300 hover:bg-amber-500/10'
            }
            onClick={() => setSelectedTier('premium')}
          >
            <Star className="w-4 h-4 mr-2" />
            Premium
          </Button>
        </div>

        <motion.div
          className="max-w-2xl mx-auto"
          key={selectedTier}
          initial={{ opacity: 0, rotateY: -90 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            {/* Card */}
            <div className={`relative bg-gradient-to-br ${currentCard.gradient} rounded-3xl shadow-2xl overflow-hidden border border-white/10 group`}>
              
              {/* Card Background Image/Texture */}
              <div className="absolute inset-0 opacity-20 mix-blend-overlay">
                 <img className="w-full h-full object-cover" alt="Microscopic cells pattern texture" src="https://images.unsplash.com/photo-1643422137313-621c0fee3015" />
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
              
              {/* Card Content */}
              <div className="relative p-8 md:p-10">
                {/* Header */}
                <div className="flex justify-between items-start mb-12">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${currentCard.accentGradient} rounded-xl flex items-center justify-center shadow-lg`}>
                      <Microscope className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <div className="text-white/60 text-xs font-medium uppercase tracking-wider">Diagnopath Labs</div>
                      <div className={`text-lg font-bold bg-gradient-to-r ${currentCard.accentGradient} bg-clip-text text-transparent`}>
                        {currentCard.tier}
                      </div>
                    </div>
                  </div>
                  <IconComponent className={`w-8 h-8 ${currentCard.iconColor} opacity-50`} />
                </div>

                {/* Member Info */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4 text-white/60" />
                    <span className="text-xs text-white/60 uppercase tracking-wider">Patient Name</span>
                  </div>
                  <div className="text-2xl font-bold text-white mb-4">{currentCard.memberName}</div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-white/60 uppercase tracking-wider mb-1">Patient ID</div>
                      <div className="text-sm font-mono text-white/90">{currentCard.memberId}</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        <Calendar className="w-3 h-3 text-white/60" />
                        <span className="text-xs text-white/60 uppercase tracking-wider">Valid Since</span>
                      </div>
                      <div className="text-sm text-white/90">{currentCard.joinDate}</div>
                    </div>
                  </div>
                </div>

                {/* QR Code Section */}
                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <div>
                    <div className="text-xs text-white/60 uppercase tracking-wider mb-1">Express Check-in</div>
                    <div className="text-sm text-white/90">Scan at reception kiosk</div>
                  </div>
                  <div className="bg-white rounded-xl p-3 shadow-lg">
                    <QrCode className="w-16 h-16 text-slate-900" />
                  </div>
                </div>

                {/* Chip Design */}
                <div className="absolute top-8 right-8 w-12 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg opacity-80 shadow-inner border border-white/20">
                  <div className="absolute inset-1 bg-slate-900/30 rounded border border-white/10"></div>
                </div>
              </div>
            </div>

            {/* Shadow Effect */}
            <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 w-4/5 h-8 bg-gradient-to-r ${currentCard.accentGradient} blur-2xl opacity-30 rounded-full`}></div>
          </div>

          <motion.div
            className="flex justify-center mt-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button
              size="lg"
              className={`bg-gradient-to-r ${currentCard.accentGradient} hover:opacity-90 text-white`}
              onClick={handleDownload}
            >
              Download Health Card
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default MembershipCard;
