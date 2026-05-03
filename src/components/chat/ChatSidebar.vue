<template>
  <aside class="chat-sidebar">
    <div class="sidebar-title">Chats</div>
    <div class="profile-pill">
      <div class="avatar">{{ conversation.avatarText }}</div>
      <div class="profile-copy">
        <p class="name">{{ conversation.name }}</p>
        <p class="meta">{{ isRemoteOnline ? 'online' : conversation.statusText }}</p>
      </div>
    </div>
    <div class="self-pill">Logged in as {{ currentUserEmail }}</div>
  </aside>
</template>

<script setup>
defineProps({
  currentUserEmail: {
    type: String,
    default: '',
  },
  conversation: {
    type: Object,
    required: true,
  },
  isRemoteOnline: {
    type: Boolean,
    default: false,
  },
})
</script>
