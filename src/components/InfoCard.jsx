import { Box, Typography, Card, CardContent } from '@mui/material';

const InfoCard = ({ value, label, sublabel }) => {
  return (
    <Card
      sx={{
        bgcolor: 'white',
        border: '2px solid #f5f5f5',
        borderRadius: 3,
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      }}
    >
      <CardContent sx={{ py: 2, px: 2.5 }}>
        {label && (
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              color: '#757575',
              fontSize: '0.7rem',
              mb: 0.5,
            }}
          >
            {label}
          </Typography>
        )}
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: '#212121',
            fontSize: '1.5rem',
          }}
        >
          {value}
        </Typography>
        {sublabel && (
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              color: '#757575',
              fontSize: '0.65rem',
              mt: 0.3,
            }}
          >
            {sublabel}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default InfoCard;
