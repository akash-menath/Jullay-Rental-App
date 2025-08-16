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
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Checkbox,
    FormControlLabel,
} from '@mui/material'
import {
    WhatsApp,
    Send,
    Edit,
    Delete,
    Message,
    CheckCircle,
    Pending,
    Error as ErrorIcon,
    Description,
    Group,
} from '@mui/icons-material'

const WhatsAppNotifications = () => {
    const [tabValue, setTabValue] = useState(0)
    const [templateDialog, setTemplateDialog] = useState(false)
    const [sendDialog, setSendDialog] = useState(false)
    const [selectedTemplate, setSelectedTemplate] = useState(null)
    const [messageData, setMessageData] = useState({
        template: '',
        recipients: [],
        customMessage: '',
        bookingId: '',
    })

    // Mock data for templates
    const [templates, setTemplates] = useState([
        {
            id: 1,
            name: 'Booking Confirmation',
            category: 'booking',
            message: 'Dear {clientName}, your booking {bookingId} for {eventType} on {eventDate} has been confirmed. Total amount: ₹{totalAmount}. Thank you for choosing Jullay Rentals!',
            variables: ['clientName', 'bookingId', 'eventType', 'eventDate', 'totalAmount'],
            isActive: true,
            createdDate: '2024-01-01',
        },
        {
            id: 2,
            name: 'Pickup Reminder',
            category: 'reminder',
            message: 'Hi {clientName}, this is a reminder that your rental items for booking {bookingId} are ready for pickup. Please collect them by {pickupTime}. Location: {pickupLocation}',
            variables: ['clientName', 'bookingId', 'pickupTime', 'pickupLocation'],
            isActive: true,
            createdDate: '2024-01-01',
        },
        {
            id: 3,
            name: 'Return Reminder',
            category: 'reminder',
            message: 'Dear {clientName}, your rental items for booking {bookingId} are due for return on {returnDate}. Please return them to avoid late fees. Thank you!',
            variables: ['clientName', 'bookingId', 'returnDate'],
            isActive: true,
            createdDate: '2024-01-01',
        },
        {
            id: 4,
            name: 'Payment Due',
            category: 'payment',
            message: 'Hi {clientName}, your payment of ₹{pendingAmount} for booking {bookingId} is now due. Please make the payment at your earliest convenience.',
            variables: ['clientName', 'pendingAmount', 'bookingId'],
            isActive: true,
            createdDate: '2024-01-01',
        },
        {
            id: 5,
            name: 'Thank You Message',
            category: 'followup',
            message: 'Thank you {clientName} for choosing Jullay Rentals for your {eventType}! We hope our service made your event memorable. Please rate your experience and share feedback.',
            variables: ['clientName', 'eventType'],
            isActive: true,
            createdDate: '2024-01-01',
        },
    ])

    // Mock data for sent messages
    const [sentMessages] = useState([
        {
            id: 1,
            recipient: 'Sonam Wangdu',
            phone: '+91 98765 43210',
            template: 'Booking Confirmation',
            status: 'delivered',
            sentDate: '2024-01-15 14:30:00',
            bookingId: 'BK001',
            message: 'Dear Sonam Wangdu, your booking BK001 for Wedding on 2024-02-15 has been confirmed...',
        },
        {
            id: 2,
            recipient: 'Tenzin Norbu',
            phone: '+91 98765 43211',
            template: 'Pickup Reminder',
            status: 'sent',
            sentDate: '2024-01-14 10:15:00',
            bookingId: 'BK002',
            message: 'Hi Tenzin Norbu, this is a reminder that your rental items for booking BK002...',
        },
        {
            id: 3,
            recipient: 'Dolma Angmo',
            phone: '+91 98765 43212',
            template: 'Return Reminder',
            status: 'failed',
            sentDate: '2024-01-13 16:20:00',
            bookingId: 'BK003',
            message: 'Dear Dolma Angmo, your rental items for booking BK003 are due for return...',
        },
    ])

    // Mock clients for bulk messaging
    const [clients] = useState([
        { id: 1, name: 'Sonam Wangdu', phone: '+91 98765 43210', lastBooking: 'BK001' },
        { id: 2, name: 'Tenzin Norbu', phone: '+91 98765 43211', lastBooking: 'BK002' },
        { id: 3, name: 'Dolma Angmo', phone: '+91 98765 43212', lastBooking: 'BK003' },
        { id: 4, name: 'Rigzin Dorje', phone: '+91 98765 43213', lastBooking: 'BK004' },
    ])

    const [templateForm, setTemplateForm] = useState({
        name: '',
        category: 'booking',
        message: '',
        variables: [],
    })

    const categories = ['booking', 'reminder', 'payment', 'followup', 'promotional']

    const handleOpenTemplateDialog = (template = null) => {
        if (template) {
            setSelectedTemplate(template)
            setTemplateForm({
                name: template.name,
                category: template.category,
                message: template.message,
                variables: template.variables,
            })
        } else {
            setSelectedTemplate(null)
            setTemplateForm({
                name: '',
                category: 'booking',
                message: '',
                variables: [],
            })
        }
        setTemplateDialog(true)
    }

    const handleSaveTemplate = () => {
        // Extract variables from message
        const variableRegex = /{([^}]+)}/g
        const extractedVariables = []
        let match
        while ((match = variableRegex.exec(templateForm.message)) !== null) {
            if (!extractedVariables.includes(match[1])) {
                extractedVariables.push(match[1])
            }
        }

        if (selectedTemplate) {
            // Update existing template
            setTemplates(templates.map(t =>
                t.id === selectedTemplate.id
                    ? { ...t, ...templateForm, variables: extractedVariables }
                    : t
            ))
        } else {
            // Add new template
            const newTemplate = {
                id: templates.length + 1,
                ...templateForm,
                variables: extractedVariables,
                isActive: true,
                createdDate: new Date().toISOString().split('T')[0],
            }
            setTemplates([...templates, newTemplate])
        }
        setTemplateDialog(false)
    }

    const handleSendMessage = () => {
        // Simulate sending message
        console.log('Sending message:', messageData)
        setSendDialog(false)
        setMessageData({
            template: '',
            recipients: [],
            customMessage: '',
            bookingId: '',
        })
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered': return 'success'
            case 'sent': return 'warning'
            case 'failed': return 'error'
            default: return 'default'
        }
    }

    const getStatusIcon = (status) => {
        switch (status) {
            case 'delivered': return <CheckCircle />
            case 'sent': return <Pending />
            case 'failed': return <ErrorIcon />
            default: return <Message />
        }
    }

    const totalStats = {
        totalTemplates: templates.length,
        activeTemplates: templates.filter(t => t.isActive).length,
        messagesSent: sentMessages.length,
        deliveryRate: Math.round((sentMessages.filter(m => m.status === 'delivered').length / sentMessages.length) * 100),
    }

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        WhatsApp Notifications
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Manage WhatsApp message templates and send notifications
                    </Typography>
                </Box>
                <Box display="flex" gap={2}>
                    <Button
                        variant="contained"
                        startIcon={<Send />}
                        onClick={() => setSendDialog(true)}
                        color="primary"
                    >
                        Send Message
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Description />}
                        onClick={() => handleOpenTemplateDialog()}
                    >
                        New Template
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
                                        Total Templates
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                        {totalStats.totalTemplates}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                                    <Description />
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
                                        Active Templates
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                        {totalStats.activeTemplates}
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
                                        Messages Sent
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                                        {totalStats.messagesSent}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56 }}>
                                    <WhatsApp />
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
                                        Delivery Rate
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                        {totalStats.deliveryRate}%
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'warning.main', width: 56, height: 56 }}>
                                    <Message />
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
                        <Tab label="Message Templates" />
                        <Tab label="Sent Messages" />
                        <Tab label="Bulk Messaging" />
                    </Tabs>
                </CardContent>
            </Card>

            {/* Tab Content */}
            {tabValue === 0 && (
                <Card elevation={2}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            WhatsApp Message Templates
                        </Typography>
                        <TableContainer component={Paper} elevation={0}>
                            <Table>
                                <TableHead>
                                    <TableRow sx={{ bgcolor: 'grey.50' }}>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Template Details</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Variables</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Created Date</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {templates.map((template) => (
                                        <TableRow key={template.id} hover>
                                            <TableCell>
                                                <Box>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                                                        {template.name}
                                                    </Typography>
                                                    <Typography variant="body2" color="textSecondary" sx={{ maxWidth: 300 }}>
                                                        {template.message.substring(0, 100)}...
                                                    </Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={template.category}
                                                    color="primary"
                                                    variant="outlined"
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Box display="flex" flexWrap="wrap" gap={0.5}>
                                                    {template.variables.slice(0, 3).map((variable) => (
                                                        <Chip
                                                            key={variable}
                                                            label={`{${variable}}`}
                                                            size="small"
                                                            variant="outlined"
                                                        />
                                                    ))}
                                                    {template.variables.length > 3 && (
                                                        <Chip
                                                            label={`+${template.variables.length - 3}`}
                                                            size="small"
                                                            variant="outlined"
                                                        />
                                                    )}
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={template.isActive ? 'Active' : 'Inactive'}
                                                    color={template.isActive ? 'success' : 'default'}
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2">
                                                    {new Date(template.createdDate).toLocaleDateString()}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleOpenTemplateDialog(template)}
                                                    color="primary"
                                                >
                                                    <Edit />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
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
            )}

            {tabValue === 1 && (
                <Card elevation={2}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            Sent Messages History
                        </Typography>
                        <List>
                            {sentMessages.map((message) => (
                                <ListItem key={message.id} divider>
                                    <ListItemAvatar>
                                        <Avatar sx={{ bgcolor: getStatusColor(message.status) + '.main' }}>
                                            {getStatusIcon(message.status)}
                                        </Avatar>
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary={
                                            <Box display="flex" alignItems="center" gap={1}>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                                                    {message.recipient} • {message.phone}
                                                </Typography>
                                                <Chip
                                                    label={message.status}
                                                    color={getStatusColor(message.status)}
                                                    size="small"
                                                />
                                            </Box>
                                        }
                                        secondary={
                                            <Box>
                                                <Typography variant="body2" color="textSecondary">
                                                    Template: {message.template} • Booking: {message.bookingId}
                                                </Typography>
                                                <Typography variant="body2" color="textSecondary" sx={{ maxWidth: 500 }}>
                                                    {message.message.substring(0, 150)}...
                                                </Typography>
                                                <Typography variant="caption" color="textSecondary">
                                                    Sent: {new Date(message.sentDate).toLocaleString()}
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
                    <Grid item xs={12} md={6}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Select Recipients
                                </Typography>
                                <List>
                                    {clients.map((client) => (
                                        <ListItem key={client.id} dense>
                                            <FormControlLabel
                                                control={
                                                    <Checkbox
                                                        checked={messageData.recipients.includes(client.id)}
                                                        onChange={(e) => {
                                                            if (e.target.checked) {
                                                                setMessageData({
                                                                    ...messageData,
                                                                    recipients: [...messageData.recipients, client.id]
                                                                })
                                                            } else {
                                                                setMessageData({
                                                                    ...messageData,
                                                                    recipients: messageData.recipients.filter(id => id !== client.id)
                                                                })
                                                            }
                                                        }}
                                                    />
                                                }
                                                label={
                                                    <Box>
                                                        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                            {client.name}
                                                        </Typography>
                                                        <Typography variant="caption" color="textSecondary">
                                                            {client.phone} • Last Booking: {client.lastBooking}
                                                        </Typography>
                                                    </Box>
                                                }
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                                <Button
                                    fullWidth
                                    variant="outlined"
                                    startIcon={<Group />}
                                    onClick={() => setMessageData({
                                        ...messageData,
                                        recipients: clients.map(c => c.id)
                                    })}
                                    sx={{ mt: 2 }}
                                >
                                    Select All Clients
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Card elevation={2}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                    Compose Message
                                </Typography>
                                <Grid container spacing={2}>
                                    <Grid item xs={12}>
                                        <FormControl fullWidth>
                                            <InputLabel>Select Template</InputLabel>
                                            <Select
                                                value={messageData.template}
                                                label="Select Template"
                                                onChange={(e) => setMessageData({ ...messageData, template: e.target.value })}
                                            >
                                                {templates.filter(t => t.isActive).map((template) => (
                                                    <MenuItem key={template.id} value={template.id}>
                                                        {template.name}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Custom Message"
                                            multiline
                                            rows={6}
                                            value={messageData.customMessage}
                                            onChange={(e) => setMessageData({ ...messageData, customMessage: e.target.value })}
                                            placeholder="Type your custom message here or select a template above..."
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Button
                                            fullWidth
                                            variant="contained"
                                            startIcon={<WhatsApp />}
                                            onClick={handleSendMessage}
                                            disabled={messageData.recipients.length === 0 || (!messageData.template && !messageData.customMessage)}
                                        >
                                            Send to {messageData.recipients.length} Recipients
                                        </Button>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            )}

            {/* Template Dialog */}
            <Dialog open={templateDialog} onClose={() => setTemplateDialog(false)} maxWidth="md" fullWidth>
                <DialogTitle>
                    {selectedTemplate ? 'Edit Template' : 'Create New Template'}
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Template Name"
                                value={templateForm.name}
                                onChange={(e) => setTemplateForm({ ...templateForm, name: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Category</InputLabel>
                                <Select
                                    value={templateForm.category}
                                    label="Category"
                                    onChange={(e) => setTemplateForm({ ...templateForm, category: e.target.value })}
                                >
                                    {categories.map((category) => (
                                        <MenuItem key={category} value={category}>
                                            {category.charAt(0).toUpperCase() + category.slice(1)}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Message Template"
                                multiline
                                rows={6}
                                value={templateForm.message}
                                onChange={(e) => setTemplateForm({ ...templateForm, message: e.target.value })}
                                helperText="Use {variableName} for dynamic content. Example: {clientName}, {bookingId}, {eventDate}"
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setTemplateDialog(false)}>Cancel</Button>
                    <Button
                        onClick={handleSaveTemplate}
                        variant="contained"
                        disabled={!templateForm.name || !templateForm.message}
                    >
                        {selectedTemplate ? 'Update' : 'Create'} Template
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Send Message Dialog */}
            <Dialog open={sendDialog} onClose={() => setSendDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Send WhatsApp Message</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <InputLabel>Select Template</InputLabel>
                                <Select
                                    value={messageData.template}
                                    label="Select Template"
                                    onChange={(e) => setMessageData({ ...messageData, template: e.target.value })}
                                >
                                    {templates.filter(t => t.isActive).map((template) => (
                                        <MenuItem key={template.id} value={template.id}>
                                            {template.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Booking ID (Optional)"
                                value={messageData.bookingId}
                                onChange={(e) => setMessageData({ ...messageData, bookingId: e.target.value })}
                                helperText="Enter booking ID to auto-fill template variables"
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setSendDialog(false)}>Cancel</Button>
                    <Button
                        onClick={handleSendMessage}
                        variant="contained"
                        startIcon={<Send />}
                        disabled={!messageData.template}
                    >
                        Send Message
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default WhatsAppNotifications
