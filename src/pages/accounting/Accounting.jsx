import React, { useState } from 'react'
import {
    Box,
    Card,
    CardContent,
    Typography,
    Button,
    Grid,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    IconButton,
    Chip,
    Avatar,
    Tabs,
    Tab,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Divider,
} from '@mui/material'
import {
    AccountBalance,
    Add,
    Edit,
    Delete,
    Payment,
    Receipt,
    TrendingUp,
    TrendingDown,
    AttachMoney,
    CreditCard,
    MoneyOff,
    Visibility,
} from '@mui/icons-material'

const Accounting = () => {
    const [tabValue, setTabValue] = useState(0)
    const [paymentDialog, setPaymentDialog] = useState(false)
    const [expenseDialog, setExpenseDialog] = useState(false)
    const [selectedTransaction, setSelectedTransaction] = useState(null)
    const [paymentForm, setPaymentForm] = useState({
        bookingId: '',
        amount: '',
        method: 'cash',
        description: '',
        type: 'received',
    })
    const [expenseForm, setExpenseForm] = useState({
        category: '',
        amount: '',
        description: '',
        vendor: '',
        receipt: '',
    })

    // Mock data for payments
    const [payments] = useState([
        {
            id: 1,
            bookingId: 'BK001',
            clientName: 'Sonam Wangdu',
            amount: 10000,
            type: 'advance',
            method: 'cash',
            status: 'completed',
            date: '2024-01-10',
            description: 'Advance payment for wedding booking',
        },
        {
            id: 2,
            bookingId: 'BK001',
            clientName: 'Sonam Wangdu',
            amount: 12500,
            type: 'balance',
            method: 'upi',
            status: 'completed',
            date: '2024-01-15',
            description: 'Final payment for wedding booking',
        },
        {
            id: 3,
            bookingId: 'BK002',
            clientName: 'Tenzin Norbu',
            amount: 2000,
            type: 'advance',
            method: 'card',
            status: 'completed',
            date: '2024-01-12',
            description: 'Advance payment for corporate event',
        },
        {
            id: 4,
            bookingId: 'BK003',
            clientName: 'Dolma Angmo',
            amount: 8500,
            type: 'full',
            method: 'bank_transfer',
            status: 'completed',
            date: '2024-01-05',
            description: 'Full payment for birthday party',
        },
    ])

    // Mock data for expenses
    const [expenses] = useState([
        {
            id: 1,
            category: 'Equipment Purchase',
            amount: 45000,
            vendor: 'Audio Pro Suppliers',
            description: 'New sound system equipment',
            date: '2024-01-08',
            receipt: 'RCP001.pdf',
            approvedBy: 'Owner',
        },
        {
            id: 2,
            category: 'Maintenance',
            amount: 3500,
            vendor: 'Tech Repair Service',
            description: 'Projector repair and calibration',
            date: '2024-01-12',
            receipt: 'RCP002.pdf',
            approvedBy: 'Manager',
        },
        {
            id: 3,
            category: 'Transportation',
            amount: 2800,
            vendor: 'Ladakh Transport Co.',
            description: 'Item delivery to Nubra Valley',
            date: '2024-01-14',
            receipt: 'RCP003.pdf',
            approvedBy: 'Manager',
        },
        {
            id: 4,
            category: 'Office Supplies',
            amount: 1200,
            vendor: 'Stationery World',
            description: 'Receipt books and office materials',
            date: '2024-01-15',
            receipt: 'RCP004.pdf',
            approvedBy: 'Staff',
        },
    ])

    // Mock financial summary
    const financialSummary = {
        totalRevenue: payments.reduce((sum, p) => sum + p.amount, 0),
        totalExpenses: expenses.reduce((sum, e) => sum + e.amount, 0),
        netProfit: payments.reduce((sum, p) => sum + p.amount, 0) - expenses.reduce((sum, e) => sum + e.amount, 0),
        pendingPayments: 15300, // Mock pending payments
        monthlyRevenue: 68000, // Mock monthly revenue
        monthlyExpenses: 25000, // Mock monthly expenses
    }

    const paymentMethods = [
        { value: 'cash', label: 'Cash' },
        { value: 'card', label: 'Credit/Debit Card' },
        { value: 'upi', label: 'UPI' },
        { value: 'bank_transfer', label: 'Bank Transfer' },
        { value: 'cheque', label: 'Cheque' },
    ]

    const expenseCategories = [
        'Equipment Purchase',
        'Maintenance',
        'Transportation',
        'Office Supplies',
        'Marketing',
        'Insurance',
        'Utilities',
        'Staff Salary',
        'Other',
    ]

    const handleOpenPaymentDialog = (payment = null) => {
        if (payment) {
            setSelectedTransaction(payment)
            setPaymentForm({
                bookingId: payment.bookingId,
                amount: payment.amount.toString(),
                method: payment.method,
                description: payment.description,
                type: payment.type,
            })
        } else {
            setSelectedTransaction(null)
            setPaymentForm({
                bookingId: '',
                amount: '',
                method: 'cash',
                description: '',
                type: 'received',
            })
        }
        setPaymentDialog(true)
    }

    const handleOpenExpenseDialog = (expense = null) => {
        if (expense) {
            setExpenseForm({
                category: expense.category,
                amount: expense.amount.toString(),
                description: expense.description,
                vendor: expense.vendor,
                receipt: expense.receipt,
            })
        } else {
            setExpenseForm({
                category: '',
                amount: '',
                description: '',
                vendor: '',
                receipt: '',
            })
        }
        setExpenseDialog(true)
    }

    const handleSavePayment = () => {
        console.log('Saving payment:', paymentForm)
        setPaymentDialog(false)
    }

    const handleSaveExpense = () => {
        console.log('Saving expense:', expenseForm)
        setExpenseDialog(false)
    }

    const getPaymentMethodIcon = (method) => {
        switch (method) {
            case 'cash': return <AttachMoney />
            case 'card': return <CreditCard />
            case 'upi': return <Payment />
            case 'bank_transfer': return <AccountBalance />
            default: return <Payment />
        }
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return 'success'
            case 'pending': return 'warning'
            case 'failed': return 'error'
            default: return 'default'
        }
    }

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Accounting & Finance
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Manage payments, expenses, and financial reports
                    </Typography>
                </Box>
                <Box display="flex" gap={2}>
                    <Button
                        variant="contained"
                        startIcon={<Payment />}
                        onClick={() => handleOpenPaymentDialog()}
                        color="primary"
                    >
                        Record Payment
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Receipt />}
                        onClick={() => handleOpenExpenseDialog()}
                    >
                        Add Expense
                    </Button>
                </Box>
            </Box>

            {/* Financial Overview Cards */}
            <Grid container spacing={3} mb={4}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <Typography color="textSecondary" gutterBottom variant="body2">
                                        Total Revenue
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                        ₹{financialSummary.totalRevenue.toLocaleString()}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'success.main', width: 56, height: 56 }}>
                                    <TrendingUp />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <Typography color="textSecondary" gutterBottom variant="body2">
                                        Total Expenses
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'error.main' }}>
                                        ₹{financialSummary.totalExpenses.toLocaleString()}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'error.main', width: 56, height: 56 }}>
                                    <TrendingDown />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <Typography color="textSecondary" gutterBottom variant="body2">
                                        Net Profit
                                    </Typography>
                                    <Typography 
                                        variant="h4" 
                                        sx={{ 
                                            fontWeight: 'bold', 
                                            color: financialSummary.netProfit >= 0 ? 'primary.main' : 'error.main' 
                                        }}
                                    >
                                        ₹{Math.abs(financialSummary.netProfit).toLocaleString()}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                                    <AccountBalance />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <Typography color="textSecondary" gutterBottom variant="body2">
                                        Pending Payments
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                        ₹{financialSummary.pendingPayments.toLocaleString()}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'warning.main', width: 56, height: 56 }}>
                                    <MoneyOff />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Tabs */}
            <Card elevation={2} sx={{ mb: 3 }}>
                <CardContent>
                    <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
                        <Tab label="Payments" />
                        <Tab label="Expenses" />
                        <Tab label="Financial Summary" />
                    </Tabs>
                </CardContent>
            </Card>

            {/* Tab Content */}
            {tabValue === 0 && (
                <Card elevation={2}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            Payment Records
                        </Typography>
                        <TableContainer component={Paper} elevation={0}>
                            <Table>
                                <TableHead>
                                    <TableRow sx={{ bgcolor: 'grey.50' }}>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Payment Details</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Client</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Amount</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Method</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Type</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {payments.map((payment) => (
                                        <TableRow key={payment.id} hover>
                                            <TableCell>
                                                <Box>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                                                        {payment.bookingId}
                                                    </Typography>
                                                    <Typography variant="body2" color="textSecondary">
                                                        {new Date(payment.date).toLocaleDateString()}
                                                    </Typography>
                                                    <Typography variant="caption" color="textSecondary">
                                                        {payment.description}
                                                    </Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                    {payment.clientName}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                                    ₹{payment.amount.toLocaleString()}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Box display="flex" alignItems="center">
                                                    {getPaymentMethodIcon(payment.method)}
                                                    <Typography variant="body2" sx={{ ml: 1 }}>
                                                        {paymentMethods.find(m => m.value === payment.method)?.label}
                                                    </Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Chip 
                                                    label={payment.type} 
                                                    color="primary"
                                                    variant="outlined"
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Chip 
                                                    label={payment.status} 
                                                    color={getStatusColor(payment.status)}
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <IconButton size="small" color="primary">
                                                    <Visibility />
                                                </IconButton>
                                                <IconButton 
                                                    size="small" 
                                                    onClick={() => handleOpenPaymentDialog(payment)}
                                                    color="primary"
                                                >
                                                    <Edit />
                                                </IconButton>
                                                <IconButton size="small" color="primary">
                                                    <Receipt />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </CardContent>
                </Card>
            )}

            {tabValue === 1 && (
                <Card elevation={2}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            Expense Records
                        </Typography>
                        <TableContainer component={Paper} elevation={0}>
                            <Table>
                                <TableHead>
                                    <TableRow sx={{ bgcolor: 'grey.50' }}>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Expense Details</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Vendor</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Amount</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Receipt</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Approved By</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {expenses.map((expense) => (
                                        <TableRow key={expense.id} hover>
                                            <TableCell>
                                                <Box>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                                                        {expense.description}
                                                    </Typography>
                                                    <Typography variant="body2" color="textSecondary">
                                                        {new Date(expense.date).toLocaleDateString()}
                                                    </Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Chip 
                                                    label={expense.category} 
                                                    color="secondary"
                                                    variant="outlined"
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2">
                                                    {expense.vendor}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'error.main' }}>
                                                    ₹{expense.amount.toLocaleString()}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                                                    {expense.receipt}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2">
                                                    {expense.approvedBy}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <IconButton size="small" color="primary">
                                                    <Visibility />
                                                </IconButton>
                                                <IconButton 
                                                    size="small" 
                                                    onClick={() => handleOpenExpenseDialog(expense)}
                                                    color="primary"
                                                >
                                                    <Edit />
                                                </IconButton>
                                                <IconButton size="small" color="error">
                                                    <Delete />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </CardContent>
                </Card>
            )}

            {tabValue === 2 && (
                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Monthly Financial Summary
                                </Typography>
                                <List>
                                    <ListItem>
                                        <ListItemAvatar>
                                            <Avatar sx={{ bgcolor: 'success.main' }}>
                                                <TrendingUp />
                                            </Avatar>
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary="Monthly Revenue"
                                            secondary={`₹${financialSummary.monthlyRevenue.toLocaleString()}`}
                                        />
                                    </ListItem>
                                    <Divider />
                                    <ListItem>
                                        <ListItemAvatar>
                                            <Avatar sx={{ bgcolor: 'error.main' }}>
                                                <TrendingDown />
                                            </Avatar>
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary="Monthly Expenses"
                                            secondary={`₹${financialSummary.monthlyExpenses.toLocaleString()}`}
                                        />
                                    </ListItem>
                                    <Divider />
                                    <ListItem>
                                        <ListItemAvatar>
                                            <Avatar sx={{ bgcolor: 'primary.main' }}>
                                                <AccountBalance />
                                            </Avatar>
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary="Monthly Profit"
                                            secondary={`₹${(financialSummary.monthlyRevenue - financialSummary.monthlyExpenses).toLocaleString()}`}
                                        />
                                    </ListItem>
                                </List>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Payment Method Breakdown
                                </Typography>
                                <List>
                                    {paymentMethods.map((method) => {
                                        const methodPayments = payments.filter(p => p.method === method.value)
                                        const totalAmount = methodPayments.reduce((sum, p) => sum + p.amount, 0)
                                        
                                        if (totalAmount === 0) return null
                                        
                                        return (
                                            <ListItem key={method.value}>
                                                <ListItemAvatar>
                                                    <Avatar sx={{ bgcolor: 'secondary.main' }}>
                                                        {getPaymentMethodIcon(method.value)}
                                                    </Avatar>
                                                </ListItemAvatar>
                                                <ListItemText
                                                    primary={method.label}
                                                    secondary={`₹${totalAmount.toLocaleString()} (${methodPayments.length} transactions)`}
                                                />
                                            </ListItem>
                                        )
                                    })}
                                </List>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            )}

            {/* Payment Dialog */}
            <Dialog open={paymentDialog} onClose={() => setPaymentDialog(false)} maxWidth="md" fullWidth>
                <DialogTitle>
                    {selectedTransaction ? 'Edit Payment' : 'Record New Payment'}
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Booking ID"
                                value={paymentForm.bookingId}
                                onChange={(e) => setPaymentForm({ ...paymentForm, bookingId: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Amount"
                                type="number"
                                value={paymentForm.amount}
                                onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Payment Method</InputLabel>
                                <Select
                                    value={paymentForm.method}
                                    label="Payment Method"
                                    onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })}
                                >
                                    {paymentMethods.map((method) => (
                                        <MenuItem key={method.value} value={method.value}>
                                            {method.label}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Payment Type</InputLabel>
                                <Select
                                    value={paymentForm.type}
                                    label="Payment Type"
                                    onChange={(e) => setPaymentForm({ ...paymentForm, type: e.target.value })}
                                >
                                    <MenuItem value="advance">Advance</MenuItem>
                                    <MenuItem value="balance">Balance</MenuItem>
                                    <MenuItem value="full">Full Payment</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Description"
                                multiline
                                rows={2}
                                value={paymentForm.description}
                                onChange={(e) => setPaymentForm({ ...paymentForm, description: e.target.value })}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setPaymentDialog(false)}>Cancel</Button>
                    <Button 
                        onClick={handleSavePayment} 
                        variant="contained"
                        disabled={!paymentForm.bookingId || !paymentForm.amount}
                    >
                        {selectedTransaction ? 'Update' : 'Record'} Payment
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Expense Dialog */}
            <Dialog open={expenseDialog} onClose={() => setExpenseDialog(false)} maxWidth="md" fullWidth>
                <DialogTitle>Add New Expense</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Category</InputLabel>
                                <Select
                                    value={expenseForm.category}
                                    label="Category"
                                    onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                                >
                                    {expenseCategories.map((category) => (
                                        <MenuItem key={category} value={category}>
                                            {category}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Amount"
                                type="number"
                                value={expenseForm.amount}
                                onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Vendor/Supplier"
                                value={expenseForm.vendor}
                                onChange={(e) => setExpenseForm({ ...expenseForm, vendor: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Description"
                                multiline
                                rows={2}
                                value={expenseForm.description}
                                onChange={(e) => setExpenseForm({ ...expenseForm, description: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Receipt/Invoice Number"
                                value={expenseForm.receipt}
                                onChange={(e) => setExpenseForm({ ...expenseForm, receipt: e.target.value })}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setExpenseDialog(false)}>Cancel</Button>
                    <Button 
                        onClick={handleSaveExpense} 
                        variant="contained"
                        disabled={!expenseForm.category || !expenseForm.amount}
                    >
                        Add Expense
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default Accounting
