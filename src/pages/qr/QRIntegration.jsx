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
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Alert,
} from '@mui/material'
import {
    QrCode,
    QrCodeScanner,
    Print,
    Download,
    CheckCircle,
    Pending,
    Visibility,
    Refresh,
} from '@mui/icons-material'

const QRIntegration = () => {
    const [tabValue, setTabValue] = useState(0)
    const [scanDialog, setScanDialog] = useState(false)
    const [generateDialog, setGenerateDialog] = useState(false)
    const [scanResult, setScanResult] = useState('')
    const [selectedItem, setSelectedItem] = useState('')

    // Mock data for QR codes
    const [qrCodes] = useState([
        {
            id: 1,
            itemName: 'Wedding Chair Set (50 pcs)',
            qrCode: 'WCS001',
            generatedDate: '2024-01-01',
            lastScanned: '2024-01-15',
            scanCount: 25,
            status: 'active',
        },
        {
            id: 2,
            itemName: 'Sound System Pro',
            qrCode: 'SSP002',
            generatedDate: '2023-12-15',
            lastScanned: '2024-01-12',
            scanCount: 18,
            status: 'active',
        },
        {
            id: 3,
            itemName: 'Projector & Screen',
            qrCode: 'PAS003',
            generatedDate: '2023-11-20',
            lastScanned: '2024-01-10',
            scanCount: 12,
            status: 'maintenance',
        },
        {
            id: 4,
            itemName: 'Round Tables (10 seater)',
            qrCode: 'RT004',
            generatedDate: '2023-10-05',
            lastScanned: '2024-01-08',
            scanCount: 30,
            status: 'active',
        },
        {
            id: 5,
            itemName: 'LED Stage Lighting',
            qrCode: 'LSL005',
            generatedDate: '2023-12-01',
            lastScanned: '2024-01-14',
            scanCount: 22,
            status: 'rented',
        },
    ])

    // Mock scan history
    const [scanHistory] = useState([
        {
            id: 1,
            qrCode: 'WCS001',
            itemName: 'Wedding Chair Set (50 pcs)',
            action: 'pickup',
            timestamp: '2024-01-15 14:30:00',
            staff: 'Tenzin Wangmo',
            booking: 'BK001',
            location: 'Main Branch - Leh',
        },
        {
            id: 2,
            qrCode: 'SSP002',
            itemName: 'Sound System Pro',
            action: 'return',
            timestamp: '2024-01-12 16:45:00',
            staff: 'Lobzang Dorje',
            booking: 'BK002',
            location: 'Kargil Branch',
        },
        {
            id: 3,
            qrCode: 'PAS003',
            itemName: 'Projector & Screen',
            action: 'maintenance',
            timestamp: '2024-01-10 09:15:00',
            staff: 'Dolma Angmo',
            booking: 'MAINT001',
            location: 'Main Branch - Leh',
        },
        {
            id: 4,
            qrCode: 'RT004',
            itemName: 'Round Tables (10 seater)',
            action: 'pickup',
            timestamp: '2024-01-08 11:20:00',
            staff: 'Rigzin Norbu',
            booking: 'BK003',
            location: 'Nubra Valley Branch',
        },
    ])

    const availableItems = [
        'Wedding Chair Set (50 pcs)',
        'Sound System Pro',
        'Projector & Screen',
        'Round Tables (10 seater)',
        'LED Stage Lighting',
        'Catering Tables',
        'Portable Stage',
        'Photography Equipment',
    ]

    const handleScanQR = () => {
        // Simulate QR scanning
        setScanDialog(true)
        // In real app, this would open camera/scanner
        setTimeout(() => {
            setScanResult('WCS001') // Mock scan result
        }, 2000)
    }

    const handleProcessScan = (action) => {
        if (scanResult) {
            const scannedItem = qrCodes.find(item => item.qrCode === scanResult)
            if (scannedItem) {
                // Process the scan action (pickup, return, maintenance)
                console.log(`Processing ${action} for ${scannedItem.itemName}`)
                // Add to scan history
                setScanDialog(false)
                setScanResult('')
            }
        }
    }

    const handleGenerateQR = () => {
        if (selectedItem) {
            // Generate new QR code
            const newQRCode = `QR${Date.now()}`
            console.log(`Generated QR code ${newQRCode} for ${selectedItem}`)
            setGenerateDialog(false)
            setSelectedItem('')
        }
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'success'
            case 'rented': return 'warning'
            case 'maintenance': return 'error'
            default: return 'default'
        }
    }

    const getActionColor = (action) => {
        switch (action) {
            case 'pickup': return 'warning'
            case 'return': return 'success'
            case 'maintenance': return 'error'
            default: return 'default'
        }
    }

    const totalStats = {
        totalQRCodes: qrCodes.length,
        activeQRCodes: qrCodes.filter(q => q.status === 'active').length,
        totalScans: qrCodes.reduce((sum, q) => sum + q.scanCount, 0),
        todayScans: scanHistory.filter(s => 
            new Date(s.timestamp).toDateString() === new Date().toDateString()
        ).length,
    }

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        QR Code Integration
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Manage QR codes and track item pickups/returns
                    </Typography>
                </Box>
                <Box display="flex" gap={2}>
                    <Button
                        variant="contained"
                        startIcon={<QrCodeScanner />}
                        onClick={handleScanQR}
                        color="primary"
                    >
                        Scan QR Code
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<QrCode />}
                        onClick={() => setGenerateDialog(true)}
                    >
                        Generate QR
                    </Button>
                </Box>
            </Box>

            {/* Overview Cards */}
            <Grid container spacing={3} mb={4}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between">
                                <Box>
                                    <Typography color="textSecondary" gutterBottom variant="body2">
                                        Total QR Codes
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                        {totalStats.totalQRCodes}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                                    <QrCode />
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
                                        Active QR Codes
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                        {totalStats.activeQRCodes}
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
                                        Total Scans
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                                        {totalStats.totalScans}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56 }}>
                                    <QrCodeScanner />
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
                                        Today's Scans
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                        {totalStats.todayScans}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'warning.main', width: 56, height: 56 }}>
                                    <Pending />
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
                        <Tab label="QR Codes" />
                        <Tab label="Scan History" />
                        <Tab label="Quick Actions" />
                    </Tabs>
                </CardContent>
            </Card>

            {/* Tab Content */}
            {tabValue === 0 && (
                <Card elevation={2}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            Generated QR Codes
                        </Typography>
                        <TableContainer component={Paper} elevation={0}>
                            <Table>
                                <TableHead>
                                    <TableRow sx={{ bgcolor: 'grey.50' }}>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Item Details</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>QR Code</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Generated Date</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Last Scanned</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Scan Count</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {qrCodes.map((item) => (
                                        <TableRow key={item.id} hover>
                                            <TableCell>
                                                <Box display="flex" alignItems="center">
                                                    <Avatar sx={{ width: 40, height: 40, mr: 2, bgcolor: 'primary.main' }}>
                                                        <QrCode />
                                                    </Avatar>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                                                        {item.itemName}
                                                    </Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body1" sx={{ fontFamily: 'monospace', fontWeight: 'bold' }}>
                                                    {item.qrCode}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2">
                                                    {new Date(item.generatedDate).toLocaleDateString()}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2">
                                                    {new Date(item.lastScanned).toLocaleDateString()}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Chip 
                                                    label={item.scanCount} 
                                                    color="secondary"
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Chip 
                                                    label={item.status} 
                                                    color={getStatusColor(item.status)}
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <IconButton size="small" color="primary" title="View QR Code">
                                                    <Visibility />
                                                </IconButton>
                                                <IconButton size="small" color="primary" title="Print QR Code">
                                                    <Print />
                                                </IconButton>
                                                <IconButton size="small" color="primary" title="Download QR Code">
                                                    <Download />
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
                            Recent Scan History
                        </Typography>
                        <List>
                            {scanHistory.map((scan) => (
                                <ListItem key={scan.id} divider>
                                    <ListItemAvatar>
                                        <Avatar sx={{ bgcolor: getActionColor(scan.action) + '.main' }}>
                                            {scan.action === 'pickup' && <Pending />}
                                            {scan.action === 'return' && <CheckCircle />}
                                            {scan.action === 'maintenance' && <QrCode />}
                                        </Avatar>
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={
                                            <Box display="flex" alignItems="center" gap={1}>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                                                    {scan.itemName}
                                                </Typography>
                                                <Chip 
                                                    label={scan.action} 
                                                    color={getActionColor(scan.action)}
                                                    size="small"
                                                />
                                            </Box>
                                        }
                                        secondary={
                                            <Box>
                                                <Typography variant="body2" color="textSecondary">
                                                    QR: {scan.qrCode} • Booking: {scan.booking}
                                                </Typography>
                                                <Typography variant="body2" color="textSecondary">
                                                    {scan.staff} • {scan.location} • {new Date(scan.timestamp).toLocaleString()}
                                                </Typography>
                                            </Box>
                                        }
                                    />
                                </ListItem>
                            ))}
                        </List>
                    </CardContent>
                </Card>
            )}

            {tabValue === 2 && (
                <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Quick Pickup
                                </Typography>
                                <Typography variant="body2" color="textSecondary" gutterBottom>
                                    Scan QR code to mark items as picked up
                                </Typography>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    startIcon={<QrCodeScanner />}
                                    onClick={handleScanQR}
                                    sx={{ mt: 2 }}
                                >
                                    Scan for Pickup
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Quick Return
                                </Typography>
                                <Typography variant="body2" color="textSecondary" gutterBottom>
                                    Scan QR code to mark items as returned
                                </Typography>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    color="success"
                                    startIcon={<QrCodeScanner />}
                                    onClick={handleScanQR}
                                    sx={{ mt: 2 }}
                                >
                                    Scan for Return
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Maintenance Check
                                </Typography>
                                <Typography variant="body2" color="textSecondary" gutterBottom>
                                    Scan QR code for maintenance tracking
                                </Typography>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    color="warning"
                                    startIcon={<QrCodeScanner />}
                                    onClick={handleScanQR}
                                    sx={{ mt: 2 }}
                                >
                                    Scan for Maintenance
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            )}

            {/* QR Scan Dialog */}
            <Dialog open={scanDialog} onClose={() => setScanDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>QR Code Scanner</DialogTitle>
                <DialogContent>
                    <Box textAlign="center" py={4}>
                        {!scanResult ? (
                            <>
                                <QrCodeScanner sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
                                <Typography variant="h6" gutterBottom>
                                    Scanning for QR code...
                                </Typography>
                                <Typography variant="body2" color="textSecondary">
                                    Position the QR code within the camera frame
                                </Typography>
                            </>
                        ) : (
                            <>
                                <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
                                <Typography variant="h6" gutterBottom>
                                    QR Code Detected!
                                </Typography>
                                <Alert severity="success" sx={{ mb: 2 }}>
                                    Found: {qrCodes.find(q => q.qrCode === scanResult)?.itemName || 'Unknown Item'}
                                </Alert>
                                <Box display="flex" gap={1} justifyContent="center">
                                    <Button onClick={() => handleProcessScan('pickup')} variant="contained" color="warning">
                                        Mark Pickup
                                    </Button>
                                    <Button onClick={() => handleProcessScan('return')} variant="contained" color="success">
                                        Mark Return
                                    </Button>
                                    <Button onClick={() => handleProcessScan('maintenance')} variant="contained" color="error">
                                        Maintenance
                                    </Button>
                                </Box>
                            </>
                        )}
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setScanDialog(false)}>Cancel</Button>
                    {scanResult && (
                        <Button onClick={() => setScanResult('')} startIcon={<Refresh />}>
                            Scan Again
                        </Button>
                    )}
                </DialogActions>
            </Dialog>

            {/* Generate QR Dialog */}
            <Dialog open={generateDialog} onClose={() => setGenerateDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Generate QR Code</DialogTitle>
                <DialogContent>
                    <Box mt={2}>
                        <TextField
                            fullWidth
                            label="Select Item"
                            select
                            value={selectedItem}
                            onChange={(e) => setSelectedItem(e.target.value)}
                            SelectProps={{ native: true }}
                        >
                            <option value="">Choose an item...</option>
                            {availableItems.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </TextField>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setGenerateDialog(false)}>Cancel</Button>
                    <Button 
                        onClick={handleGenerateQR} 
                        variant="contained"
                        startIcon={<QrCode />}
                        disabled={!selectedItem}
                    >
                        Generate QR Code
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default QRIntegration
