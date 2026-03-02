document.addEventListener('DOMContentLoaded', () => {
    // --- 1. UI Interaction Logic ---
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });

    const chips = document.querySelectorAll('.chip:not(.plus-chip)');
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
        });
    });

    // --- 2. C++ WebSocket Connection ---
    // Automatically use 'wss://' for secure Render deployment, or 'ws://' for local testing
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const socket = new WebSocket(`${protocol}//${window.location.host}/ws`);

    socket.onopen = () => {
        console.log("🟢 Connected to Lion-X C++ Backend!");
    };

    socket.onmessage = (event) => {
        // Parse the incoming message from the C++ server
        const incomingData = JSON.parse(event.data);
        console.log("📩 New Message Received:", incomingData);

        // Example: Update the UI with the new message
        // In a full app, you would check the user ID and update their specific chat row.
        alert(`New message from ${incomingData.user}: ${incomingData.text}`);
    };

    socket.onerror = (error) => {
        console.error("🔴 WebSocket Error:", error);
    };

    socket.onclose = () => {
        console.log("⭕ Disconnected from server.");
    };

    // --- 3. Sending Messages ---
    // You can call this function from the browser console or attach it to a send button later!
    window.sendMessageToCpp = function(messageText) {
        if (socket.readyState === WebSocket.OPEN) {
            const payload = {
                user: "Lion-X Admin",
                text: messageText,
                timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
            };
            socket.send(JSON.stringify(payload));
            console.log("📤 Sent:", payload);
        } else {
            console.warn("Wait for the WebSocket connection to open first.");
        }
    };
});