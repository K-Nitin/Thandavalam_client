export const trains = [
    {
        id: 1,
        number: '12607',
        name: 'Lalbagh SF Express',
        from: 'Chennai Central',
        to: 'KSR Bengaluru',
        departure: '15:30',
        arrival: '21:35',
        duration: '6h 05m',
        classes: [
            { type: 'CC', price: 650, available: 42 },
            { type: '2S', price: 190, available: 15 }
        ]
    },
    {
        id: 2,
        number: '12675',
        name: 'Kovai SF Express',
        from: 'Chennai Central',
        to: 'Coimbatore Jn',
        departure: '06:10',
        arrival: '14:05',
        duration: '7h 55m',
        classes: [
            { type: 'CC', price: 780, available: 120 },
            { type: '2S', price: 215, available: 8 }
        ]
    },
    {
        id: 3,
        number: '12637',
        name: 'Pandian SF Express',
        from: 'Chennai Egmore',
        to: 'Madurai Jn',
        departure: '21:20',
        arrival: '05:45',
        duration: '8h 25m',
        classes: [
            { type: '1A', price: 2855, available: 4 },
            { type: '2A', price: 1695, available: 12 },
            { type: '3A', price: 1185, available: 45 },
            { type: 'SL', price: 445, available: 12 }
        ]
    },
    {
        id: 4,
        number: '22671',
        name: 'Tejas Express',
        from: 'Chennai Egmore',
        to: 'Madurai Jn',
        departure: '06:00',
        arrival: '12:15',
        duration: '6h 15m',
        classes: [
            { type: 'EC', price: 3105, available: 15 },
            { type: 'CC', price: 1540, available: 85 }
        ]
    },
    {
        id: 5,
        number: '12608',
        name: 'Lalbagh SF Express',
        from: 'KSR Bengaluru',
        to: 'Chennai Central',
        departure: '06:20',
        arrival: '12:35',
        duration: '6h 15m',
        classes: [
            { type: 'CC', price: 650, available: 56 },
            { type: '2S', price: 190, available: 0 }
        ]
    }
];
