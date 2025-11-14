import { Box, Container, Typography, IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GoogleIcon from '@mui/icons-material/Google';

const TopBar = () => {
  return (
    <Box sx={{ bgcolor: '#b71c1c', color: 'white', py: 0.8 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>
            Pure & Refreshing Mineral Water - Delivered Fresh Daily
          </Typography>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton size="small" sx={{ color: 'white', p: 0.5 }}>
              <FacebookIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton size="small" sx={{ color: 'white', p: 0.5 }}>
              <GoogleIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton size="small" sx={{ color: 'white', p: 0.5 }}>
              <TwitterIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton size="small" sx={{ color: 'white', p: 0.5 }}>
              <LinkedInIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default TopBar;
