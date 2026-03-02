#include "crow.h"
#include <mutex>
#include <set>
#include <string>

using namespace std;

/**
 * LION-X MESSAGE BACKEND (C++)
 * Using Crow Framework for High-Speed Messaging
 */

struct ChatUser {
    crow::websocket::connection* conn;
    string username;
};

// Global state for connected clients
static mutex mtx;
static set<crow::websocket::connection*> users;

int main() {
    crow::SimpleApp app;

    // 1. SERVE STATIC FILES
    // This tells the C++ server to look into your /client folder for index.html, style.css, etc.
    CROW_ROUTE(app, "/")
    ([](const crow::request& req, crow::response& res) {
        res.set_static_file_info("client/index.html");
        res.end();
    });

    // 2. WEBSOCKET ENDPOINT (/ws)
    // This is the "Engine" of your WhatsApp clone. It handles real-time data.
    CROW_WEBSOCKET_ROUTE(app, "/ws")
        .onopen([&](crow::websocket::connection& conn) {
            lock_guard<mutex> _(mtx);
            users.insert(&conn);
            CROW_LOG_INFO << "New User Connected: " << &conn;
        })
        .onclose([&](crow::websocket::connection& conn, const string& reason) {
            lock_guard<mutex> _(mtx);
            users.erase(&conn);
            CROW_LOG_INFO << "User Disconnected: " << reason;
        })
        .onmessage([&](crow::websocket::connection& /*conn*/, const string& data, bool is_binary) {
            lock_guard<mutex> _(mtx);
            // Broadcast the received message to EVERYONE else (Real-time sync)
            for (auto u : users) {
                u->send_text(data);
            }
        });

    // 3. SET PORT FOR RENDER
    // Render uses a dynamic port; this line ensures the app reads the environment variable
    char* port = getenv("PORT");
    uint16_t iPort = static_cast<uint16_t>(port ? stoi(port) : 18080);

    CROW_LOG_INFO << "Lion-X Backend starting on port " << iPort;
    app.port(iPort).multithreaded().run();
}