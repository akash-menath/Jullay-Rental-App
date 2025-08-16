import React, { useState } from 'react'
import {
    Box,
    Card,
    CardContent,
    Typography,
    Button,
    Grid,
    TextField,
    Switch,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Tabs,
    Tab,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    Divider,
    Avatar,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    FormControlLabel,
    Alert,
} from '@mui/material'
import {
    Settings as SettingsIcon,
    Business,
    Security,
    Notifications,
    Payment,
    Language,
    Backup,
    Edit,
    Delete,
    Add,
    Save,
    Refresh,
} from '@mui/icons-material'
import { useAuth } from '../../context/AuthContext'

const Settings = () => {
    const { user } = useAuth()
    const [tabValue, setTabValue] = useState(0)
    const [userDialog, setUserDialog] = useState(false)
    const [businessSettings, setBusinessSettings] = useState({
        companyName: 'Jullay Rentals',
        address: 'Main Market, Leh, Ladakh 194101',
        phone: '+91 98765 43210',
        email: 'info@jullayrentals.com',
        website: 'www.jullayrentals.com',
        gst: 'GST123456789',
        currency: 'INR',
        timezone: 'Asia/Kolkata',
    })

    const [notificationSettings, setNotificationSettings] = useState({
        emailNotifications: true,
        smsNotifications: false,
        whatsappNotifications: true,
        bookingConfirmation: true,
        paymentReminders: true,
        returnReminders: true,
        systemAlerts: true,
    })

    const [systemSettings, setSystemSettings] = useState({
        autoBackup: true,
        backupFrequency: 'daily',
        sessionTimeout: 30,
        twoFactorAuth: false,
        passwordExpiry: 90,
        maxLoginAttempts: 5,
    })

    const [userForm, setUserForm] = useState({
        name: '',
        email: '',
        role: 'staff',
        branch: '',
        permissions: [],
    })

    // Mock users data
    const [users, setUsers] = useState([
        {
            id: 1,
            name: 'Admin User',
            email: 'admin@jullayrentals.com',
            role: 'owner',
            branch: 'All Branches',
            lastLogin: '2024-01-15 14:30:00',
            status: 'active',
        },
        {
            id: 2,
            name: 'Tenzin Wangmo',
            email: 'tenzin@jullayrentals.com',
            role: 'staff',
            branch: 'Main Branch - Leh',
            lastLogin: '2024-01-15 10:15:00',
            status: 'active',
        },
        {
            id: 3,
            name: 'Lobzang Dorje',
            email: 'lobzang@jullayrentals.com',
            role: 'staff',
            branch: 'Kargil Branch',
            lastLogin: '2024-01-14 16:45:00',
            status: 'active',
        },
    ])

    const branches = ['Main Branch - Leh', 'Kargil Branch', 'Nubra Valley Branch']
    const currencies = ['INR', 'USD', 'EUR']
    const timezones = ['Asia/Kolkata', 'UTC', 'Asia/Dubai']
    const backupFrequencies = ['hourly', 'daily', 'weekly', 'monthly']

    const handleBusinessSettingChange = (field, value) => {
        setBusinessSettings({ ...businessSettings, [field]: value })
    }

    const handleNotificationSettingChange = (field, value) => {
        setNotificationSettings({ ...notificationSettings, [field]: value })
    }

    const handleSystemSettingChange = (field, value) => {
        setSystemSettings({ ...systemSettings, [field]: value })
    }

    const handleSaveSettings = () => {
        console.log('Saving settings...')
        // Here you would save the settings to your backend
    }

    const handleOpenUserDialog = (user = null) => {
        if (user) {
            setUserForm({
                name: user.name,
                email: user.email,
                role: user.role,
                branch: user.branch,
                permissions: [],
            })
        } else {
            setUserForm({
                name: '',
                email: '',
                role: 'staff',
                branch: '',
                permissions: [],
            })
        }
        setUserDialog(true)
    }

    const handleSaveUser = () => {
        console.log('Saving user:', userForm)
        setUserDialog(false)
    }

    const handleDeleteUser = (userId) => {
        setUsers(users.filter(u => u.id !== userId))
    }

    // Redirect if not owner
    if (user?.role !== 'owner') {
        return (
            <Box textAlign="center" py={8}>
                <Typography variant="h5" color="error" gutterBottom>
                    Access Denied
                </Typography>
                <Typography variant="body1" color="textSecondary">
                    Only owners can access system settings.
                </Typography>
            </Box>
        )
    }

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        System Settings
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Configure system preferences and manage users
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Save />}
                    onClick={handleSaveSettings}
                >
                    Save Changes
                </Button>
            </Box>

            {/* Tabs */}
            <Card elevation={2} sx={{ mb: 3 }}>
                <CardContent>
                    <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
                        <Tab label="Business Info" />
                        <Tab label="User Management" />
                        <Tab label="Notifications" />
                        <Tab label="Security" />
                        <Tab label="System" />
                    </Tabs>
                </CardContent>
            </Card>

            {/* Tab Content */}
            {tabValue === 0 && (
                <Card elevation={2}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            Business Information
                        </Typography>
                        <Grid container spacing={3}>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    label="Company Name"
                                    value={businessSettings.companyName}
                                    onChange={(e) => handleBusinessSettingChange('companyName', e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    label="GST Number"
                                    value={businessSettings.gst}
                                    onChange={(e) => handleBusinessSettingChange('gst', e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Business Address"
                                    multiline
                                    rows={2}
                                    value={businessSettings.address}
                                    onChange={(e) => handleBusinessSettingChange('address', e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    label="Phone Number"
                                    value={businessSettings.phone}
                                    onChange={(e) => handleBusinessSettingChange('phone', e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    label="Email Address"
                                    type="email"
                                    value={businessSettings.email}
                                    onChange={(e) => handleBusinessSettingChange('email', e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    label="Website"
                                    value={businessSettings.website}
                                    onChange={(e) => handleBusinessSettingChange('website', e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth>
                                    <InputLabel>Currency</InputLabel>
                                    <Select
                                        value={businessSettings.currency}
                                        label="Currency"
                                        onChange={(e) => handleBusinessSettingChange('currency', e.target.value)}
                                    >
                                        {currencies.map((currency) => (
                                            <MenuItem key={currency} value={currency}>
                                                {currency}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12}>
                                <FormControl fullWidth>
                                    <InputLabel>Timezone</InputLabel>
                                    <Select
                                        value={businessSettings.timezone}
                                        label="Timezone"
                                        onChange={(e) => handleBusinessSettingChange('timezone', e.target.value)}
                                    >
                                        {timezones.map((timezone) => (
                                            <MenuItem key={timezone} value={timezone}>
                                                {timezone}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            )}

            {tabValue === 1 && (
                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <Card elevation={2}>
                            <CardContent>
                                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                        User Management
                                    </Typography>
                                    <Button
                                        variant="contained"
                                        startIcon={<Add />}
                                        onClick={() => handleOpenUserDialog()}
                                    >
                                        Add User
                                    </Button>
                                </Box>
                                <List>
                                    {users.map((user, index) => (
                                        <React.Fragment key={user.id}>
                                            <ListItem>
                                                <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                                                    {user.name.charAt(0)}
                                                </Avatar>
                                                <ListItemText
                                                    primary={user.name}
                                                    secondary={
                                                        <Box>
                                                            <Typography variant="body2" color="textSecondary">
                                                                {user.email} • {user.role} • {user.branch}
                                                            </Typography>
                                                            <Typography variant="caption" color="textSecondary">
                                                                Last login: {new Date(user.lastLogin).toLocaleString()}
                                                            </Typography>
                                                        </Box>
                                                    }
                                                />
                                                <ListItemSecondaryAction>
                                                    <IconButton 
                                                        onClick={() => handleOpenUserDialog(user)}
                                                        color="primary"
                                                    >
                                                        <Edit />
                                                    </IconButton>
                                                    <IconButton 
                                                        onClick={() => handleDeleteUser(user.id)}
                                                        color="error"
                                                        disabled={user.role === 'owner'}
                                                    >
                                                        <Delete />
                                                    </IconButton>
                                                </ListItemSecondaryAction>
                                            </ListItem>
                                            {index < users.length - 1 && <Divider />}
                                        </React.Fragment>
                                    ))}
                                </List>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            )}

            {tabValue === 2 && (
                <Card elevation={2}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            Notification Preferences
                        </Typography>
                        <List>
                            <ListItem>
                                <ListItemText
                                    primary="Email Notifications"
                                    secondary="Receive notifications via email"
                                />
                                <ListItemSecondaryAction>
                                    <Switch
                                        checked={notificationSettings.emailNotifications}
                                        onChange={(e) => handleNotificationSettingChange('emailNotifications', e.target.checked)}
                                    />
                                </ListItemSecondaryAction>
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="SMS Notifications"
                                    secondary="Receive notifications via SMS"
                                />
                                <ListItemSecondaryAction>
                                    <Switch
                                        checked={notificationSettings.smsNotifications}
                                        onChange={(e) => handleNotificationSettingChange('smsNotifications', e.target.checked)}
                                    />
                                </ListItemSecondaryAction>
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="WhatsApp Notifications"
                                    secondary="Receive notifications via WhatsApp"
                                />
                                <ListItemSecondaryAction>
                                    <Switch
                                        checked={notificationSettings.whatsappNotifications}
                                        onChange={(e) => handleNotificationSettingChange('whatsappNotifications', e.target.checked)}
                                    />
                                </ListItemSecondaryAction>
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="Booking Confirmations"
                                    secondary="Get notified when bookings are confirmed"
                                />
                                <ListItemSecondaryAction>
                                    <Switch
                                        checked={notificationSettings.bookingConfirmation}
                                        onChange={(e) => handleNotificationSettingChange('bookingConfirmation', e.target.checked)}
                                    />
                                </ListItemSecondaryAction>
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="Payment Reminders"
                                    secondary="Send payment reminders to clients"
                                />
                                <ListItemSecondaryAction>
                                    <Switch
                                        checked={notificationSettings.paymentReminders}
                                        onChange={(e) => handleNotificationSettingChange('paymentReminders', e.target.checked)}
                                    />
                                </ListItemSecondaryAction>
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="Return Reminders"
                                    secondary="Send return reminders to clients"
                                />
                                <ListItemSecondaryAction>
                                    <Switch
                                        checked={notificationSettings.returnReminders}
                                        onChange={(e) => handleNotificationSettingChange('returnReminders', e.target.checked)}
                                    />
                                </ListItemSecondaryAction>
                            </ListItem>
                            <Divider />
                            <ListItem>
                                <ListItemText
                                    primary="System Alerts"
                                    secondary="Receive system and security alerts"
                                />
                                <ListItemSecondaryAction>
                                    <Switch
                                        checked={notificationSettings.systemAlerts}
                                        onChange={(e) => handleNotificationSettingChange('systemAlerts', e.target.checked)}
                                    />
                                </ListItemSecondaryAction>
                            </ListItem>
                        </List>
                    </CardContent>
                </Card>
            )}

            {tabValue === 3 && (
                <Card elevation={2}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            Security Settings
                        </Typography>
                        <Alert severity="info" sx={{ mb: 3 }}>
                            These security settings help protect your account and business data.
                        </Alert>
                        <Grid container spacing={3}>
                            <Grid item xs={12}>
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={systemSettings.twoFactorAuth}
                                            onChange={(e) => handleSystemSettingChange('twoFactorAuth', e.target.checked)}
                                        />
                                    }
                                    label="Enable Two-Factor Authentication"
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    label="Session Timeout (minutes)"
                                    type="number"
                                    value={systemSettings.sessionTimeout}
                                    onChange={(e) => handleSystemSettingChange('sessionTimeout', parseInt(e.target.value))}
                                    inputProps={{ min: 15, max: 480 }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField
                                    fullWidth
                                    label="Password Expiry (days)"
                                    type="number"
                                    value={systemSettings.passwordExpiry}
                                    onChange={(e) => handleSystemSettingChange('passwordExpiry', parseInt(e.target.value))}
                                    inputProps={{ min: 30, max: 365 }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Maximum Login Attempts"
                                    type="number"
                                    value={systemSettings.maxLoginAttempts}
                                    onChange={(e) => handleSystemSettingChange('maxLoginAttempts', parseInt(e.target.value))}
                                    inputProps={{ min: 3, max: 10 }}
                                />
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            )}

            {tabValue === 4 && (
                <Card elevation={2}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            System Configuration
                        </Typography>
                        <Grid container spacing={3}>
                            <Grid item xs={12}>
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={systemSettings.autoBackup}
                                            onChange={(e) => handleSystemSettingChange('autoBackup', e.target.checked)}
                                        />
                                    }
                                    label="Enable Automatic Backup"
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth>
                                    <InputLabel>Backup Frequency</InputLabel>
                                    <Select
                                        value={systemSettings.backupFrequency}
                                        label="Backup Frequency"
                                        onChange={(e) => handleSystemSettingChange('backupFrequency', e.target.value)}
                                        disabled={!systemSettings.autoBackup}
                                    >
                                        {backupFrequencies.map((frequency) => (
                                            <MenuItem key={frequency} value={frequency}>
                                                {frequency.charAt(0).toUpperCase() + frequency.slice(1)}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid item xs={12}>
                                <Box display="flex" gap={2}>
                                    <Button
                                        variant="outlined"
                                        startIcon={<Backup />}
                                    >
                                        Create Backup Now
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        startIcon={<Refresh />}
                                    >
                                        Clear Cache
                                    </Button>
                                </Box>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            )}

            {/* User Dialog */}
            <Dialog open={userDialog} onClose={() => setUserDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Add New User</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Full Name"
                                value={userForm.name}
                                onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Email Address"
                                type="email"
                                value={userForm.email}
                                onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Role</InputLabel>
                                <Select
                                    value={userForm.role}
                                    label="Role"
                                    onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                                >
                                    <MenuItem value="staff">Staff</MenuItem>
                                    <MenuItem value="manager">Manager</MenuItem>
                                    <MenuItem value="owner">Owner</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Branch</InputLabel>
                                <Select
                                    value={userForm.branch}
                                    label="Branch"
                                    onChange={(e) => setUserForm({ ...userForm, branch: e.target.value })}
                                >
                                    {branches.map((branch) => (
                                        <MenuItem key={branch} value={branch}>
                                            {branch}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setUserDialog(false)}>Cancel</Button>
                    <Button 
                        onClick={handleSaveUser} 
                        variant="contained"
                        disabled={!userForm.name || !userForm.email}
                    >
                        Add User
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default Settings
