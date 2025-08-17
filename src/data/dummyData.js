// Dummy data for the Golden Cup Rental Web App Prototype

// Users
export const users = [
    {
        id: 1,
        name: 'Admin User',
        email: 'owner@goldencup.com',
        password: 'owner123',
        role: 'owner',
        branchId: null,
        phone: '+91 98765 43210',
        avatar: '/avatars/admin.jpg'
    },
    {
        id: 2,
        name: 'Staff User 1',
        email: 'staff1@goldencup.com',
        password: 'staff123',
        role: 'staff',
        branchId: 1,
        phone: '+91 98765 43211',
        avatar: '/avatars/staff1.jpg'
    },
    {
        id: 3,
        name: 'Staff User 2',
        email: 'staff2@goldencup.com',
        password: 'staff123',
        role: 'staff',
        branchId: 2,
        phone: '+91 98765 43212',
        avatar: '/avatars/staff2.jpg'
    }
]

// Branches
export const branches = [
    {
        id: 1,
        name: 'Main Branch - Leh',
        address: 'Main Market, Leh, Ladakh 194101',
        phone: '+91 98765 43210',
        email: 'delhi@goldencup.com',
        manager: 'Sonam Wangdu',
        staff: 5,
        status: 'active',
        createdAt: '2024-01-15',
        analytics: {
            monthlyRevenue: 450000,
            totalBookings: 125,
            popularItems: ['Diamond Necklace', 'Gold Earrings', 'Pearl Set'],
            staffPerformance: [
                { name: 'Tenzin Wangmo', bookings: 45, revenue: 180000 },
                { name: 'Lobzang Dorje', bookings: 38, revenue: 152000 },
                { name: 'Dolma Angmo', bookings: 42, revenue: 168000 }
            ],
            recentBookings: [
                { id: 'BK001', client: 'Priya Sharma', amount: 15000, date: '2024-01-20' },
                { id: 'BK002', client: 'Amit Patel', amount: 22000, date: '2024-01-19' },
                { id: 'BK003', client: 'Sunita Devi', amount: 18000, date: '2024-01-18' }
            ],
            inventory: {
                totalItems: 150,
                availableItems: 120,
                rentedItems: 30,
                lowStockItems: 5
            }
        }
    },
    {
        id: 2,
        name: 'Kargil Branch',
        address: 'Central Market, Kargil, Ladakh 194103',
        phone: '+91 98765 43211',
        email: 'mumbai@goldencup.com',
        manager: 'Rigzin Namgyal',
        staff: 3,
        status: 'active',
        createdAt: '2024-02-01',
        analytics: {
            monthlyRevenue: 320000,
            totalBookings: 89,
            popularItems: ['Silver Necklace', 'Gold Bangles', 'Diamond Ring'],
            staffPerformance: [
                { name: 'Lobzang Dorje', bookings: 32, revenue: 128000 },
                { name: 'Rigzin Norbu', bookings: 28, revenue: 112000 },
                { name: 'Tenzin Dolma', bookings: 29, revenue: 116000 }
            ],
            recentBookings: [
                { id: 'BK004', client: 'Ravi Kumar', amount: 12000, date: '2024-01-20' },
                { id: 'BK005', client: 'Meera Singh', amount: 25000, date: '2024-01-19' },
                { id: 'BK006', client: 'Arjun Mehta', amount: 16000, date: '2024-01-18' }
            ],
            inventory: {
                totalItems: 100,
                availableItems: 75,
                rentedItems: 25,
                lowStockItems: 3
            }
        }
    },
    {
        id: 3,
        name: 'Nubra Valley Branch',
        address: 'Diskit, Nubra Valley, Ladakh 194401',
        phone: '+91 98765 43212',
        email: 'bangalore@goldencup.com',
        manager: 'Tenzin Dolma',
        staff: 2,
        status: 'active',
        createdAt: '2024-02-15',
        analytics: {
            monthlyRevenue: 280000,
            totalBookings: 67,
            popularItems: ['Traditional Necklace', 'Gold Earrings', 'Silver Bracelet'],
            staffPerformance: [
                { name: 'Dolma Angmo', bookings: 35, revenue: 140000 },
                { name: 'Rigzin Norbu', bookings: 32, revenue: 128000 }
            ],
            recentBookings: [
                { id: 'BK007', client: 'Kavya Reddy', amount: 18000, date: '2024-01-20' },
                { id: 'BK008', client: 'Vikram Singh', amount: 22000, date: '2024-01-19' },
                { id: 'BK009', client: 'Anjali Sharma', amount: 14000, date: '2024-01-18' }
            ],
            inventory: {
                totalItems: 80,
                availableItems: 60,
                rentedItems: 20,
                lowStockItems: 2
            }
        }
    }
]

