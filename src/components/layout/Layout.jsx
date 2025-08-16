import React, { useState, createContext, useContext } from 'react'
import { Outlet } from 'react-router-dom'
import {
    Box,
    Drawer,
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    useTheme,
    useMediaQuery,
} from '@mui/material'
import {
    Menu as MenuIcon,
    ChevronLeft as ChevronLeftIcon,
    ChevronRight as ChevronRightIcon,
} from '@mui/icons-material'
import Sidebar from './Sidebar'
import Header from './Header'

const DRAWER_WIDTH = 280
const COLLAPSED_DRAWER_WIDTH = 64

// Create context for sidebar state
const SidebarContext = createContext()
export const useSidebar = () => useContext(SidebarContext)

const Layout = () => {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [desktopCollapsed, setDesktopCollapsed] = useState(false)
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('lg'))

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen)
    }

    const handleDesktopToggle = () => {
        setDesktopCollapsed(!desktopCollapsed)
    }

    const currentDrawerWidth = isMobile ? DRAWER_WIDTH : (desktopCollapsed ? COLLAPSED_DRAWER_WIDTH : DRAWER_WIDTH)

    const sidebarContextValue = {
        isCollapsed: desktopCollapsed && !isMobile,
        isMobile,
        toggleSidebar: isMobile ? handleDrawerToggle : handleDesktopToggle,
    }

    return (
        <SidebarContext.Provider value={sidebarContextValue}>
            <Box sx={{ display: 'flex', minHeight: '100vh' }}>
                {/* App Bar */}
                <AppBar
                    position="fixed"
                    sx={{
                        width: {
                            lg: `calc(100% - ${currentDrawerWidth}px)`
                        },
                        ml: {
                            lg: `${currentDrawerWidth}px`
                        },
                        bgcolor: 'background.paper',
                        color: 'text.primary',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        zIndex: theme.zIndex.drawer + 1,
                        transition: theme.transitions.create(['margin', 'width'], {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.leavingScreen,
                        }),
                    }}
                >
                    <Toolbar>
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={handleDrawerToggle}
                            sx={{ mr: 2, display: { lg: 'none' } }}
                        >
                            <MenuIcon />
                        </IconButton>
                        <Header />
                    </Toolbar>
                </AppBar>

                {/* Navigation Drawer */}
                <Box
                    component="nav"
                    sx={{
                        width: { lg: currentDrawerWidth },
                        flexShrink: { lg: 0 }
                    }}
                >
                    {/* Mobile drawer */}
                    <Drawer
                        variant="temporary"
                        open={mobileOpen}
                        onClose={handleDrawerToggle}
                        ModalProps={{
                            keepMounted: true, // Better open performance on mobile.
                        }}
                        sx={{
                            display: { xs: 'block', lg: 'none' },
                            '& .MuiDrawer-paper': {
                                boxSizing: 'border-box',
                                width: DRAWER_WIDTH,
                                border: 'none',
                                boxShadow: '0 0 20px rgba(0,0,0,0.1)',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            },
                        }}
                    >
                        <Sidebar onMobileClose={handleDrawerToggle} />
                    </Drawer>

                    {/* Desktop drawer */}
                    <Drawer
                        variant="permanent"
                        sx={{
                            display: { xs: 'none', lg: 'block' },
                            '& .MuiDrawer-paper': {
                                boxSizing: 'border-box',
                                width: currentDrawerWidth,
                                border: 'none',
                                boxShadow: '0 0 20px rgba(0,0,0,0.05)',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                zIndex: theme.zIndex.drawer,
                                transition: theme.transitions.create('width', {
                                    easing: theme.transitions.easing.sharp,
                                    duration: theme.transitions.duration.enteringScreen,
                                }),
                                overflowX: 'hidden',
                            },
                        }}
                        open
                    >
                        <Sidebar />
                    </Drawer>
                </Box>

                {/* Main content */}
                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        width: {
                            lg: `calc(100% - ${currentDrawerWidth}px)`
                        },
                        backgroundColor: 'background.default',
                        minHeight: '100vh',
                        transition: theme.transitions.create(['margin', 'width'], {
                            easing: theme.transitions.easing.sharp,
                            duration: theme.transitions.duration.leavingScreen,
                        }),
                    }}
                >
                    <Toolbar /> {/* Spacer for fixed header */}
                    <Box sx={{ p: 3 }}>
                        <Outlet />
                    </Box>
                </Box>


            </Box>
        </SidebarContext.Provider>
    )
}

export default Layout
