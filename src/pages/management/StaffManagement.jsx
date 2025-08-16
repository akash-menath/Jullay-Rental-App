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
    MenuItem,
    FormControl,
    InputLabel,
    Select,
} from '@mui/material'
import {
    Add,
    Edit,
    Delete,
    People,
    Business,
    Phone,
    Email,
    Badge,
} from '@mui/icons-material'
import { useAuth } from '../../context/AuthContext'

const StaffManagement = () => {
    const { user } = useAuth()
    const [openDialog, setOpenDialog] = useState(false)
    const [selectedStaff, setSelectedStaff] = useState(null)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        branch: '',
        role: 'staff',
        salary: '',
        joiningDate: '',
    })

    // Mock staff data
    const [staff, setStaff] = useState([
        {
            id: 1,
            name: 'Tenzin Wangmo',
            email: 'tenzin@jullayrentals.com',
            phone: '+91 98765 43213',
            branch: 'Main Branch - Leh',
            role: 'staff',
            salary: 25000,
            joiningDate: '2023-01-15',
            status: 'active',
        },
        {
            id: 2,
            name: 'Lobzang Dorje',
            email: 'lobzang@jullayrentals.com',
            phone: '+91 98765 43214',
            branch: 'Kargil Branch',
            role: 'staff',
            salary: 23000,
            joiningDate: '2023-03-10',
            status: 'active',
        },
        {
            id: 3,
            name: 'Dolma Angmo',
            email: 'dolma@jullayrentals.com',
            phone: '+91 98765 43215',
            branch: 'Nubra Valley Branch',
            role: 'staff',
            salary: 22000,
            joiningDate: '2023-05-20',
            status: 'active',
        },
        {
            id: 4,
            name: 'Rigzin Norbu',
            email: 'rigzin@jullayrentals.com',
            phone: '+91 98765 43216',
            branch: 'Main Branch - Leh',
            role: 'manager',
            salary: 35000,
            joiningDate: '2022-11-01',
            status: 'active',
        },
    ])

    const branches = [
        'Main Branch - Leh',
        'Kargil Branch',
        'Nubra Valley Branch',
    ]

    const handleOpenDialog = (staffMember = null) => {
        if (staffMember) {
            setSelectedStaff(staffMember)
            setFormData({
                name: staffMember.name,
                email: staffMember.email,
                phone: staffMember.phone,
                branch: staffMember.branch,
                role: staffMember.role,
                salary: staffMember.salary.toString(),
                joiningDate: staffMember.joiningDate,
            })
        } else {
            setSelectedStaff(null)
            setFormData({
                name: '',
                email: '',
                phone: '',
                branch: '',
                role: 'staff',
                salary: '',
                joiningDate: new Date().toISOString().split('T')[0],
            })
        }
        setOpenDialog(true)
    }

    const handleCloseDialog = () => {
        setOpenDialog(false)
        setSelectedStaff(null)
        setFormData({
            name: '',
            email: '',
            phone: '',
            branch: '',
            role: 'staff',
            salary: '',
            joiningDate: '',
        })
    }

    const handleSave = () => {
        if (selectedStaff) {
            // Update existing staff
            setStaff(staff.map(s => 
                s.id === selectedStaff.id 
                    ? { ...s, ...formData, salary: parseInt(formData.salary) }
                    : s
            ))
        } else {
            // Add new staff
            const newStaff = {
                id: staff.length + 1,
                ...formData,
                salary: parseInt(formData.salary),
                status: 'active',
            }
            setStaff([...staff, newStaff])
        }
        handleCloseDialog()
    }

    const handleDelete = (staffId) => {
        setStaff(staff.filter(s => s.id !== staffId))
    }

    // Redirect if not owner
    if (user?.role !== 'owner') {
        return (
            <Box textAlign="center" py={8}>
                <Typography variant="h5" color="error" gutterBottom>
                    Access Denied
                </Typography>
                <Typography variant="body1" color="textSecondary">
                    Only owners can access staff management.
                </Typography>
            </Box>
        )
    }

    const totalStats = {
        totalStaff: staff.length,
        activeStaff: staff.filter(s => s.status === 'active').length,
        totalSalary: staff.reduce((sum, s) => sum + s.salary, 0),
        avgSalary: Math.round(staff.reduce((sum, s) => sum + s.salary, 0) / staff.length),
    }

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Staff Management
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Manage staff members across all branches
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => handleOpenDialog()}
                >
                    Add Staff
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
                                        Total Staff
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                        {totalStats.totalStaff}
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
                                        Active Staff
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                                        {totalStats.activeStaff}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'success.main', width: 56, height: 56 }}>
                                    <Badge />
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
                                        Total Salary
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                                        ₹{totalStats.totalSalary.toLocaleString()}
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
                                        Avg Salary
                                    </Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                                        ₹{totalStats.avgSalary.toLocaleString()}
                                    </Typography>
                                </Box>
                                <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56 }}>
                                    <People />
                                </Avatar>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Staff Table */}
            <Card elevation={2}>
                <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        All Staff Members
                    </Typography>
                    <TableContainer component={Paper} elevation={0}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ bgcolor: 'grey.50' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Staff Details</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Branch</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Role</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Salary</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Joining Date</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {staff.map((staffMember) => (
                                    <TableRow key={staffMember.id} hover>
                                        <TableCell>
                                            <Box display="flex" alignItems="center">
                                                <Avatar sx={{ width: 40, height: 40, mr: 2, bgcolor: 'primary.main' }}>
                                                    {staffMember.name.charAt(0)}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                                                        {staffMember.name}
                                                    </Typography>
                                                    <Typography variant="body2" color="textSecondary">
                                                        <Email sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                                                        {staffMember.email}
                                                    </Typography>
                                                    <Typography variant="body2" color="textSecondary">
                                                        <Phone sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                                                        {staffMember.phone}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                                                {staffMember.branch}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Chip 
                                                label={staffMember.role} 
                                                color={staffMember.role === 'manager' ? 'primary' : 'secondary'}
                                                size="small"
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body1" sx={{ fontWeight: 'medium', color: 'success.main' }}>
                                                ₹{staffMember.salary.toLocaleString()}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2">
                                                {new Date(staffMember.joiningDate).toLocaleDateString()}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Chip 
                                                label={staffMember.status} 
                                                color={staffMember.status === 'active' ? 'success' : 'default'}
                                                size="small"
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <IconButton 
                                                size="small" 
                                                onClick={() => handleOpenDialog(staffMember)}
                                                color="primary"
                                            >
                                                <Edit />
                                            </IconButton>
                                            <IconButton 
                                                size="small" 
                                                onClick={() => handleDelete(staffMember.id)}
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

            {/* Add/Edit Staff Dialog */}
            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
                <DialogTitle>
                    {selectedStaff ? 'Edit Staff Member' : 'Add New Staff Member'}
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
                            <FormControl fullWidth>
                                <InputLabel>Branch</InputLabel>
                                <Select
                                    value={formData.branch}
                                    label="Branch"
                                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                                >
                                    {branches.map((branch) => (
                                        <MenuItem key={branch} value={branch}>
                                            {branch}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Role</InputLabel>
                                <Select
                                    value={formData.role}
                                    label="Role"
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                >
                                    <MenuItem value="staff">Staff</MenuItem>
                                    <MenuItem value="manager">Manager</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Monthly Salary"
                                type="number"
                                value={formData.salary}
                                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Joining Date"
                                type="date"
                                value={formData.joiningDate}
                                onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>Cancel</Button>
                    <Button 
                        onClick={handleSave} 
                        variant="contained"
                        disabled={!formData.name || !formData.email || !formData.branch}
                    >
                        {selectedStaff ? 'Update' : 'Add'} Staff
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default StaffManagement