// Clients
export const clients = [
    {
        id: 1,
        name: 'Priya Sharma',
        email: 'priya@goldencup.com',
        phone: '+91 98765 43213',
        address: 'House No. 123, Leh Market, Ladakh',
        totalBookings: 15,
        totalSpent: 225000,
        lastBooking: '2024-01-15',
        status: 'active',
        preferences: ['Diamond Jewelry', 'Traditional Sets'],
        notes: 'Prefers traditional bridal jewelry sets'
    },
    {
        id: 2,
        name: 'Amit Patel',
        email: 'amit@goldencup.com',
        phone: '+91 98765 43214',
        address: 'Flat 45, Kargil Heights, Ladakh',
        totalBookings: 8,
        totalSpent: 120000,
        lastBooking: '2024-01-10',
        status: 'active',
        preferences: ['Gold Jewelry', 'Modern Designs'],
        notes: 'Likes modern and contemporary designs'
    },
    {
        id: 3,
        name: 'Sunita Devi',
        email: 'sunita@goldencup.com',
        phone: '+91 98765 43215',
        address: 'Village Road, Nubra Valley, Ladakh',
        totalBookings: 12,
        totalSpent: 180000,
        lastBooking: '2024-01-12',
        status: 'active',
        preferences: ['Pearl Jewelry', 'Classic Sets'],
        notes: 'Regular customer, prefers pearl jewelry'
    },
    {
        id: 4,
        name: 'Ravi Kumar',
        email: 'ravi@goldencup.com',
        phone: '+91 98765 43216',
        address: 'Main Street, Leh, Ladakh',
        totalBookings: 6,
        totalSpent: 90000,
        lastBooking: '2024-01-08',
        status: 'active',
        preferences: ['Silver Jewelry', 'Traditional'],
        notes: 'New customer, interested in traditional silver jewelry'
    }
]

// Staff
export const staff = [
    {
        id: 1,
        name: 'Priya Sharma',
        email: 'priya@goldencup.com',
        phone: '+91 98765 43211',
        role: 'Branch Manager',
        branchId: 1,
        joinDate: '2023-01-15',
        salary: 45000,
        isActive: true,
        permissions: ['all'],
        performance: 95,
    },
    {
        id: 2,
        name: 'Amit Singh',
        email: 'amit@goldencup.com',
        phone: '+91 98765 43212',
        role: 'Senior Staff',
        branchId: 2,
        joinDate: '2023-03-20',
        salary: 35000,
        isActive: true,
        permissions: ['bookings', 'clients', 'items'],
        performance: 88,
    },
    {
        id: 3,
        name: 'Sunita Reddy',
        email: 'sunita@goldencup.com',
        phone: '+91 98765 43213',
        role: 'Branch Manager',
        branchId: 3,
        joinDate: '2023-02-10',
        salary: 45000,
        isActive: true,
        permissions: ['all'],
        performance: 92,
    },
    {
        id: 4,
        name: 'Ravi Kumar',
        email: 'ravi@goldencup.com',
        phone: '+91 98765 43214',
        role: 'Staff',
        branchId: 1,
        joinDate: '2023-06-05',
        salary: 25000,
        isActive: true,
        permissions: ['bookings', 'clients'],
        performance: 78,
    },
]

