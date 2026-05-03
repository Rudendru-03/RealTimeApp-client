import { io } from 'socket.io-client'

const SOCKET_URL = 'http://localhost:8000'

let socket = null

export function getSocket() {
  return socket
}

export function connectSocket() {
  const token = localStorage.getItem('token')
  if (!token) {
    disconnectSocket()
    return null
  }

  if (socket?.connected) return socket

  if (socket) {
    socket.removeAllListeners()
    socket.disconnect()
    socket = null
  }

  socket = io(SOCKET_URL, {
    auth: { token },
  })

  socket.on('connect', () => {
    console.log('Connected securely to the socket server')
  })

  socket.on('connect_error', (err) => {
    console.error('Connection failed:', err.message)
  })

  return socket
}

export function disconnectSocket() {
  if (socket) {
    socket.removeAllListeners()
    socket.disconnect()
    socket = null
  }
}
