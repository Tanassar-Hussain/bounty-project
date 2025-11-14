import { Box, Button } from '@mui/material';

const Navigation = () => {
  const menuItems = ['Home', 'About', 'Blog', 'News'];

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 3,
        alignItems: 'center',
        mb: 4,
      }}
    >
      {menuItems.map((item, index) => (
        <Button
          key={item}
          sx={{
            color: index === 0 ? '#d32f2f' : '#757575',
            bgcolor: index === 0 ? '#d32f2f15' : 'transparent',
            px: 3,
            py: 1,
            borderRadius: 3,
            fontWeight: index === 0 ? 600 : 400,
            textTransform: 'capitalize',
            fontSize: '0.95rem',
            '&:hover': {
              bgcolor: '#d32f2f10',
              color: '#d32f2f',
            },
          }}
        >
          {item}
        </Button>
      ))}
    </Box>
  );
};

export default Navigation;