// Categories
export const categories = [
    { id: 1, name: 'Audio Visual', icon: '🎵', color: '#3b82f6' },
    { id: 2, name: 'Furniture', icon: '🪑', color: '#10b981' },
    { id: 3, name: 'Lighting', icon: '💡', color: '#f59e0b' },
    { id: 4, name: 'Photography', icon: '📸', color: '#8b5cf6' },
    { id: 5, name: 'Catering', icon: '🍽️', color: '#ef4444' },
    { id: 6, name: 'Decoration', icon: '🎨', color: '#ec4899' },
]

// Items
export const items = [
    {
        id: 1,
        name: 'Professional Sound System',
        category: 'Audio Visual',
        categoryId: 1,
        description: 'High-quality sound system with wireless microphones',
        price: 2500,
        priceType: 'per day',
        images: ['/api/placeholder/400/300', '/api/placeholder/400/301'],
        branchId: 1,
        status: 'available',
        qrCode: 'QR001',
        condition: 'excellent',
        purchaseDate: '2023-01-15',
        warrantyUntil: '2025-01-15',
        maintenanceDate: '2023-11-01',
        specifications: {
            brand: 'JBL',
            model: 'PRX815W',
            power: '1500W',
            weight: '25kg',
        },
        rentalCount: 45,
        totalRevenue: 112500,
    },
    {
        id: 2,
        name: 'LED Projector 4K',
        category: 'Audio Visual',
        categoryId: 1,
        description: '4K LED projector for presentations and events',
        price: 1800,
        priceType: 'per day',
        images: ['/api/placeholder/400/302', '/api/placeholder/400/303'],
        branchId: 1,
        status: 'rented',
        qrCode: 'QR002',
        condition: 'good',
        purchaseDate: '2023-02-20',
        warrantyUntil: '2025-02-20',
        maintenanceDate: '2023-10-15',
        specifications: {
            brand: 'Epson',
            model: 'EH-TW7100',
            resolution: '4K UHD',
            brightness: '3000 lumens',
        },
        rentalCount: 32,
        totalRevenue: 57600,
    },
    {
        id: 3,
        name: 'Round Dining Table (8-seater)',
        category: 'Furniture',
        categoryId: 2,
        description: 'Elegant round dining table for 8 people',
        price: 800,
        priceType: 'per day',
        images: ['/api/placeholder/400/304', '/api/placeholder/400/305'],
        branchId: 2,
        status: 'available',
        qrCode: 'QR003',
        condition: 'excellent',
        purchaseDate: '2023-01-30',
        warrantyUntil: '2028-01-30',
        maintenanceDate: '2023-11-10',
        specifications: {
            material: 'Solid Wood',
            diameter: '6 feet',
            height: '30 inches',
            color: 'Mahogany',
        },
        rentalCount: 28,
        totalRevenue: 22400,
    },
    {
        id: 4,
        name: 'LED Strip Lighting Kit',
        category: 'Lighting',
        categoryId: 3,
        description: 'RGB LED strip lighting with controller',
        price: 500,
        priceType: 'per day',
        images: ['/api/placeholder/400/306', '/api/placeholder/400/307'],
        branchId: 3,
        status: 'maintenance',
        qrCode: 'QR004',
        condition: 'fair',
        purchaseDate: '2023-03-15',
        warrantyUntil: '2024-03-15',
        maintenanceDate: '2023-11-20',
        specifications: {
            length: '50 meters',
            power: '300W',
            colors: 'RGB + Warm White',
            control: 'DMX Compatible',
        },
        rentalCount: 55,
        totalRevenue: 27500,
    },
    {
        id: 5,
        name: 'DSLR Camera Kit',
        category: 'Photography',
        categoryId: 4,
        description: 'Professional DSLR camera with lens kit',
        price: 2000,
        priceType: 'per day',
        images: ['/api/placeholder/400/308', '/api/placeholder/400/309'],
        branchId: 1,
        status: 'available',
        qrCode: 'QR005',
        condition: 'excellent',
        purchaseDate: '2023-04-10',
        warrantyUntil: '2025-04-10',
        maintenanceDate: '2023-10-05',
        specifications: {
            brand: 'Canon',
            model: 'EOS R6',
            megapixels: '24.2 MP',
            lenses: '24-70mm, 70-200mm',
        },
        rentalCount: 38,
        totalRevenue: 76000,
    },
]

