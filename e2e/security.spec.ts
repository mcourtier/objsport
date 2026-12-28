import { expect, test } from '@playwright/test'

test('admin APIs reject anonymous callers', async ({ request }) => {
  const catalog = await request.get('/api/admin/catalog')
  expect(catalog.status()).toBe(401)

  const session = await request.get('/api/admin/session')
  expect(session.status()).toBe(401)

  const createMember = await request.post('/api/admin/members', {
    data: { name: 'Intrus', role: 'Test', region: 'Test', stationId: 'x' },
  })
  expect(createMember.status()).toBe(401)

  const upload = await request.post('/api/admin/member-photo')
  expect(upload.status()).toBe(401)
})

test('public pages send security headers', async ({ request }) => {
  const response = await request.get('/')
  expect(response.status()).toBe(200)
  expect(response.headers()['x-content-type-options']).toBe('nosniff')
  expect(response.headers()['x-frame-options']).toBe('DENY')
  expect(response.headers()['referrer-policy']).toBe(
    'strict-origin-when-cross-origin',
  )
  expect(response.headers()['x-powered-by']).toBeUndefined()
})

test('contact API rejects invalid, oversized, and unexpected topics', async ({
  request,
}) => {
  const invalid = await request.post('/api/contact', {
    data: { name: 'A', email: 'bad', message: 'x' },
  })
  expect(invalid.status()).toBe(400)

  const oversized = await request.post('/api/contact', {
    data: {
      name: 'Testeur',
      email: 'test@example.com',
      message: 'm'.repeat(5001),
    },
  })
  expect(oversized.status()).toBe(400)

  const badTopic = await request.post('/api/contact', {
    data: {
      name: 'Testeur',
      email: 'test@example.com',
      message: 'Message assez long pour passer la validation.',
      topic: 'Phish\nBcc: attacker@example.com',
    },
  })
  expect(badTopic.status()).toBe(400)
})

test('mutating APIs reject a foreign Origin header', async ({ request }) => {
  const response = await request.post('/api/contact', {
    headers: { Origin: 'https://evil.example' },
    data: {
      name: 'Testeur',
      email: 'test@example.com',
      message: 'Message assez long pour passer la validation.',
    },
  })
  expect(response.status()).toBe(403)
})

test('team profile slug rejects unsafe values', async ({ request }) => {
  const response = await request.get('/api/team/../secret')
  expect([400, 404]).toContain(response.status())
})
