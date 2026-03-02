const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" }
});

// Serve all your frontend files from the 'client' folder
app.use(express.static(path.join(__dirname, 'client')));

// Real-time engine
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Listen for a message from one user
    socket.on('send_message', (data) => {
        console.log('Message received:', data);
        // Send it to everyone else
        io.emit('receive_message', data);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

// Render provides the PORT automatically
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Lion-X Server running on port ${PORT}`);
});