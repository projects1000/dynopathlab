
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import MembershipTiers from '@/components/MembershipTiers';
import MembershipCard from '@/components/MembershipCard';
import Benefits from '@/components/Benefits';
import Footer from '@/components/Footer';
import MembershipModal from '@/components/MembershipModal';
import ServiceBookingModal from '@/components/ServiceBookingModal';
import { Toaster } from '@/components/ui/toaster';

function App() {
  const [membershipModalOpen, setMembershipModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState('Premium');
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const handleOpenMembership = (tier = 'Premium') => {
    setSelectedTier(tier);
    setMembershipModalOpen(true);
  };

  const handleBookService = (service) => {
    setSelectedService(service);
    setServiceModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Premium Health Membership - Diagnopath Labs</title>
        <meta name="description" content="Join Diagnopath Labs exclusive health membership. Priority diagnostic testing, doctor consultations, medicine delivery, and rapid results." />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <Header onOpenMembership={() => handleOpenMembership('Premium')} />
        <main>
          <Hero onOpenMembership={() => handleOpenMembership('Premium')} />
          <Services onBookService={handleBookService} />
          <MembershipCard />
          <MembershipTiers onSelectTier={handleOpenMembership} />
          <Benefits />
        </main>
        <Footer />
        <Toaster />
        
        <MembershipModal 
          isOpen={membershipModalOpen} 
          onClose={() => setMembershipModalOpen(false)} 
          initialTier={selectedTier}
        />
        
        <ServiceBookingModal 
          isOpen={serviceModalOpen}
          onClose={() => setServiceModalOpen(false)}
          service={selectedService}
        />
      </div>
    </>
  );
}

export default App;
