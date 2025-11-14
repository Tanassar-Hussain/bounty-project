import { Box, Card, CardContent, Typography, Grid } from '@mui/material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const salesData = [
  { month: 'Jan', sales: 4200, orders: 45 },
  { month: 'Feb', sales: 3800, orders: 38 },
  { month: 'Mar', sales: 5100, orders: 52 },
  { month: 'Apr', sales: 4600, orders: 48 },
  { month: 'May', sales: 5800, orders: 61 },
  { month: 'Jun', sales: 6200, orders: 65 },
];

const productData = [
  { name: '500ml', value: 65, color: '#d32f2f' },
  { name: '1.5L', value: 35, color: '#f44336' },
];

const topProducts = [
  { product: '500ml Bottle', sales: 1240, revenue: 62000 },
  { product: '1.5L Bottle', sales: 680, revenue: 68000 },
];

function Analytics() {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: '#d32f2f' }}>
        Sales Analytics
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                Sales Overview
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="#d32f2f"
                    strokeWidth={3}
                    name="Sales (Rs)"
                  />
                  <Line
                    type="monotone"
                    dataKey="orders"
                    stroke="#f44336"
                    strokeWidth={3}
                    name="Orders"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                Product Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={productData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {productData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                Monthly Revenue
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="sales" fill="#d32f2f" name="Revenue (Rs)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                Top Products
              </Typography>
              {topProducts.map((product, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    p: 2,
                    mb: 2,
                    bgcolor: '#f5f5f5',
                    borderRadius: 2,
                    borderLeft: '4px solid #d32f2f',
                  }}
                >
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {product.product}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {product.sales} units sold
                    </Typography>
                  </Box>
                  <Typography variant="h6" sx={{ color: '#d32f2f', fontWeight: 700 }}>
                    Rs {product.revenue.toLocaleString()}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                Performance Metrics
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box
                  sx={{
                    p: 2,
                    bgcolor: '#d32f2f10',
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="body2" color="textSecondary">
                    Average Order Value
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#d32f2f', mt: 1 }}>
                    Rs 193
                  </Typography>
                </Box>
                <Box
                  sx={{
                    p: 2,
                    bgcolor: '#f4433610',
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="body2" color="textSecondary">
                    Customer Retention Rate
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#f44336', mt: 1 }}>
                    78%
                  </Typography>
                </Box>
                <Box
                  sx={{
                    p: 2,
                    bgcolor: '#ff572210',
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="body2" color="textSecondary">
                    Monthly Growth
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#ff5722', mt: 1 }}>
                    +12.5%
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Analytics;
