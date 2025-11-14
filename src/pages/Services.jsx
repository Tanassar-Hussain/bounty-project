import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import RecyclingIcon from '@mui/icons-material/Recycling';

const services = [
  {
    icon: LocalShippingIcon,
    title: 'Free Delivery',
    description: 'Fast and free delivery service to your doorstep. We ensure timely delivery of fresh mineral water.',
  },
  {
    icon: VerifiedUserIcon,
    title: 'Quality Assurance',
    description: 'Our water undergoes rigorous quality checks to ensure purity and safety for your family.',
  },
  {
    icon: SupportAgentIcon,
    title: '24/7 Support',
    description: 'Round-the-clock customer support to address all your queries and concerns promptly.',
  },
  {
    icon: RecyclingIcon,
    title: 'Eco-Friendly',
    description: 'We use recyclable bottles and sustainable practices to protect our environment.',
  },
];

function Services() {
  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ bgcolor: '#d32f2f', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            Our Services
          </Typography>
          <Typography variant="h6">
            Comprehensive water solutions for your needs
          </Typography>
        </Container>
      </Box>

      {/* Services Grid */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {services.map((service, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    transition: 'transform 0.3s',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 8px 20px rgba(211, 47, 47, 0.2)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        bgcolor: '#d32f2f',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 3,
                      }}
                    >
                      <service.icon sx={{ fontSize: 40, color: 'white' }} />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#b71c1c' }}>
                      {service.title}
                    </Typography>
                    <Typography sx={{ color: '#666', fontSize: '0.9rem', lineHeight: 1.6 }}>
                      {service.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}

export default Services;
