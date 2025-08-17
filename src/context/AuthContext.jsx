import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { dummyData } from '../data/dummyData'

const AuthContext = createContext()

// Auth reducer
const authReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN_SUCCESS':
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true,
                loading: false,
                error: null,
            }
        case 'LOGIN_FAILURE':
            return {
                ...state,
                user: null,
                isAuthenticated: false,
                loading: false,
                error: action.payload,
            }
        case 'LOGOUT':
            return {
                ...state,
                user: null,
                isAuthenticated: false,
                loading: false,
                error: null,
            }
        case 'SET_LOADING':
            return {
                ...state,
                loading: action.payload,
            }
        case 'CLEAR_ERROR':
            return {
                ...state,
                error: null,
            }
        default:
            return state
    }
}

// Initial state
const initialState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
}

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState)

    // Check for existing session on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('goldencup_user')
        if (savedUser) {
            try {
                const user = JSON.parse(savedUser)
                dispatch({ type: 'LOGIN_SUCCESS', payload: user })
            } catch (error) {
                localStorage.removeItem('goldencup_user')
            }
        }
    }, [])

    // Login function
    const login = async (email, password) => {
        dispatch({ type: 'SET_LOADING', payload: true })

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Find user in dummy data
        const user = dummyData.users.find(
            u => u.email === email && u.password === password
        )

        if (user) {
            // Remove password from user object
            const { password: _, ...userWithoutPassword } = user

            // Save to localStorage
            localStorage.setItem('goldencup_user', JSON.stringify(userWithoutPassword))

            dispatch({ type: 'LOGIN_SUCCESS', payload: userWithoutPassword })
            return { success: true }
        } else {
            dispatch({ type: 'LOGIN_FAILURE', payload: 'Invalid email or password' })
            return { success: false, error: 'Invalid email or password' }
        }
    }

    // Logout function
    const logout = () => {
        localStorage.removeItem('goldencup_user')
        dispatch({ type: 'LOGOUT' })
    }

    // Clear error function
    const clearError = () => {
        dispatch({ type: 'CLEAR_ERROR' })
    }

    // Check if user has permission
    const hasPermission = (permission) => {
        if (!state.user) return false
        if (state.user.role === 'owner') return true
        if (!state.user.permissions) return false
        return state.user.permissions.includes(permission) || state.user.permissions.includes('all')
    }

    // Get user's branch
    const getUserBranch = () => {
        if (!state.user) return null
        if (state.user.role === 'owner') return null // Owner can access all branches
        return dummyData.branches.find(branch => branch.id === state.user.branchId)
    }

    const value = {
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        loading: state.loading,
        error: state.error,
        login,
        logout,
        clearError,
        hasPermission,
        getUserBranch,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

// Custom hook to use auth context
export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