// Bookings
export const bookings = [
    {
        id: 1,
        clientId: 1,
        clientName: 'Arjun Mehta',
        staffId: 1,
        staffName: 'Priya Sharma',
        branchId: 1,
        items: [
            { itemId: 1, name: 'Professional Sound System', quantity: 1, price: 2500 },
            { itemId: 2, name: 'LED Projector 4K', quantity: 1, price: 1800 },
        ],
        startDate: '2023-12-15',
        endDate: '2023-12-17',
        totalAmount: 12900, // 3 days * (2500 + 1800)
        paidAmount: 12900,
        status: 'returned',
        paymentStatus: 'paid',
        paymentMethod: 'UPI',
        createdAt: '2023-12-10T10:00:00Z',
        notes: 'Corporate event at hotel',
        pickupTime: '2023-12-15T09:00:00Z',
        returnTime: '2023-12-17T18:00:00Z',
    },
    {
        id: 2,
        clientId: 2,
        clientName: 'Sneha Patel',
        staffId: 2,
        staffName: 'Amit Singh',
        branchId: 2,
        items: [
            { itemId: 3, name: 'Round Dining Table (8-seater)', quantity: 5, price: 800 },
        ],
        startDate: '2023-12-20',
        endDate: '2023-12-22',
        totalAmount: 12000, // 3 days * (800 * 5)
        paidAmount: 6000,
        status: 'picked_up',
        paymentStatus: 'partial',
        paymentMethod: 'Cash',
        createdAt: '2023-12-18T14:30:00Z',
        notes: 'Wedding reception setup',
        pickupTime: '2023-12-20T08:00:00Z',
        returnTime: null,
    },
    {
        id: 3,
        clientId: 3,
        clientName: 'Vikram Joshi',
        staffId: 1,
        staffName: 'Priya Sharma',
        branchId: 1,
        items: [
            { itemId: 5, name: 'DSLR Camera Kit', quantity: 2, price: 2000 },
        ],
        startDate: '2023-12-25',
        endDate: '2023-12-27',
        totalAmount: 12000, // 3 days * (2000 * 2)
        paidAmount: 0,
        status: 'booked',
        paymentStatus: 'pending',
        paymentMethod: null,
        createdAt: '2023-12-22T16:45:00Z',
        notes: 'Photography for corporate event',
        pickupTime: null,
        returnTime: null,
    },
]

// Payments
export const payments = [
    {
        id: 1,
        bookingId: 1,
        amount: 12900,
        method: 'UPI',
        status: 'completed',
        date: '2023-12-10T10:30:00Z',
        reference: 'UPI123456789',
        notes: 'Full payment received',
    },
    {
        id: 2,
        bookingId: 2,
        amount: 6000,
        method: 'Cash',
        status: 'completed',
        date: '2023-12-18T15:00:00Z',
        reference: 'CASH001',
        notes: 'Partial payment - advance',
    },
]

// Expenses
export const expenses = [
    {
        id: 1,
        title: 'Equipment Maintenance',
        amount: 5000,
        category: 'Maintenance',
        branchId: 1,
        date: '2023-12-01',
        vendor: 'TechFix Solutions',
        receipt: '/receipts/receipt_001.pdf',
        description: 'Sound system repair and calibration',
        status: 'approved',
    },
    {
        id: 2,
        title: 'Office Rent',
        amount: 25000,
        category: 'Rent',
        branchId: 1,
        date: '2023-12-01',
        vendor: 'Property Owner',
        receipt: '/receipts/receipt_002.pdf',
        description: 'Monthly office rent for December',
        status: 'approved',
    },
    {
        id: 3,
        title: 'Staff Salary',
        amount: 45000,
        category: 'Salary',
        branchId: 1,
        date: '2023-12-01',
        vendor: 'Staff',
        receipt: null,
        description: 'Monthly salary for November',
        status: 'approved',
    },
]

