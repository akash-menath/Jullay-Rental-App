import React, { useState } from 'react'
import {
    Box,
    Card,
    CardContent,
    Typography,
    Button,
    Grid,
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
    InputAdornment,
    TextField,
    Tabs,
    Tab,
    Menu,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from '@mui/material'
import {
    Add,
    Edit,
    Visibility,
    Search,
    BookOnline,
    CheckCircle,
    Pending,
    Cancel,
    Print,
    WhatsApp,
    MoreVert,
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

const BookingManagement = () => {
    const navigate = useNavigate()
    const [searchTerm, setSearchTerm] = useState('')
    const [tabValue, setTabValue] = useState(0)
    const [anchorEl, setAnchorEl] = useState(null)
    const [selectedBooking, setSelectedBooking] = useState(null)
    const [statusDialog, setStatusDialog] = useState(false)

    // Mock bookings data
    const [bookings, setBookings] = useState([
        {
            id: 'BK001',
            clientName: 'Sonam Wangdu',
            clientPhone: '+91 98765 43210',
            eventType: 'Wedding',
            items: [
                { name: 'Wedding Chair Set (50 pcs)', quantity: 2, rate: 2000 },
                { name: 'Sound System Pro', quantity: 1, rate: 3500 },
            ],
            startDate: '2024-02-15',
            endDate: '2024-02-17',
            totalAmount: 22500,
            advanceAmount: 10000,
            remainingAmount: 12500,
            status: 'confirmed',
            createdDate: '2024-01-10',
            eventLocation: 'Main Hall, Leh Palace',
        },
        {
            id: 'BK002',
            clientName: 'Tenzin Norbu',
            clientPhone: '+91 98765 43211',
            eventType: 'Corporate Event',
            items: [
                { name: 'Projector & Screen', quantity: 1, rate: 1500 },
                { name: 'Round Tables (10 seater)', quantity: 4, rate: 800 },
            ],
            startDate: '2024-02-20',
            endDate: '2024-02-20',
            totalAmount: 4700,
            advanceAmount: 2000,
            remainingAmount: 2700,
            status: 'booked',
            createdDate: '2024-01-12',
            eventLocation: 'Conference Hall, Hotel Ladakh',
        },
        {
            id: 'BK003',
            clientName: 'Dolma Angmo',
            clientPhone: '+91 98765 43212',
            eventType: 'Birthday Party',
            items: [
                { name: 'LED Stage Lighting', quantity: 2, rate: 2500 },
                { name: 'Sound System Pro', quantity: 1, rate: 3500 },
            ],
            startDate: '2024-02-10',
            endDate: '2024-02-11',
            totalAmount: 8500,
            advanceAmount: 8500,
            remainingAmount: 0,
            status: 'returned',
            createdDate: '2024-01-05',
            eventLocation: 'Community Center, Chanspa',
        },
        {
            id: 'BK004',
            clientName: 'Rigzin Dorje',
            clientPhone: '+91 98765 43213',
            eventType: 'Wedding Reception',
            items: [
                { name: 'Wedding Chair Set (50 pcs)', quantity: 3, rate: 2000 },
                { name: 'Round Tables (10 seater)', quantity: 6, rate: 800 },
            ],
            startDate: '2024-02-25',
            endDate: '2024-02-26',
            totalAmount: 10800,
            advanceAmount: 5000,
            remainingAmount: 5800,
            status: 'picked_up',
            createdDate: '2024-01-15',
            eventLocation: 'Garden Venue, Shey',
        },
    ])

    const handleMenuOpen = (event, booking) => {
        setAnchorEl(event.currentTarget)
        setSelectedBooking(booking)
    }

    const handleMenuClose = () => {
        setAnchorEl(null)
        setSelectedBooking(null)
    }

    const handleStatusChange = (newStatus) => {
        if (selectedBooking) {
            setBookings(bookings.map(booking => 
                booking.id === selectedBooking.id 
                    ? { ...booking, status: newStatus }
                    : booking
            ))
        }
        handleMenuClose()
        setStatusDialog(false)
    }

    const filteredBookings = bookings.filter(booking => {
        const matchesSearch = booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            booking.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            booking.eventType.toLowerCase().includes(searchTerm.toLowerCase())
        
        if (tabValue === 0) return matchesSearch // All bookings
        if (tabValue === 1) return matchesSearch && booking.status === 'booked'
        if (tabValue === 2) return matchesSearch && booking.status === 'confirmed'
        if (tabValue === 3) return matchesSearch && booking.status === 'picked_up'
        if (tabValue === 4) return matchesSearch && booking.status === 'returned'
        return matchesSearch
    })

    const getStatusColor = (status) => {
        switch (status) {
            case 'booked': return 'info'
            case 'confirmed': return 'primary'
            case 'picked_up': return 'warning'
            case 'returned': return 'success'
            case 'cancelled': return 'error'
            default: return 'default'
        }
    }

    const getStatusIcon = (status) => {
        switch (status) {
            case 'booked': return <BookOnline />
            case 'confirmed': return <CheckCircle />
            case 'picked_up': return <Pending />
            case 'returned': return <CheckCircle />
            case 'cancelled': return <Cancel />
            default: return <BookOnline />
        }
    }

    const totalStats = {
        totalBookings: bookings.length,
        activeBookings: bookings.filter(b => ['booked', 'confirmed', 'picked_up'].includes(b.status)).length,
        completedBookings: bookings.filter(b => b.status === 'returned').length,
        totalRevenue: bookings.reduce((sum, b) => sum + b.totalAmount, 0),
        pendingAmount: bookings.reduce((sum, b) => sum + b.remainingAmount, 0),
    }

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Booking Management
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Manage all bookings and their current status
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => navigate('/bookings/create')}
                >
                    New Booking
                </Button>
            </Box>

            {/* Overview Cards */}
            <Grid container spacing={3} mb={4}>
                <Grid item xs={12} sm={6} md={2.4}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <Typography color="textSecondary" gutterBottom variant="body2">
                                        Total Bookings
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                        {totalStats.totalBookings}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
                                    <BookOnline />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={2.4}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <Typography color="textSecondary" gutterBottom variant="body2">
                                        Active
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                        {totalStats.activeBookings}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'warning.main', width: 48, height: 48 }}>
                                    <Pending />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={2.4}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <Typography color="textSecondary" gutterBottom variant="body2">
                                        Completed
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                        {totalStats.completedBookings}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'success.main', width: 48, height: 48 }}>
                                    <CheckCircle />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={2.4}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <Typography color="textSecondary" gutterBottom variant="body2">
                                        Total Revenue
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                                        ₹{totalStats.totalRevenue.toLocaleString()}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'secondary.main', width: 48, height: 48 }}>
                                    <BookOnline />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={2.4}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <Typography color="textSecondary" gutterBottom variant="body2">
                                        Pending Amount
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'error.main' }}>
                                        ₹{totalStats.pendingAmount.toLocaleString()}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'error.main', width: 48, height: 48 }}>
                                    <Pending />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Search and Filter */}
            <Card elevation={2} sx={{ mb: 3 }}>
                <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                        <TextField
                            placeholder="Search bookings..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{ width: 300 }}
                        />
                        
                        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
                            <Tab label="All" />
                            <Tab label="Booked" />
                            <Tab label="Confirmed" />
                            <Tab label="Picked Up" />
                            <Tab label="Returned" />
                        </Tabs>
                    </Box>
                </CardContent>
            </Card>

            {/* Bookings Table */}
            <Card elevation={2}>
                <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        All Bookings ({filteredBookings.length} bookings)
                    </Typography>
                    <TableContainer component={Paper} elevation={0}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ bgcolor: 'grey.50' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Booking Details</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Client</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Event</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Items</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Amount</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredBookings.map((booking) => (
                                    <TableRow key={booking.id} hover>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                                                    {booking.id}
                                                </Typography>
                                                <Typography variant="body2" color="textSecondary">
                                                    {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                                                </Typography>
                                                <Typography variant="caption" color="textSecondary">
                                                    Created: {new Date(booking.createdDate).toLocaleDateString()}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Box display="flex" alignItems="center">
                                                <Avatar sx={{ width: 32, height: 32, mr: 1, bgcolor: 'primary.main' }}>
                                                    {booking.clientName.charAt(0)}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                        {booking.clientName}
                                                    </Typography>
                                                    <Typography variant="caption" color="textSecondary">
                                                        {booking.clientPhone}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                    {booking.eventType}
                                                </Typography>
                                                <Typography variant="caption" color="textSecondary">
                                                    {booking.eventLocation}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2">
                                                {booking.items.length} item(s)
                                            </Typography>
                                            <Typography variant="caption" color="textSecondary">
                                                {booking.items[0]?.name}
                                                {booking.items.length > 1 && ` +${booking.items.length - 1} more`}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 'medium', color: 'success.main' }}>
                                                    ₹{booking.totalAmount.toLocaleString()}
                                                </Typography>
                                                {booking.remainingAmount > 0 && (
                                                    <Typography variant="caption" color="error.main">
                                                        Pending: ₹{booking.remainingAmount.toLocaleString()}
                                                    </Typography>
                                                )}
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Chip 
                                                label={booking.status.replace('_', ' ')} 
                                                color={getStatusColor(booking.status)}
                                                size="small"
                                                icon={getStatusIcon(booking.status)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <IconButton 
                                                size="small" 
                                                color="primary"
                                                title="View Details"
                                            >
                                                <Visibility />
                                            </IconButton>
                                            <IconButton 
                                                size="small" 
                                                color="primary"
                                                title="Print"
                                            >
                                                <Print />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                onClick={(e) => handleMenuOpen(e, booking)}
                                            >
                                                <MoreVert />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </CardContent>
            </Card>

            {/* Actions Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={() => navigate(`/bookings/edit/${selectedBooking?.id}`)}>
                    <Edit sx={{ mr: 1 }} /> Edit Booking
                </MenuItem>
                <MenuItem onClick={() => setStatusDialog(true)}>
                    <CheckCircle sx={{ mr: 1 }} /> Update Status
                </MenuItem>
                <MenuItem>
                    <WhatsApp sx={{ mr: 1 }} /> Send WhatsApp
                </MenuItem>
                <MenuItem>
                    <Print sx={{ mr: 1 }} /> Print Receipt
                </MenuItem>
            </Menu>

            {/* Status Update Dialog */}
            <Dialog open={statusDialog} onClose={() => setStatusDialog(false)}>
                <DialogTitle>Update Booking Status</DialogTitle>
                <DialogContent>
                    <Typography variant="body1" gutterBottom>
                        Update status for booking {selectedBooking?.id}
                    </Typography>
                    <Box display="flex" flexDirection="column" gap={1} mt={2}>
                        <Button 
                            variant="outlined" 
                            onClick={() => handleStatusChange('confirmed')}
                            disabled={selectedBooking?.status === 'confirmed'}
                        >
                            Confirm Booking
                        </Button>
                        <Button 
                            variant="outlined" 
                            onClick={() => handleStatusChange('picked_up')}
                            disabled={selectedBooking?.status === 'picked_up'}
                        >
                            Mark as Picked Up
                        </Button>
                        <Button 
                            variant="outlined" 
                            onClick={() => handleStatusChange('returned')}
                            disabled={selectedBooking?.status === 'returned'}
                        >
                            Mark as Returned
                        </Button>
                        <Button 
                            variant="outlined" 
                            color="error"
                            onClick={() => handleStatusChange('cancelled')}
                        >
                            Cancel Booking
                        </Button>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setStatusDialog(false)}>Close</Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default BookingManagement
