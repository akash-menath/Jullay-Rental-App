import React, { useState } from 'react'
import {
    Box,
    Typography,
    IconButton,
    Menu,
    MenuItem,
    Avatar,
    Divider,
    Badge,
    Tooltip,
    Button,
} from '@mui/material'
import {
    Notifications as NotificationsIcon,
    AccountCircle as AccountIcon,
    Logout as LogoutIcon,
    Settings as SettingsIcon,
    Person as PersonIcon,
} from '@mui/icons-material'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import Logo from '../common/Logo'

const Header = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [anchorEl, setAnchorEl] = useState(null)
    const [notificationAnchor, setNotificationAnchor] = useState(null)

    const handleProfileMenuOpen = (event) => {
        setAnchorEl(event.currentTarget)
    }

    const handleProfileMenuClose = () => {
        setAnchorEl(null)
    }

    const handleNotificationOpen = (event) => {
        setNotificationAnchor(event.currentTarget)
    }

    const handleNotificationClose = () => {
        setNotificationAnchor(null)
    }

    const handleLogout = () => {
        logout()
        handleProfileMenuClose()
        navigate('/login')
    }

    const handleSettings = () => {
        navigate('/settings')
        handleProfileMenuClose()
    }

    // Mock notifications
    const notifications = [
        { id: 1, message: 'New booking created by John Doe', time: '5 min ago' },
        { id: 2, message: 'Payment received for booking #1234', time: '10 min ago' },
        { id: 3, message: 'Item returned: Wedding Chair Set', time: '1 hour ago' },
    ]

    const getCurrentDateTime = () => {
        return new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        })
    }

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
            {/* Left side - Welcome message */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Logo size={32} color="#1976d2" />
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
                        Welcome back, {user?.name || 'User'}!
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {getCurrentDateTime()}
                    </Typography>
                </Box>
            </Box>

            {/* Right side - Actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {/* Quick Action Button */}
                <Button
                    variant="contained"
                    size="small"
                    onClick={() => navigate('/bookings/create')}
                    sx={{ mr: 1 }}
                >
                    New Booking
                </Button>

                {/* Notifications */}
                <Tooltip title="Notifications">
                    <IconButton
                        color="inherit"
                        onClick={handleNotificationOpen}
                        sx={{ color: 'text.secondary' }}
                    >
                        <Badge badgeContent={notifications.length} color="error">
                            <NotificationsIcon />
                        </Badge>
                    </IconButton>
                </Tooltip>

                {/* Profile Menu */}
                <Tooltip title="Account">
                    <IconButton
                        onClick={handleProfileMenuOpen}
                        sx={{ color: 'text.secondary' }}
                    >
                        <Avatar
                            sx={{
                                width: 32,
                                height: 32,
                                bgcolor: 'primary.main',
                                fontSize: '0.875rem'
                            }}
                        >
                            {user?.name?.charAt(0) || 'U'}
                        </Avatar>
                    </IconButton>
                </Tooltip>
            </Box>

            {/* Notifications Menu */}
            <Menu
                anchorEl={notificationAnchor}
                open={Boolean(notificationAnchor)}
                onClose={handleNotificationClose}
                PaperProps={{
                    sx: { width: 320, maxHeight: 400 }
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                <Box sx={{ p: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Notifications
                    </Typography>
                </Box>
                <Divider />
                {notifications.length > 0 ? (
                    notifications.map((notification) => (
                        <MenuItem key={notification.id} sx={{ whiteSpace: 'normal', py: 2 }}>
                            <Box>
                                <Typography variant="body2">
                                    {notification.message}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {notification.time}
                                </Typography>
                            </Box>
                        </MenuItem>
                    ))
                ) : (
                    <MenuItem>
                        <Typography variant="body2" color="text.secondary">
                            No new notifications
                        </Typography>
                    </MenuItem>
                )}
                <Divider />
                <MenuItem onClick={handleNotificationClose}>
                    <Typography variant="body2" color="primary.main" sx={{ textAlign: 'center', width: '100%' }}>
                        View All Notifications
                    </Typography>
                </MenuItem>
            </Menu>

            {/* Profile Menu */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleProfileMenuClose}
                PaperProps={{
                    sx: { width: 200 }
                }}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
                <Box sx={{ p: 2 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {user?.name || 'User'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {user?.email || 'user@example.com'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {user?.role === 'owner' ? 'Owner' : `Staff - ${user?.branch || 'Main Branch'}`}
                    </Typography>
                </Box>
                <Divider />
                <MenuItem onClick={handleProfileMenuClose}>
                    <PersonIcon sx={{ mr: 2 }} />
                    Profile
                </MenuItem>
                {user?.role === 'owner' && (
                    <MenuItem onClick={handleSettings}>
                        <SettingsIcon sx={{ mr: 2 }} />
                        Settings
                    </MenuItem>
                )}
                <Divider />
                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                    <LogoutIcon sx={{ mr: 2 }} />
                    Logout
                </MenuItem>
            </Menu>
        </Box>
    )
}

export default Header
