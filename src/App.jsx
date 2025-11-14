import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Team from './pages/Team';
import Price from './pages/Price';
import Contact from './pages/Contact';
import Appointment from './pages/Appointment';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<AboutUs />} />
            <Route path="services" element={<Services />} />
            <Route path="blog" element={<Blog />} />
            <Route path="team" element={<Team />} />
            <Route path="price" element={<Price />} />
            <Route path="contact" element={<Contact />} />
            <Route path="appointment" element={<Appointment />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