// Notifications
export const notifications = [
    {
        id: 1,
        type: 'booking_confirmation',
        title: 'Booking Confirmed',
        message: 'Your booking #001 has been confirmed for Dec 15-17, 2023',
        recipient: '+91 98765 55001',
        status: 'sent',
        sentAt: '2023-12-10T10:30:00Z',
        templateId: 'booking_confirmation',
    },
    {
        id: 2,
        type: 'pickup_reminder',
        title: 'Pickup Reminder',
        message: 'Reminder: Your rental items are ready for pickup tomorrow at 9 AM',
        recipient: '+91 98765 55003',
        status: 'sent',
        sentAt: '2023-12-19T18:00:00Z',
        templateId: 'pickup_reminder',
    },
    {
        id: 3,
        type: 'return_reminder',
        title: 'Return Reminder',
        message: 'Please return your rental items by 6 PM today',
        recipient: '+91 98765 55003',
        status: 'pending',
        sentAt: null,
        templateId: 'return_reminder',
    },
]

// Dashboard Stats
export const dashboardStats = {
    totalRevenue: 405000,
    totalBookings: 156,
    activeRentals: 23,
    totalClients: 89,
    availableItems: 45,
    overdueReturns: 3,
    monthlyGrowth: 12.5,
    revenueGrowth: 8.3,
}

// Chart Data
export const chartData = {
    revenueChart: [
        { month: 'Jan', revenue: 45000, bookings: 15 },
        { month: 'Feb', revenue: 52000, bookings: 18 },
        { month: 'Mar', revenue: 48000, bookings: 16 },
        { month: 'Apr', revenue: 61000, bookings: 22 },
        { month: 'May', revenue: 55000, bookings: 20 },
        { month: 'Jun', revenue: 67000, bookings: 25 },
        { month: 'Jul', revenue: 72000, bookings: 28 },
        { month: 'Aug', revenue: 69000, bookings: 26 },
        { month: 'Sep', revenue: 75000, bookings: 30 },
        { month: 'Oct', revenue: 81000, bookings: 32 },
        { month: 'Nov', revenue: 78000, bookings: 29 },
        { month: 'Dec', revenue: 85000, bookings: 35 },
    ],
    categoryBreakdown: [
        { name: 'Audio Visual', value: 35, color: '#3b82f6' },
        { name: 'Furniture', value: 25, color: '#10b981' },
        { name: 'Lighting', value: 20, color: '#f59e0b' },
        { name: 'Photography', value: 15, color: '#8b5cf6' },
        { name: 'Others', value: 5, color: '#6b7280' },
    ],
}

// Settings data
export const settings = {
    general: {
        companyName: 'Golden Cup Rental Services',
        logo: '/logo.png',
        currency: 'INR',
        timezone: 'Asia/Kolkata',
        dateFormat: 'DD/MM/YYYY',
        language: 'English',
    },
    notifications: {
        whatsappEnabled: true,
        emailEnabled: true,
        smsEnabled: false,
        autoReminders: true,
        reminderHours: 24,
    },
    business: {
        gstNumber: '29ABCDE1234F1Z5',
        panNumber: 'ABCDE1234F',
        address: '123 Business Park, Mumbai - 400001',
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        workingHours: '9:00 AM - 8:00 PM',
    },
}

// Export all data as a single object for easier importing
export const dummyData = {
    users,
    branches,
    staff,
    clients,
    categories,
    items,
    bookings,
    payments,
    expenses,
    notifications,
    dashboardStats,
    chartData,
    settings,
}

// Business Settings
export const businessSettings = {
    companyName: 'Golden Cup Rental Services',
    address: 'Main Market, Leh, Ladakh 194101',
    phone: '+91 98765 43210',
    email: 'info@goldencup.com',
    website: 'www.goldencup.com',
    gst: 'GST123456789',
    currency: 'INR',
    timezone: 'Asia/Kolkata',
    businessHours: {
        monday: '09:00-18:00',
        tuesday: '09:00-18:00',
        wednesday: '09:00-18:00',
        thursday: '09:00-18:00',
        friday: '09:00-18:00',
        saturday: '09:00-16:00',
        sunday: 'Closed'
    }
}
