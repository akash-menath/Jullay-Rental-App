import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Box,
    Card,
    CardContent,
    TextField,
    Button,
    Typography,
    Alert,
    InputAdornment,
    IconButton,
    Divider,
    Chip,
    Stack,
    Paper,
    Container,
    Grid,
    useTheme,
    useMediaQuery,
} from '@mui/material'
import {
    Visibility,
    VisibilityOff,
    BusinessCenter,
    Person,
    Lock,
    Login as LoginIcon,
    Security,
    Speed,
    CloudQueue,
    Diamond,
    Stars,
    AutoAwesome,
} from '@mui/icons-material'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    })
    const [showPassword, setShowPassword] = useState(false)
    const [errors, setErrors] = useState({})

    const { login, loading, error, isAuthenticated, clearError } = useAuth()
    const navigate = useNavigate()
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('md'))

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard')
        }
    }, [isAuthenticated, navigate])

    // Clear error when component mounts
    useEffect(() => {
        clearError()
    }, [clearError])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }))

        // Clear field error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: '',
            }))
        }
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.email) {
            newErrors.email = 'Email is required'
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid'
        }

        if (!formData.password) {
            newErrors.password = 'Password is required'
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        const result = await login(formData.email, formData.password)

        if (result.success) {
            toast.success('Login successful!')
            navigate('/dashboard')
        } else {
            toast.error(result.error || 'Login failed')
        }
    }

    const handleDemoLogin = (userType) => {
        if (userType === 'owner') {
            setFormData({
                email: 'owner@jullay.com',
                password: 'owner123',
            })
        } else {
            setFormData({
                email: 'staff1@jullay.com',
                password: 'staff123',
            })
        }
    }

    return (
        <Box
            sx={{
                minHeight: '100vh',
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
            }}
        >
            {/* Jewelry Background Images */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: `
                        url("https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"),
                        url("https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80")
                    `,
                    backgroundSize: 'cover, cover',
                    backgroundPosition: 'center right, center left',
                    backgroundRepeat: 'no-repeat',
                    backgroundBlendMode: 'overlay',
                    opacity: 0.3,
                }}
            />

            {/* Sparkling Overlay */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `
                        radial-gradient(circle at 20% 80%, rgba(255, 215, 0, 0.1) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                        radial-gradient(circle at 40% 40%, rgba(255, 215, 0, 0.08) 0%, transparent 50%)
                    `,
                }}
            />

            {/* Floating Jewelry Icons */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    overflow: 'hidden',
                    pointerEvents: 'none',
                }}
            >
                {[...Array(8)].map((_, i) => (
                    <Diamond
                        key={i}
                        sx={{
                            position: 'absolute',
                            color: 'rgba(255, 215, 0, 0.1)',
                            fontSize: Math.random() * 40 + 20,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animation: `float ${Math.random() * 3 + 4}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 2}s`,
                            '@keyframes float': {
                                '0%, 100%': {
                                    transform: 'translateY(0px) rotate(0deg)',
                                    opacity: 0.1,
                                },
                                '50%': {
                                    transform: 'translateY(-20px) rotate(180deg)',
                                    opacity: 0.3,
                                },
                            },
                        }}
                    />
                ))}
                {[...Array(6)].map((_, i) => (
                    <Stars
                        key={`star-${i}`}
                        sx={{
                            position: 'absolute',
                            color: 'rgba(255, 255, 255, 0.15)',
                            fontSize: Math.random() * 30 + 15,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animation: `twinkle ${Math.random() * 2 + 3}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 2}s`,
                            '@keyframes twinkle': {
                                '0%, 100%': {
                                    opacity: 0.1,
                                    transform: 'scale(1)',
                                },
                                '50%': {
                                    opacity: 0.4,
                                    transform: 'scale(1.2)',
                                },
                            },
                        }}
                    />
                ))}
            </Box>

            <Container maxWidth="xl" sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', py: 4 }}>
                <Grid container spacing={0} sx={{ minHeight: '80vh' }}>
                    {/* Left Side - Welcome Section (Hidden on mobile) */}
                    {!isMobile && (
                        <Grid item xs={12} md={7} lg={8}>
                            <Box
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    color: 'white',
                                    textAlign: 'center',
                                    px: 6,
                                    position: 'relative',
                                    zIndex: 2,
                                }}
                            >
                                {/* Main Jewelry Icon */}
                                <Box sx={{ position: 'relative', mb: 4 }}>
                                    <Diamond
                                        sx={{
                                            fontSize: 120,
                                            color: '#FFD700',
                                            filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))',
                                            animation: 'sparkle 2s ease-in-out infinite',
                                            '@keyframes sparkle': {
                                                '0%, 100%': {
                                                    transform: 'scale(1) rotate(0deg)',
                                                    filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))',
                                                },
                                                '50%': {
                                                    transform: 'scale(1.1) rotate(180deg)',
                                                    filter: 'drop-shadow(0 0 30px rgba(255, 215, 0, 0.8))',
                                                },
                                            },
                                        }}
                                    />
                                    <AutoAwesome
                                        sx={{
                                            position: 'absolute',
                                            top: -10,
                                            right: -10,
                                            fontSize: 30,
                                            color: '#FFD700',
                                            animation: 'pulse 1.5s ease-in-out infinite',
                                            '@keyframes pulse': {
                                                '0%, 100%': { opacity: 0.6, transform: 'scale(1)' },
                                                '50%': { opacity: 1, transform: 'scale(1.2)' },
                                            },
                                        }}
                                    />
                                </Box>

                                <Typography
                                    variant="h2"
                                    fontWeight="bold"
                                    gutterBottom
                                    sx={{
                                        fontSize: { md: '3rem', lg: '4rem' },
                                        background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)',
                                        backgroundClip: 'text',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        textShadow: '0 0 30px rgba(255, 215, 0, 0.3)',
                                    }}
                                >
                                    Jullay Jewelry Rental
                                </Typography>
                                <Typography variant="h5" sx={{ mb: 4, opacity: 0.9, maxWidth: 600 }}>
                                    Premium Jewelry Rental Management System for Ladakh's Finest Collections
                                </Typography>

                                {/* Feature Cards */}
                                <Grid container spacing={3} maxWidth={600}>
                                    <Grid item xs={4}>
                                        <Paper
                                            elevation={0}
                                            sx={{
                                                p: 3,
                                                textAlign: 'center',
                                                background: 'rgba(255, 215, 0, 0.1)',
                                                backdropFilter: 'blur(15px)',
                                                border: '1px solid rgba(255, 215, 0, 0.3)',
                                                borderRadius: 3,
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    transform: 'translateY(-5px)',
                                                    background: 'rgba(255, 215, 0, 0.15)',
                                                    boxShadow: '0 10px 25px rgba(255, 215, 0, 0.2)',
                                                },
                                            }}
                                        >
                                            <Diamond sx={{ fontSize: 40, mb: 1, color: '#FFD700' }} />
                                            <Typography variant="body2" sx={{ color: 'white', fontWeight: 500 }}>
                                                Premium Quality
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                    <Grid item xs={4}>
                                        <Paper
                                            elevation={0}
                                            sx={{
                                                p: 3,
                                                textAlign: 'center',
                                                background: 'rgba(255, 215, 0, 0.1)',
                                                backdropFilter: 'blur(15px)',
                                                border: '1px solid rgba(255, 215, 0, 0.3)',
                                                borderRadius: 3,
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    transform: 'translateY(-5px)',
                                                    background: 'rgba(255, 215, 0, 0.15)',
                                                    boxShadow: '0 10px 25px rgba(255, 215, 0, 0.2)',
                                                },
                                            }}
                                        >
                                            <Security sx={{ fontSize: 40, mb: 1, color: '#FFD700' }} />
                                            <Typography variant="body2" sx={{ color: 'white', fontWeight: 500 }}>
                                                Secure & Insured
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                    <Grid item xs={4}>
                                        <Paper
                                            elevation={0}
                                            sx={{
                                                p: 3,
                                                textAlign: 'center',
                                                background: 'rgba(255, 215, 0, 0.1)',
                                                backdropFilter: 'blur(15px)',
                                                border: '1px solid rgba(255, 215, 0, 0.3)',
                                                borderRadius: 3,
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    transform: 'translateY(-5px)',
                                                    background: 'rgba(255, 215, 0, 0.15)',
                                                    boxShadow: '0 10px 25px rgba(255, 215, 0, 0.2)',
                                                },
                                            }}
                                        >
                                            <AutoAwesome sx={{ fontSize: 40, mb: 1, color: '#FFD700' }} />
                                            <Typography variant="body2" sx={{ color: 'white', fontWeight: 500 }}>
                                                Elegant Collection
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                </Grid>
                            </Box>
                        </Grid>
                    )}

                    {/* Right Side - Login Form */}
                    <Grid item xs={12} md={5} lg={4}>
                        <Box
                            sx={{
                                height: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                px: { xs: 2, md: 4 },
                            }}
                        >
                            <Card
                                elevation={24}
                                sx={{
                                    width: '100%',
                                    maxWidth: 450,
                                    borderRadius: 4,
                                    background: 'rgba(255, 255, 255, 0.98)',
                                    backdropFilter: 'blur(25px)',
                                    border: '2px solid rgba(255, 215, 0, 0.3)',
                                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), 0 0 40px rgba(255, 215, 0, 0.1)',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        height: '4px',
                                        background: 'linear-gradient(90deg, #FFD700, #FFA500, #FFD700)',
                                    },
                                }}
                            >
                                <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
                                    {/* Mobile Header */}
                                    {isMobile && (
                                        <Box textAlign="center" mb={3}>
                                            <Diamond
                                                sx={{
                                                    fontSize: 48,
                                                    color: '#FFD700',
                                                    mb: 1,
                                                    filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.5))',
                                                }}
                                            />
                                            <Typography variant="h5" fontWeight="bold" sx={{
                                                background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                                                backgroundClip: 'text',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                            }}>
                                                Jullay Jewelry Rental
                                            </Typography>
                                        </Box>
                                    )}

                                    {/* Welcome Text */}
                                    <Box textAlign="center" mb={4}>
                                        <Typography variant="h4" fontWeight="bold" gutterBottom sx={{
                                            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                                            backgroundClip: 'text',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                        }}>
                                            {isMobile ? 'Welcome Back' : 'Access Your Collection'}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {isMobile ? 'Sign in to manage your jewelry rentals' : 'Enter your credentials to manage premium jewelry rentals'}
                                        </Typography>
                                    </Box>

                                    {/* Demo Credentials */}
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            p: 2,
                                            mb: 3,
                                            background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 165, 0, 0.1) 100%)',
                                            borderRadius: 3,
                                            border: '1px solid rgba(255, 215, 0, 0.2)',
                                        }}
                                    >
                                        <Typography variant="subtitle2" gutterBottom align="center" fontWeight="bold" sx={{
                                            color: '#1a1a2e',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: 1,
                                        }}>
                                            <Diamond sx={{ fontSize: 16, color: '#FFD700' }} />
                                            Demo Collection Access
                                        </Typography>
                                        <Stack direction="row" spacing={1} justifyContent="center">
                                            <Chip
                                                label="Owner Demo"
                                                variant="filled"
                                                color="primary"
                                                size="small"
                                                onClick={() => handleDemoLogin('owner')}
                                                sx={{
                                                    cursor: 'pointer',
                                                    fontWeight: 600,
                                                    '&:hover': {
                                                        transform: 'translateY(-1px)',
                                                        boxShadow: 2,
                                                    },
                                                    transition: 'all 0.2s',
                                                }}
                                            />
                                            <Chip
                                                label="Staff Demo"
                                                variant="filled"
                                                color="secondary"
                                                size="small"
                                                onClick={() => handleDemoLogin('staff')}
                                                sx={{
                                                    cursor: 'pointer',
                                                    fontWeight: 600,
                                                    '&:hover': {
                                                        transform: 'translateY(-1px)',
                                                        boxShadow: 2,
                                                    },
                                                    transition: 'all 0.2s',
                                                }}
                                            />
                                        </Stack>
                                        <Typography variant="caption" display="block" textAlign="center" mt={1} color="text.secondary">
                                            Click on demo buttons to auto-fill credentials
                                        </Typography>
                                    </Paper>

                                    {/* Error Alert */}
                                    {error && (
                                        <Alert
                                            severity="error"
                                            sx={{
                                                mb: 3,
                                                borderRadius: 2,
                                            }}
                                        >
                                            {error}
                                        </Alert>
                                    )}

                                    {/* Login Form */}
                                    <form onSubmit={handleSubmit}>
                                        <TextField
                                            fullWidth
                                            label="Email Address"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            error={!!errors.email}
                                            helperText={errors.email}
                                            disabled={loading}
                                            sx={{
                                                mb: 3,
                                                '& .MuiOutlinedInput-root': {
                                                    borderRadius: 2,
                                                }
                                            }}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <Person color="action" />
                                                    </InputAdornment>
                                                ),
                                            }}
                                        />

                                        <TextField
                                            fullWidth
                                            label="Password"
                                            name="password"
                                            type={showPassword ? 'text' : 'password'}
                                            value={formData.password}
                                            onChange={handleChange}
                                            error={!!errors.password}
                                            helperText={errors.password}
                                            disabled={loading}
                                            sx={{
                                                mb: 4,
                                                '& .MuiOutlinedInput-root': {
                                                    borderRadius: 2,
                                                }
                                            }}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <Lock color="action" />
                                                    </InputAdornment>
                                                ),
                                                endAdornment: (
                                                    <InputAdornment position="end">
                                                        <IconButton
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            edge="end"
                                                        >
                                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                                        </IconButton>
                                                    </InputAdornment>
                                                ),
                                            }}
                                        />

                                        <Button
                                            type="submit"
                                            fullWidth
                                            variant="contained"
                                            size="large"
                                            disabled={loading}
                                            startIcon={loading ? null : <Diamond />}
                                            sx={{
                                                py: 1.8,
                                                mb: 3,
                                                fontWeight: 600,
                                                fontSize: '1.1rem',
                                                borderRadius: 3,
                                                textTransform: 'none',
                                                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #FFD700 100%)',
                                                border: '2px solid rgba(255, 215, 0, 0.3)',
                                                color: 'white',
                                                position: 'relative',
                                                overflow: 'hidden',
                                                '&::before': {
                                                    content: '""',
                                                    position: 'absolute',
                                                    top: 0,
                                                    left: '-100%',
                                                    width: '100%',
                                                    height: '100%',
                                                    background: 'linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.2), transparent)',
                                                    transition: 'left 0.6s',
                                                },
                                                '&:hover': {
                                                    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #1a1a2e 100%)',
                                                    transform: 'translateY(-2px)',
                                                    boxShadow: '0 10px 30px rgba(255, 215, 0, 0.4)',
                                                    border: '2px solid rgba(255, 215, 0, 0.6)',
                                                    '&::before': {
                                                        left: '100%',
                                                    },
                                                },
                                                '&:active': {
                                                    transform: 'translateY(0px)',
                                                },
                                                transition: 'all 0.3s ease',
                                            }}
                                        >
                                            {loading ? 'Accessing Collection...' : 'Access Jewelry Collection'}
                                        </Button>
                                    </form>

                                    {/* Footer */}
                                    <Box textAlign="center">
                                        <Typography variant="body2" sx={{
                                            color: 'text.secondary',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: 1,
                                        }}>
                                            <Diamond sx={{ fontSize: 14, color: '#FFD700' }} />
                                            © 2024 Jullay Jewelry Rental. Premium Collections.
                                            <Diamond sx={{ fontSize: 14, color: '#FFD700' }} />
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    )
}

export default Login
