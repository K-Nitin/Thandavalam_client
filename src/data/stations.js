export const stations = [
    { code: 'MAS', name: 'Chennai Central' },
    { code: 'SBC', name: 'KSR Bengaluru' },
    { code: 'CBE', name: 'Coimbatore Jn' },
    { code: 'MDU', name: 'Madurai Jn' },
    { code: 'TPJ', name: 'Tiruchchirappalli Jn' },
    { code: 'MS', name: 'Chennai Egmore' },
    { code: 'KPD', name: 'Katpadi Jn' },
    { code: 'SA', name: 'Salem Jn' },
    { code: 'ED', name: 'Erode Jn' },
    { code: 'TBM', name: 'Tambaram' }
];

export const places = stations.map(s => s.name);
