import { Grid, Card, CardContent, Typography, Box, Paper } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import InventoryIcon from '@mui/icons-material/Inventory';
import PeopleIcon from '@mui/icons-material/People';
import { useCart } from '../context/CartContext';

const StatCard = ({ title, value, icon, color, trend }) => (
  <Card className="hover:shadow-lg transition-shadow">
    <CardContent>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography color="textSecondary" gutterBottom variant="body2">
            {title}
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, color: color, mb: 1 }}>
            {value}
          </Typography>
          {trend && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <TrendingUpIcon sx={{ fontSize: 16, color: '#4caf50' }} />
              <Typography variant="caption" sx={{ color: '#4caf50' }}>
                {trend}
              </Typography>
            </Box>
          )}
        </Box>
        <Box sx={{
          bgcolor: `${color}15`,
          borderRadius: 2,
          p: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

function Dashboard() {
  const { getCartTotal, getCartCount } = useCart();

  const stats = [
    {
      title: 'Total Sales',
      value: 'Rs 45,230',
      icon: <TrendingUpIcon sx={{ fontSize: 32, color: '#d32f2f' }} />,
      color: '#d32f2f',
      trend: '+12.5% from last month'
    },
    {
      title: 'Orders',
      value: '234',
      icon: <ShoppingCartIcon sx={{ fontSize: 32, color: '#ff5722' }} />,
      color: '#ff5722',
      trend: '+8.2% from last month'
    },
    {
      title: 'Products',
      value: '2',
      icon: <InventoryIcon sx={{ fontSize: 32, color: '#f44336' }} />,
      color: '#f44336',
    },
    {
      title: 'Customers',
      value: '156',
      icon: <PeopleIcon sx={{ fontSize: 32, color: '#e91e63' }} />,
      color: '#e91e63',
      trend: '+5.7% from last month'
    },
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'John Doe', product: '500ml', quantity: 24, amount: 1200, status: 'Delivered' },
    { id: '#ORD-002', customer: 'Jane Smith', product: '1.5L', quantity: 12, amount: 1200, status: 'Processing' },
    { id: '#ORD-003', customer: 'Mike Johnson', product: '500ml', quantity: 48, amount: 2400, status: 'Pending' },
    { id: '#ORD-004', customer: 'Sarah Williams', product: '1.5L', quantity: 6, amount: 600, status: 'Delivered' },
  ];

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: '#d32f2f' }}>
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard {...stat} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Recent Orders
              </Typography>
              <Box sx={{ overflowX: 'auto' }}>
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Order ID</th>
                      <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Customer</th>
                      <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Product</th>
                      <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Quantity</th>
                      <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Amount</th>
                      <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-2 text-sm">{order.id}</td>
                        <td className="py-3 px-2 text-sm">{order.customer}</td>
                        <td className="py-3 px-2 text-sm">{order.product}</td>
                        <td className="py-3 px-2 text-sm">{order.quantity}</td>
                        <td className="py-3 px-2 text-sm font-semibold">Rs {order.amount}</td>
                        <td className="py-3 px-2">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Current Cart
              </Typography>
              <Box sx={{ textAlign: 'center', py: 3 }}>
                <ShoppingCartIcon sx={{ fontSize: 48, color: '#d32f2f', mb: 2 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#d32f2f' }}>
                  {getCartCount()} Items
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                  Total: Rs {getCartTotal()}
                </Typography>
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Quick Stats
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="textSecondary">Today's Sales</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>Rs 2,450</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="textSecondary">This Week</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>Rs 12,340</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="textSecondary">This Month</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>Rs 45,230</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Dashboard;
