const test = require('node:test')
const assert = require('node:assert/strict')
const { validateLogin, validateRegistration } = require('./validation')

test('registration rejects passwords over bcrypt’s 72-byte limit', () => {
  const result = validateRegistration({
    firstname: 'Ada',
    lastname: 'Lovelace',
    username: 'ada.l',
    password: 'é'.repeat(37),
    address: 'London',
  })

  assert.match(result.error, /72 bytes/)
})

test('registration trims profile fields and retains the password exactly', () => {
  const result = validateRegistration({
    firstname: ' Ada ',
    lastname: ' Lovelace ',
    username: ' ada.l ',
    password: ' passphrase ',
    address: ' London ',
  })

  assert.deepEqual(result.value, {
    firstname: 'Ada',
    lastname: 'Lovelace',
    username: 'ada.l',
    password: ' passphrase ',
    address: 'London',
  })
})

test('login accepts remember only when explicitly true', () => {
  assert.equal(validateLogin({ username: 'ada', password: 'passphrase', remember: 'true' }).value.remember, false)
  assert.equal(validateLogin({ username: 'ada', password: 'passphrase', remember: true }).value.remember, true)
})
