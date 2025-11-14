import { Box, Container, Typography, Grid } from '@mui/material';
import WelcomeSection from '../components/WelcomeSection';

function AboutUs() {
  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ bgcolor: '#d32f2f', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            About Us
          </Typography>
          <Typography variant="h6">
            Learn more about Gaza Mineral Water
          </Typography>
        </Container>
      </Box>

      {/* About Content */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=400&fit=crop"
                alt="About Us"
                sx={{ width: '100%', borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h4" sx={{ color: '#d32f2f', fontWeight: 600, mb: 3 }}>
                Our Story
              </Typography>
              <Typography sx={{ color: '#666', lineHeight: 1.8, mb: 3 }}>
                Gaza Mineral Water has been providing pure, refreshing mineral water to communities for over 20 years.
                Our commitment to quality and customer satisfaction has made us a trusted name in the industry.
              </Typography>
              <Typography sx={{ color: '#666', lineHeight: 1.8, mb: 3 }}>
                We source our water from pristine natural springs, ensuring that every drop is pure and healthy.
                Our state-of-the-art filtration and bottling processes maintain the natural minerals while removing impurities.
              </Typography>
              <Typography sx={{ color: '#666', lineHeight: 1.8 }}>
                With a dedication to sustainability and environmental responsibility, we strive to minimize our ecological
                footprint while delivering exceptional water to your door.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <WelcomeSection />
    </Box>
  );
}

export default AboutUs;
