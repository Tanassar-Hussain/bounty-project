import { useState } from 'react';
import { Box, Typography, Button, Avatar, IconButton } from '@mui/material';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import PhoneIcon from '@mui/icons-material/Phone';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';

const volumes = [
  { id: 1, volume: '125 ml', percentage: '25%', price: 30 },
  { id: 2, volume: '250 ml', percentage: '50%', price: 55 },
  { id: 3, volume: '500 ml', percentage: '100%', price: 100 },
];

function LandingPage() {
  const [selectedVolume, setSelectedVolume] = useState(3);

  const handlePurchase = () => {
    const selected = volumes.find(v => v.id === selectedVolume);
    alert(`Purchasing ${selected.volume} bottle for Rs ${selected.price}`);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #d4e7f5 0%, #cfe2f3 100%)',
        p: { xs: 2, md: 3, lg: 4 },
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Box sx={{ maxWidth: 1400, mx: 'auto', width: '100%' }}>
        <Box sx={{ display: 'flex', gap: { xs: 3, lg: 6 }, flexDirection: { xs: 'column', md: 'row' } }}>

          {/* LEFT SECTION */}
          <Box sx={{ flex: { md: '0 0 38%' }, display: 'flex', flexDirection: 'column', gap: 3 }}>

            {/* Navigation */}
            <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
              {['Home', 'About', 'Blog', 'News'].map((item, index) => (
                <Button
                  key={item}
                  sx={{
                    color: index === 0 ? '#d32f2f' : '#666',
                    bgcolor: index === 0 ? 'rgba(211, 47, 47, 0.1)' : 'transparent',
                    px: 2.5,
                    py: 0.5,
                    borderRadius: 2,
                    fontWeight: 500,
                    textTransform: 'none',
                    fontSize: '0.9rem',
                    minWidth: 'auto',
                    '&:hover': { bgcolor: 'rgba(211, 47, 47, 0.15)' },
                  }}
                >
                  {item}
                </Button>
              ))}
            </Box>

            {/* Hero Title */}
            <Box>
              <Typography
                sx={{
                  fontSize: { xs: '2.5rem', md: '3rem', lg: '3.8rem' },
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: '#2c3e50',
                  mb: 0,
                }}
              >
                Purity And <br />
                Pristine{' '}
                <Box
                  component="span"
                  sx={{
                    color: '#d32f2f',
                    display: 'inline-flex',
                    alignItems: 'center',
                    position: 'relative',
                  }}
                >
                  Water
                  <Avatar
                    src="https://images.unsplash.com/photo-1551244072-5d12893278ab?w=80&h=80&fit=crop"
                    sx={{
                      width: { xs: 50, md: 70 },
                      height: { xs: 50, md: 70 },
                      ml: 2,
                      border: '2px solid white',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    }}
                  />
                </Box>
              </Typography>
            </Box>

            {/* Volume Cards */}
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              {volumes.map((vol) => (
                <Box
                  key={vol.id}
                  onClick={() => setSelectedVolume(vol.id)}
                  sx={{
                    flex: 1,
                    bgcolor: selectedVolume === vol.id ? '#d32f2f' : 'white',
                    color: selectedVolume === vol.id ? 'white' : '#333',
                    borderRadius: 2.5,
                    p: 1.5,
                    textAlign: 'center',
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: selectedVolume === vol.id ? '#d32f2f' : '#e0e0e0',
                    transition: 'all 0.2s',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 12px rgba(211, 47, 47, 0.2)',
                    },
                  }}
                >
                  <Typography variant="caption" sx={{ fontSize: '0.65rem', opacity: 0.7, display: 'block' }}>
                    volume
                  </Typography>
                  <Typography sx={{ fontWeight: 600, fontSize: '0.95rem', my: 0.3 }}>
                    {vol.volume}
                  </Typography>
                  <Typography sx={{ fontWeight: 700, fontSize: '1.3rem' }}>
                    {vol.percentage}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <Button
                startIcon={<ShoppingBagIcon />}
                onClick={handlePurchase}
                sx={{
                  bgcolor: '#d32f2f',
                  color: 'white',
                  px: 3,
                  py: 1.2,
                  borderRadius: 2.5,
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  boxShadow: '0 2px 8px rgba(211, 47, 47, 0.25)',
                  '&:hover': { bgcolor: '#c62828', boxShadow: '0 4px 12px rgba(211, 47, 47, 0.35)' },
                }}
              >
                Purchase
              </Button>
              <Button
                startIcon={<PhoneIcon />}
                sx={{
                  borderColor: '#d32f2f',
                  color: '#d32f2f',
                  px: 2.5,
                  py: 1.2,
                  borderRadius: 2.5,
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  border: '1.5px solid',
                  '&:hover': { bgcolor: 'rgba(211, 47, 47, 0.05)', borderColor: '#d32f2f', border: '1.5px solid' },
                }}
              >
                Contact Us
              </Button>
            </Box>

            {/* Info Cards */}
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box sx={{ bgcolor: 'white', borderRadius: 2, p: 1.5, flex: 1, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
                <Typography variant="caption" sx={{ fontSize: '0.7rem', color: '#888', display: 'block' }}>
                  The source is
                </Typography>
                <Typography variant="caption" sx={{ fontSize: '0.7rem', color: '#888', display: 'block', mb: 0.5 }}>
                  located at depth
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '1.5rem', color: '#2c3e50' }}>
                  0m
                </Typography>
              </Box>
              <Box sx={{ bgcolor: 'white', borderRadius: 2, p: 1.5, flex: 1, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
                <Typography variant="caption" sx={{ fontSize: '0.7rem', color: '#888', display: 'block', mb: 0.5 }}>
                  Located In
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '1.5rem', color: '#2c3e50' }}>
                  430m
                </Typography>
                <Typography variant="caption" sx={{ fontSize: '0.7rem', color: '#888', display: 'block' }}>
                  Depth
                </Typography>
              </Box>
            </Box>

            {/* Bottom Section */}
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mt: 'auto' }}>
              <Avatar
                src="https://images.unsplash.com/photo-1601275177392-fac0ddeec8a5?w=150&h=150&fit=crop"
                sx={{
                  width: 80,
                  height: 80,
                  border: '3px solid white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                }}
              />
              <Box sx={{ bgcolor: 'white', borderRadius: 2, p: 1.5, flex: 1, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
                <Typography sx={{ fontWeight: 700, fontSize: '1.8rem', color: '#2c3e50' }}>
                  1643 m
                </Typography>
                <Typography variant="caption" sx={{ fontSize: '0.7rem', color: '#888', display: 'block' }}>
                  Baikal Is The Deepest
                </Typography>
                <Typography variant="caption" sx={{ fontSize: '0.7rem', color: '#888', display: 'block' }}>
                  Lake In The World
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* RIGHT SECTION - Image Collage */}
          <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                maxWidth: 600,
                aspectRatio: '9/16',
                borderRadius: 6,
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                background: '#fff',
              }}
            >
              {/* Background Collage */}
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1551244072-5d12893278ab?w=600&h=1000&fit=crop"
                sx={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'brightness(1.1)',
                }}
              />

              {/* Top Right Tags */}
              <Box sx={{ position: 'absolute', top: 25, right: 25, display: 'flex', flexDirection: 'column', gap: 1.5, zIndex: 3 }}>
                {['Royal Photos', 'Instagram', 'Minerals', 'Records'].map((tag) => (
                  <Box key={tag} sx={{ bgcolor: 'rgba(255,255,255,0.95)', px: 2, py: 0.8, borderRadius: 2, backdropFilter: 'blur(10px)', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                    <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#d32f2f' }}>{tag}</Typography>
                  </Box>
                ))}
              </Box>

              {/* Top Left Images */}
              <Box sx={{ position: 'absolute', top: 25, left: 25, zIndex: 2 }}>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
                  <Box component="img" src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=150&fit=crop" sx={{ width: 110, height: 85, borderRadius: 2.5, objectFit: 'cover', border: '2.5px solid white', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }} />
                  <Box component="img" src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=200&h=150&fit=crop" sx={{ width: 110, height: 85, borderRadius: 2.5, objectFit: 'cover', border: '2.5px solid white', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }} />
                </Box>
              </Box>

              {/* Center Product Image */}
              <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 4 }}>
                <Box component="img" src="https://images.unsplash.com/photo-1601275177392-fac0ddeec8a5?w=350&h=550&fit=crop" alt="Product" sx={{ height: { xs: 380, md: 450 }, width: 'auto', filter: 'drop-shadow(0 15px 35px rgba(0,0,0,0.25))', objectFit: 'contain' }} />
              </Box>

              {/* Bottom Left Image */}
              <Box sx={{ position: 'absolute', bottom: 85, left: 25, zIndex: 2 }}>
                <Box component="img" src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=250&h=180&fit=crop" sx={{ width: 140, height: 105, borderRadius: 3, objectFit: 'cover', border: '2.5px solid white', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }} />
              </Box>

              {/* Navigation Arrows */}
              <Box sx={{ position: 'absolute', bottom: 25, right: 25, display: 'flex', gap: 1, zIndex: 3 }}>
                <IconButton sx={{ bgcolor: 'white', width: 42, height: 42, '&:hover': { bgcolor: '#d32f2f', color: 'white' }, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                  <ArrowBackIosNewIcon fontSize="small" />
                </IconButton>
                <IconButton sx={{ bgcolor: '#d32f2f', color: 'white', width: 42, height: 42, '&:hover': { bgcolor: '#c62828' }, boxShadow: '0 2px 8px rgba(211, 47, 47, 0.3)' }}>
                  <ArrowForwardIosIcon fontSize="small" />
                </IconButton>
              </Box>

              {/* Social Icons */}
              <Box sx={{ position: 'absolute', bottom: 25, left: 25, display: 'flex', gap: 1.2, zIndex: 3 }}>
                {[InstagramIcon, FacebookIcon, YouTubeIcon].map((Icon, index) => (
                  <IconButton key={index} sx={{ bgcolor: 'rgba(255,255,255,0.92)', width: 38, height: 38, color: '#d32f2f', '&:hover': { bgcolor: '#d32f2f', color: 'white' }, boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
                    <Icon fontSize="small" />
                  </IconButton>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default LandingPage;
