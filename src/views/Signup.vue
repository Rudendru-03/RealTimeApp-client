<template>
<div class='card'>
<h2>Signup</h2>
<input v-model='username' placeholder='Username'>
<input v-model='email' placeholder='Email'>
<input v-model='password' type='password' placeholder='Password'>
<button @click='signup'>Create Account</button>
</div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { registerUser } from '../services/api'

const username = ref('')
const email = ref('')
const password = ref('')
const router = useRouter()

const signup = async () => {
  const res = await registerUser({
    username: username.value,
    email: email.value,
    password: password.value,
  })
  if (res.data?.token) localStorage.setItem('token', res.data.token)
  localStorage.setItem('userEmail', email.value)
  router.push('/home')
}
</script>