<template>
  <header class="chat-header">
    <div class="header-user">
      <div class="avatar">{{ conversation.avatarText }}</div>
      <div>
        <p class="name">{{ conversation.name }}</p>
        <p class="meta">{{ isRemoteOnline ? 'online' : conversation.statusText }}</p>
      </div>
    </div>
    <div class="connection-state" :class="{ connected: isConnected }">
      {{ isConnected ? 'Connected' : 'Disconnected' }}
    </div>
  </header>
</template>

<script setup>
defineProps({
  conversation: {
    type: Object,
    required: true,
  },
  isRemoteOnline: {
    type: Boolean,
    default: false,
  },
  isConnected: {
    type: Boolean,
    default: false,
  },
})
</script>
