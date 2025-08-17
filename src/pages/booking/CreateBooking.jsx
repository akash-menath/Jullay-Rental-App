import React, { useState, useRef } from 'react'
import {
    Box,
    Card,
    CardContent,
    Typography,
    Button,
    Grid,
    TextField,
    Stepper,
    Step,
    StepLabel,
    Paper,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    IconButton,
    Chip,
    Avatar,
    Divider,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Autocomplete,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    InputAdornment,
    Badge,
    Fab,
    Tooltip,
    Alert,
    AlertTitle,
    Stack,
    useTheme,
    useMediaQuery,
} from '@mui/material'
import {
    Add,
    Remove,
    Delete,
    Person,
    Event,
    Inventory,
    Payment,
    CheckCircle,
    CalendarToday,
    QrCodeScanner,
    Search,
    PersonAdd,
    Phone,
    Email,
    LocationOn,
    Schedule,
    ShoppingCart,
    CameraAlt,
    Visibility,
    Close,
    FilterList,
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import Logo from '../../components/common/Logo'

const CreateBooking = () => {
    const navigate = useNavigate()
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('md'))

    const [activeStep, setActiveStep] = useState(0)
    const [bookingData, setBookingData] = useState({
        client: null,
        items: [],
        eventDetails: {
            type: '',
            date: '',
            endDate: '',
            location: '',
            description: '',
        },
        payment: {
            totalAmount: 0,
            advanceAmount: 0,
            paymentMethod: 'cash',
        }
    })

    // Dialog states
    const [clientDialogOpen, setClientDialogOpen] = useState(false)
    const [qrScannerOpen, setQrScannerOpen] = useState(false)
    const [productSearchOpen, setProductSearchOpen] = useState(false)

    // Search and filter states
    const [clientSearch, setClientSearch] = useState('')
    const [productSearch, setProductSearch] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [addingItemId, setAddingItemId] = useState(null)

    // New client form
    const [newClient, setNewClient] = useState({
        name: '',
        phone: '',
        email: '',
        address: ''
    })

    const steps = ['Select Client', 'Choose Products', 'Event Details', 'Review & Payment']

    // Mock data
    const clients = [
        {
            id: 1,
            name: 'Sonam Wangdu',
            phone: '+91 98765 43210',
            email: 'sonam@email.com',
            address: 'Leh Palace Road, Leh',
            lastRental: '2024-11-15'
        },
        {
            id: 2,
            name: 'Tenzin Norbu',
            phone: '+91 98765 43211',
            email: 'tenzin@email.com',
            address: 'Main Bazaar, Leh',
            lastRental: '2024-10-22'
        },
        {
            id: 3,
            name: 'Dolma Angmo',
            phone: '+91 98765 43212',
            email: 'dolma@email.com',
            address: 'Shanti Stupa Road, Leh',
            lastRental: '2024-12-01'
        },
        {
            id: 4,
            name: 'Rigzin Dorje',
            phone: '+91 98765 43213',
            email: 'rigzin@email.com',
            address: 'Old Town, Leh',
            lastRental: '2024-09-18'
        },
        {
            id: 5,
            name: 'Padma Tsering',
            phone: '+91 98765 43214',
            email: 'padma@email.com',
            address: 'Chanspa Road, Leh',
            lastRental: 'New Customer'
        },
    ]

    const productCategories = ['all', 'necklaces', 'earrings', 'bracelets', 'rings', 'bridal_sets', 'traditional']

    const availableItems = [
        {
            id: 1,
            name: 'Royal Kundan Necklace Set',
            category: 'necklaces',
            dailyRate: 5000,
            weeklyRate: 30000,
            available: 3,
            description: 'Traditional Kundan necklace with matching earrings',
            qrCode: 'JR001',
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100'
        },
        {
            id: 2,
            name: 'Pearl Drop Earrings',
            category: 'earrings',
            dailyRate: 1500,
            weeklyRate: 9000,
            available: 8,
            description: 'Elegant freshwater pearl drop earrings',
            qrCode: 'JR002',
            image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=100'
        },
        {
            id: 3,
            name: 'Diamond Tennis Bracelet',
            category: 'bracelets',
            dailyRate: 8000,
            weeklyRate: 48000,
            available: 2,
            description: 'Sparkling diamond tennis bracelet',
            qrCode: 'JR003',
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100'
        },
        {
            id: 4,
            name: 'Gold Engagement Ring',
            category: 'rings',
            dailyRate: 3000,
            weeklyRate: 18000,
            available: 5,
            description: '18k gold engagement ring with center stone',
            qrCode: 'JR004',
            image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=100'
        },
        {
            id: 5,
            name: 'Complete Bridal Jewelry Set',
            category: 'bridal_sets',
            dailyRate: 15000,
            weeklyRate: 90000,
            available: 1,
            description: 'Complete bridal set with necklace, earrings, maang tikka',
            qrCode: 'JR005',
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100'
        },
        {
            id: 6,
            name: 'Traditional Ladakhi Perak',
            category: 'traditional',
            dailyRate: 12000,
            weeklyRate: 72000,
            available: 2,
            description: 'Authentic Ladakhi traditional turquoise headdress',
            qrCode: 'JR006',
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100'
        },
        {
            id: 7,
            name: 'Emerald Choker Necklace',
            category: 'necklaces',
            dailyRate: 6500,
            weeklyRate: 39000,
            available: 3,
            description: 'Stunning emerald choker with gold setting',
            qrCode: 'JR007',
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100'
        },
        {
            id: 8,
            name: 'Sapphire Stud Earrings',
            category: 'earrings',
            dailyRate: 2500,
            weeklyRate: 15000,
            available: 6,
            description: 'Blue sapphire stud earrings in white gold',
            qrCode: 'JR008',
            image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=100'
        },
    ]

    const eventTypes = [
        'Wedding Ceremony',
        'Engagement Party',
        'Anniversary Celebration',
        'Festival/Religious Event',
        'Birthday Party',
        'Photoshoot',
        'Corporate Event',
        'Cultural Event',
        'Fashion Show',
        'Other'
    ]

    // Filter functions
    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(clientSearch.toLowerCase()) ||
        client.phone.includes(clientSearch) ||
        client.email.toLowerCase().includes(clientSearch.toLowerCase())
    )

    const filteredProducts = availableItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(productSearch.toLowerCase()) ||
            item.description.toLowerCase().includes(productSearch.toLowerCase()) ||
            item.qrCode.toLowerCase().includes(productSearch.toLowerCase())
        const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
        return matchesSearch && matchesCategory
    })

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1)
    }

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1)
    }

    const handleClientSelect = (client) => {
        setBookingData({ ...bookingData, client })
        setClientDialogOpen(false)
    }

    const handleNewClientSubmit = () => {
        if (newClient.name && newClient.phone) {
            const newClientData = {
                id: clients.length + 1,
                ...newClient,
                lastRental: 'New Customer'
            }
            handleClientSelect(newClientData)
            setNewClient({ name: '', phone: '', email: '', address: '' })
            setClientDialogOpen(false)
        }
    }

    const handleQRScan = (qrCode) => {
        const item = availableItems.find(item => item.qrCode === qrCode)
        if (item) {
            handleAddItem(item)
            setQrScannerOpen(false)
        }
    }

    const handleProductFromSearch = (item) => {
        handleAddItem(item)
        setProductSearchOpen(false)
    }

    const handleEventDetailsChange = (field, value) => {
        setBookingData({
            ...bookingData,
            eventDetails: { ...bookingData.eventDetails, [field]: value }
        })
    }

    const handleAddItem = (item) => {
        console.log('Adding item:', item); // Debug log
        setAddingItemId(item.id); // Show loading state

        // Simulate brief loading for visual feedback
        setTimeout(() => {
            const existingItem = bookingData.items.find(i => i.id === item.id)
            let updatedItems;
            let message;

            if (existingItem) {
                updatedItems = bookingData.items.map(i =>
                    i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                )
                message = `${item.name} quantity increased to ${existingItem.quantity + 1}`;
            } else {
                updatedItems = [...bookingData.items, { ...item, quantity: 1 }]
                message = `${item.name} added to selection`;
            }

            // Calculate total immediately with updated items
            const days = calculateDays()
            const total = updatedItems.reduce((sum, currentItem) => {
                const rate = days >= 7 ? currentItem.weeklyRate : currentItem.dailyRate * days
                return sum + (rate * currentItem.quantity)
            }, 0)

            setBookingData({
                ...bookingData,
                items: updatedItems,
                payment: { ...bookingData.payment, totalAmount: total }
            })

            // Show success feedback
            console.log('Updated items:', updatedItems); // Debug log
            console.log('Total:', total); // Debug log

            setAddingItemId(null); // Clear loading state
        }, 200); // Brief delay for visual feedback
    }

    const handleRemoveItem = (itemId) => {
        const updatedItems = bookingData.items.filter(i => i.id !== itemId)

        // Calculate total immediately with updated items
        const days = calculateDays()
        const total = updatedItems.reduce((sum, currentItem) => {
            const rate = days >= 7 ? currentItem.weeklyRate : currentItem.dailyRate * days
            return sum + (rate * currentItem.quantity)
        }, 0)

        setBookingData({
            ...bookingData,
            items: updatedItems,
            payment: { ...bookingData.payment, totalAmount: total }
        })
    }

    const handleQuantityChange = (itemId, newQuantity) => {
        if (newQuantity <= 0) {
            handleRemoveItem(itemId)
            return
        }

        const updatedItems = bookingData.items.map(i =>
            i.id === itemId ? { ...i, quantity: newQuantity } : i
        )

        // Calculate total immediately with updated items
        const days = calculateDays()
        const total = updatedItems.reduce((sum, currentItem) => {
            const rate = days >= 7 ? currentItem.weeklyRate : currentItem.dailyRate * days
            return sum + (rate * currentItem.quantity)
        }, 0)

        setBookingData({
            ...bookingData,
            items: updatedItems,
            payment: { ...bookingData.payment, totalAmount: total }
        })
    }

    const calculateTotal = () => {
        const days = calculateDays()
        const total = bookingData.items.reduce((sum, item) => {
            const rate = days >= 7 ? item.weeklyRate : item.dailyRate * days
            return sum + (rate * item.quantity)
        }, 0)
        setBookingData({
            ...bookingData,
            payment: { ...bookingData.payment, totalAmount: total }
        })
    }

    const calculateDays = () => {
        if (!bookingData.eventDetails.date || !bookingData.eventDetails.endDate) return 1
        const start = new Date(bookingData.eventDetails.date)
        const end = new Date(bookingData.eventDetails.endDate)
        const diffTime = Math.abs(end - start)
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1
        return diffDays
    }

    const handlePaymentChange = (field, value) => {
        setBookingData({
            ...bookingData,
            payment: { ...bookingData.payment, [field]: value }
        })
    }

    const handleSubmit = () => {
        // Here you would normally submit to an API
        console.log('Booking Data:', bookingData)
        // For demo purposes, navigate back to bookings list
        navigate('/bookings')
    }

    const isStepValid = (step) => {
        switch (step) {
            case 0: return bookingData.client !== null
            case 1: return bookingData.items.length > 0
            case 2: return bookingData.eventDetails.type && bookingData.eventDetails.date && bookingData.eventDetails.endDate
            case 3: return bookingData.payment.advanceAmount >= 0
            default: return false
        }
    }

    // Step Content Components
    const ClientStep = () => (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h5" gutterBottom sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        fontWeight: 'bold',
                        color: 'primary.main'
                    }}>
                        <Person /> Who's Renting Jewelry?
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Select an existing client or add a new one to start the booking process
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<PersonAdd />}
                    onClick={() => setClientDialogOpen(true)}
                    sx={{
                        borderRadius: 3,
                        background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                        color: 'black',
                        fontWeight: 'bold',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #FFA500 0%, #FFD700 100%)',
                        }
                    }}
                >
                    Add New Client
                </Button>
            </Box>

            {/* Search Bar */}
            <Paper elevation={1} sx={{ p: 2, mb: 3, border: '2px solid', borderColor: 'divider' }}>
                <TextField
                    fullWidth
                    placeholder="Search clients by name, phone, or email..."
                    value={clientSearch}
                    onChange={(e) => setClientSearch(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search color="action" />
                            </InputAdornment>
                        ),
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
                />
            </Paper>

            {/* Selected Client Display */}
            {bookingData.client && (
                <Alert
                    severity="success"
                    sx={{ mb: 3, border: '2px solid', borderColor: 'success.main', borderRadius: 3 }}
                    action={
                        <Button color="inherit" size="small" onClick={() => setBookingData({ ...bookingData, client: null })}>
                            Change
                        </Button>
                    }
                >
                    <AlertTitle>Selected Client</AlertTitle>
                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                        {bookingData.client.name}
                    </Typography>
                    <Typography variant="body2">
                        {bookingData.client.phone} • {bookingData.client.email}
                    </Typography>
                </Alert>
            )}

            {/* Client List */}
            <Grid container spacing={2}>
                {filteredClients.map((client) => (
                    <Grid item xs={12} sm={6} md={4} key={client.id}>
                        <Card
                            elevation={bookingData.client?.id === client.id ? 8 : 2}
                            sx={{
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                border: bookingData.client?.id === client.id ? '3px solid' : '2px solid transparent',
                                borderColor: bookingData.client?.id === client.id ? 'primary.main' : 'transparent',
                                borderRadius: 3,
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                                    borderColor: 'primary.light',
                                }
                            }}
                            onClick={() => handleClientSelect(client)}
                        >
                            <CardContent sx={{ p: 3 }}>
                                <Box display="flex" alignItems="center" gap={2} mb={2}>
                                    <Avatar
                                        sx={{
                                            width: 50,
                                            height: 50,
                                            background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                                            color: 'black',
                                            fontWeight: 'bold',
                                            fontSize: '1.2rem'
                                        }}
                                    >
                                        {client.name.charAt(0)}
                                    </Avatar>
                                    <Box flex={1}>
                                        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                                            {client.name}
                                        </Typography>
                                        <Chip
                                            label={client.lastRental === 'New Customer' ? 'New Customer' : 'Returning'}
                                            size="small"
                                            color={client.lastRental === 'New Customer' ? 'success' : 'primary'}
                                            sx={{ fontSize: '0.7rem' }}
                                        />
                                    </Box>
                                </Box>

                                <Stack spacing={1}>
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <Phone sx={{ fontSize: 16, color: 'text.secondary' }} />
                                        <Typography variant="body2" color="text.secondary">
                                            {client.phone}
                                        </Typography>
                                    </Box>
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <Email sx={{ fontSize: 16, color: 'text.secondary' }} />
                                        <Typography variant="body2" color="text.secondary" noWrap>
                                            {client.email}
                                        </Typography>
                                    </Box>
                                    <Box display="flex" alignItems="center" gap={1}>
                                        <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                                        <Typography variant="body2" color="text.secondary" noWrap>
                                            {client.address}
                                        </Typography>
                                    </Box>
                                    {client.lastRental !== 'New Customer' && (
                                        <Box display="flex" alignItems="center" gap={1}>
                                            <Schedule sx={{ fontSize: 16, color: 'text.secondary' }} />
                                            <Typography variant="body2" color="text.secondary">
                                                Last rental: {client.lastRental}
                                            </Typography>
                                        </Box>
                                    )}
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {filteredClients.length === 0 && (
                <Paper elevation={0} sx={{ p: 4, textAlign: 'center', border: '2px dashed', borderColor: 'divider' }}>
                    <Person sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                        No clients found
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={2}>
                        Try adjusting your search or add a new client
                    </Typography>
                    <Button
                        variant="outlined"
                        startIcon={<PersonAdd />}
                        onClick={() => setClientDialogOpen(true)}
                    >
                        Add New Client
                    </Button>
                </Paper>
            )}
        </Box>
    )

    const ProductStep = () => (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="center" alignItems="center" mb={4}>
                <Box textAlign="center">
                    <Typography variant="h4" gutterBottom sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        fontWeight: 'bold',
                        color: 'primary.main',
                        justifyContent: 'center'
                    }}>
                        <Logo size={20} color="#1976d2" /> Select Jewelry Items
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                        Choose your method: Search & Browse OR Scan QR Codes
                    </Typography>

                    {/* Selected Items Summary */}
                    {bookingData.items.length > 0 && (
                        <Alert severity="success" sx={{ maxWidth: 400, mx: 'auto' }}>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                {bookingData.items.length} item(s) selected • ₹{bookingData.payment.totalAmount.toLocaleString()} estimated
                            </Typography>
                        </Alert>
                    )}
                </Box>
            </Box>

            {/* Split Screen Layout */}
            <Grid container spacing={4}>
                {/* LEFT SIDE - Search & Browse */}
                <Grid item xs={12} lg={6}>
                    <Card
                        elevation={4}
                        sx={{
                            height: '100%',
                            minHeight: 600,
                            border: '3px solid',
                            borderColor: 'primary.main',
                            borderRadius: 4,
                            background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.02) 0%, rgba(66, 165, 245, 0.02) 100%)'
                        }}
                    >
                        <CardContent sx={{ p: 4 }}>
                            {/* Search Method Header */}
                            <Box display="flex" alignItems="center" gap={2} mb={3}>
                                <Box sx={{
                                    p: 2,
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                                    color: 'white'
                                }}>
                                    <Search sx={{ fontSize: 30 }} />
                                </Box>
                                <Box>
                                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                        Method 1: Search & Browse
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Browse our collection and select items manually
                                    </Typography>
                                </Box>
                            </Box>

                            {/* Search Controls */}
                            <Box mb={3}>
                                <TextField
                                    fullWidth
                                    placeholder="Search jewelry by name, description..."
                                    value={productSearch}
                                    onChange={(e) => setProductSearch(e.target.value)}
                                    sx={{
                                        mb: 2,
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: 3,
                                            bgcolor: 'white'
                                        }
                                    }}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Search color="primary" />
                                            </InputAdornment>
                                        ),
                                    }}
                                />

                                {/* Category Filter */}
                                <Box display="flex" gap={1} flexWrap="wrap">
                                    {productCategories.map(category => (
                                        <Chip
                                            key={category}
                                            label={category === 'all' ? 'All Jewelry' : category.replace('_', ' ')}
                                            variant={selectedCategory === category ? 'filled' : 'outlined'}
                                            color={selectedCategory === category ? 'primary' : 'default'}
                                            onClick={() => setSelectedCategory(category)}
                                            sx={{
                                                textTransform: 'capitalize',
                                                fontWeight: selectedCategory === category ? 'bold' : 'normal'
                                            }}
                                        />
                                    ))}
                                </Box>
                            </Box>

                            {/* Jewelry Grid */}
                            <Box sx={{ maxHeight: 400, overflow: 'auto', pr: 1 }}>
                                <Grid container spacing={2}>
                                    {filteredProducts.slice(0, 6).map((item) => (
                                        <Grid item xs={12} sm={6} key={item.id}>
                                            <Card
                                                elevation={2}
                                                sx={{
                                                    borderRadius: 2,
                                                    transition: 'all 0.3s ease',
                                                    '&:hover': {
                                                        transform: 'translateY(-2px)',
                                                        boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
                                                    }
                                                }}
                                            >
                                                <Box sx={{ position: 'relative' }}>
                                                    <Box
                                                        sx={{
                                                            height: 100,
                                                            backgroundImage: `url(${item.image})`,
                                                            backgroundSize: 'cover',
                                                            backgroundPosition: 'center',
                                                            borderRadius: '8px 8px 0 0',
                                                        }}
                                                    />
                                                    <Chip
                                                        label={item.qrCode}
                                                        size="small"
                                                        sx={{
                                                            position: 'absolute',
                                                            top: 4,
                                                            right: 4,
                                                            bgcolor: 'rgba(0,0,0,0.7)',
                                                            color: 'white',
                                                            fontSize: '0.6rem'
                                                        }}
                                                    />
                                                </Box>

                                                <CardContent sx={{ p: 2 }}>
                                                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                                                        {item.name}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                                                        ₹{item.dailyRate}/day • {item.available} available
                                                    </Typography>

                                                    <Button
                                                        fullWidth
                                                        variant="contained"
                                                        size="small"
                                                        startIcon={addingItemId === item.id ? null : <Add />}
                                                        onClick={() => handleAddItem(item)}
                                                        disabled={item.available === 0 || addingItemId === item.id}
                                                        sx={{
                                                            borderRadius: 2,
                                                            background: item.available > 0
                                                                ? 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)'
                                                                : undefined,
                                                            fontWeight: 'bold',
                                                            fontSize: '0.75rem'
                                                        }}
                                                    >
                                                        {addingItemId === item.id ? 'Adding...' :
                                                            item.available > 0 ? 'Add Item' : 'Out of Stock'}
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        </Grid>
                                    ))}
                                </Grid>

                                {filteredProducts.length > 6 && (
                                    <Box textAlign="center" mt={2}>
                                        <Button
                                            variant="outlined"
                                            onClick={() => setProductSearchOpen(true)}
                                            startIcon={<Visibility />}
                                        >
                                            View All {filteredProducts.length} Items
                                        </Button>
                                    </Box>
                                )}
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* RIGHT SIDE - QR Code Scanning */}
                <Grid item xs={12} lg={6}>
                    <Card
                        elevation={4}
                        sx={{
                            height: '100%',
                            minHeight: 600,
                            border: '3px solid',
                            borderColor: 'warning.main',
                            borderRadius: 4,
                            background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.05) 0%, rgba(255, 165, 0, 0.05) 100%)'
                        }}
                    >
                        <CardContent sx={{ p: 4 }}>
                            {/* QR Method Header */}
                            <Box display="flex" alignItems="center" gap={2} mb={3}>
                                <Box sx={{
                                    p: 2,
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                                    color: 'black'
                                }}>
                                    <QrCodeScanner sx={{ fontSize: 30 }} />
                                </Box>
                                <Box>
                                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'warning.dark' }}>
                                        Method 2: QR Code Scan
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Quickly scan jewelry QR codes to add items
                                    </Typography>
                                </Box>
                            </Box>

                            {/* QR Scanner Area */}
                            <Paper
                                elevation={2}
                                sx={{
                                    p: 4,
                                    mb: 3,
                                    textAlign: 'center',
                                    border: '3px dashed',
                                    borderColor: 'warning.main',
                                    borderRadius: 3,
                                    background: 'white'
                                }}
                            >
                                <QrCodeScanner sx={{ fontSize: 80, color: 'warning.main', mb: 2 }} />
                                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                                    QR Code Scanner
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                    Point your camera at jewelry QR codes or enter manually
                                </Typography>

                                <Button
                                    variant="contained"
                                    size="large"
                                    startIcon={<CameraAlt />}
                                    onClick={() => setQrScannerOpen(true)}
                                    sx={{
                                        borderRadius: 3,
                                        background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                                        color: 'black',
                                        fontWeight: 'bold',
                                        py: 1.5,
                                        px: 4,
                                        '&:hover': {
                                            background: 'linear-gradient(135deg, #FFA500 0%, #FFD700 100%)',
                                        }
                                    }}
                                >
                                    Open QR Scanner
                                </Button>
                            </Paper>

                            {/* Manual QR Input */}
                            <Box mb={3}>
                                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>
                                    Or Enter QR Code Manually:
                                </Typography>
                                <TextField
                                    fullWidth
                                    placeholder="Type QR code (e.g., JR001, JR002)..."
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: 3,
                                            bgcolor: 'white'
                                        }
                                    }}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <QrCodeScanner color="warning" />
                                            </InputAdornment>
                                        ),
                                    }}
                                    onKeyPress={(e) => {
                                        if (e.key === 'Enter' && e.target.value.trim()) {
                                            const qrCode = e.target.value.trim().toUpperCase();
                                            const item = availableItems.find(item => item.qrCode === qrCode);
                                            if (item) {
                                                handleAddItem(item);
                                                e.target.value = '';
                                            } else {
                                                alert(`No jewelry found with QR code: ${qrCode}`);
                                            }
                                        }
                                    }}
                                />
                            </Box>

                            {/* Quick QR Test Buttons */}
                            <Box>
                                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 'bold' }}>
                                    Quick Test QR Codes:
                                </Typography>
                                <Box display="flex" gap={1} flexWrap="wrap">
                                    {availableItems.slice(0, 8).map(item => (
                                        <Chip
                                            key={item.id}
                                            label={item.qrCode}
                                            variant="filled"
                                            size="medium"
                                            onClick={() => handleAddItem(item)}
                                            sx={{
                                                cursor: 'pointer',
                                                bgcolor: 'warning.light',
                                                color: 'black',
                                                fontWeight: 'bold',
                                                '&:hover': {
                                                    bgcolor: 'warning.main',
                                                    transform: 'scale(1.05)'
                                                },
                                                transition: 'all 0.2s ease'
                                            }}
                                        />
                                    ))}
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Selected Items Footer */}
            {bookingData.items.length > 0 && (
                <Card
                    elevation={4}
                    sx={{
                        mt: 4,
                        border: '2px solid',
                        borderColor: 'success.main',
                        borderRadius: 3
                    }}
                >
                    <CardContent sx={{ p: 3 }}>
                        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
                                <ShoppingCart color="success" />
                                Selected Items ({bookingData.items.length})
                            </Typography>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                Total: ₹{bookingData.payment.totalAmount.toLocaleString()}
                            </Typography>
                        </Box>

                        <Grid container spacing={2}>
                            {bookingData.items.map((item) => (
                                <Grid item xs={12} sm={6} md={4} key={item.id}>
                                    <Paper
                                        elevation={1}
                                        sx={{
                                            p: 2,
                                            borderRadius: 2,
                                            border: '1px solid',
                                            borderColor: 'success.light'
                                        }}
                                    >
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Box flex={1}>
                                                <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                                                    {item.name}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    ₹{item.dailyRate}/day × {item.quantity}
                                                </Typography>
                                            </Box>
                                            <Box display="flex" alignItems="center" gap={0.5}>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                                    sx={{
                                                        width: 28,
                                                        height: 28,
                                                        bgcolor: 'grey.100',
                                                        '&:hover': { bgcolor: 'grey.200' }
                                                    }}
                                                >
                                                    <Remove fontSize="small" />
                                                </IconButton>
                                                <Typography variant="body2" sx={{
                                                    minWidth: 24,
                                                    textAlign: 'center',
                                                    fontWeight: 'bold',
                                                    mx: 0.5
                                                }}>
                                                    {item.quantity}
                                                </Typography>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                                    sx={{
                                                        width: 28,
                                                        height: 28,
                                                        bgcolor: 'success.light',
                                                        color: 'white',
                                                        '&:hover': { bgcolor: 'success.main' }
                                                    }}
                                                >
                                                    <Add fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() => handleRemoveItem(item.id)}
                                                    sx={{ ml: 1, width: 28, height: 28 }}
                                                >
                                                    <Delete fontSize="small" />
                                                </IconButton>
                                            </Box>
                                        </Box>
                                    </Paper>
                                </Grid>
                            ))}
                        </Grid>
                    </CardContent>
                </Card>
            )}
        </Box>
    )

    const EventDetailsStep = () => (
        <Box>
            <Typography variant="h6" gutterBottom>
                Event Details
            </Typography>
            <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                        <InputLabel>Event Type</InputLabel>
                        <Select
                            value={bookingData.eventDetails.type}
                            label="Event Type"
                            onChange={(e) => handleEventDetailsChange('type', e.target.value)}
                        >
                            {eventTypes.map((type) => (
                                <MenuItem key={type} value={type}>
                                    {type}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                        fullWidth
                        label="Event Location"
                        value={bookingData.eventDetails.location}
                        onChange={(e) => handleEventDetailsChange('location', e.target.value)}
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                        fullWidth
                        label="Start Date"
                        type="date"
                        value={bookingData.eventDetails.date}
                        onChange={(e) => handleEventDetailsChange('date', e.target.value)}
                        InputLabelProps={{ shrink: true }}
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                        fullWidth
                        label="End Date"
                        type="date"
                        value={bookingData.eventDetails.endDate}
                        onChange={(e) => handleEventDetailsChange('endDate', e.target.value)}
                        InputLabelProps={{ shrink: true }}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="Event Description"
                        multiline
                        rows={3}
                        value={bookingData.eventDetails.description}
                        onChange={(e) => handleEventDetailsChange('description', e.target.value)}
                    />
                </Grid>
            </Grid>
        </Box>
    )



    const PaymentStep = () => (
        <Box>
            <Typography variant="h6" gutterBottom>
                Payment & Confirmation
            </Typography>
            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <Card elevation={2}>
                        <CardContent>
                            <Typography variant="subtitle1" gutterBottom>
                                Booking Summary
                            </Typography>
                            <Box mb={2}>
                                <Typography variant="body2" color="textSecondary">Client</Typography>
                                <Typography variant="body1">{bookingData.client?.name}</Typography>
                            </Box>
                            <Box mb={2}>
                                <Typography variant="body2" color="textSecondary">Event</Typography>
                                <Typography variant="body1">
                                    {bookingData.eventDetails.type} • {bookingData.eventDetails.location}
                                </Typography>
                                <Typography variant="body2">
                                    {bookingData.eventDetails.date} to {bookingData.eventDetails.endDate}
                                </Typography>
                            </Box>
                            <Box mb={2}>
                                <Typography variant="body2" color="textSecondary">Items ({bookingData.items.length})</Typography>
                                {bookingData.items.map((item) => (
                                    <Typography key={item.id} variant="body2">
                                        {item.name} × {item.quantity}
                                    </Typography>
                                ))}
                            </Box>
                            <Divider sx={{ my: 2 }} />
                            <Box display="flex" justifyContent="space-between" mb={1}>
                                <Typography variant="subtitle1">Total Amount:</Typography>
                                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                    ₹{bookingData.payment.totalAmount.toLocaleString()}
                                </Typography>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Card elevation={2}>
                        <CardContent>
                            <Typography variant="subtitle1" gutterBottom>
                                Payment Details
                            </Typography>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Advance Amount"
                                        type="number"
                                        value={bookingData.payment.advanceAmount}
                                        onChange={(e) => handlePaymentChange('advanceAmount', parseInt(e.target.value) || 0)}
                                        inputProps={{ min: 0, max: bookingData.payment.totalAmount }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <FormControl fullWidth>
                                        <InputLabel>Payment Method</InputLabel>
                                        <Select
                                            value={bookingData.payment.paymentMethod}
                                            label="Payment Method"
                                            onChange={(e) => handlePaymentChange('paymentMethod', e.target.value)}
                                        >
                                            <MenuItem value="cash">Cash</MenuItem>
                                            <MenuItem value="card">Credit/Debit Card</MenuItem>
                                            <MenuItem value="upi">UPI</MenuItem>
                                            <MenuItem value="bank_transfer">Bank Transfer</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12}>
                                    <Box display="flex" justifyContent="space-between" p={2} bgcolor="grey.50" borderRadius={1}>
                                        <Typography variant="body2">Remaining Amount:</Typography>
                                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                            ₹{(bookingData.payment.totalAmount - bookingData.payment.advanceAmount).toLocaleString()}
                                        </Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    )

    return (
        <Box>
            {/* Header */}
            <Box mb={3}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Create New Booking
                </Typography>
                <Typography variant="body1" color="textSecondary">
                    Follow the steps below to create a new rental booking
                </Typography>
            </Box>

            {/* Stepper */}
            <Card elevation={2} sx={{ mb: 3 }}>
                <CardContent>
                    <Stepper activeStep={activeStep} alternativeLabel>
                        {steps.map((label) => (
                            <Step key={label}>
                                <StepLabel
                                    StepIconComponent={() => (
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <Logo size={20} color="#1976d2" />
                                        </Box>
                                    )}
                                >
                                    {label}
                                </StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                </CardContent>
            </Card>

            {/* Step Content */}
            <Card elevation={2} sx={{ mb: 3 }}>
                <CardContent sx={{ minHeight: 400 }}>
                    {activeStep === 0 && <ClientStep />}
                    {activeStep === 1 && <ProductStep />}
                    {activeStep === 2 && <EventDetailsStep />}
                    {activeStep === 3 && <PaymentStep />}
                </CardContent>
            </Card>

            {/* Client Dialog */}
            <Dialog
                open={clientDialogOpen}
                onClose={() => setClientDialogOpen(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle sx={{
                    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                    color: 'black',
                    fontWeight: 'bold'
                }}>
                    <Box display="flex" alignItems="center" gap={1}>
                        <PersonAdd />
                        Add New Client
                    </Box>
                </DialogTitle>
                <DialogContent sx={{ pt: 3 }}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Full Name *"
                                value={newClient.name}
                                onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Person />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Phone Number *"
                                value={newClient.phone}
                                onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Phone />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Email Address"
                                type="email"
                                value={newClient.email}
                                onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Email />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Address"
                                multiline
                                rows={2}
                                value={newClient.address}
                                onChange={(e) => setNewClient({ ...newClient, address: e.target.value })}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LocationOn />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button onClick={() => setClientDialogOpen(false)}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleNewClientSubmit}
                        variant="contained"
                        disabled={!newClient.name || !newClient.phone}
                        sx={{
                            background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                            color: 'black',
                            fontWeight: 'bold',
                        }}
                    >
                        Add Client
                    </Button>
                </DialogActions>
            </Dialog>

            {/* QR Scanner Dialog */}
            <Dialog
                open={qrScannerOpen}
                onClose={() => setQrScannerOpen(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle sx={{
                    background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                    color: 'white',
                    fontWeight: 'bold'
                }}>
                    <Box display="flex" alignItems="center" justifyContent="space-between">
                        <Box display="flex" alignItems="center" gap={1}>
                            <QrCodeScanner />
                            QR Code Scanner
                        </Box>
                        <IconButton
                            onClick={() => setQrScannerOpen(false)}
                            sx={{ color: 'white' }}
                        >
                            <Close />
                        </IconButton>
                    </Box>
                </DialogTitle>
                <DialogContent sx={{ pt: 3 }}>
                    {/* Camera Preview Area */}
                    <Box sx={{
                        height: 250,
                        border: '3px dashed',
                        borderColor: 'primary.main',
                        borderRadius: 3,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 2,
                        mb: 3,
                        background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.05) 0%, rgba(66, 165, 245, 0.05) 100%)'
                    }}>
                        <CameraAlt sx={{ fontSize: 64, color: 'primary.main' }} />
                        <Typography variant="h6" color="primary.main" sx={{ fontWeight: 'bold' }}>
                            Camera Scanner
                        </Typography>
                        <Typography variant="body2" color="text.secondary" textAlign="center">
                            Point your camera at the jewelry QR code<br />
                            Make sure the code is clearly visible
                        </Typography>
                        <Button
                            variant="outlined"
                            startIcon={<CameraAlt />}
                            sx={{ mt: 1 }}
                        >
                            Start Camera
                        </Button>
                    </Box>

                    <Divider sx={{ my: 2 }}>
                        <Chip label="OR" />
                    </Divider>

                    {/* Manual QR Input */}
                    <Box>
                        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
                            Manual QR Code Entry
                        </Typography>
                        <TextField
                            fullWidth
                            label="Enter QR Code"
                            placeholder="e.g., JR001, JR002, JR003..."
                            variant="outlined"
                            sx={{ mb: 2 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <QrCodeScanner color="primary" />
                                    </InputAdornment>
                                ),
                            }}
                            onKeyPress={(e) => {
                                if (e.key === 'Enter' && e.target.value.trim()) {
                                    const qrCode = e.target.value.trim().toUpperCase();
                                    const item = availableItems.find(item => item.qrCode === qrCode);
                                    if (item) {
                                        handleAddItem(item);
                                        setQrScannerOpen(false);
                                        e.target.value = '';
                                    } else {
                                        alert(`No jewelry found with QR code: ${qrCode}`);
                                    }
                                }
                            }}
                        />

                        {/* Quick QR Buttons */}
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            Quick test with sample QR codes:
                        </Typography>
                        <Box display="flex" gap={1} flexWrap="wrap">
                            {availableItems.slice(0, 6).map(item => (
                                <Chip
                                    key={item.id}
                                    label={item.qrCode}
                                    variant="outlined"
                                    size="small"
                                    onClick={() => {
                                        handleAddItem(item);
                                        setQrScannerOpen(false);
                                    }}
                                    sx={{
                                        cursor: 'pointer',
                                        '&:hover': {
                                            backgroundColor: 'primary.light',
                                            color: 'white'
                                        }
                                    }}
                                />
                            ))}
                        </Box>
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button onClick={() => setQrScannerOpen(false)} variant="outlined">
                        Cancel
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Product Search Dialog */}
            <Dialog
                open={productSearchOpen}
                onClose={() => setProductSearchOpen(false)}
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    fontWeight: 'bold'
                }}>
                    <Box display="flex" alignItems="center" justifyContent="space-between">
                        <Box display="flex" alignItems="center" gap={1}>
                            <Logo size={20} color="#667eea" />
                            Browse Jewelry Collection
                        </Box>
                        <IconButton
                            onClick={() => setProductSearchOpen(false)}
                            sx={{ color: 'white' }}
                        >
                            <Close />
                        </IconButton>
                    </Box>
                </DialogTitle>
                <DialogContent sx={{ pt: 3 }}>
                    <Box mb={3}>
                        <TextField
                            fullWidth
                            placeholder="Search jewelry by name, description, or QR code..."
                            value={productSearch}
                            onChange={(e) => setProductSearch(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{ mb: 2 }}
                        />
                        <Box display="flex" gap={1} flexWrap="wrap">
                            {productCategories.map(category => (
                                <Chip
                                    key={category}
                                    label={category === 'all' ? 'All' : category.replace('_', ' ')}
                                    variant={selectedCategory === category ? 'filled' : 'outlined'}
                                    color={selectedCategory === category ? 'primary' : 'default'}
                                    onClick={() => setSelectedCategory(category)}
                                    sx={{ textTransform: 'capitalize' }}
                                />
                            ))}
                        </Box>
                    </Box>

                    <Grid container spacing={2}>
                        {filteredProducts.map((item) => (
                            <Grid item xs={12} sm={6} md={4} key={item.id}>
                                <Card elevation={1} sx={{ borderRadius: 2 }}>
                                    <Box sx={{ height: 120, backgroundImage: `url(${item.image})`, backgroundSize: 'cover' }} />
                                    <CardContent sx={{ p: 2 }}>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                                            {item.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                            ₹{item.dailyRate}/day • {item.available} available
                                        </Typography>
                                        <Button
                                            fullWidth
                                            variant="contained"
                                            size="small"
                                            onClick={() => handleProductFromSearch(item)}
                                            disabled={item.available === 0}
                                        >
                                            {item.available > 0 ? 'Add Item' : 'Out of Stock'}
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </DialogContent>
            </Dialog>

            {/* Navigation */}
            <Box display="flex" justifyContent="space-between">
                <Button
                    onClick={handleBack}
                    disabled={activeStep === 0}
                    variant="outlined"
                >
                    Back
                </Button>
                <Box>
                    <Button
                        onClick={() => navigate('/bookings')}
                        sx={{ mr: 2 }}
                    >
                        Cancel
                    </Button>
                    {activeStep === steps.length - 1 ? (
                        <Button
                            onClick={handleSubmit}
                            variant="contained"
                            startIcon={<CheckCircle />}
                            disabled={!isStepValid(activeStep)}
                        >
                            Create Booking
                        </Button>
                    ) : (
                        <Button
                            onClick={handleNext}
                            variant="contained"
                            disabled={!isStepValid(activeStep)}
                        >
                            Next
                        </Button>
                    )}
                </Box>
            </Box>
        </Box>
    )
}

export default CreateBooking
