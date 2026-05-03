import axios from 'axios'

const chatApi = axios.create({
  baseURL: 'http://localhost:8000/api',
})

export function fetchMessageHistory(conversationId) {
  return chatApi.get(`/messages/${conversationId}`)
}

export function sendMessageHttp({ conversationId, text, imageFile }) {
  if (imageFile) {
    const form = new FormData()
    form.append('conversationId', conversationId)
    form.append('image', imageFile)
    if (text) form.append('text', text)
    return chatApi.post('/messages', form)
  }
  return chatApi.post('/messages', { conversationId, text })
}
