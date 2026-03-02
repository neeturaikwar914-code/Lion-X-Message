<<<<<<< HEAD
document.addEventListener('DOMContentLoaded', () => {
    // --- 1. UI Interaction Logic ---
    const navItems = document.querySelectorAll('.nav-item');
=======
// Establish connection to the Node.js server
// Socket.io automatically handles the connection URL
const socket = io();

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. UI SELECTORS ---
    const navItems = document.querySelectorAll('.nav-item');
    const chips = document.querySelectorAll('.chip:not(.plus-chip)');
    const searchInput = document.getElementById('searchInput');
    const chatList = document.getElementById('chatList');

    // --- 2. BOTTOM NAVIGATION LOGIC ---
>>>>>>> bedf5c3 (Initial commit)
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
<<<<<<< HEAD
        });
    });

    const chips = document.querySelectorAll('.chip:not(.plus-chip)');
=======
            
            // Logic to switch between Chats, Updates, etc.
            const tabName = item.querySelector('span').innerText;
            console.log("Switched to tab:", tabName);
        });
    });

    // --- 3. FILTER CHIPS LOGIC ---
>>>>>>> bedf5c3 (Initial commit)
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
        });
    });

<<<<<<< HEAD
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
=======
    // --- 4. REAL-TIME CHAT ENGINE (Socket.io) ---
    
    // Listen for connection success
    socket.on('connect', () => {
        console.log("Connected to Node.js Backend! ID:", socket.id);
    });

    // Handle incoming messages from other users
    socket.on('receive_message', (data) => {
        console.log("New message received:", data);
        updateChatUI(data);
    });

    // Function to send a message
    window.sendMessage = function(text) {
        if (!text) return;

        const messageData = {
            user: "Me", // This could be dynamic based on a login
            text: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        socket.emit('send_message', messageData);
    };

    // --- 5. SEARCH FILTERING ---
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const chats = document.querySelectorAll('.chat-item:not(.archived)');

        chats.forEach(chat => {
            const name = chat.querySelector('.contact-name').innerText.toLowerCase();
            if (name.includes(term)) {
                chat.style.display = 'flex';
            } else {
                chat.style.display = 'none';
            }
        });
    });
});

// Helper function to update the list when a message arrives
function updateChatUI(data) {
    // This updates the 'last message' preview in the chat list
    // In a full app, you'd match the 'data.user' to the specific chat item
    const firstChatName = document.querySelector('.contact-name');
    if (firstChatName) {
        const lastMsgPreview = firstChatName.closest('.chat-details').querySelector('.last-message');
        lastMsgPreview.innerHTML = `<b>${data.user}:</b> ${data.text}`;
    }
}
>>>>>>> bedf5c3 (Initial commit)
