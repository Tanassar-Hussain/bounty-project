import { Box, Container, Typography, Grid, TextField, Button } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';

const ContactSection = () => {
  return (
    <Box sx={{ bgcolor: '#fafafa', py: 8 }}>
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* Contact Info */}
          <Grid item xs={12} md={5}>
            <Typography
              variant="h4"
              sx={{
                color: '#d32f2f',
                fontWeight: 600,
                mb: 4,
              }}
            >
              Contact Us
            </Typography>

            <Typography sx={{ color: '#666', lineHeight: 1.8, mb: 4 }}>
              At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis
              praesentium voluptatum deleniti atque corrupti quos dolores
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <LocationOnIcon sx={{ color: '#d32f2f', fontSize: 28 }} />
                <Box>
                  <Typography sx={{ fontWeight: 600, color: '#333', mb: 0.5 }}>
                    Address:
                  </Typography>
                  <Typography sx={{ color: '#666', fontSize: '0.9rem' }}>
                    Sed ut perspiciatis unde omnis iste natus
                    <br />
                    error sit voluptatem
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <EmailIcon sx={{ color: '#d32f2f', fontSize: 28 }} />
                <Box>
                  <Typography sx={{ fontWeight: 600, color: '#333', mb: 0.5 }}>
                    Email:
                  </Typography>
                  <Typography sx={{ color: '#666', fontSize: '0.9rem' }}>
                    crystalline@mail.com
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <PhoneIcon sx={{ color: '#d32f2f', fontSize: 28 }} />
                <Box>
                  <Typography sx={{ fontWeight: 600, color: '#333', mb: 0.5 }}>
                    Phone:
                  </Typography>
                  <Typography sx={{ color: '#666', fontSize: '0.9rem' }}>
                    (111) 222-11111
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Contact Form */}
          <Grid item xs={12} md={7}>
            <Typography
              variant="h4"
              sx={{
                color: '#d32f2f',
                fontWeight: 600,
                mb: 4,
              }}
            >
              Form
            </Typography>

            <Typography sx={{ color: '#666', lineHeight: 1.8, mb: 4 }}>
              On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and
              demoralized by the charms of pleasure of the moment, so blinded.
            </Typography>

            <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    placeholder="Name"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'white',
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    placeholder="Email"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'white',
                      },
                    }}
                  />
                </Grid>
              </Grid>

              <TextField
                fullWidth
                placeholder="Subject"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'white',
                  },
                }}
              />

              <TextField
                fullWidth
                multiline
                rows={4}
                placeholder="Messages"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'white',
                  },
                }}
              />

              <Button
                variant="contained"
                sx={{
                  bgcolor: '#d32f2f',
                  color: 'white',
                  px: 5,
                  py: 1.5,
                  fontWeight: 600,
                  alignSelf: 'flex-start',
                  '&:hover': {
                    bgcolor: '#c62828',
                  },
                }}
              >
                SEND
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ContactSection;
