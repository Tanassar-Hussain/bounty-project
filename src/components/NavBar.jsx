import { Box, Container, Button } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

const menuItems = [
  { label: 'HOME', path: '/' },
  { label: 'ABOUT US', path: '/about' },
  { label: 'SERVICES', path: '/services' },
  { label: 'BLOG', path: '/blog' },
  { label: 'TEAM', path: '/team' },
  { label: 'PRICE', path: '/price' },
  { label: 'CONTACT US', path: '/contact' },
  { label: 'GET APPOINTMENT', path: '/appointment' },
];

const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box sx={{ bgcolor: '#d32f2f', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          {menuItems.map((item) => (
            <Button
              key={item.label}
              onClick={() => navigate(item.path)}
              sx={{
                color: 'white',
                px: 2,
                py: 1.5,
                fontWeight: 500,
                fontSize: '0.85rem',
                letterSpacing: 0.5,
                borderRadius: 0,
                bgcolor: location.pathname === item.path ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 0.2)',
                },
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default NavBar;
