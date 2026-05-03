<template>
  <div>
    <header class="header">
      <div class="logo">MyApp</div>
      <nav v-if="userEmail" class="nav-auth">
        <span class="user-email">{{ userEmail }}</span>
        <button type="button" class="btn-logout" @click="logout">Logout</button>
      </nav>
      <nav v-else>
        <router-link to="/signup">Signup</router-link>
        <router-link to="/login">Login</router-link>
      </nav>
    </header>
    <router-view />
  </div>
</template>

<script setup>
import { ref, provide, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { logoutUser } from './services/api'
import { connectSocket, disconnectSocket } from './services/socket'

const userEmail = ref('')
provide('userEmail', userEmail)

const router = useRouter()

function syncSession() {
  userEmail.value = localStorage.getItem('userEmail') || ''
  if (localStorage.getItem('token')) {
    connectSocket()
  } else {
    disconnectSocket()
  }
}

onMounted(syncSession)
router.afterEach(() => syncSession())

onBeforeUnmount(() => {
  disconnectSocket()
})

async function logout() {
  try {
    await logoutUser()
  } catch {
    /* still clear local session */
  }
  localStorage.removeItem('token')
  localStorage.removeItem('userEmail')
  userEmail.value = ''
  disconnectSocket()
  router.push('/login')
}
</script>
