const express = require('express'); const cors = require('cors'); const path = require('path'); const app = express(); app.use(cors()); app.use(express.json()); app.use(express.static(path.join(__dirname, '../public'))); app.use('/api/courses', require('./routes/courses')); app.listen(3014, () => console.log('EduLearn on 3014'));

// Caching middleware
