import { Box, Container, Typography, Grid, Card, CardContent, CardMedia, Button } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PersonIcon from '@mui/icons-material/Person';

const blogPosts = [
  {
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=250&fit=crop',
    title: 'The Benefits of Drinking Mineral Water',
    date: 'November 10, 2024',
    author: 'Admin',
    excerpt: 'Discover the health benefits of drinking mineral water and why it\'s essential for your wellbeing.',
  },
  {
    image: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?w=400&h=250&fit=crop',
    title: 'How We Purify Your Water',
    date: 'November 5, 2024',
    author: 'Admin',
    excerpt: 'Learn about our advanced purification process that ensures every drop is pure and safe.',
  },
  {
    image: 'https://images.unsplash.com/photo-1594987461298-4ddb7953b78e?w=400&h=250&fit=crop',
    title: 'Staying Hydrated: Tips and Tricks',
    date: 'October 28, 2024',
    author: 'Admin',
    excerpt: 'Expert tips on how to stay properly hydrated throughout the day for optimal health.',
  },
];

function Blog() {
  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ bgcolor: '#d32f2f', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            Our Blog
          </Typography>
          <Typography variant="h6">
            Latest news and updates from Gaza Water
          </Typography>
        </Container>
      </Box>

      {/* Blog Posts */}
      <Box sx={{ py: 8, bgcolor: '#f5f5f5' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {blogPosts.map((post, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia component="img" height="200" image={post.image} alt={post.title} />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <CalendarTodayIcon sx={{ fontSize: 14, color: '#999' }} />
                        <Typography variant="caption" sx={{ color: '#999' }}>
                          {post.date}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <PersonIcon sx={{ fontSize: 14, color: '#999' }} />
                        <Typography variant="caption" sx={{ color: '#999' }}>
                          {post.author}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#d32f2f' }}>
                      {post.title}
                    </Typography>
                    <Typography sx={{ color: '#666', mb: 2, fontSize: '0.9rem' }}>
                      {post.excerpt}
                    </Typography>
                    <Button sx={{ color: '#d32f2f', fontWeight: 600 }}>Read More →</Button>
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

export default Blog;
