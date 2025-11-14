import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';

const orders = [
  {
    id: '#ORD-001',
    date: '2024-11-10',
    customer: 'John Doe',
    items: [{ product: '500ml', quantity: 24 }],
    total: 1200,
    status: 'Delivered',
  },
  {
    id: '#ORD-002',
    date: '2024-11-11',
    customer: 'Jane Smith',
    items: [{ product: '1.5L', quantity: 12 }],
    total: 1200,
    status: 'Processing',
  },
  {
    id: '#ORD-003',
    date: '2024-11-12',
    customer: 'Mike Johnson',
    items: [{ product: '500ml', quantity: 48 }],
    total: 2400,
    status: 'Pending',
  },
  {
    id: '#ORD-004',
    date: '2024-11-12',
    customer: 'Sarah Williams',
    items: [{ product: '1.5L', quantity: 6 }],
    total: 600,
    status: 'Delivered',
  },
  {
    id: '#ORD-005',
    date: '2024-11-13',
    customer: 'David Brown',
    items: [{ product: '500ml', quantity: 12 }, { product: '1.5L', quantity: 6 }],
    total: 1200,
    status: 'Processing',
  },
  {
    id: '#ORD-006',
    date: '2024-11-13',
    customer: 'Emily Davis',
    items: [{ product: '1.5L', quantity: 24 }],
    total: 2400,
    status: 'Cancelled',
  },
];

const getStatusColor = (status) => {
  switch (status) {
    case 'Delivered':
      return 'success';
    case 'Processing':
      return 'info';
    case 'Pending':
      return 'warning';
    case 'Cancelled':
      return 'error';
    default:
      return 'default';
  }
};

function Orders() {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: '#d32f2f' }}>
        Order History
      </Typography>

      <Card>
        <CardContent>
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell sx={{ fontWeight: 600 }}>Order ID</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Customer</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Items</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Total</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.map((order) => (
                  <TableRow
                    key={order.id}
                    sx={{ '&:hover': { bgcolor: '#fafafa' } }}
                  >
                    <TableCell sx={{ fontWeight: 600, color: '#d32f2f' }}>
                      {order.id}
                    </TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>
                      {order.items.map((item, idx) => (
                        <Typography key={idx} variant="body2">
                          {item.product} x{item.quantity}
                        </Typography>
                      ))}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Rs {order.total}</TableCell>
                    <TableCell>
                      <Chip
                        label={order.status}
                        color={getStatusColor(order.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton size="small" color="primary">
                        <VisibilityIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Orders;
