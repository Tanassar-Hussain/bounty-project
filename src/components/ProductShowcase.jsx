import { Box, IconButton, Chip } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';

const ProductShowcase = () => {
  const tags = ['Royal Photos', 'Instagram', 'Minerals', 'Records'];

  return (
    <Box
      sx={{
        height: '100%',
        position: 'relative',
        borderRadius: 6,
        overflow: 'hidden',
        backgroundImage: `url('https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800&h=1000&fit=crop')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(211, 47, 47, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
        },
      }}
    >
      {/* Top Tags */}
      <Box
        sx={{
          position: 'absolute',
          top: 30,
          right: 30,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          zIndex: 2,
        }}
      >
        {tags.map((tag) => (
          <Chip
            key={tag}
            label={tag}
            sx={{
              bgcolor: 'rgba(255, 255, 255, 0.95)',
              color: '#d32f2f',
              fontWeight: 600,
              fontSize: '0.75rem',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
          />
        ))}
      </Box>

      {/* Main Product Image */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 3,
        }}
      >
        <Box
          component="img"
          src="https://images.unsplash.com/photo-1601275177392-fac0ddeec8a5?w=400&h=600&fit=crop"
          alt="Gaza Mineral Water"
          sx={{
            height: { xs: 350, md: 450, lg: 500 },
            width: 'auto',
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.3))',
            objectFit: 'contain',
          }}
        />
      </Box>

      {/* Scenic Images Grid */}
      <Box
        sx={{
          position: 'absolute',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 2,
          top: 30,
          left: 30,
          zIndex: 2,
        }}
      >
        <Box
          component="img"
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=150&fit=crop"
          alt="Mountain"
          sx={{
            width: 120,
            height: 90,
            borderRadius: 3,
            objectFit: 'cover',
            border: '3px solid white',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        />
        <Box
          component="img"
          src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=200&h=150&fit=crop"
          alt="Mountain Peak"
          sx={{
            width: 120,
            height: 90,
            borderRadius: 3,
            objectFit: 'cover',
            border: '3px solid white',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        />
      </Box>

      {/* Bottom Scenic Images */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 80,
          left: 30,
          display: 'flex',
          gap: 2,
          zIndex: 2,
        }}
      >
        <Box
          component="img"
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=250&h=180&fit=crop"
          alt="Lake"
          sx={{
            width: 140,
            height: 105,
            borderRadius: 4,
            objectFit: 'cover',
            border: '3px solid white',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        />
      </Box>

      {/* Navigation Arrows */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 30,
          right: 30,
          display: 'flex',
          gap: 1,
          zIndex: 2,
        }}
      >
        <IconButton
          sx={{
            bgcolor: 'white',
            width: 45,
            height: 45,
            '&:hover': {
              bgcolor: '#d32f2f',
              color: 'white',
            },
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          }}
        >
          <ArrowBackIosNewIcon fontSize="small" />
        </IconButton>
        <IconButton
          sx={{
            bgcolor: '#d32f2f',
            color: 'white',
            width: 45,
            height: 45,
            '&:hover': {
              bgcolor: '#b71c1c',
            },
            boxShadow: '0 4px 12px rgba(211, 47, 47, 0.3)',
          }}
        >
          <ArrowForwardIosIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Social Media Icons */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 30,
          left: 30,
          display: 'flex',
          gap: 1.5,
          zIndex: 2,
        }}
      >
        {[InstagramIcon, FacebookIcon, TwitterIcon].map((Icon, index) => (
          <IconButton
            key={index}
            sx={{
              bgcolor: 'rgba(255, 255, 255, 0.9)',
              width: 40,
              height: 40,
              color: '#d32f2f',
              '&:hover': {
                bgcolor: '#d32f2f',
                color: 'white',
              },
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          >
            <Icon fontSize="small" />
          </IconButton>
        ))}
      </Box>
    </Box>
  );
};

export default ProductShowcase;
