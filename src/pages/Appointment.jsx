import { Box, Container, Typography, Grid, TextField, Button, MenuItem } from '@mui/material';
import EventIcon from '@mui/icons-material/Event';

const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

function Appointment() {
  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ bgcolor: '#d32f2f', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            Get Appointment
          </Typography>
          <Typography variant="h6">
            Schedule a visit or consultation with our team
          </Typography>
        </Container>
      </Box>

      {/* Appointment Form */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <EventIcon sx={{ fontSize: 60, color: '#d32f2f', mb: 2 }} />
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 2, color: '#b71c1c' }}>
              Book Your Appointment
            </Typography>
            <Typography sx={{ color: '#666' }}>
              Fill out the form below and we'll get back to you shortly
            </Typography>
          </Box>

          <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Full Name" required />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Email" type="email" required />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Phone Number" required />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Preferred Date" type="date" InputLabelProps={{ shrink: true }} required />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth select label="Preferred Time" required>
                  {timeSlots.map((time) => (
                    <MenuItem key={time} value={time}>
                      {time}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Service Type"
                  required
                >
                  <MenuItem value="delivery">Home Delivery Setup</MenuItem>
                  <MenuItem value="consultation">Water Quality Consultation</MenuItem>
                  <MenuItem value="installation">Dispenser Installation</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth multiline rows={4} label="Additional Notes" />
              </Grid>
            </Grid>

            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: '#d32f2f',
                color: 'white',
                py: 1.5,
                fontWeight: 600,
                fontSize: '1rem',
                '&:hover': { bgcolor: '#c62828' },
              }}
            >
              Book Appointment
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export default Appointment;
