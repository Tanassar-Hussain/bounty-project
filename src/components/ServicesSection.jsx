import { Box, Container, Typography, IconButton } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import 'swiper/css';
import 'swiper/css/navigation';

const services = [
  {
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop',
    title: 'NAM LIBERO TEMPORE',
  },
  {
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
    title: 'CONSECTETUR ADIPIS',
  },
  {
    image: 'https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?w=400&h=300&fit=crop',
    title: 'IPSUM DOLOR SIT AMET',
  },
];

const ServicesSection = () => {
  return (
    <Box
      sx={{
        bgcolor: '#d32f2f',
        py: 8,
        position: 'relative',
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0 L100 0 L100 100 L0 100 Z\' fill=\'none\' stroke=\'rgba(255,255,255,0.05)\' stroke-width=\'1\'/%3E%3C/svg%3E")',
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          sx={{
            textAlign: 'center',
            color: 'white',
            fontWeight: 700,
            mb: 6,
            fontSize: { xs: '2rem', md: '2.5rem' },
          }}
        >
          OUR SERVICES
        </Typography>

        <Box sx={{ position: 'relative' }}>
          <Swiper
            modules={[Navigation]}
            spaceBetween={30}
            slidesPerView={3}
            navigation={{
              prevEl: '.services-prev',
              nextEl: '.services-next',
            }}
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {services.map((service, index) => (
              <SwiperSlide key={index}>
                <Box
                  sx={{
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: 2,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    '&:hover img': {
                      transform: 'scale(1.05)',
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={service.image}
                    alt={service.title}
                    sx={{
                      width: '100%',
                      height: 250,
                      objectFit: 'cover',
                      transition: 'transform 0.3s',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      bgcolor: 'rgba(211, 47, 47, 0.95)',
                      color: 'white',
                      py: 2,
                      px: 2,
                      textAlign: 'center',
                    }}
                  >
                    <Typography sx={{ fontWeight: 600, fontSize: '1rem' }}>
                      {service.title}
                    </Typography>
                  </Box>
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>

          <IconButton
            className="services-prev"
            sx={{
              position: 'absolute',
              left: -60,
              top: '50%',
              transform: 'translateY(-50%)',
              bgcolor: 'white',
              color: '#d32f2f',
              zIndex: 10,
              '&:hover': { bgcolor: '#f5f5f5' },
            }}
          >
            <ArrowBackIosNewIcon />
          </IconButton>
          <IconButton
            className="services-next"
            sx={{
              position: 'absolute',
              right: -60,
              top: '50%',
              transform: 'translateY(-50%)',
              bgcolor: 'white',
              color: '#d32f2f',
              zIndex: 10,
              '&:hover': { bgcolor: '#f5f5f5' },
            }}
          >
            <ArrowForwardIosIcon />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
};

export default ServicesSection;
