<template>
<div class='card'>
<h2>Login</h2>
<input v-model='email' placeholder='Email'>
<input v-model='password' type='password' placeholder='Password'>
<button @click='login'>Login</button>
</div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { loginUser } from '../services/api'
const email = ref('')
const password = ref('')
const router = useRouter()
const login = async () => {
  const res = await loginUser({ email: email.value, password: password.value })
  if (res.data?.token) localStorage.setItem('token', res.data.token)
  localStorage.setItem('userEmail', email.value)
  router.push('/home')
}
</script>