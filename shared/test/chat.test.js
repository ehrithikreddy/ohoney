import test from 'node:test'
import assert from 'node:assert/strict'
import { answerShopQuestion } from '../chat.js'

test('answers product prices and delivery from the catalog', () => {
  assert.match(answerShopQuestion('How much is Wildflower honey?'), /₹399/)
  assert.match(answerShopQuestion('What does delivery cost?'), /₹60.*₹499/)
  assert.match(answerShopQuestion('Help me choose a honey'), /Wildflower.*Eucalyptus.*Forest/)
})

test('does not invent order status or answer medical questions', () => {
  assert.match(answerShopQuestion('How can I track my order?'), /can’t look up individual orders/)
  assert.match(answerShopQuestion('Can a baby eat honey?'), /healthcare professional/)
})

test('unknown questions direct customers to the team', () => {
  assert.match(answerShopQuestion('Do you have a loyalty programme?'), /contact our team/i)
})
