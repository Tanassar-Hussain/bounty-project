import { Box } from '@mui/material';
import TopBar from '../components/TopBar';
import Header from '../components/Header';
import NavBar from '../components/NavBar';
import HeroSection from '../components/HeroSection';
import WelcomeSection from '../components/WelcomeSection';
import ServicesSection from '../components/ServicesSection';
import PartnersSection from '../components/PartnersSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

function LandingPage() {
  return (
    <Box>
      <TopBar />
      <Header />
      <NavBar />
      <HeroSection />
      <WelcomeSection />
      <ServicesSection />
      <PartnersSection />
      <ContactSection />
      <Footer />
    </Box>
  );
}

export default LandingPage;
