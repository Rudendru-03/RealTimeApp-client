<template>
  <form class="composer" @submit.prevent="submitText">
    <label class="image-btn">
      +
      <input type="file" accept="image/*" @change="onImageSelect" />
    </label>
    <input
      v-model="draft"
      class="composer-input"
      type="text"
      placeholder="Type a message"
      @input="onTyping"
    />
    <button type="submit" class="send-btn" :disabled="isSending">Send</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  isSending: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['send-text', 'send-image', 'typing-state'])
const draft = ref('')

function submitText() {
  if (!draft.value.trim()) return
  emit('send-text', draft.value)
  draft.value = ''
}

function onTyping() {
  emit('typing-state', Boolean(draft.value.trim()))
}

function onImageSelect(event) {
  const file = event.target.files?.[0]
  if (!file) return
  emit('send-image', file)
  event.target.value = ''
}
</script>
