export function generateEmail() {
  const timestamp = Date.now()
  return `test${timestamp}@mail.com`
}