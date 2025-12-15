
import React from 'react';
import { Microscope, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900/80 border-t border-blue-500/20 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                <Microscope className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-blue-100 to-blue-300 bg-clip-text text-transparent leading-none">
                  Diagnopath
                </span>
                <span className="text-xs text-amber-400 font-medium tracking-widest">LABS</span>
              </div>
            </div>
            <p className="text-slate-400 mb-4 pr-4">
              Leading pathology and diagnostic services with state-of-the-art technology. Committed to accuracy, speed, and premium patient care across Nagpur and Bhopal.
            </p>
          </div>

          <div>
            <span className="text-white font-semibold mb-4 block">Quick Links</span>
            <div className="space-y-2">
              <p className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer">About Us</p>
              <p className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer">Test Menu</p>
              <p className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer">Doctor Consultation</p>
              <p className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer">Medicine Delivery</p>
            </div>
          </div>

          <div>
            <span className="text-white font-semibold mb-4 block">Patient Support</span>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-slate-400">
                <Mail className="w-4 h-4" />
                <span className="text-sm">care@diagnopath.com</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+91 (800) LAB-TEST</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Main Hub: Nagpur & Bhopal</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 Diagnopath Labs. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <span className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer">Privacy Policy</span>
              <span className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer">Terms of Service</span>
              <span className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer">HIPAA Compliance</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
