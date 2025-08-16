import React, { useState } from 'react'
import {
    Box,
    Card,
    CardContent,
    Typography,
    Button,
    Grid,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    Avatar,
    Tabs,
    Tab,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Divider,
} from '@mui/material'
import {
    Assessment,
    TrendingUp,
    TrendingDown,
    PieChart,
    BarChart,
    Download,
    Print,
    DateRange,
    Business,
    People,
    Inventory,
    AccountBalance,
} from '@mui/icons-material'

const Reports = () => {
    const [tabValue, setTabValue] = useState(0)
    const [dateRange, setDateRange] = useState({
        startDate: '2024-01-01',
        endDate: '2024-01-31',
    })
    const [reportType, setReportType] = useState('monthly')
    const [selectedBranch, setSelectedBranch] = useState('all')

    // Mock data for reports
    const bookingReports = {
        totalBookings: 48,
        completedBookings: 35,
        activeBookings: 8,
        cancelledBookings: 5,
        averageBookingValue: 8750,
        topItems: [
            { name: 'Wedding Chair Set', bookings: 12, revenue: 24000 },
            { name: 'Sound System Pro', bookings: 8, revenue: 28000 },
            { name: 'LED Stage Lighting', bookings: 6, revenue: 15000 },
            { name: 'Round Tables', bookings: 10, revenue: 8000 },
        ],
        monthlyTrend: [
            { month: 'Jan', bookings: 48, revenue: 420000 },
            { month: 'Dec', bookings: 42, revenue: 378000 },
            { month: 'Nov', bookings: 38, revenue: 342000 },
        ]
    }

    const financialReports = {
        totalRevenue: 420000,
        totalExpenses: 125000,
        netProfit: 295000,
        profitMargin: 70.2,
        revenueByCategory: [
            { category: 'Furniture', amount: 180000, percentage: 42.8 },
            { category: 'Audio/Video', amount: 150000, percentage: 35.7 },
            { category: 'Lighting', amount: 60000, percentage: 14.3 },
            { category: 'Decorations', amount: 30000, percentage: 7.1 },
        ],
        expenseByCategory: [
            { category: 'Equipment Purchase', amount: 65000, percentage: 52.0 },
            { category: 'Maintenance', amount: 25000, percentage: 20.0 },
            { category: 'Transportation', amount: 20000, percentage: 16.0 },
            { category: 'Office Supplies', amount: 15000, percentage: 12.0 },
        ]
    }

    const clientReports = {
        totalClients: 89,
        newClients: 12,
        repeatClients: 77,
        topClients: [
            { name: 'Rigzin Dorje', bookings: 8, spent: 95000, type: 'Business' },
            { name: 'Sonam Wangdu', bookings: 6, spent: 72000, type: 'Individual' },
            { name: 'Tenzin Norbu', bookings: 5, spent: 58000, type: 'Business' },
            { name: 'Dolma Angmo', bookings: 4, spent: 42000, type: 'Individual' },
        ],
        clientsByType: [
            { type: 'Individual', count: 54, percentage: 60.7 },
            { type: 'Business', count: 35, percentage: 39.3 },
        ]
    }

    const itemReports = {
        totalItems: 156,
        availableItems: 132,
        rentedItems: 18,
        maintenanceItems: 6,
        utilizationRate: 78.5,
        topPerformingItems: [
            { name: 'Wedding Chair Set', utilization: 95, revenue: 48000 },
            { name: 'Sound System Pro', utilization: 88, revenue: 42000 },
            { name: 'LED Stage Lighting', utilization: 85, revenue: 38000 },
            { name: 'Round Tables', utilization: 75, revenue: 24000 },
        ],
        categoryPerformance: [
            { category: 'Furniture', items: 65, utilization: 82 },
            { category: 'Audio/Video', items: 35, utilization: 75 },
            { category: 'Lighting', items: 28, utilization: 68 },
            { category: 'Decorations', items: 28, utilization: 55 },
        ]
    }

    const branches = ['All Branches', 'Main Branch - Leh', 'Kargil Branch', 'Nubra Valley Branch']

    const handleDateRangeChange = (field, value) => {
        setDateRange({ ...dateRange, [field]: value })
    }

    const handleExportReport = (format) => {
        console.log(`Exporting report in ${format} format`)
        // Here you would implement the actual export functionality
    }

    const getUtilizationColor = (rate) => {
        if (rate >= 80) return 'success'
        if (rate >= 60) return 'warning'
        return 'error'
    }

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Reports & Analytics
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Comprehensive business insights and performance metrics
                    </Typography>
                </Box>
                <Box display="flex" gap={2}>
                    <Button
                        variant="contained"
                        startIcon={<Download />}
                        onClick={() => handleExportReport('pdf')}
                    >
                        Export PDF
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Print />}
                        onClick={() => handleExportReport('print')}
                    >
                        Print Report
                    </Button>
                </Box>
            </Box>

            {/* Filters */}
            <Card elevation={2} sx={{ mb: 3 }}>
                <CardContent>
                    <Grid container spacing={3} alignItems="center">
                        <Grid item xs={12} sm={6} md={3}>
                            <TextField
                                fullWidth
                                label="Start Date"
                                type="date"
                                value={dateRange.startDate}
                                onChange={(e) => handleDateRangeChange('startDate', e.target.value)}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <TextField
                                fullWidth
                                label="End Date"
                                type="date"
                                value={dateRange.endDate}
                                onChange={(e) => handleDateRangeChange('endDate', e.target.value)}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <FormControl fullWidth>
                                <InputLabel>Report Type</InputLabel>
                                <Select
                                    value={reportType}
                                    label="Report Type"
                                    onChange={(e) => setReportType(e.target.value)}
                                >
                                    <MenuItem value="daily">Daily</MenuItem>
                                    <MenuItem value="weekly">Weekly</MenuItem>
                                    <MenuItem value="monthly">Monthly</MenuItem>
                                    <MenuItem value="quarterly">Quarterly</MenuItem>
                                    <MenuItem value="yearly">Yearly</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <FormControl fullWidth>
                                <InputLabel>Branch</InputLabel>
                                <Select
                                    value={selectedBranch}
                                    label="Branch"
                                    onChange={(e) => setSelectedBranch(e.target.value)}
                                >
                                    {branches.map((branch, index) => (
                                        <MenuItem key={index} value={index === 0 ? 'all' : branch}>
                                            {branch}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            {/* Overview Cards */}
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
                                        ₹{financialReports.totalRevenue.toLocaleString()}
                                    </Typography>
                                    <Typography variant="body2" color="success.main">
                                        +12.5% from last month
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
                                        Total Bookings
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                        {bookingReports.totalBookings}
                                    </Typography>
                                    <Typography variant="body2" color="success.main">
                                        +8.3% from last month
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                                    <Assessment />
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
                                        Profit Margin
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                                        {financialReports.profitMargin}%
                                    </Typography>
                                    <Typography variant="body2" color="success.main">
                                        +2.1% from last month
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56 }}>
                                    <PieChart />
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
                                        Item Utilization
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                        {itemReports.utilizationRate}%
                                    </Typography>
                                    <Typography variant="body2" color="warning.main">
                                        -1.5% from last month
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'warning.main', width: 56, height: 56 }}>
                                    <BarChart />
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
                        <Tab label="Booking Reports" />
                        <Tab label="Financial Reports" />
                        <Tab label="Client Analytics" />
                        <Tab label="Item Performance" />
                    </Tabs>
                </CardContent>
            </Card>

            {/* Tab Content */}
            {tabValue === 0 && (
                <Grid container spacing={3}>
                    <Grid item xs={12} md={8}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Booking Performance
                                </Typography>
                                <TableContainer component={Paper} elevation={0}>
                                    <Table>
                                        <TableHead>
                                            <TableRow sx={{ bgcolor: 'grey.50' }}>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Top Rented Items</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Bookings</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Revenue</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {bookingReports.topItems.map((item, index) => (
                                                <TableRow key={index}>
                                                    <TableCell>
                                                        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                            {item.name}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Chip label={item.bookings} color="primary" size="small" />
                                                    </TableCell>
                                                    <TableCell>
                                                        <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 'bold' }}>
                                                            ₹{item.revenue.toLocaleString()}
                                                        </Typography>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Booking Status Breakdown
                                </Typography>
                                <List>
                                    <ListItem>
                                        <ListItemAvatar>
                                            <Avatar sx={{ bgcolor: 'success.main', width: 40, height: 40 }}>
                                                {bookingReports.completedBookings}
                                            </Avatar>
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary="Completed Bookings"
                                            secondary={`${Math.round((bookingReports.completedBookings / bookingReports.totalBookings) * 100)}% of total`}
                                        />
                                    </ListItem>
                                    <ListItem>
                                        <ListItemAvatar>
                                            <Avatar sx={{ bgcolor: 'warning.main', width: 40, height: 40 }}>
                                                {bookingReports.activeBookings}
                                            </Avatar>
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary="Active Bookings"
                                            secondary={`${Math.round((bookingReports.activeBookings / bookingReports.totalBookings) * 100)}% of total`}
                                        />
                                    </ListItem>
                                    <ListItem>
                                        <ListItemAvatar>
                                            <Avatar sx={{ bgcolor: 'error.main', width: 40, height: 40 }}>
                                                {bookingReports.cancelledBookings}
                                            </Avatar>
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary="Cancelled Bookings"
                                            secondary={`${Math.round((bookingReports.cancelledBookings / bookingReports.totalBookings) * 100)}% of total`}
                                        />
                                    </ListItem>
                                </List>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            )}

            {tabValue === 1 && (
                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Revenue by Category
                                </Typography>
                                <List>
                                    {financialReports.revenueByCategory.map((category, index) => (
                                        <ListItem key={index}>
                                            <ListItemAvatar>
                                                <Avatar sx={{ bgcolor: 'primary.main' }}>
                                                    <Inventory />
                                                </Avatar>
                                            </ListItemAvatar>
                                            <ListItemText
                                                primary={category.category}
                                                secondary={
                                                    <Box>
                                                        <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 'bold' }}>
                                                            ₹{category.amount.toLocaleString()}
                                                        </Typography>
                                                        <Typography variant="caption" color="textSecondary">
                                                            {category.percentage}% of total revenue
                                                        </Typography>
                                                    </Box>
                                                }
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Expense Breakdown
                                </Typography>
                                <List>
                                    {financialReports.expenseByCategory.map((category, index) => (
                                        <ListItem key={index}>
                                            <ListItemAvatar>
                                                <Avatar sx={{ bgcolor: 'error.main' }}>
                                                    <TrendingDown />
                                                </Avatar>
                                            </ListItemAvatar>
                                            <ListItemText
                                                primary={category.category}
                                                secondary={
                                                    <Box>
                                                        <Typography variant="body2" sx={{ color: 'error.main', fontWeight: 'bold' }}>
                                                            ₹{category.amount.toLocaleString()}
                                                        </Typography>
                                                        <Typography variant="caption" color="textSecondary">
                                                            {category.percentage}% of total expenses
                                                        </Typography>
                                                    </Box>
                                                }
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            )}

            {tabValue === 2 && (
                <Grid container spacing={3}>
                    <Grid item xs={12} md={8}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Top Clients by Revenue
                                </Typography>
                                <TableContainer component={Paper} elevation={0}>
                                    <Table>
                                        <TableHead>
                                            <TableRow sx={{ bgcolor: 'grey.50' }}>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Client Name</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Type</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Bookings</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Total Spent</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {clientReports.topClients.map((client, index) => (
                                                <TableRow key={index}>
                                                    <TableCell>
                                                        <Box display="flex" alignItems="center">
                                                            <Avatar sx={{ width: 32, height: 32, mr: 1, bgcolor: 'primary.main' }}>
                                                                {client.name.charAt(0)}
                                                            </Avatar>
                                                            <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                                {client.name}
                                                            </Typography>
                                                        </Box>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Chip 
                                                            label={client.type} 
                                                            color={client.type === 'Business' ? 'primary' : 'secondary'}
                                                            size="small"
                                                        />
                                                    </TableCell>
                                                    <TableCell>
                                                        <Typography variant="body2">{client.bookings}</Typography>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 'bold' }}>
                                                            ₹{client.spent.toLocaleString()}
                                                        </Typography>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Client Distribution
                                </Typography>
                                <List>
                                    {clientReports.clientsByType.map((type, index) => (
                                        <ListItem key={index}>
                                            <ListItemAvatar>
                                                <Avatar sx={{ bgcolor: type.type === 'Business' ? 'primary.main' : 'secondary.main' }}>
                                                    {type.type === 'Business' ? <Business /> : <People />}
                                                </Avatar>
                                            </ListItemAvatar>
                                            <ListItemText
                                                primary={`${type.type} Clients`}
                                                secondary={
                                                    <Box>
                                                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                                            {type.count} clients
                                                        </Typography>
                                                        <Typography variant="caption" color="textSecondary">
                                                            {type.percentage}% of total
                                                        </Typography>
                                                    </Box>
                                                }
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            )}

            {tabValue === 3 && (
                <Grid container spacing={3}>
                    <Grid item xs={12} md={8}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Top Performing Items
                                </Typography>
                                <TableContainer component={Paper} elevation={0}>
                                    <Table>
                                        <TableHead>
                                            <TableRow sx={{ bgcolor: 'grey.50' }}>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Item Name</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Utilization</TableCell>
                                                <TableCell sx={{ fontWeight: 'bold' }}>Revenue</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {itemReports.topPerformingItems.map((item, index) => (
                                                <TableRow key={index}>
                                                    <TableCell>
                                                        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                            {item.name}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Chip 
                                                            label={`${item.utilization}%`} 
                                                            color={getUtilizationColor(item.utilization)}
                                                            size="small"
                                                        />
                                                    </TableCell>
                                                    <TableCell>
                                                        <Typography variant="body2" sx={{ color: 'success.main', fontWeight: 'bold' }}>
                                                            ₹{item.revenue.toLocaleString()}
                                                        </Typography>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Category Performance
                                </Typography>
                                <List>
                                    {itemReports.categoryPerformance.map((category, index) => (
                                        <ListItem key={index}>
                                            <ListItemAvatar>
                                                <Avatar sx={{ bgcolor: 'secondary.main' }}>
                                                    <Inventory />
                                                </Avatar>
                                            </ListItemAvatar>
                                            <ListItemText
                                                primary={category.category}
                                                secondary={
                                                    <Box>
                                                        <Typography variant="body2">
                                                            {category.items} items • {category.utilization}% utilization
                                                        </Typography>
                                                    </Box>
                                                }
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            )}
        </Box>
    )
}

export default Reports
