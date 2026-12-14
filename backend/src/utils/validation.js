function cleanText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function validateRegistration(body = {}) {
  const firstname = cleanText(body.firstname)
  const lastname = cleanText(body.lastname)
  const username = cleanText(body.username)
  const address = cleanText(body.address)
  const password = typeof body.password === 'string' ? body.password : ''

  if (!firstname || firstname.length > 100) {
    return { error: 'First name is required and must be 100 characters or fewer.' }
  }
  if (!lastname || lastname.length > 100) {
    return { error: 'Last name is required and must be 100 characters or fewer.' }
  }
  if (!/^[a-zA-Z0-9._-]{3,50}$/.test(username)) {
    return { error: 'Username must be 3–50 characters using letters, numbers, dots, underscores, or hyphens.' }
  }
  if (Buffer.byteLength(password, 'utf8') < 8 || Buffer.byteLength(password, 'utf8') > 72) {
    return { error: 'Password must be at least 8 characters and no more than 72 bytes.' }
  }
  if (!address || address.length > 255) {
    return { error: 'Address is required and must be 255 characters or fewer.' }
  }

  return {
    value: { firstname, lastname, username, password, address },
  }
}

function validateLogin(body = {}) {
  const username = cleanText(body.username)
  const password = typeof body.password === 'string' ? body.password : ''

  if (!username || username.length > 50 || !password || Buffer.byteLength(password, 'utf8') > 72) {
    return { error: 'Enter a valid username and password.' }
  }

  return {
    value: {
      username,
      password,
      remember: body.remember === true,
    },
  }
}

module.exports = { validateLogin, validateRegistration }
