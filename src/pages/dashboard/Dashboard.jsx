import React from 'react'
import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Button,
    Avatar,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Chip,
    Paper,
    LinearProgress,
    IconButton,
} from '@mui/material'
import {
    TrendingUp,
    People,
    Inventory,
    AccountBalance,
    BookOnline,
    Add,
    Visibility,
    CheckCircle,
    Pending,
    Cancel,
} from '@mui/icons-material'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
    const { user } = useAuth()
    const navigate = useNavigate()

    // Mock data for dashboard
    const stats = {
        totalRevenue: 45680,
        totalBookings: 234,
        activeItems: 156,
        totalClients: 89,
        monthlyGrowth: 12.5,
        todayBookings: 8,
        pendingReturns: 12,
        overdueReturns: 3,
    }

    const recentActivities = [
        {
            id: 1,
            type: 'booking',
            title: 'New booking created',
            description: 'Wedding package by Sarah Johnson',
            time: '5 minutes ago',
            status: 'new'
        },
        {
            id: 2,
            type: 'return',
            title: 'Item returned',
            description: 'Sound system returned by Mike Chen',
            time: '10 minutes ago',
            status: 'completed'
        },
        {
            id: 3,
            type: 'payment',
            title: 'Payment received',
            description: '₹5,000 from Event Planners Co.',
            time: '1 hour ago',
            status: 'completed'
        },
        {
            id: 4,
            type: 'overdue',
            title: 'Overdue return',
            description: 'Chairs set (3 days overdue)',
            time: '2 hours ago',
            status: 'warning'
        },
    ]

    const upcomingTasks = [
        { id: 1, task: 'Follow up on overdue returns', priority: 'high', due: 'Today' },
        { id: 2, task: 'Prepare items for tomorrow\'s pickup', priority: 'medium', due: 'Tomorrow' },
        { id: 3, task: 'Monthly inventory check', priority: 'low', due: 'This week' },
        { id: 4, task: 'Client feedback collection', priority: 'medium', due: 'Next week' },
    ]

    const StatCard = ({ title, value, icon, color, growth, subtitle }) => (
        <Card elevation={2}>
            <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Box>
                        <Typography color="textSecondary" gutterBottom variant="body2">
                            {title}
                        </Typography>
                        <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', color }}>
                            {value}
                        </Typography>
                        {subtitle && (
                            <Typography variant="body2" color="textSecondary">
                                {subtitle}
                            </Typography>
                        )}
                        {growth && (
                            <Box display="flex" alignItems="center" mt={1}>
                                <TrendingUp sx={{ color: 'success.main', fontSize: 16, mr: 0.5 }} />
                                <Typography variant="body2" sx={{ color: 'success.main' }}>
                                    +{growth}% this month
                                </Typography>
                            </Box>
                        )}
                    </Box>
                    <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>
                        {icon}
                    </Avatar>
                </Box>
            </CardContent>
        </Card>
    )

    const getActivityIcon = (type) => {
        switch (type) {
            case 'booking': return <BookOnline />
            case 'return': return <CheckCircle />
            case 'payment': return <AccountBalance />
            case 'overdue': return <Cancel />
            default: return <Pending />
        }
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return 'success'
            case 'warning': return 'warning'
            case 'new': return 'info'
            default: return 'default'
        }
    }

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'error'
            case 'medium': return 'warning'
            case 'low': return 'success'
            default: return 'default'
        }
    }

    return (
        <Box>
            {/* Header */}
            <Box mb={3}>
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Dashboard
                </Typography>
                <Typography variant="body1" color="textSecondary">
                    {user?.role === 'owner' 
                        ? 'Overview of all branches and business performance'
                        : `${user?.branch || 'Main Branch'} - Today's activities and metrics`
                    }
                </Typography>
            </Box>

            {/* Quick Actions */}
            <Box mb={4}>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={3}>
                        <Button
                            fullWidth
                            variant="contained"
                            startIcon={<Add />}
                            onClick={() => navigate('/bookings/create')}
                            sx={{ py: 1.5 }}
                        >
                            New Booking
                        </Button>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<People />}
                            onClick={() => navigate('/clients')}
                            sx={{ py: 1.5 }}
                        >
                            Add Client
                        </Button>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<Inventory />}
                            onClick={() => navigate('/items')}
                            sx={{ py: 1.5 }}
                        >
                            Manage Items
                        </Button>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<Visibility />}
                            onClick={() => navigate('/reports')}
                            sx={{ py: 1.5 }}
                        >
                            View Reports
                        </Button>
                    </Grid>
                </Grid>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={3} mb={4}>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Total Revenue"
                        value={`₹${stats.totalRevenue.toLocaleString()}`}
                        icon={<AccountBalance />}
                        color="primary.main"
                        growth={stats.monthlyGrowth}
                        subtitle="This month"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Total Bookings"
                        value={stats.totalBookings}
                        icon={<BookOnline />}
                        color="secondary.main"
                        subtitle={`${stats.todayBookings} today`}
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Active Items"
                        value={stats.activeItems}
                        icon={<Inventory />}
                        color="warning.main"
                        subtitle="In inventory"
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard
                        title="Total Clients"
                        value={stats.totalClients}
                        icon={<People />}
                        color="success.main"
                        subtitle="Registered"
                    />
                </Grid>
            </Grid>

            {/* Main Content Grid */}
            <Grid container spacing={3}>
                {/* Recent Activities */}
                <Grid item xs={12} md={8}>
                    <Card elevation={2}>
                        <CardContent>
                            <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                    Recent Activities
                                </Typography>
                                <Button size="small" onClick={() => navigate('/bookings')}>
                                    View All
                                </Button>
                            </Box>
                            <List>
                                {recentActivities.map((activity, index) => (
                                    <ListItem
                                        key={activity.id}
                                        divider={index < recentActivities.length - 1}
                                        sx={{ px: 0 }}
                                    >
                                        <ListItemAvatar>
                                            <Avatar sx={{ bgcolor: getStatusColor(activity.status) + '.main' }}>
                                                {getActivityIcon(activity.type)}
                                            </Avatar>
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary={activity.title}
                                            secondary={
                                                <Box>
                                                    <Typography variant="body2" color="textSecondary">
                                                        {activity.description}
                                                    </Typography>
                                                    <Typography variant="caption" color="textSecondary">
                                                        {activity.time}
                                                    </Typography>
                                                </Box>
                                            }
                                        />
                                        <Chip 
                                            label={activity.status} 
                                            size="small" 
                                            color={getStatusColor(activity.status)}
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Quick Stats & Tasks */}
                <Grid item xs={12} md={4}>
                    {/* Pending Returns */}
                    <Card elevation={2} sx={{ mb: 2 }}>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                Returns Status
                            </Typography>
                            <Box mb={2}>
                                <Box display="flex" justifyContent="space-between" mb={1}>
                                    <Typography variant="body2">Pending Returns</Typography>
                                    <Typography variant="body2" color="warning.main">
                                        {stats.pendingReturns}
                                    </Typography>
                                </Box>
                                <LinearProgress 
                                    variant="determinate" 
                                    value={(stats.pendingReturns / 20) * 100} 
                                    color="warning"
                                />
                            </Box>
                            <Box>
                                <Box display="flex" justifyContent="space-between" mb={1}>
                                    <Typography variant="body2">Overdue Returns</Typography>
                                    <Typography variant="body2" color="error.main">
                                        {stats.overdueReturns}
                                    </Typography>
                                </Box>
                                <LinearProgress 
                                    variant="determinate" 
                                    value={(stats.overdueReturns / 20) * 100} 
                                    color="error"
                                />
                            </Box>
                        </CardContent>
                    </Card>

                    {/* Upcoming Tasks */}
                    <Card elevation={2}>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                                Upcoming Tasks
                            </Typography>
                            <List dense>
                                {upcomingTasks.map((task) => (
                                    <ListItem key={task.id} sx={{ px: 0 }}>
                                        <ListItemText
                                            primary={task.task}
                                            secondary={task.due}
                                            primaryTypographyProps={{ variant: 'body2' }}
                                            secondaryTypographyProps={{ variant: 'caption' }}
                                        />
                                        <Chip 
                                            label={task.priority} 
                                            size="small" 
                                            color={getPriorityColor(task.priority)}
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    )
}

export default Dashboard
