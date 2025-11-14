import ContactSection from '../components/ContactSection';
import { Box, Container, Typography } from '@mui/material';

function Contact() {
  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ bgcolor: '#d32f2f', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            Contact Us
          </Typography>
          <Typography variant="h6">
            Get in touch with our team
          </Typography>
        </Container>
      </Box>

      <ContactSection />
    </Box>
  );
}

export default Contact;
