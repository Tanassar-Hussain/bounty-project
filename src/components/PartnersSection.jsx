import { Box, Container, IconButton, Typography } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import 'swiper/css';

const partners = [
  { name: 'PlaquCare', logo: '🌊' },
  { name: 'AQUA', logo: '💧' },
  { name: 'Company Name', logo: '🚰' },
  { name: 'AQUA', logo: '💦' },
  { name: 'Company Name', logo: '🌊' },
  { name: 'Global Solution', logo: '💧' },
  { name: 'Company Name', logo: '🚿' },
];

const PartnersSection = () => {
  return (
    <Box sx={{ bgcolor: '#f5f5f5', py: 6 }}>
      <Container maxWidth="lg">
        <Box sx={{ position: 'relative' }}>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={40}
            slidesPerView={5}
            navigation={{
              prevEl: '.partners-prev',
              nextEl: '.partners-next',
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            breakpoints={{
              320: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 5 },
            }}
          >
            {partners.map((partner, index) => (
              <SwiperSlide key={index}>
                <Box
                  sx={{
                    textAlign: 'center',
                    py: 3,
                    opacity: 0.6,
                    transition: 'opacity 0.3s',
                    '&:hover': { opacity: 1 },
                  }}
                >
                  <Typography sx={{ fontSize: '3rem', mb: 1 }}>
                    {partner.logo}
                  </Typography>
                  <Typography
                    sx={{
                      color: '#666',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                    }}
                  >
                    {partner.name}
                  </Typography>
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>

          <IconButton
            className="partners-prev"
            sx={{
              position: 'absolute',
              left: -20,
              top: '50%',
              transform: 'translateY(-50%)',
              bgcolor: 'white',
              color: '#666',
              zIndex: 10,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              '&:hover': { bgcolor: '#f5f5f5' },
            }}
          >
            <ArrowBackIosNewIcon />
          </IconButton>
          <IconButton
            className="partners-next"
            sx={{
              position: 'absolute',
              right: -20,
              top: '50%',
              transform: 'translateY(-50%)',
              bgcolor: 'white',
              color: '#666',
              zIndex: 10,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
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

export default PartnersSection;
