import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
    Box,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Divider,
    Avatar,
    Tooltip,
    IconButton,
} from '@mui/material'
import {
    Dashboard as DashboardIcon,
    Business as BranchIcon,
    People as StaffIcon,
    PersonAdd as ClientIcon,
    Inventory as ItemIcon,
    BookOnline as BookingIcon,
    Add as CreateIcon,
    QrCode as QRIcon,
    WhatsApp as WhatsAppIcon,
    AccountBalance as AccountingIcon,
    Assessment as ReportsIcon,
    Settings as SettingsIcon,
    ChevronLeft as ChevronLeftIcon,
    ChevronRight as ChevronRightIcon,
} from '@mui/icons-material'
import { useAuth } from '../../context/AuthContext'
import { useSidebar } from './Layout'
import { branches } from '../../data/dummyData'
import Logo from '../common/Logo'

const Sidebar = ({ onMobileClose }) => {
    const location = useLocation()
    const navigate = useNavigate()
    const { user } = useAuth()
    const { isCollapsed, isMobile, toggleSidebar } = useSidebar() || {
        isCollapsed: false,
        isMobile: false,
        toggleSidebar: () => { }
    }

    // Get current branch for staff users
    const currentBranch = user?.branchId ? branches.find(b => b.id === user.branchId) : null

    const menuItems = [
        {
            title: 'Dashboard',
            path: '/dashboard',
            icon: <DashboardIcon />,
            roles: ['owner', 'staff']
        },
        {
            title: 'Branch Management',
            path: '/branches',
            icon: <BranchIcon />,
            roles: ['owner']
        },
        {
            title: 'Staff Management',
            path: '/staff',
            icon: <StaffIcon />,
            roles: ['owner']
        },
        {
            title: 'Client Management',
            path: '/clients',
            icon: <ClientIcon />,
            roles: ['owner', 'staff']
        },
        {
            title: 'Item Management',
            path: '/items',
            icon: <ItemIcon />,
            roles: ['owner', 'staff']
        },
        {
            title: 'Bookings',
            path: '/bookings',
            icon: <BookingIcon />,
            roles: ['owner', 'staff']
        },
        {
            title: 'Create Booking',
            path: '/bookings/create',
            icon: <CreateIcon />,
            roles: ['owner', 'staff']
        },
        {
            title: 'QR Integration',
            path: '/qr',
            icon: <QRIcon />,
            roles: ['owner', 'staff']
        },
        {
            title: 'WhatsApp Notifications',
            path: '/notifications',
            icon: <WhatsAppIcon />,
            roles: ['owner', 'staff']
        },
        {
            title: 'Accounting',
            path: '/accounting',
            icon: <AccountingIcon />,
            roles: ['owner', 'staff']
        },
        {
            title: 'Reports',
            path: '/reports',
            icon: <ReportsIcon />,
            roles: ['owner', 'staff']
        },
        {
            title: 'Settings',
            path: '/settings',
            icon: <SettingsIcon />,
            roles: ['owner']
        },
    ]

    const handleNavigation = (path) => {
        navigate(path)
        if (onMobileClose) {
            onMobileClose()
        }
    }

    const filteredMenuItems = menuItems.filter(item =>
        item.roles.includes(user?.role)
    )

    const MenuItemComponent = ({ item, isActive }) => {
        const menuContent = (
            <ListItemButton
                onClick={() => handleNavigation(item.path)}
                sx={{
                    borderRadius: 2,
                    mx: isCollapsed ? 0.5 : 1,
                    minHeight: 48,
                    backgroundColor: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
                    color: 'white',
                    justifyContent: isCollapsed ? 'center' : 'flex-start',
                    px: isCollapsed ? 1 : 2,
                    '&:hover': {
                        backgroundColor: isActive ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.1)',
                    },
                    '& .MuiListItemIcon-root': {
                        color: 'white',
                        minWidth: isCollapsed ? 'auto' : 40,
                        mr: isCollapsed ? 0 : 1,
                    },
                }}
            >
                <ListItemIcon>
                    {item.icon}
                </ListItemIcon>
                {!isCollapsed && (
                    <ListItemText
                        primary={item.title}
                        primaryTypographyProps={{
                            fontSize: '0.875rem',
                            fontWeight: isActive ? 600 : 500,
                            color: 'white',
                        }}
                    />
                )}
            </ListItemButton>
        )

        if (isCollapsed && !isMobile) {
            return (
                <Tooltip title={item.title} placement="right" arrow>
                    {menuContent}
                </Tooltip>
            )
        }

        return menuContent
    }

    return (
        <Box sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            color: 'white',
        }}>
            {/* Logo and Brand */}
            <Box sx={{
                p: isCollapsed ? 1 : 3,
                textAlign: 'center',
                minHeight: 80,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                position: 'relative',
                '&:hover': isCollapsed ? {
                    '& .collapsed-logo': {
                        opacity: 0,
                    },
                    '& .hover-expand-arrow': {
                        opacity: 1,
                    }
                } : {},
            }}>
                {/* Desktop Toggle Button - Only show when expanded */}
                {!isMobile && !isCollapsed && (
                    <IconButton
                        onClick={toggleSidebar}
                        sx={{
                            position: 'absolute',
                            top: '50%',
                            right: 8, // Fully inside the sidebar
                            transform: 'translateY(-50%)',
                            width: 32,
                            height: 32,
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', // Same as sidebar
                            color: '#ffffff', // White arrow for contrast
                            boxShadow: '0 3px 10px rgba(102, 126, 234, 0.3)',
                            border: '2px solid rgba(255, 255, 255, 0.3)',
                            borderRadius: '50%', // Make it circular
                            zIndex: 1200, // Above drawer but below AppBar
                            '&:hover': {
                                background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)', // Darker gradient on hover
                                color: '#ffffff',
                                transform: 'translateY(-50%) scale(1.15)',
                                boxShadow: '0 5px 20px rgba(102, 126, 234, 0.5)',
                                border: '2px solid rgba(255, 255, 255, 0.6)',
                            },
                            '&:active': {
                                transform: 'translateY(-50%) scale(1.05)',
                            },
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            // Ensure icon is centered and visible
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <ChevronLeftIcon fontSize="medium" />
                    </IconButton>
                )}

                {isCollapsed ? (
                    <>
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                width: 40,
                                height: 40,
                                mx: 'auto',
                                transition: 'opacity 0.3s ease',
                            }}
                            className="collapsed-logo"
                        >
                            <Logo size={32} color="#FFD700" />
                        </Box>

                        {/* Hover expand arrow - appears on logo hover when collapsed */}
                        <IconButton
                            className="hover-expand-arrow"
                            onClick={toggleSidebar}
                            sx={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: 40,
                                height: 40,
                                opacity: 0,
                                background: 'rgba(255, 255, 255, 0.2)',
                                color: '#ffffff',
                                borderRadius: '50%',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: 'rgba(255, 255, 255, 0.3)',
                                    transform: 'translate(-50%, -50%) scale(1.1)',
                                },
                            }}
                        >
                            <ChevronRightIcon fontSize="medium" />
                        </IconButton>
                    </>
                ) : (
                    <>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                            <Logo size={48} color="#FFD700" />
                        </Box>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'white' }}>
                            GOLDEN CUP
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                            Bridal Rental System
                        </Typography>
                    </>
                )}
            </Box>

            <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />

            {/* Navigation Menu */}
            <Box sx={{ flex: 1, overflow: 'auto', py: 1 }}>
                <List sx={{ px: isCollapsed ? 0.5 : 1 }}>
                    {filteredMenuItems.map((item) => {
                        const isActive = location.pathname === item.path

                        return (
                            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                                <MenuItemComponent item={item} isActive={isActive} />
                            </ListItem>
                        )
                    })}
                </List>
            </Box>

            {/* Simple User Footer */}
            <Box sx={{
                mt: 'auto',
                borderTop: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(0,0,0,0.1)'
            }}>
                {!isCollapsed ? (
                    <Box sx={{ p: 2 }}>
                        {/* User Info */}
                        <Box display="flex" alignItems="center" gap={1} mb={1}>
                            <Avatar
                                sx={{
                                    width: 32,
                                    height: 32,
                                    bgcolor: 'rgba(255,255,255,0.2)',
                                    fontSize: '0.875rem',
                                    border: '1px solid rgba(255,255,255,0.3)',
                                }}
                            >
                                {user?.name?.charAt(0) || 'U'}
                            </Avatar>
                            <Box flex={1}>
                                <Typography variant="body2" sx={{ fontWeight: 'medium', color: 'white' }}>
                                    {user?.name || 'User'}
                                </Typography>
                                {currentBranch && (
                                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                                        {currentBranch.name}
                                    </Typography>
                                )}
                            </Box>
                        </Box>
                    </Box>
                ) : (
                    <Box sx={{ p: 1, textAlign: 'center' }}>
                        <Avatar
                            sx={{
                                width: 32,
                                height: 32,
                                bgcolor: 'rgba(255,255,255,0.2)',
                                fontSize: '0.875rem',
                                border: '1px solid rgba(255,255,255,0.3)',
                            }}
                        >
                            {user?.name?.charAt(0) || 'U'}
                        </Avatar>
                    </Box>
                )}
            </Box>
        </Box>
    )
}

export default Sidebar
