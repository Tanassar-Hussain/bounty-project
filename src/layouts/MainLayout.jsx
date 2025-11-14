import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import TopBar from '../components/TopBar';
import Header from '../components/Header';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

function MainLayout() {
  return (
    <Box>
      <TopBar />
      <Header />
      <NavBar />
      <Box component="main">
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
}

export default MainLayout;
