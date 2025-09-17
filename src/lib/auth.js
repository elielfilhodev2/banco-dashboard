const TOKEN_KEY = 'fake_token'


export function login({ email, password }) {
// Mock: validação simples, qualquer email com @ e senha >= 3 chars
const ok = /.+@.+/.test(email) && String(password).length >= 3
if (ok) {
const token = `${email}-token-${Date.now()}`
localStorage.setItem(TOKEN_KEY, token)
return { success: true, token }
}
return { success: false }
}


export function logout() {
localStorage.removeItem(TOKEN_KEY)
}


export function isAuthenticated() {
return Boolean(localStorage.getItem(TOKEN_KEY))
}