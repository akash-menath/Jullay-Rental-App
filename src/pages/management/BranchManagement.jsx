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
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Tabs,
    Tab,
    Divider,
    LinearProgress,
    Stack,
    useTheme,
    Container,
} from '@mui/material'
import {
    Add,
    Edit,
    Delete,
    LocationOn,
    People,
    TrendingUp,
    Business,
    Phone,
    Email,
    Visibility,
    CalendarToday,
    AttachMoney,
    Inventory,
    Star,
    ArrowUpward,
    ArrowDownward,
    MoreVert,
} from '@mui/icons-material'
import { useAuth } from '../../context/AuthContext'

const BranchManagement = () => {
    const { user } = useAuth()
    const theme = useTheme()
    const [openDialog, setOpenDialog] = useState(false)
    const [selectedBranch, setSelectedBranch] = useState(null)
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        phone: '',
        email: '',
        manager: '',
    })
    const [selectedBranchDetail, setSelectedBranchDetail] = useState(null)
    const [detailTabValue, setDetailTabValue] = useState(0)

    // Mock branches data with detailed analytics
    const [branches, setBranches] = useState([
        {
            id: 1,
            name: 'Main Branch - Leh',
            address: 'Main Market, Leh, Ladakh 194101',
            phone: '+91 98765 43210',
            email: 'leh@jullayrentals.com',
            manager: 'Sonam Wangdu',
            staff: 5,
            monthlyRevenue: 125000,
            activeBookings: 23,
            status: 'active',
            analytics: {
                monthlyRevenue: [95000, 110000, 125000, 118000, 132000, 125000],
                monthlyBookings: [18, 22, 25, 20, 28, 23],
                popularItems: [
                    { name: 'Royal Kundan Necklace', rentals: 45, revenue: 225000 },
                    { name: 'Pearl Drop Earrings', rentals: 38, revenue: 57000 },
                    { name: 'Diamond Tennis Bracelet', rentals: 32, revenue: 256000 },
                    { name: 'Gold Engagement Ring', rentals: 28, revenue: 84000 },
                ],
                staffPerformance: [
                    { name: 'Sonam Wangdu', bookings: 45, rating: 4.8 },
                    { name: 'Tenzin Norbu', bookings: 38, rating: 4.6 },
                    { name: 'Dolma Angmo', bookings: 32, rating: 4.9 },
                    { name: 'Rigzin Dorje', bookings: 28, rating: 4.7 },
                ],
                recentBookings: [
                    { id: 1, client: 'Padma Tsering', items: 3, amount: 8500, date: '2024-12-15' },
                    { id: 2, client: 'Tashi Angmo', items: 2, amount: 6500, date: '2024-12-14' },
                    { id: 3, client: 'Karma Wangdu', items: 1, amount: 3500, date: '2024-12-13' },
                ],
                inventory: {
                    totalItems: 156,
                    availableItems: 142,
                    rentedItems: 14,
                    lowStockItems: 8,
                }
            }
        },
        {
            id: 2,
            name: 'Kargil Branch',
            address: 'Central Market, Kargil, Ladakh 194103',
            phone: '+91 98765 43211',
            email: 'kargil@jullayrentals.com',
            manager: 'Rigzin Namgyal',
            staff: 3,
            monthlyRevenue: 85000,
            activeBookings: 15,
            status: 'active',
            analytics: {
                monthlyRevenue: [72000, 78000, 85000, 82000, 88000, 85000],
                monthlyBookings: [12, 14, 16, 13, 17, 15],
                popularItems: [
                    { name: 'Emerald Choker Necklace', rentals: 32, revenue: 208000 },
                    { name: 'Sapphire Stud Earrings', rentals: 28, revenue: 70000 },
                    { name: 'Traditional Ladakhi Perak', rentals: 25, revenue: 300000 },
                ],
                staffPerformance: [
                    { name: 'Rigzin Namgyal', bookings: 35, rating: 4.7 },
                    { name: 'Padma Tsering', bookings: 28, rating: 4.5 },
                    { name: 'Tashi Angmo', bookings: 22, rating: 4.8 },
                ],
                recentBookings: [
                    { id: 4, client: 'Karma Wangdu', items: 2, amount: 7500, date: '2024-12-15' },
                    { id: 5, client: 'Sonam Dolma', items: 1, amount: 4500, date: '2024-12-14' },
                ],
                inventory: {
                    totalItems: 98,
                    availableItems: 85,
                    rentedItems: 13,
                    lowStockItems: 5,
                }
            }
        },
        {
            id: 3,
            name: 'Nubra Valley Branch',
            address: 'Diskit, Nubra Valley, Ladakh 194401',
            phone: '+91 98765 43212',
            email: 'nubra@jullayrentals.com',
            manager: 'Tenzin Dolma',
            staff: 2,
            monthlyRevenue: 65000,
            activeBookings: 8,
            status: 'active',
            analytics: {
                monthlyRevenue: [58000, 62000, 65000, 61000, 68000, 65000],
                monthlyBookings: [6, 8, 9, 7, 10, 8],
                popularItems: [
                    { name: 'Complete Bridal Jewelry Set', rentals: 18, revenue: 270000 },
                    { name: 'Traditional Ladakhi Perak', rentals: 15, revenue: 180000 },
                    { name: 'Royal Kundan Necklace', rentals: 12, revenue: 60000 },
                ],
                staffPerformance: [
                    { name: 'Tenzin Dolma', bookings: 25, rating: 4.9 },
                    { name: 'Dolma Tsering', bookings: 18, rating: 4.6 },
                ],
                recentBookings: [
                    { id: 6, client: 'Rigzin Wangdu', items: 4, amount: 12000, date: '2024-12-15' },
                ],
                inventory: {
                    totalItems: 67,
                    availableItems: 59,
                    rentedItems: 8,
                    lowStockItems: 3,
                }
            }
        },
    ])

    const handleOpenDialog = (branch = null) => {
        if (branch) {
            setSelectedBranch(branch)
            setFormData({
                name: branch.name,
                address: branch.address,
                phone: branch.phone,
                email: branch.email,
                manager: branch.manager,
            })
        } else {
            setSelectedBranch(null)
            setFormData({
                name: '',
                address: '',
                phone: '',
                email: '',
                manager: '',
            })
        }
        setOpenDialog(true)
    }

    const handleCloseDialog = () => {
        setOpenDialog(false)
        setSelectedBranch(null)
        setFormData({
            name: '',
            address: '',
            phone: '',
            email: '',
            manager: '',
        })
    }

    const handleSave = () => {
        if (selectedBranch) {
            setBranches(branches.map(branch =>
                branch.id === selectedBranch.id
                    ? { ...branch, ...formData }
                    : branch
            ))
        } else {
            const newBranch = {
                id: branches.length + 1,
                ...formData,
                staff: 0,
                monthlyRevenue: 0,
                activeBookings: 0,
                status: 'active',
            }
            setBranches([...branches, newBranch])
        }
        handleCloseDialog()
    }

    const handleDelete = (branchId) => {
        setBranches(branches.filter(branch => branch.id !== branchId))
    }

    const handleBranchClick = (branch) => {
        setSelectedBranchDetail(branch)
    }

    const handleCloseBranchDetail = () => {
        setSelectedBranchDetail(null)
        setDetailTabValue(0)
    }

    // Redirect if not owner
    if (user?.role !== 'owner') {
        return (
            <Box textAlign="center" py={8}>
                <Typography variant="h5" color="error" gutterBottom>
                    Access Denied
                </Typography>
                <Typography variant="body1" color="textSecondary">
                    Only owners can access branch management.
                </Typography>
            </Box>
        )
    }

    const totalStats = {
        totalBranches: branches.length,
        totalStaff: branches.reduce((sum, branch) => sum + branch.staff, 0),
        totalRevenue: branches.reduce((sum, branch) => sum + branch.monthlyRevenue, 0),
        totalBookings: branches.reduce((sum, branch) => sum + branch.activeBookings, 0),
    }

    // Branch Detail Component
    const BranchDetailView = ({ branch, onClose }) => {
        const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

        return (
            <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
                {/* Header */}
                <Box sx={{
                    background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                    color: 'white',
                    p: 3,
                    mb: 3
                }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Box>
                            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                                {branch.name} - Branch Analytics
                            </Typography>
                            <Typography variant="body1" sx={{ opacity: 0.9 }}>
                                Comprehensive performance overview and insights
                            </Typography>
                        </Box>
                        <Button
                            variant="outlined"
                            onClick={onClose}
                            sx={{
                                color: 'white',
                                borderColor: 'white',
                                '&:hover': {
                                    borderColor: 'white',
                                    bgcolor: 'rgba(255,255,255,0.1)'
                                }
                            }}
                            startIcon={<Delete />}
                        >
                            Back to Branches
                        </Button>
                    </Box>
                </Box>

                {/* Tabs Navigation */}
                <Box sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'white' }}>
                    <Container maxWidth="xl">
                        <Tabs
                            value={detailTabValue}
                            onChange={(e, newValue) => setDetailTabValue(newValue)}
                            sx={{ px: 3, pt: 2 }}
                        >
                            <Tab label="Overview" />
                            <Tab label="Revenue Analytics" />
                            <Tab label="Staff Performance" />
                            <Tab label="Inventory" />
                            <Tab label="Recent Activity" />
                        </Tabs>
                    </Container>
                </Box>

                {/* Content Area */}
                <Container maxWidth="xl" sx={{ py: 4 }}>
                    {/* Overview Tab */}
                    {detailTabValue === 0 && (
                        <Grid container spacing={3}>
                            {/* Key Metrics */}
                            <Grid item xs={12}>
                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                    Key Performance Indicators
                                </Typography>
                            </Grid>

                            <Grid item xs={12} sm={6} md={3}>
                                <Card elevation={2}>
                                    <CardContent>
                                        <Box display="flex" alignItems="center" justifyContent="space-between">
                                            <Box>
                                                <Typography color="textSecondary" variant="body2">
                                                    Monthly Revenue
                                                </Typography>
                                                <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                                    ₹{branch.monthlyRevenue.toLocaleString()}
                                                </Typography>
                                                <Typography variant="caption" color="success.main" sx={{ display: 'flex', alignItems: 'center' }}>
                                                    <ArrowUpward sx={{ fontSize: 12, mr: 0.5 }} />
                                                    +12% from last month
                                                </Typography>
                                            </Box>
                                            <Avatar sx={{ bgcolor: 'success.main', width: 48, height: 48 }}>
                                                <AttachMoney />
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
                                                <Typography color="textSecondary" variant="body2">
                                                    Active Bookings
                                                </Typography>
                                                <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                                    {branch.activeBookings}
                                                </Typography>
                                                <Typography variant="caption" color="primary.main" sx={{ display: 'flex', alignItems: 'center' }}>
                                                    <ArrowUpward sx={{ fontSize: 12, mr: 0.5 }} />
                                                    +5 from yesterday
                                                </Typography>
                                            </Box>
                                            <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
                                                <CalendarToday />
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
                                                <Typography color="textSecondary" variant="body2">
                                                    Staff Members
                                                </Typography>
                                                <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                                                    {branch.staff}
                                                </Typography>
                                                <Typography variant="caption" color="textSecondary">
                                                    Avg. rating: 4.7/5
                                                </Typography>
                                            </Box>
                                            <Avatar sx={{ bgcolor: 'secondary.main', width: 48, height: 48 }}>
                                                <People />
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
                                                <Typography color="textSecondary" variant="body2">
                                                    Inventory Items
                                                </Typography>
                                                <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                                    {branch.analytics.inventory.totalItems}
                                                </Typography>
                                                <Typography variant="caption" color="warning.main">
                                                    {branch.analytics.inventory.availableItems} available
                                                </Typography>
                                            </Box>
                                            <Avatar sx={{ bgcolor: 'warning.main', width: 48, height: 48 }}>
                                                <Inventory />
                                            </Avatar>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>

                            {/* Revenue Chart */}
                            <Grid item xs={12} md={8}>
                                <Card elevation={2}>
                                    <CardContent>
                                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                            6-Month Revenue Trend
                                        </Typography>
                                        <Box sx={{ height: 200, display: 'flex', alignItems: 'end', gap: 1 }}>
                                            {branch.analytics.monthlyRevenue.map((revenue, index) => (
                                                <Box key={index} sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                    <Box
                                                        sx={{
                                                            width: '100%',
                                                            height: `${(revenue / Math.max(...branch.analytics.monthlyRevenue)) * 150}px`,
                                                            background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                                                            borderRadius: '4px 4px 0 0',
                                                            minHeight: 20,
                                                        }}
                                                    />
                                                    <Typography variant="caption" sx={{ mt: 1, fontWeight: 'bold' }}>
                                                        ₹{(revenue / 1000).toFixed(0)}k
                                                    </Typography>
                                                    <Typography variant="caption" color="textSecondary">
                                                        {months[index]}
                                                    </Typography>
                                                </Box>
                                            ))}
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>

                            {/* Popular Items */}
                            <Grid item xs={12} md={4}>
                                <Card elevation={2}>
                                    <CardContent>
                                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                            Popular Items
                                        </Typography>
                                        <Stack spacing={2}>
                                            {branch.analytics.popularItems.slice(0, 4).map((item, index) => (
                                                <Box key={index} display="flex" justifyContent="space-between" alignItems="center">
                                                    <Box flex={1}>
                                                        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                            {item.name}
                                                        </Typography>
                                                        <Typography variant="caption" color="textSecondary">
                                                            {item.rentals} rentals
                                                        </Typography>
                                                    </Box>
                                                    <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                                        ₹{item.revenue.toLocaleString()}
                                                    </Typography>
                                                </Box>
                                            ))}
                                        </Stack>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    )}

                    {/* Revenue Analytics Tab */}
                    {detailTabValue === 1 && (
                        <Grid container spacing={3}>
                            <Grid item xs={12}>
                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                    Revenue Analytics
                                </Typography>
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <Card elevation={2}>
                                    <CardContent>
                                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                            Monthly Revenue Breakdown
                                        </Typography>
                                        <Box sx={{ height: 300, display: 'flex', alignItems: 'end', gap: 2 }}>
                                            {branch.analytics.monthlyRevenue.map((revenue, index) => (
                                                <Box key={index} sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                    <Box
                                                        sx={{
                                                            width: '100%',
                                                            height: `${(revenue / Math.max(...branch.analytics.monthlyRevenue)) * 250}px`,
                                                            background: 'linear-gradient(135deg, #4caf50 0%, #81c784 100%)',
                                                            borderRadius: '8px 8px 0 0',
                                                            minHeight: 30,
                                                            position: 'relative',
                                                        }}
                                                    >
                                                        <Typography
                                                            variant="caption"
                                                            sx={{
                                                                position: 'absolute',
                                                                top: -25,
                                                                left: '50%',
                                                                transform: 'translateX(-50%)',
                                                                fontWeight: 'bold',
                                                                color: 'text.primary'
                                                            }}
                                                        >
                                                            ₹{(revenue / 1000).toFixed(0)}k
                                                        </Typography>
                                                    </Box>
                                                    <Typography variant="body2" sx={{ mt: 1, fontWeight: 'bold' }}>
                                                        {months[index]}
                                                    </Typography>
                                                </Box>
                                            ))}
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <Card elevation={2}>
                                    <CardContent>
                                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                            Top Revenue Generators
                                        </Typography>
                                        <Stack spacing={2}>
                                            {branch.analytics.popularItems
                                                .sort((a, b) => b.revenue - a.revenue)
                                                .slice(0, 5)
                                                .map((item, index) => (
                                                    <Box key={index}>
                                                        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                                                            <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                                {item.name}
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                                                ₹{item.revenue.toLocaleString()}
                                                            </Typography>
                                                        </Box>
                                                        <LinearProgress
                                                            variant="determinate"
                                                            value={(item.revenue / Math.max(...branch.analytics.popularItems.map(i => i.revenue))) * 100}
                                                            sx={{
                                                                height: 8,
                                                                borderRadius: 4,
                                                                bgcolor: 'grey.200',
                                                                '& .MuiLinearProgress-bar': {
                                                                    background: 'linear-gradient(135deg, #4caf50 0%, #81c784 100%)',
                                                                }
                                                            }}
                                                        />
                                                    </Box>
                                                ))}
                                        </Stack>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    )}

                    {/* Staff Performance Tab */}
                    {detailTabValue === 2 && (
                        <Grid container spacing={3}>
                            <Grid item xs={12}>
                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                    Staff Performance
                                </Typography>
                            </Grid>

                            {branch.analytics.staffPerformance.map((staff, index) => (
                                <Grid item xs={12} md={6} key={index}>
                                    <Card elevation={2}>
                                        <CardContent>
                                            <Box display="flex" alignItems="center" gap={2} mb={2}>
                                                <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
                                                    {staff.name.charAt(0)}
                                                </Avatar>
                                                <Box flex={1}>
                                                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                                        {staff.name}
                                                    </Typography>
                                                    <Typography variant="body2" color="textSecondary">
                                                        {staff.bookings} bookings this month
                                                    </Typography>
                                                </Box>
                                                <Box textAlign="right">
                                                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                                        {staff.rating}/5
                                                    </Typography>
                                                    <Box display="flex" gap={0.5}>
                                                        {[1, 2, 3, 4, 5].map((star) => (
                                                            <Star
                                                                key={star}
                                                                sx={{
                                                                    fontSize: 16,
                                                                    color: star <= staff.rating ? 'warning.main' : 'grey.300'
                                                                }}
                                                            />
                                                        ))}
                                                    </Box>
                                                </Box>
                                            </Box>

                                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                                <Typography variant="body2" color="textSecondary">
                                                    Performance
                                                </Typography>
                                                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                                    {Math.round((staff.bookings / Math.max(...branch.analytics.staffPerformance.map(s => s.bookings))) * 100)}%
                                                </Typography>
                                            </Box>
                                            <LinearProgress
                                                variant="determinate"
                                                value={(staff.bookings / Math.max(...branch.analytics.staffPerformance.map(s => s.bookings))) * 100}
                                                sx={{
                                                    height: 6,
                                                    borderRadius: 3,
                                                    bgcolor: 'grey.200',
                                                    '& .MuiLinearProgress-bar': {
                                                        background: 'linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)',
                                                    }
                                                }}
                                            />
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    )}

                    {/* Inventory Tab */}
                    {detailTabValue === 3 && (
                        <Grid container spacing={3}>
                            <Grid item xs={12}>
                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                    Inventory Management
                                </Typography>
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <Card elevation={2}>
                                    <CardContent>
                                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                            Inventory Overview
                                        </Typography>
                                        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                                            <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                                {branch.analytics.inventory.totalItems}
                                            </Typography>
                                            <Avatar sx={{ bgcolor: 'primary.main', width: 64, height: 64 }}>
                                                <Inventory />
                                            </Avatar>
                                        </Box>
                                        <Stack spacing={2}>
                                            <Box display="flex" justifyContent="space-between">
                                                <Typography variant="body2">Available</Typography>
                                                <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                                    {branch.analytics.inventory.availableItems}
                                                </Typography>
                                            </Box>
                                            <Box display="flex" justifyContent="space-between">
                                                <Typography variant="body2">Currently Rented</Typography>
                                                <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                                    {branch.analytics.inventory.rentedItems}
                                                </Typography>
                                            </Box>
                                            <Box display="flex" justifyContent="space-between">
                                                <Typography variant="body2">Low Stock</Typography>
                                                <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'error.main' }}>
                                                    {branch.analytics.inventory.lowStockItems}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} md={8}>
                                <Card elevation={2}>
                                    <CardContent>
                                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                            Inventory Status
                                        </Typography>
                                        <Box sx={{ height: 200, display: 'flex', alignItems: 'end', gap: 2 }}>
                                            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                <Box
                                                    sx={{
                                                        width: '100%',
                                                        height: `${(branch.analytics.inventory.availableItems / branch.analytics.inventory.totalItems) * 150}px`,
                                                        background: 'linear-gradient(135deg, #4caf50 0%, #81c784 100%)',
                                                        borderRadius: '8px 8px 0 0',
                                                        minHeight: 20,
                                                    }}
                                                />
                                                <Typography variant="body2" sx={{ mt: 1, fontWeight: 'bold' }}>
                                                    Available
                                                </Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                                    {branch.analytics.inventory.availableItems}
                                                </Typography>
                                            </Box>
                                            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                <Box
                                                    sx={{
                                                        width: '100%',
                                                        height: `${(branch.analytics.inventory.rentedItems / branch.analytics.inventory.totalItems) * 150}px`,
                                                        background: 'linear-gradient(135deg, #ff9800 0%, #ffb74d 100%)',
                                                        borderRadius: '8px 8px 0 0',
                                                        minHeight: 20,
                                                    }}
                                                />
                                                <Typography variant="body2" sx={{ mt: 1, fontWeight: 'bold' }}>
                                                    Rented
                                                </Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                                    {branch.analytics.inventory.rentedItems}
                                                </Typography>
                                            </Box>
                                            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                <Box
                                                    sx={{
                                                        width: '100%',
                                                        height: `${(branch.analytics.inventory.lowStockItems / branch.analytics.inventory.totalItems) * 150}px`,
                                                        background: 'linear-gradient(135deg, #f44336 0%, #ef5350 100%)',
                                                        borderRadius: '8px 8px 0 0',
                                                        minHeight: 20,
                                                    }}
                                                />
                                                <Typography variant="body2" sx={{ mt: 1, fontWeight: 'bold' }}>
                                                    Low Stock
                                                </Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'error.main' }}>
                                                    {branch.analytics.inventory.lowStockItems}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    )}

                    {/* Recent Activity Tab */}
                    {detailTabValue === 4 && (
                        <Grid container spacing={3}>
                            <Grid item xs={12}>
                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                    Recent Activity
                                </Typography>
                            </Grid>

                            <Grid item xs={12}>
                                <Card elevation={2}>
                                    <CardContent>
                                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                                            Recent Bookings
                                        </Typography>
                                        <Stack spacing={2}>
                                            {branch.analytics.recentBookings.map((booking) => (
                                                <Box key={booking.id} display="flex" justifyContent="space-between" alignItems="center" p={2} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                                                    <Box display="flex" alignItems="center" gap={2}>
                                                        <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                                                            {booking.client.charAt(0)}
                                                        </Avatar>
                                                        <Box>
                                                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                                                                {booking.client}
                                                            </Typography>
                                                            <Typography variant="body2" color="textSecondary">
                                                                {booking.items} items • {booking.date}
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                                        ₹{booking.amount.toLocaleString()}
                                                    </Typography>
                                                </Box>
                                            ))}
                                        </Stack>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    )}
                </Container>
            </Box>
        )
    }

    // If branch detail is selected, show the detail view
    if (selectedBranchDetail) {
        return <BranchDetailView branch={selectedBranchDetail} onClose={handleCloseBranchDetail} />
    }

    // Otherwise show the main branch management page
    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Branch Management
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Manage all branch locations and their performance
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => handleOpenDialog()}
                >
                    Add Branch
                </Button>
            </Box>

            {/* Overview Cards */}
            <Grid container spacing={3} mb={4}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <Typography color="textSecondary" gutterBottom variant="body2">
                                        Total Branches
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                        {totalStats.totalBranches}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                                    <Business />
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
                                        Total Staff
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                                        {totalStats.totalStaff}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56 }}>
                                    <People />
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
                                        Monthly Revenue
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                        ₹{totalStats.totalRevenue.toLocaleString()}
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
                                        Active Bookings
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                        {totalStats.totalBookings}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'warning.main', width: 56, height: 56 }}>
                                    <LocationOn />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Branches Table */}
            <Card elevation={2}>
                <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        All Branches
                    </Typography>
                    <TableContainer component={Paper} elevation={0}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ bgcolor: 'grey.50' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Branch Details</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Manager</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Staff</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Revenue</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Bookings</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {branches.map((branch) => (
                                    <TableRow
                                        key={branch.id}
                                        hover
                                        onClick={() => handleBranchClick(branch)}
                                        sx={{
                                            cursor: 'pointer',
                                            '&:hover': {
                                                bgcolor: 'action.hover',
                                            }
                                        }}
                                    >
                                        <TableCell>
                                            <Box>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                                                    {branch.name}
                                                </Typography>
                                                <Typography variant="body2" color="textSecondary">
                                                    <LocationOn sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                                                    {branch.address}
                                                </Typography>
                                                <Typography variant="body2" color="textSecondary">
                                                    <Phone sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                                                    {branch.phone}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Box display="flex" alignItems="center">
                                                <Avatar sx={{ width: 32, height: 32, mr: 1, bgcolor: 'primary.main' }}>
                                                    {branch.manager.charAt(0)}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                        {branch.manager}
                                                    </Typography>
                                                    <Typography variant="caption" color="textSecondary">
                                                        {branch.email}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                                                {branch.staff}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body1" sx={{ fontWeight: 'medium', color: 'success.main' }}>
                                                ₹{branch.monthlyRevenue.toLocaleString()}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                                                {branch.activeBookings}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={branch.status}
                                                color={branch.status === 'active' ? 'success' : 'default'}
                                                size="small"
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <IconButton
                                                size="small"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleBranchClick(branch);
                                                }}
                                                color="info"
                                                sx={{ mr: 1 }}
                                            >
                                                <Visibility />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleOpenDialog(branch);
                                                }}
                                                color="primary"
                                            >
                                                <Edit />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDelete(branch.id);
                                                }}
                                                color="error"
                                            >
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

            {/* Add/Edit Branch Dialog */}
            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
                <DialogTitle>
                    {selectedBranch ? 'Edit Branch' : 'Add New Branch'}
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Branch Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Address"
                                multiline
                                rows={2}
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Phone"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Manager Name"
                                value={formData.manager}
                                onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Cancel</Button>
                    <Button
                        onClick={handleSave}
                        variant="contained"
                        disabled={!formData.name || !formData.address}
                    >
                        {selectedBranch ? 'Update' : 'Add'} Branch
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default BranchManagement
