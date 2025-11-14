import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Divider,
  Grid,
  Paper,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import { useCart } from '../context/CartContext';

function Cart() {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeItem, getCartTotal } = useCart();

  const handleCheckout = () => {
    alert('Proceeding to checkout...');
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <IconButton onClick={() => navigate('/')}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#d32f2f' }}>
          Shopping Cart
        </Typography>
      </Box>

      {cart.length === 0 ? (
        <Card>
          <CardContent>
            <Box sx={{ textAlign: 'center', py: 6 }}>
              <ShoppingCartIcon sx={{ fontSize: 80, color: '#d32f2f', mb: 2, opacity: 0.3 }} />
              <Typography variant="h5" sx={{ mb: 2, color: '#757575' }}>
                Your cart is empty
              </Typography>
              <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
                Add some products to get started!
              </Typography>
              <Button
                variant="contained"
                color="primary"
                onClick={() => navigate('/')}
              >
                Browse Products
              </Button>
            </Box>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                {cart.map((item, index) => (
                  <Box key={item.id}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        py: 2,
                      }}
                    >
                      <Box sx={{ fontSize: 48 }}>{item.icon}</Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {item.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#d32f2f', fontWeight: 600 }}>
                          {item.size}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          Rs {item.price} each
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <IconButton
                          size="small"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          sx={{
                            bgcolor: '#f5f5f5',
                            '&:hover': { bgcolor: '#d32f2f', color: 'white' },
                          }}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography
                          sx={{
                            minWidth: 40,
                            textAlign: 'center',
                            fontWeight: 600,
                            fontSize: 18,
                          }}
                        >
                          {item.quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          sx={{
                            bgcolor: '#f5f5f5',
                            '&:hover': { bgcolor: '#d32f2f', color: 'white' },
                          }}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, minWidth: 100, textAlign: 'right' }}
                      >
                        Rs {item.price * item.quantity}
                      </Typography>
                      <IconButton
                        color="error"
                        onClick={() => removeItem(item.id)}
                        sx={{
                          '&:hover': { bgcolor: '#d32f2f10' },
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                    {index < cart.length - 1 && <Divider />}
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ position: 'sticky', top: 80 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  Order Summary
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body1" color="textSecondary">
                      Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      Rs {getCartTotal()}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body1" color="textSecondary">
                      Delivery Fee
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600, color: '#4caf50' }}>
                      FREE
                    </Typography>
                  </Box>
                  <Divider />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Total
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#d32f2f' }}>
                      Rs {getCartTotal()}
                    </Typography>
                  </Box>
                </Box>
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  size="large"
                  startIcon={<ShoppingBagIcon />}
                  onClick={handleCheckout}
                  sx={{ mb: 2, fontWeight: 600 }}
                >
                  Proceed to Checkout
                </Button>
                <Button
                  variant="outlined"
                  color="primary"
                  fullWidth
                  onClick={() => navigate('/')}
                >
                  Continue Shopping
                </Button>
              </CardContent>
            </Card>

            <Paper sx={{ mt: 2, p: 2, bgcolor: '#d32f2f10', border: '1px solid #d32f2f30' }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#d32f2f', mb: 1 }}>
                Free Delivery
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Enjoy free delivery on all orders. Fresh mineral water delivered to your doorstep!
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}

export default Cart;
