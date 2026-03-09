import crypto from 'node:crypto'

if (typeof crypto.getRandomValues !== 'function') {
  crypto.getRandomValues = (typedArray) => crypto.randomFillSync(typedArray)
}
