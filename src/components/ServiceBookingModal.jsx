
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Stethoscope, ArrowRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const ServiceBookingModal = ({ isOpen, onClose, service }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleBooking = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onClose();
      toast({
        title: "Booking Confirmed! ✅",
        description: `Your appointment for ${service?.title || 'service'} has been scheduled.`,
      });
    }, 2000);
  };

  if (!service) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-900 border-blue-500/20 text-white sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              {service.icon ? <service.icon className="w-5 h-5 text-blue-400" /> : <Stethoscope className="w-5 h-5 text-blue-400" />}
            </div>
            <DialogTitle className="text-xl font-bold">{service.title}</DialogTitle>
          </div>
          <DialogDescription className="text-slate-400">
            Fill in your details to schedule this service.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          <div className="bg-slate-800/50 p-4 rounded-lg mb-6 border border-white/5">
            <h4 className="text-sm font-semibold text-white mb-2">Service Details</h4>
            <p className="text-sm text-slate-400 mb-2">{service.description}</p>
            <div className="flex items-center gap-2 text-xs text-amber-300 font-medium bg-amber-500/10 w-fit px-2 py-1 rounded">
              <span>★ Member Benefit: {service.memberPerk}</span>
            </div>
          </div>

          <form onSubmit={handleBooking} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-slate-300">Preferred Date</Label>
                <div className="relative">
                  <Input id="date" required type="date" className="bg-slate-800 border-slate-700 text-white focus:border-blue-500" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="time" className="text-slate-300">Preferred Time</Label>
                <div className="relative">
                  <Input id="time" required type="time" className="bg-slate-800 border-slate-700 text-white focus:border-blue-500" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-300">Patient Name</Label>
              <Input id="name" required placeholder="Full Name" className="bg-slate-800 border-slate-700 text-white focus:border-blue-500" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-slate-300">Phone Number</Label>
              <Input id="phone" required type="tel" placeholder="+91 98765 43210" className="bg-slate-800 border-slate-700 text-white focus:border-blue-500" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-slate-300">Location (Nagpur/Bhopal)</Label>
              <div className="relative">
                <Input id="location" required placeholder="Enter your area" className="bg-slate-800 border-slate-700 text-white pl-10 focus:border-blue-500" />
                <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-2"
              disabled={isLoading}
            >
              {isLoading ? 'Booking...' : 'Confirm Booking'}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceBookingModal;
