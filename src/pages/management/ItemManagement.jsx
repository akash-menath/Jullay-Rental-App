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
    InputAdornment,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    CardMedia,
} from '@mui/material'
import {
    Add,
    Edit,
    Delete,
    Search,
    Inventory,
    QrCode,
    Visibility,
    CheckCircle,
    Warning,
    Error,
} from '@mui/icons-material'

const ItemManagement = () => {
    const [openDialog, setOpenDialog] = useState(false)
    const [selectedItem, setSelectedItem] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [categoryFilter, setCategoryFilter] = useState('')
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        category: '',
        dailyRate: '',
        weeklyRate: '',
        quantity: '',
        status: 'available',
        specifications: '',
    })

    // Mock items data
    const [items, setItems] = useState([
        {
            id: 1,
            name: 'Wedding Chair Set (50 pcs)',
            description: 'Elegant white wooden chairs perfect for wedding ceremonies',
            category: 'Furniture',
            dailyRate: 2000,
            weeklyRate: 12000,
            quantity: 5,
            available: 4,
            status: 'available',
            specifications: 'Material: Wood, Color: White, Weight: 3kg each',
            qrCode: 'WCS001',
            lastMaintenance: '2024-01-01',
            nextMaintenance: '2024-04-01',
        },
        {
            id: 2,
            name: 'Sound System Pro',
            description: 'Professional sound system with microphones and speakers',
            category: 'Audio/Video',
            dailyRate: 3500,
            weeklyRate: 20000,
            quantity: 3,
            available: 2,
            status: 'available',
            specifications: 'Power: 1000W, Wireless mics: 4, Range: 100m',
            qrCode: 'SSP002',
            lastMaintenance: '2023-12-15',
            nextMaintenance: '2024-03-15',
        },
        {
            id: 3,
            name: 'Projector & Screen',
            description: 'HD projector with 10ft portable screen',
            category: 'Audio/Video',
            dailyRate: 1500,
            weeklyRate: 9000,
            quantity: 2,
            available: 1,
            status: 'maintenance',
            specifications: 'Resolution: 1080p, Brightness: 3500 lumens',
            qrCode: 'PAS003',
            lastMaintenance: '2024-01-10',
            nextMaintenance: '2024-01-20',
        },
        {
            id: 4,
            name: 'Round Tables (10 seater)',
            description: 'Round dining tables that seat 10 people comfortably',
            category: 'Furniture',
            dailyRate: 800,
            weeklyRate: 4800,
            quantity: 8,
            available: 6,
            status: 'available',
            specifications: 'Diameter: 6ft, Material: Wood with glass top',
            qrCode: 'RT004',
            lastMaintenance: '2023-11-20',
            nextMaintenance: '2024-02-20',
        },
        {
            id: 5,
            name: 'LED Stage Lighting',
            description: 'Professional LED stage lighting system',
            category: 'Lighting',
            dailyRate: 2500,
            weeklyRate: 15000,
            quantity: 4,
            available: 0,
            status: 'rented',
            specifications: 'LEDs: 36x3W, Colors: RGB, DMX compatible',
            qrCode: 'LSL005',
            lastMaintenance: '2023-12-01',
            nextMaintenance: '2024-03-01',
        },
    ])

    const categories = ['Furniture', 'Audio/Video', 'Lighting', 'Decorations', 'Catering', 'Transportation']

    const handleOpenDialog = (item = null) => {
        if (item) {
            setSelectedItem(item)
            setFormData({
                name: item.name,
                description: item.description,
                category: item.category,
                dailyRate: item.dailyRate.toString(),
                weeklyRate: item.weeklyRate.toString(),
                quantity: item.quantity.toString(),
                status: item.status,
                specifications: item.specifications,
            })
        } else {
            setSelectedItem(null)
            setFormData({
                name: '',
                description: '',
                category: '',
                dailyRate: '',
                weeklyRate: '',
                quantity: '',
                status: 'available',
                specifications: '',
            })
        }
        setOpenDialog(true)
    }

    const handleCloseDialog = () => {
        setOpenDialog(false)
        setSelectedItem(null)
        setFormData({
            name: '',
            description: '',
            category: '',
            dailyRate: '',
            weeklyRate: '',
            quantity: '',
            status: 'available',
            specifications: '',
        })
    }

    const handleSave = () => {
        if (selectedItem) {
            // Update existing item
            setItems(items.map(item => 
                item.id === selectedItem.id 
                    ? { 
                        ...item, 
                        ...formData,
                        dailyRate: parseInt(formData.dailyRate),
                        weeklyRate: parseInt(formData.weeklyRate),
                        quantity: parseInt(formData.quantity)
                    }
                    : item
            ))
        } else {
            // Add new item
            const newItem = {
                id: items.length + 1,
                ...formData,
                dailyRate: parseInt(formData.dailyRate),
                weeklyRate: parseInt(formData.weeklyRate),
                quantity: parseInt(formData.quantity),
                available: parseInt(formData.quantity),
                qrCode: `ITM${String(items.length + 1).padStart(3, '0')}`,
                lastMaintenance: new Date().toISOString().split('T')[0],
                nextMaintenance: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            }
            setItems([...items, newItem])
        }
        handleCloseDialog()
    }

    const handleDelete = (itemId) => {
        setItems(items.filter(item => item.id !== itemId))
    }

    const filteredItems = items.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.qrCode.toLowerCase().includes(searchTerm.toLowerCase())
        
        const matchesCategory = categoryFilter === '' || item.category === categoryFilter
        
        return matchesSearch && matchesCategory
    })

    const getStatusColor = (status) => {
        switch (status) {
            case 'available': return 'success'
            case 'rented': return 'warning'
            case 'maintenance': return 'error'
            default: return 'default'
        }
    }

    const getStatusIcon = (status) => {
        switch (status) {
            case 'available': return <CheckCircle />
            case 'rented': return <Warning />
            case 'maintenance': return <Error />
            default: return <Inventory />
        }
    }

    const totalStats = {
        totalItems: items.length,
        availableItems: items.filter(i => i.status === 'available').length,
        rentedItems: items.filter(i => i.status === 'rented').length,
        maintenanceItems: items.filter(i => i.status === 'maintenance').length,
        totalInventoryValue: items.reduce((sum, i) => sum + (i.dailyRate * i.quantity * 30), 0),
    }

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Item Management
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Manage your rental inventory and item details
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => handleOpenDialog()}
                >
                    Add Item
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
                                        Total Items
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                        {totalStats.totalItems}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                                    <Inventory />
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
                                        Available
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                        {totalStats.availableItems}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'success.main', width: 56, height: 56 }}>
                                    <CheckCircle />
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
                                        Currently Rented
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                        {totalStats.rentedItems}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'warning.main', width: 56, height: 56 }}>
                                    <Warning />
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
                                        Maintenance
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'error.main' }}>
                                        {totalStats.maintenanceItems}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'error.main', width: 56, height: 56 }}>
                                    <Error />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Search and Filter */}
            <Card elevation={2} sx={{ mb: 3 }}>
                <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="center" gap={2}>
                        <TextField
                            placeholder="Search items..."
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
                        
                        <FormControl sx={{ minWidth: 200 }}>
                            <InputLabel>Category</InputLabel>
                            <Select
                                value={categoryFilter}
                                label="Category"
                                onChange={(e) => setCategoryFilter(e.target.value)}
                            >
                                <MenuItem value="">All Categories</MenuItem>
                                {categories.map((category) => (
                                    <MenuItem key={category} value={category}>
                                        {category}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Box>
                </CardContent>
            </Card>

            {/* Items Table */}
            <Card elevation={2}>
                <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Inventory ({filteredItems.length} items)
                    </Typography>
                    <TableContainer component={Paper} elevation={0}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ bgcolor: 'grey.50' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Item Details</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Pricing</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Availability</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>QR Code</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredItems.map((item) => (
                                    <TableRow key={item.id} hover>
                                        <TableCell>
                                            <Box display="flex" alignItems="center">
                                                <Avatar 
                                                    sx={{ 
                                                        width: 50, 
                                                        height: 50, 
                                                        mr: 2, 
                                                        bgcolor: 'primary.main',
                                                        borderRadius: 2 
                                                    }}
                                                >
                                                    <Inventory />
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                                                        {item.name}
                                                    </Typography>
                                                    <Typography variant="body2" color="textSecondary">
                                                        {item.description}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Chip 
                                                label={item.category} 
                                                color="primary"
                                                variant="outlined"
                                                size="small"
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                    ₹{item.dailyRate}/day
                                                </Typography>
                                                <Typography variant="body2" color="textSecondary">
                                                    ₹{item.weeklyRate}/week
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                                                    {item.available}/{item.quantity}
                                                </Typography>
                                                <Typography variant="caption" color="textSecondary">
                                                    Available/Total
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Chip 
                                                label={item.status} 
                                                color={getStatusColor(item.status)}
                                                size="small"
                                                icon={getStatusIcon(item.status)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Box display="flex" alignItems="center">
                                                <QrCode sx={{ mr: 1, color: 'text.secondary' }} />
                                                <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                                                    {item.qrCode}
                                                </Typography>
                                            </Box>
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
                                                onClick={() => handleOpenDialog(item)}
                                                color="primary"
                                            >
                                                <Edit />
                                            </IconButton>
                                            <IconButton 
                                                size="small" 
                                                onClick={() => handleDelete(item.id)}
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

            {/* Add/Edit Item Dialog */}
            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
                <DialogTitle>
                    {selectedItem ? 'Edit Item' : 'Add New Item'}
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Item Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Description"
                                multiline
                                rows={2}
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Category</InputLabel>
                                <Select
                                    value={formData.category}
                                    label="Category"
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    {categories.map((category) => (
                                        <MenuItem key={category} value={category}>
                                            {category}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Status</InputLabel>
                                <Select
                                    value={formData.status}
                                    label="Status"
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                >
                                    <MenuItem value="available">Available</MenuItem>
                                    <MenuItem value="rented">Rented</MenuItem>
                                    <MenuItem value="maintenance">Maintenance</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <TextField
                                fullWidth
                                label="Daily Rate (₹)"
                                type="number"
                                value={formData.dailyRate}
                                onChange={(e) => setFormData({ ...formData, dailyRate: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <TextField
                                fullWidth
                                label="Weekly Rate (₹)"
                                type="number"
                                value={formData.weeklyRate}
                                onChange={(e) => setFormData({ ...formData, weeklyRate: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <TextField
                                fullWidth
                                label="Quantity"
                                type="number"
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Specifications"
                                multiline
                                rows={3}
                                value={formData.specifications}
                                onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                                helperText="Technical details, dimensions, materials, etc."
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Cancel</Button>
                    <Button 
                        onClick={handleSave} 
                        variant="contained"
                        disabled={!formData.name || !formData.category || !formData.dailyRate}
                    >
                        {selectedItem ? 'Update' : 'Add'} Item
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default ItemManagement
