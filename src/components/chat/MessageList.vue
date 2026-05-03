<template>
  <section class="message-list">
    <div
      v-for="message in messages"
      :key="message.id"
      class="message-row"
      :class="{ mine: message.senderEmail === currentUserEmail }"
    >
      <article class="message-bubble">
        <p v-if="message.text">{{ message.text }}</p>
        <img v-if="message.imageUrl" :src="message.imageUrl" alt="Shared" class="message-image" />
      </article>
    </div>
    <p v-if="!messages.length" class="empty-messages">No messages yet. Start the conversation.</p>
  </section>
</template>

<script setup>
defineProps({
  messages: {
    type: Array,
    default: () => [],
  },
  currentUserEmail: {
    type: String,
    default: '',
  },
})
</script>
