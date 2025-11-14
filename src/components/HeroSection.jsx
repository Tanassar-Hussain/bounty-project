import { Box, Container, Typography } from '@mui/material';

const HeroSection = () => {
  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #0288d1 0%, #01579b 100%)',
        py: 8,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', alignItems: 'center', minHeight: 400 }}>
          {/* Left Content */}
          <Box sx={{ flex: '0 0 45%', pr: 4 }}>
            <Typography
              sx={{
                fontSize: { xs: '3rem', md: '4.5rem', lg: '5.5rem' },
                fontWeight: 700,
                color: '#b71c1c',
                fontFamily: 'cursive',
                lineHeight: 1.1,
                mb: 2,
              }}
            >
              Gaza Water
            </Typography>
            <Typography
              sx={{
                color: 'white',
                fontSize: '0.95rem',
                lineHeight: 1.6,
                mb: 3,
              }}
            >
              On the other hand, we denounce with righteous indignation
              <br />
              gulled and demoralized by the charms of pleasure of the moment.
            </Typography>

            {/* Pagination Dots */}
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[0, 1, 2, 3].map((dot) => (
                <Box
                  key={dot}
                  sx={{
                    width: dot === 0 ? 12 : 8,
                    height: dot === 0 ? 12 : 8,
                    borderRadius: '50%',
                    bgcolor: dot === 0 ? 'white' : 'rgba(255,255,255,0.5)',
                    border: dot === 0 ? '2px solid white' : 'none',
                    cursor: 'pointer',
                  }}
                />
              ))}
            </Box>
          </Box>

          {/* Right Image */}
          <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=600&fit=crop"
              alt="Water Glass"
              sx={{
                height: 450,
                width: 'auto',
                objectFit: 'contain',
                filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.3))',
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
