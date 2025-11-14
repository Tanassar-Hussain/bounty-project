import { Box, Container, Typography } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import dupontLogo from '../assets/unnamed.jpg';

const Header = () => {
  return (
    <Box sx={{ bgcolor: 'white', py: 2.5, borderBottom: '1px solid #e0e0e0' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <img
              src={dupontLogo}
              alt="DuPont Logo"
              style={{ height: '80px', width: 'auto' }}
            />
          </Box>

          {/* Contact Info */}
          <Box sx={{ display: 'flex', gap: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  bgcolor: '#d32f2f',
                  borderRadius: '50%',
                  p: 1.2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <EmailIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: '#666', fontSize: '0.75rem', display: 'block' }}>
                  EMAIL US
                </Typography>
                <Typography sx={{ color: '#d32f2f', fontWeight: 600, fontSize: '0.95rem' }}>
                  info@gazawater.com
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  bgcolor: '#d32f2f',
                  borderRadius: '50%',
                  p: 1.2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <PhoneIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: '#666', fontSize: '0.75rem', display: 'block' }}>
                  CALL US NOW
                </Typography>
                <Typography sx={{ color: '#d32f2f', fontWeight: 700, fontSize: '1.1rem' }}>
                  +1(800) 22 1111
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Header;
