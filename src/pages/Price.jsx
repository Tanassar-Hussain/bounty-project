import { Box, Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

const pricingPlans = [
  {
    name: 'Basic',
    price: '500',
    unit: 'Rs/month',
    features: ['10 bottles per month', 'Free delivery', 'Basic support', 'Flexible schedule'],
  },
  {
    name: 'Standard',
    price: '900',
    unit: 'Rs/month',
    features: ['20 bottles per month', 'Free delivery', 'Priority support', 'Flexible schedule', '5% discount'],
    popular: true,
  },
  {
    name: 'Premium',
    price: '1500',
    unit: 'Rs/month',
    features: ['Unlimited bottles', 'Free delivery', '24/7 support', 'Flexible schedule', '10% discount', 'Free dispenser'],
  },
];

function Price() {
  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ bgcolor: '#d32f2f', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            Pricing Plans
          </Typography>
          <Typography variant="h6">
            Choose the perfect plan for your needs
          </Typography>
        </Container>
      </Box>

      {/* Pricing Cards */}
      <Box sx={{ py: 8, bgcolor: '#f5f5f5' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="stretch">
            {pricingPlans.map((plan, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    position: 'relative',
                    border: plan.popular ? '2px solid #d32f2f' : 'none',
                    transform: plan.popular ? 'scale(1.05)' : 'none',
                    transition: 'transform 0.3s',
                    '&:hover': { transform: plan.popular ? 'scale(1.08)' : 'scale(1.03)' },
                  }}
                >
                  {plan.popular && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: -15,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        bgcolor: '#d32f2f',
                        color: 'white',
                        px: 3,
                        py: 0.5,
                        borderRadius: 2,
                        fontWeight: 600,
                        fontSize: '0.85rem',
                      }}
                    >
                      POPULAR
                    </Box>
                  )}
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Typography variant="h5" sx={{ fontWeight: 600, mb: 2, color: '#b71c1c' }}>
                      {plan.name}
                    </Typography>
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="h3" sx={{ fontWeight: 700, color: '#d32f2f' }}>
                        {plan.price}
                      </Typography>
                      <Typography sx={{ color: '#666' }}>{plan.unit}</Typography>
                    </Box>
                    <Box sx={{ mb: 3, textAlign: 'left' }}>
                      {plan.features.map((feature, idx) => (
                        <Box key={idx} sx={{ display: 'flex', gap: 1, mb: 1.5, alignItems: 'center' }}>
                          <CheckIcon sx={{ color: '#d32f2f', fontSize: 20 }} />
                          <Typography sx={{ color: '#666', fontSize: '0.9rem' }}>{feature}</Typography>
                        </Box>
                      ))}
                    </Box>
                    <Button
                      variant={plan.popular ? 'contained' : 'outlined'}
                      fullWidth
                      sx={{
                        bgcolor: plan.popular ? '#d32f2f' : 'transparent',
                        color: plan.popular ? 'white' : '#d32f2f',
                        borderColor: '#d32f2f',
                        py: 1.5,
                        fontWeight: 600,
                        '&:hover': {
                          bgcolor: plan.popular ? '#c62828' : 'rgba(211, 47, 47, 0.1)',
                          borderColor: '#d32f2f',
                        },
                      }}
                    >
                      Choose Plan
                    </Button>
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

export default Price;
