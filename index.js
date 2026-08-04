require('dotenv').config();
const express = require('express');
const app = express();
const http = require('http');
const { Server } = require("socket.io"); // Import Server from socket.io
const server = http.createServer(app);



var bodyParser = require('body-parser');
var cors = require('cors');
const port = process.env.PORT || 4000;
const corsOptions = {
    origin: '*', // Allows all origins; replace '*' with specific origins if needed
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
};

var router = express.Router();


app.use(bodyParser.urlencoded({ limit: '500mb', extended: true }));
app.use(bodyParser.json({ limit: '500mb' }));
app.use(cors(corsOptions));
const path = require('path');

app.use(
    '/uploads',
    express.static(path.join(__dirname, 'uploads'))
);
app.use('/api', router);

const routes = require('./config/routejs/mainRoute.js');
app.use('/api', routes);

server.listen(port, () => {
    console.log('listening on *:', port);
});
