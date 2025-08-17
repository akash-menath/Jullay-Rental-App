import React from 'react'
import { Box } from '@mui/material'

const Logo = ({ size = 40, color = '#FFD700' }) => {
    return (
        <Box
            sx={{
                width: size,
                height: size,
                position: 'relative',
                display: 'inline-block',
                borderRadius: '50%', // Make it circular for perfect square appearance
                overflow: 'hidden', // Ensure content stays within bounds
            }}
        >
            <img
                src="/image.png"
                alt="Golden Cup Logo"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover', // This ensures the image fills the square perfectly
                    objectPosition: 'center', // Center the image content
                    filter: color !== '#FFD700' ? `brightness(0) saturate(100%) invert(1) sepia(1) saturate(5) hue-rotate(0deg) brightness(1) contrast(1)` : 'none'
                }}
            />
        </Box>
    )
}

export default Logo
