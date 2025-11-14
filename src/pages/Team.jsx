import { Box, Container, Typography, Grid, Card, CardContent, Avatar } from '@mui/material';

const teamMembers = [
  { name: 'John Smith', role: 'CEO & Founder', image: 'https://i.pravatar.cc/150?img=12' },
  { name: 'Sarah Johnson', role: 'Operations Manager', image: 'https://i.pravatar.cc/150?img=45' },
  { name: 'Michael Brown', role: 'Quality Control', image: 'https://i.pravatar.cc/150?img=33' },
  { name: 'Emily Davis', role: 'Customer Service Head', image: 'https://i.pravatar.cc/150?img=47' },
];

function Team() {
  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ bgcolor: '#d32f2f', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            Our Team
          </Typography>
          <Typography variant="h6">
            Meet the people behind Gaza Mineral Water
          </Typography>
        </Container>
      </Box>

      {/* Team Members */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {teamMembers.map((member, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    textAlign: 'center',
                    transition: 'transform 0.3s',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 8px 20px rgba(211, 47, 47, 0.2)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Avatar
                      src={member.image}
                      alt={member.name}
                      sx={{
                        width: 120,
                        height: 120,
                        mx: 'auto',
                        mb: 2,
                        border: '4px solid #d32f2f',
                      }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: '#b71c1c' }}>
                      {member.name}
                    </Typography>
                    <Typography sx={{ color: '#666', fontSize: '0.9rem' }}>
                      {member.role}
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

export default Team;
