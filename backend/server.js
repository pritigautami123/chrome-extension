const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3004;

// Simple in-memory storage for beginner-friendliness
let userAnalytics = {
    weeklyCodingHours: 0,
    productiveSites: ['github.com', 'stackoverflow.com', 'localhost'],
    unproductiveSites: ['youtube.com', 'facebook.com', 'instagram.com', 'twitter.com']
};

app.post('/api/track', (req, res) => {
    const { domain, timeSpentSeconds } = req.body;
    
    // Simplistic categorizing
    if (userAnalytics.productiveSites.some(site => domain.includes(site))) {
        userAnalytics.weeklyCodingHours += (timeSpentSeconds / 3600);
    }
    
    res.json({ success: true });
});

app.get('/api/analytics', (req, res) => {
    const hours = userAnalytics.weeklyCodingHours.toFixed(1);
    res.json({
        report: `This week you spent ${hours} hours on coding.`
    });
});

server = app.listen(PORT, () => {
    console.log(`Task 4: Analytics Backend running on http://localhost:${PORT}`);
});
