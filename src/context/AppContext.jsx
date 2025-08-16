import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { dummyData } from '../data/dummyData'
import { useAuth } from './AuthContext'

const AppContext = createContext()

// App reducer
const appReducer = (state, action) => {
    switch (action.type) {
        case 'SET_LOADING':
            return {
                ...state,
                loading: action.payload,
            }
        case 'SET_DATA':
            return {
                ...state,
                [action.dataType]: action.payload,
            }
        case 'ADD_ITEM':
            return {
                ...state,
                [action.dataType]: [...state[action.dataType], action.payload],
            }
        case 'UPDATE_ITEM':
            return {
                ...state,
                [action.dataType]: state[action.dataType].map(item =>
                    item.id === action.payload.id ? { ...item, ...action.payload } : item
                ),
            }
        case 'DELETE_ITEM':
            return {
                ...state,
                [action.dataType]: state[action.dataType].filter(
                    item => item.id !== action.payload
                ),
            }
        case 'SET_FILTER':
            return {
                ...state,
                filters: {
                    ...state.filters,
                    [action.filterType]: action.payload,
                },
            }
        case 'SET_SEARCH':
            return {
                ...state,
                searchTerms: {
                    ...state.searchTerms,
                    [action.searchType]: action.payload,
                },
            }
        default:
            return state
    }
}

// Initial state
const initialState = {
    loading: false,
    branches: [],
    staff: [],
    clients: [],
    items: [],
    bookings: [],
    payments: [],
    expenses: [],
    notifications: [],
    categories: [],
    dashboardStats: {},
    chartData: {},
    settings: {},
    filters: {
        branch: 'all',
        status: 'all',
        category: 'all',
        dateRange: 'all',
    },
    searchTerms: {
        clients: '',
        items: '',
        bookings: '',
        staff: '',
    },
}

export const AppProvider = ({ children }) => {
    const [state, dispatch] = useReducer(appReducer, initialState)
    const { user } = useAuth()

    // Load data on mount
    useEffect(() => {
        loadData()
    }, [user])

    const loadData = () => {
        dispatch({ type: 'SET_LOADING', payload: true })

        // Filter data based on user role and branch
        let filteredData = { ...dummyData }

        if (user && user.role === 'staff' && user.branchId) {
            // Filter data for staff to show only their branch data
            filteredData = {
                ...dummyData,
                items: dummyData.items.filter(item => item.branchId === user.branchId),
                bookings: dummyData.bookings.filter(booking => booking.branchId === user.branchId),
                staff: dummyData.staff.filter(s => s.branchId === user.branchId),
                expenses: dummyData.expenses.filter(expense => expense.branchId === user.branchId),
            }
        }

        // Set all data
        Object.keys(filteredData).forEach(key => {
            dispatch({ type: 'SET_DATA', dataType: key, payload: filteredData[key] })
        })

        dispatch({ type: 'SET_LOADING', payload: false })
    }

    // CRUD operations
    const addItem = (dataType, item) => {
        const newItem = {
            ...item,
            id: Date.now(), // Simple ID generation for demo
            createdAt: new Date().toISOString(),
        }
        dispatch({ type: 'ADD_ITEM', dataType, payload: newItem })
        return newItem
    }

    const updateItem = (dataType, id, updates) => {
        const updatedItem = {
            id,
            ...updates,
            updatedAt: new Date().toISOString(),
        }
        dispatch({ type: 'UPDATE_ITEM', dataType, payload: updatedItem })
        return updatedItem
    }

    const deleteItem = (dataType, id) => {
        dispatch({ type: 'DELETE_ITEM', dataType, payload: id })
    }

    // Filter and search functions
    const setFilter = (filterType, value) => {
        dispatch({ type: 'SET_FILTER', filterType, payload: value })
    }

    const setSearch = (searchType, term) => {
        dispatch({ type: 'SET_SEARCH', searchType, payload: term })
    }

    // Get filtered data based on current filters and search
    const getFilteredData = (dataType) => {
        let data = state[dataType] || []

        // Apply search filter
        const searchTerm = state.searchTerms[dataType] || ''
        if (searchTerm) {
            data = data.filter(item => {
                const searchableFields = Object.values(item).join(' ').toLowerCase()
                return searchableFields.includes(searchTerm.toLowerCase())
            })
        }

        // Apply other filters based on data type
        switch (dataType) {
            case 'items':
                if (state.filters.category !== 'all') {
                    data = data.filter(item => item.category === state.filters.category)
                }
                if (state.filters.status !== 'all') {
                    data = data.filter(item => item.status === state.filters.status)
                }
                if (state.filters.branch !== 'all' && user?.role === 'owner') {
                    data = data.filter(item => item.branchId === parseInt(state.filters.branch))
                }
                break

            case 'bookings':
                if (state.filters.status !== 'all') {
                    data = data.filter(booking => booking.status === state.filters.status)
                }
                if (state.filters.branch !== 'all' && user?.role === 'owner') {
                    data = data.filter(booking => booking.branchId === parseInt(state.filters.branch))
                }
                break

            case 'clients':
                if (state.filters.status !== 'all') {
                    data = data.filter(client => client.status === state.filters.status)
                }
                break

            default:
                break
        }

        return data
    }

    // Booking specific functions
    const createBooking = (bookingData) => {
        const newBooking = {
            ...bookingData,
            id: Date.now(),
            status: 'booked',
            paymentStatus: 'pending',
            createdAt: new Date().toISOString(),
        }

        // Update item availability
        bookingData.items.forEach(bookingItem => {
            updateItem('items', bookingItem.itemId, { status: 'rented' })
        })

        addItem('bookings', newBooking)
        return newBooking
    }

    const updateBookingStatus = (bookingId, status) => {
        const booking = state.bookings.find(b => b.id === bookingId)
        if (!booking) return

        // Update item status based on booking status
        if (status === 'returned') {
            booking.items.forEach(bookingItem => {
                updateItem('items', bookingItem.itemId, { status: 'available' })
            })
        }

        updateItem('bookings', bookingId, {
            status,
            [status === 'picked_up' ? 'pickupTime' : 'returnTime']: new Date().toISOString()
        })
    }

    // Payment functions
    const processPayment = (bookingId, paymentData) => {
        const payment = {
            ...paymentData,
            id: Date.now(),
            bookingId,
            status: 'completed',
            date: new Date().toISOString(),
        }

        addItem('payments', payment)

        // Update booking payment status
        const booking = state.bookings.find(b => b.id === bookingId)
        if (booking) {
            const totalPaid = state.payments
                .filter(p => p.bookingId === bookingId)
                .reduce((sum, p) => sum + p.amount, 0) + payment.amount

            const paymentStatus = totalPaid >= booking.totalAmount ? 'paid' : 'partial'
            updateItem('bookings', bookingId, { paidAmount: totalPaid, paymentStatus })
        }

        return payment
    }

    // Notification functions
    const sendNotification = (notificationData) => {
        const notification = {
            ...notificationData,
            id: Date.now(),
            status: 'sent',
            sentAt: new Date().toISOString(),
        }
        addItem('notifications', notification)
        return notification
    }

    const value = {
        ...state,
        loadData,
        addItem,
        updateItem,
        deleteItem,
        setFilter,
        setSearch,
        getFilteredData,
        createBooking,
        updateBookingStatus,
        processPayment,
        sendNotification,
    }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}

// Custom hook to use app context
export const useApp = () => {
    const context = useContext(AppContext)
    if (!context) {
        throw new Error('useApp must be used within an AppProvider')
    }
    return context
}
