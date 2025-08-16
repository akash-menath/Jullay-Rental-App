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
    Tabs,
    Tab,
} from '@mui/material'
import {
    Add,
    Edit,
    Delete,
    Search,
    People,
    Phone,
    Email,
    LocationOn,
    Business,
    Visibility,
} from '@mui/icons-material'

const ClientManagement = () => {
    const [openDialog, setOpenDialog] = useState(false)
    const [selectedClient, setSelectedClient] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [tabValue, setTabValue] = useState(0)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        company: '',
        type: 'individual',
        documentNumber: '',
    })

    // Mock clients data
    const [clients, setClients] = useState([
        {
            id: 1,
            name: 'Sonam Wangdu',
            email: 'sonam.w@email.com',
            phone: '+91 98765 43210',
            address: 'Upper Leh, Ladakh 194101',
            company: '',
            type: 'individual',
            documentNumber: 'DL12345678',
            totalBookings: 5,
            totalSpent: 25000,
            lastBooking: '2024-01-15',
            status: 'active',
        },
        {
            id: 2,
            name: 'Tenzin Norbu',
            email: 'tenzin@email.com',
            phone: '+91 98765 43211',
            address: 'Chanspa, Leh, Ladakh 194101',
            company: 'Mountain Events',
            type: 'business',
            documentNumber: 'PAN123456789',
            totalBookings: 12,
            totalSpent: 85000,
            lastBooking: '2024-01-10',
            status: 'active',
        },
        {
            id: 3,
            name: 'Dolma Angmo',
            email: 'dolma.angmo@email.com',
            phone: '+91 98765 43212',
            address: 'Karzoo, Leh, Ladakh 194101',
            company: '',
            type: 'individual',
            documentNumber: 'DL87654321',
            totalBookings: 3,
            totalSpent: 15000,
            lastBooking: '2024-01-08',
            status: 'active',
        },
        {
            id: 4,
            name: 'Rigzin Dorje',
            email: 'rigzin@weddings.com',
            phone: '+91 98765 43213',
            address: 'Shey, Leh, Ladakh 194101',
            company: 'Ladakh Wedding Planners',
            type: 'business',
            documentNumber: 'GST29123456789',
            totalBookings: 8,
            totalSpent: 120000,
            lastBooking: '2024-01-12',
            status: 'active',
        },
    ])

    const handleOpenDialog = (client = null) => {
        if (client) {
            setSelectedClient(client)
            setFormData({
                name: client.name,
                email: client.email,
                phone: client.phone,
                address: client.address,
                company: client.company,
                type: client.type,
                documentNumber: client.documentNumber,
            })
        } else {
            setSelectedClient(null)
            setFormData({
                name: '',
                email: '',
                phone: '',
                address: '',
                company: '',
                type: 'individual',
                documentNumber: '',
            })
        }
        setOpenDialog(true)
    }

    const handleCloseDialog = () => {
        setOpenDialog(false)
        setSelectedClient(null)
        setFormData({
            name: '',
            email: '',
            phone: '',
            address: '',
            company: '',
            type: 'individual',
            documentNumber: '',
        })
    }

    const handleSave = () => {
        if (selectedClient) {
            // Update existing client
            setClients(clients.map(client => 
                client.id === selectedClient.id 
                    ? { ...client, ...formData }
                    : client
            ))
        } else {
            // Add new client
            const newClient = {
                id: clients.length + 1,
                ...formData,
                totalBookings: 0,
                totalSpent: 0,
                lastBooking: null,
                status: 'active',
            }
            setClients([...clients, newClient])
        }
        handleCloseDialog()
    }

    const handleDelete = (clientId) => {
        setClients(clients.filter(client => client.id !== clientId))
    }

    const filteredClients = clients.filter(client => {
        const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            client.phone.includes(searchTerm)
        
        if (tabValue === 0) return matchesSearch // All clients
        if (tabValue === 1) return matchesSearch && client.type === 'individual'
        if (tabValue === 2) return matchesSearch && client.type === 'business'
        return matchesSearch
    })

    const totalStats = {
        totalClients: clients.length,
        individualClients: clients.filter(c => c.type === 'individual').length,
        businessClients: clients.filter(c => c.type === 'business').length,
        totalRevenue: clients.reduce((sum, c) => sum + c.totalSpent, 0),
    }

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Client Management
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Manage all your clients and their information
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => handleOpenDialog()}
                >
                    Add Client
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
                                        Total Clients
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                        {totalStats.totalClients}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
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
                                        Individual
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                                        {totalStats.individualClients}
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
                                        Business
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                        {totalStats.businessClients}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'warning.main', width: 56, height: 56 }}>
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
                                        Total Revenue
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                        ₹{totalStats.totalRevenue.toLocaleString()}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'success.main', width: 56, height: 56 }}>
                                    <Business />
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
                            placeholder="Search clients..."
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
                            <Tab label="All Clients" />
                            <Tab label="Individual" />
                            <Tab label="Business" />
                        </Tabs>
                    </Box>
                </CardContent>
            </Card>

            {/* Clients Table */}
            <Card elevation={2}>
                <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Client Database ({filteredClients.length} clients)
                    </Typography>
                    <TableContainer component={Paper} elevation={0}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ bgcolor: 'grey.50' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Client Details</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Type</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Contact</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Bookings</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Total Spent</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Last Booking</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredClients.map((client) => (
                                    <TableRow key={client.id} hover>
                                        <TableCell>
                                            <Box display="flex" alignItems="center">
                                                <Avatar sx={{ width: 40, height: 40, mr: 2, bgcolor: 'primary.main' }}>
                                                    {client.name.charAt(0)}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                                                        {client.name}
                                                    </Typography>
                                                    {client.company && (
                                                        <Typography variant="body2" color="textSecondary">
                                                            <Business sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                                                            {client.company}
                                                        </Typography>
                                                    )}
                                                    <Typography variant="body2" color="textSecondary">
                                                        <LocationOn sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                                                        {client.address}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Chip 
                                                label={client.type} 
                                                color={client.type === 'business' ? 'primary' : 'secondary'}
                                                size="small"
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="body2">
                                                    <Email sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                                                    {client.email}
                                                </Typography>
                                                <Typography variant="body2">
                                                    <Phone sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                                                    {client.phone}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                                                {client.totalBookings}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body1" sx={{ fontWeight: 'medium', color: 'success.main' }}>
                                                ₹{client.totalSpent.toLocaleString()}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2">
                                                {client.lastBooking ? new Date(client.lastBooking).toLocaleDateString() : 'No bookings'}
                                            </Typography>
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
                                                onClick={() => handleOpenDialog(client)}
                                                color="primary"
                                            >
                                                <Edit />
                                            </IconButton>
                                            <IconButton 
                                                size="small" 
                                                onClick={() => handleDelete(client.id)}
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

            {/* Add/Edit Client Dialog */}
            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
                <DialogTitle>
                    {selectedClient ? 'Edit Client' : 'Add New Client'}
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Full Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                                label="Client Type"
                                select
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                SelectProps={{
                                    native: true,
                                }}
                            >
                                <option value="individual">Individual</option>
                                <option value="business">Business</option>
                            </TextField>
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
                        {formData.type === 'business' && (
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Company Name"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                />
                            </Grid>
                        )}
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label={formData.type === 'business' ? 'GST/PAN Number' : 'ID Document Number'}
                                value={formData.documentNumber}
                                onChange={(e) => setFormData({ ...formData, documentNumber: e.target.value })}
                                helperText="Driver's License, Aadhaar, PAN, GST etc."
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Cancel</Button>
                    <Button 
                        onClick={handleSave} 
                        variant="contained"
                        disabled={!formData.name || !formData.email || !formData.phone}
                    >
                        {selectedClient ? 'Update' : 'Add'} Client
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default ClientManagement
