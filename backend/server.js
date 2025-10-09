const express = require('express');
const cors = require('cors');
const config = require('./config');


const usersRouter = require('./routes/users');


const app = express();
// Configure CORS from env: CORS_ORIGIN="*" or comma-separated origins
const corsOptions = config.corsAllowedOrigins === '*'
  ? {}
  : { origin: config.corsAllowedOrigins };
app.use(cors(corsOptions));
app.use(express.json());


app.use('/api/users', usersRouter);


app.get('/api/health', (req, res) => res.json({ status: 'ok' }));


app.listen(config.port, () => console.log(`Server running on port ${config.port}`));
