<template>
  <section class="chat-shell">
    <ChatSidebar
      :current-user-email="currentUserEmail"
      :conversation="conversation"
      :is-remote-online="isRemoteOnline"
    />

    <main class="chat-main">
      <ChatHeader
        :conversation="conversation"
        :is-remote-online="isRemoteOnline"
        :is-connected="isConnected"
      />

      <MessageList :messages="messages" :current-user-email="currentUserEmail" />

      <div class="typing-row" v-if="isRemoteTyping">{{ conversation.name }} is typing...</div>

      <MessageComposer
        :is-sending="isSending"
        @send-text="sendText"
        @send-image="sendImage"
        @typing-state="setTypingState"
      />
    </main>
  </section>
</template>

<script setup>
import ChatHeader from '../components/chat/ChatHeader.vue'
import ChatSidebar from '../components/chat/ChatSidebar.vue'
import MessageComposer from '../components/chat/MessageComposer.vue'
import MessageList from '../components/chat/MessageList.vue'
import { useChat } from '../composables/useChat'

const {
  currentUserEmail,
  conversation,
  isConnected,
  isRemoteOnline,
  isRemoteTyping,
  isSending,
  messages,
  sendText,
  sendImage,
  setTypingState,
} = useChat()
</script>
