const USER_KEY = 'react-router-auth-user'

function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY)
  return raw ? JSON.parse(raw) : null
}

export const auth = {
  login(email, password) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const isValid = email.trim() !== '' && password.trim() !== ''
        const user = isValid
          ? { id: 1, name: 'Demo User', email: email.trim() }
          : null
        if (user) {
          localStorage.setItem(USER_KEY, JSON.stringify(user))
          resolve({ success: true, user })
        } else {
          resolve({ success: false, message: 'Invalid email or password' })
        }
      }, 700)
    })
  },
  logout() {
    localStorage.removeItem(USER_KEY)
  },
  getCurrentUser() {
    return getStoredUser()
  },
  isAuthenticated() {
    return Boolean(getStoredUser())
  },
}
