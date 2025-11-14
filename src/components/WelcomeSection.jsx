import { Box, Container, Typography, Grid } from '@mui/material';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import WavesIcon from '@mui/icons-material/Waves';
import WaterIcon from '@mui/icons-material/Water';
import LocalDrinkIcon from '@mui/icons-material/LocalDrink';

const features = [
  { icon: WaterDropIcon, color: '#d32f2f', title: 'Pure Water' },
  { icon: WavesIcon, color: '#b71c1c', title: 'Fresh Daily' },
  { icon: WaterIcon, color: '#b71c1c', title: 'Quality Assured' },
  { icon: LocalDrinkIcon, color: '#b71c1c', title: 'Healthy Choice' },
];

const WelcomeSection = () => {
  return (
    <Box sx={{ bgcolor: 'white', py: 8 }}>
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          sx={{
            textAlign: 'center',
            color: '#d32f2f',
            fontWeight: 700,
            mb: 3,
            fontSize: { xs: '2rem', md: '2.5rem' },
          }}
        >
          WELCOME TO GAZA WATER
        </Typography>

        <Typography
          sx={{
            textAlign: 'center',
            color: '#666',
            maxWidth: 800,
            mx: 'auto',
            mb: 6,
            lineHeight: 1.8,
          }}
        >
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam,
          eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Box sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 100,
                    height: 100,
                    borderRadius: '50%',
                    bgcolor: feature.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 3,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  }}
                >
                  <feature.icon sx={{ fontSize: 45, color: 'white' }} />
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: '#b71c1c',
                    mb: 2,
                  }}
                >
                  {feature.title}
                </Typography>
                <Typography sx={{ color: '#666', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  At vero eos et accusamus et iu sto odio dignissimos ducimus qui blanditiis praesentium
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default WelcomeSection;
