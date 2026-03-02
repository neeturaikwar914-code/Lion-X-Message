# Use an official GCC image to compile the code
FROM gcc:latest

# Install CMake and Boost (Dependencies for Crow)
RUN apt-get update && apt-get install -y cmake libboost-all-dev

# Set the working directory
WORKDIR /app

# Copy all your files into the container
COPY . .

# Compile the C++ Backend
# -lpthread and -lboost_system are required for networking
RUN g++ main.cpp -o server -lpthread -lboost_system

# Expose the port (Render handles this, but 18080 is our default)
EXPOSE 18080

# Run the compiled server
CMD ["./server"]