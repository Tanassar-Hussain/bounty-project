import { Card, CardContent, Typography, Box } from '@mui/material';

const VolumeCard = ({ volume, percentage, price, selected, onClick }) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        bgcolor: selected ? '#d32f2f' : 'white',
        color: selected ? 'white' : '#212121',
        border: selected ? 'none' : '2px solid #e0e0e0',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: selected ? '0 8px 20px rgba(211, 47, 47, 0.3)' : '0 8px 20px rgba(0,0,0,0.1)',
          borderColor: selected ? 'transparent' : '#d32f2f',
        },
      }}
    >
      <CardContent sx={{ textAlign: 'center', py: 2 }}>
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            mb: 0.5,
            opacity: 0.8,
            fontSize: '0.75rem',
          }}
        >
          volume
        </Typography>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 0.5,
          }}
        >
          {volume}
        </Typography>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            fontSize: '1.5rem',
          }}
        >
          {percentage}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            mt: 1,
            fontSize: '0.8rem',
            fontWeight: 500,
          }}
        >
          Rs {price}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default VolumeCard;
