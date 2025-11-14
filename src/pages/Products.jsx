import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  TextField,
  InputAdornment,
  Snackbar,
  Alert,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LocalDrinkIcon from '@mui/icons-material/LocalDrink';
import { useCart } from '../context/CartContext';

const products = [
  {
    id: 1,
    name: 'Gaza Mineral Water',
    size: '500ml',
    price: 50,
    icon: '💧',
    description: 'Pure mineral water in convenient 500ml bottles',
    stock: 1200,
  },
  {
    id: 2,
    name: 'Gaza Mineral Water',
    size: '1.5 Liter',
    price: 100,
    icon: '🚰',
    description: 'Family size 1.5L mineral water bottles',
    stock: 450,
  },
];

function Products() {
  const [searchTerm, setSearchTerm] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [addedProduct, setAddedProduct] = useState('');
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedProduct(product.name + ' ' + product.size);
    setSnackbarOpen(true);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.size.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 700, color: '#d32f2f' }}>
          Our Products
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Premium quality mineral water for your health and wellness
        </Typography>
      </Box>

      <Card sx={{ mb: 3, bgcolor: '#d32f2f10', border: '2px solid #d32f2f20' }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <LocalDrinkIcon sx={{ fontSize: 40, color: '#d32f2f' }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#d32f2f' }}>
                Welcome to Gaza Mineral Water
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Fresh, pure, and healthy mineral water delivered to your doorstep
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Grid container spacing={3}>
        {filteredProducts.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card
              className="hover:shadow-xl transition-shadow"
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                border: '2px solid transparent',
                '&:hover': {
                  borderColor: '#d32f2f20',
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box
                  sx={{
                    textAlign: 'center',
                    fontSize: 80,
                    mb: 2,
                  }}
                >
                  {product.icon}
                </Box>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 600, textAlign: 'center', mb: 1 }}
                >
                  {product.name}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#d32f2f',
                    fontWeight: 700,
                    textAlign: 'center',
                    mb: 2,
                  }}
                >
                  {product.size}
                </Typography>
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ textAlign: 'center', mb: 2 }}
                >
                  {product.description}
                </Typography>
                <Box
                  sx={{
                    bgcolor: '#f5f5f5',
                    p: 1,
                    borderRadius: 1,
                    mb: 2,
                    textAlign: 'center',
                  }}
                >
                  <Typography variant="caption" color="textSecondary">
                    In Stock: {product.stock} units
                  </Typography>
                </Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    textAlign: 'center',
                    color: '#d32f2f',
                    mb: 2,
                  }}
                >
                  Rs {product.price}
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  size="large"
                  startIcon={<ShoppingCartIcon />}
                  onClick={() => handleAddToCart(product)}
                  sx={{ fontWeight: 600 }}
                >
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filteredProducts.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="textSecondary">
            No products found matching "{searchTerm}"
          </Typography>
        </Box>
      )}

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="success" sx={{ width: '100%' }}>
          {addedProduct} added to cart!
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Products;
