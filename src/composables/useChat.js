import { onMounted, onUnmounted, ref } from 'vue'
import { connectSocket, getSocket } from '../services/socket'
import { fetchMessageHistory, sendMessageHttp } from '../services/chatApi'

const conversation = {
  id: 'default-1to1',
  name: 'Chat Partner',
  avatarText: 'CP',
  statusText: 'Last seen recently',
}

export function useChat() {
  const currentUserEmail = ref(localStorage.getItem('userEmail') || 'You')
  const messages = ref([])
  const isConnected = ref(false)
  const isRemoteOnline = ref(false)
  const isRemoteTyping = ref(false)
  const isSending = ref(false)
  const socketRef = ref(null)

  let typingTimer = null

  function normalizeMessage(raw) {
    return {
      id: raw.id || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      senderEmail: raw.senderEmail || raw.sender || raw.from || currentUserEmail.value,
      text: raw.text || '',
      imageUrl: raw.imageUrl || raw.image || '',
      createdAt: raw.createdAt || new Date().toISOString(),
    }
  }

  async function loadHistory() {
    try {
      const res = await fetchMessageHistory(conversation.id)
      const list = Array.isArray(res?.data?.messages) ? res.data.messages : []
      messages.value = list.map(normalizeMessage)
    } catch {
      messages.value = []
    }
  }

  async function sendText(text) {
    const value = text.trim()
    if (!value) return
    const optimistic = normalizeMessage({
      senderEmail: currentUserEmail.value,
      text: value,
    })
    messages.value.push(optimistic)

    try {
      isSending.value = true
      socketRef.value?.emit('message:send', {
        conversationId: conversation.id,
        text: value,
      })
      await sendMessageHttp({ conversationId: conversation.id, text: value })
    } catch {
      // Keep optimistic message for better UX.
    } finally {
      isSending.value = false
      setTypingState(false)
    }
  }

  async function sendImage(file) {
    if (!file) return
    const preview = URL.createObjectURL(file)
    const optimistic = normalizeMessage({
      senderEmail: currentUserEmail.value,
      imageUrl: preview,
      text: '',
    })
    messages.value.push(optimistic)

    try {
      isSending.value = true
      socketRef.value?.emit('message:send', {
        conversationId: conversation.id,
        imageName: file.name,
      })
      await sendMessageHttp({
        conversationId: conversation.id,
        imageFile: file,
      })
    } catch {
      // Keep optimistic image for better UX.
    } finally {
      isSending.value = false
    }
  }

  function setTypingState(isTyping) {
    socketRef.value?.emit(isTyping ? 'typing:start' : 'typing:stop', {
      conversationId: conversation.id,
    })
    if (isTyping) {
      clearTimeout(typingTimer)
      typingTimer = setTimeout(() => {
        socketRef.value?.emit('typing:stop', { conversationId: conversation.id })
      }, 1200)
    }
  }

  function onConnect() {
    isConnected.value = true
  }

  function onDisconnect() {
    isConnected.value = false
    isRemoteOnline.value = false
    isRemoteTyping.value = false
  }

  function onUserOnline() {
    isRemoteOnline.value = true
  }

  function onUserOffline() {
    isRemoteOnline.value = false
  }

  function onTypingStart() {
    isRemoteTyping.value = true
  }

  function onTypingStop() {
    isRemoteTyping.value = false
  }

  function onIncomingMessage(payload) {
    messages.value.push(normalizeMessage(payload))
  }

  function attachListeners(socket) {
    socket.on('connect', onConnect)
    socket.on('disconnect', onDisconnect)
    socket.on('userOnline', onUserOnline)
    socket.on('userOffline', onUserOffline)
    socket.on('typing:start', onTypingStart)
    socket.on('typing:stop', onTypingStop)
    socket.on('message:new', onIncomingMessage)
  }

  function detachListeners(socket) {
    socket.off('connect', onConnect)
    socket.off('disconnect', onDisconnect)
    socket.off('userOnline', onUserOnline)
    socket.off('userOffline', onUserOffline)
    socket.off('typing:start', onTypingStart)
    socket.off('typing:stop', onTypingStop)
    socket.off('message:new', onIncomingMessage)
  }

  onMounted(async () => {
    await loadHistory()
    const socket = getSocket() || connectSocket()
    socketRef.value = socket
    if (!socket) return
    isConnected.value = socket.connected
    attachListeners(socket)
  })

  onUnmounted(() => {
    clearTimeout(typingTimer)
    if (socketRef.value) detachListeners(socketRef.value)
    messages.value
      .filter((m) => m.imageUrl?.startsWith('blob:'))
      .forEach((m) => URL.revokeObjectURL(m.imageUrl))
  })

  return {
    conversation,
    currentUserEmail,
    isConnected,
    isRemoteOnline,
    isRemoteTyping,
    isSending,
    messages,
    sendText,
    sendImage,
    setTypingState,
  }
}
