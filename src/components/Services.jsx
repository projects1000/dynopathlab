
import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Truck, MapPin, TestTube2, ArrowRight, Percent, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Services = ({ onBookService }) => {
  const services = [
    {
      title: "Doctor Consultation",
      description: "Connect with top general physicians and specialists in Nagpur & Bhopal. Available for both video consultations and in-clinic visits.",
      icon: Stethoscope,
      discount: "50% OFF",
      memberPerk: "First 3 consultations FREE for Platinum members",
      color: "blue",
      imageAlt: "Compassionate doctor consulting with a patient",
      imageText: "Doctor checking patient vitals in clinic"
    },
    {
      title: "Medicine Delivery",
      description: "Genuine medicines delivered right to your doorstep within 2 hours. Upload your prescription instantly and track your order in real-time.",
      icon: Truck,
      discount: "Flat 20% OFF",
      memberPerk: "Free delivery on all orders for members",
      color: "amber",
      imageAlt: "Pharmacist organizing medicines for delivery",
      imageText: "Pharmacist preparing medication for delivery"
    },
    {
      title: "Home Sample Collection",
      description: "Expert phlebotomists collect samples from the comfort of your home. Safe, hygienic, and convenient diagnostic testing.",
      icon: TestTube2,
      discount: "15% OFF",
      memberPerk: "Priority morning slots reserved for members",
      color: "blue",
      imageAlt: "Medical professional collecting blood sample safely",
      imageText: "Phlebotomist collecting blood sample at home"
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-amber-500/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2 mb-6">
            <MapPin className="w-4 h-4 text-amber-300" />
            <span className="text-sm text-blue-300 font-medium">Available in Nagpur & Bhopal</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-amber-300 bg-clip-text text-transparent">
            Our Premium Services
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Comprehensive healthcare solutions delivered with precision and care. 
            Enjoy exclusive privileges with your Diagnopath membership.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isBlue = service.color === 'blue';
            const gradient = isBlue ? 'from-blue-500 to-blue-600' : 'from-amber-500 to-amber-600';
            const borderColor = isBlue ? 'border-blue-500/30' : 'border-amber-500/30';

            return (
              <motion.div
                key={index}
                className={`relative group rounded-2xl border ${borderColor} overflow-hidden hover:border-opacity-100 transition-all duration-300 bg-slate-900`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0 h-48">
                   <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={service.imageAlt} src="https://images.unsplash.com/photo-1594024687935-aeb653eb0012" />
                   <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 to-slate-900"></div>
                </div>

                <div className="relative z-10 pt-36 px-8 pb-8">
                  {/* Discount Badge */}
                  <div className="absolute top-4 right-4">
                    <div className={`flex items-center gap-1 bg-white/90 text-slate-900 backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full shadow-lg`}>
                      <Percent className="w-3 h-3 text-blue-600" />
                      {service.discount}
                    </div>
                  </div>

                  <div className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-slate-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg p-4 mb-6 border border-white/5">
                    <div className="text-xs text-slate-500 uppercase font-semibold mb-1">Member Benefit</div>
                    <div className={`text-sm font-medium ${isBlue ? 'text-blue-300' : 'text-amber-300'}`}>
                      {service.memberPerk}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button 
                      className={`w-full bg-gradient-to-r ${gradient} hover:opacity-90 text-white group-hover:shadow-lg transition-all border-0`}
                      onClick={() => onBookService(service)}
                    >
                      Book Now
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full text-slate-400 hover:text-white hover:bg-white/5"
                      onClick={() => onBookService(service)}
                    >
                      <Info className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Location Info Banner */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 border border-blue-500/20 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {/* Subtle texture for location banner */}
          <div className="absolute inset-0 opacity-10">
            <img className="w-full h-full object-cover" alt="Map background pattern" src="https://images.unsplash.com/photo-1615718428607-d6737918f79f" />
          </div>

          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center shrink-0 backdrop-blur-sm">
              <MapPin className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-white mb-1">Visit our Centers</h4>
              <p className="text-slate-400">Conveniently located across major hubs in Nagpur & Bhopal</p>
            </div>
          </div>
          <div className="flex gap-4 relative z-10">
            <Button variant="outline" className="border-blue-500/30 text-blue-300 hover:bg-blue-500/10 backdrop-blur-sm bg-slate-900/50">
              Nagpur Centers
            </Button>
            <Button variant="outline" className="border-amber-500/30 text-amber-300 hover:bg-amber-500/10 backdrop-blur-sm bg-slate-900/50">
              Bhopal Centers
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
