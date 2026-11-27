import { products, SHIPPING, productFacts } from './catalog.js'
import { formatINR } from './pricing.js'

const contact = 'For a personal answer, contact our team on WhatsApp at +91 93462 36425 or email ejpreddy@gmail.com.'

// Answers are limited to the published shop information; the guide has no order access.
export function answerShopQuestion(message) {
  const q = message.toLowerCase()
  if (/track|status|where.*(my|is).*order|order.*(arriv|when|where)/.test(q)) return `I can’t look up individual orders here. ${contact}`
  if (/cancel/.test(q)) return `To cancel an order before dispatch, please contact our team. ${contact}`
  if (/return|refund|damage|broken|leak|wrong item/.test(q)) return `If a jar arrives damaged or you receive the wrong item, contact our team with a photo of the item and packaging. Opened jars cannot be returned for a change of mind. ${contact}`
  if (/deliver|shipping|ship|postage/.test(q)) return `We deliver across India, usually within 3 to 5 working days after confirmation. Delivery costs ${formatINR(SHIPPING.flatFee)} below ${formatINR(SHIPPING.freeFrom)} and is free from ${formatINR(SHIPPING.freeFrom)}. We don’t currently ship outside India.`
  if (/wholesale|bulk|business/.test(q)) return `We supply shops, restaurants and gifting businesses. Please use the wholesale enquiry page or contact our team. ${contact}`
  if (/gift/.test(q)) return `The Honey Sampler has three 100 g jars: Wildflower, Eucalyptus and Forest. It is listed at ${formatINR(products.find((p) => p.slug === 'honey-sampler').price)}. ${contact}`
  if (/stor|crystalli|solid|harden/.test(q)) return productFacts.storage
  if (/pay|payment|cod|cash|upi|card/.test(q)) return 'Cash on delivery is available. Any other available payment methods will be shown at checkout.'
  if (/contact|phone|number|email|whatsapp|talk.*(person|human)|customer service/.test(q)) return contact
  if (/hours|open|closing|time.*open/.test(q)) return 'Our listed hours are Monday to Saturday, 9 am to 6 pm, and Sunday, 10 am to 2 pm.'
  if (/baby|babies|infant|medical|diabet|health|pregnan|allerg/.test(q)) return `For health, allergy or infant-feeding questions, please consult a qualified healthcare professional. ${contact}`
  const named = products.find((p) => q.includes(p.name.toLowerCase()) || q.includes(p.slug === 'honey-sampler' ? 'sampler' : p.slug.split('-')[0]))
  if (named) return `${named.name} is ${named.character.toLowerCase()}, from ${named.origin}. ${named.summary} The current listed price is ${formatINR(named.price)} for ${named.size}.`
  if (/price|cost|honey|variet|recommend|choose|product|flavour|flavor/.test(q)) return `Our range: ${products.map((p) => `${p.name} (${p.size}) ${formatINR(p.price)}`).join('; ')}. Wildflower is light and floral, Eucalyptus is herbal, and Forest is bold and earthy.`
  if (/where.*(based|located)|location|about.*(you|ohoney)|who.*(you|ohoney)/.test(q)) return `ohoney is based in Hyderabad, Telangana, and delivers across India. ${contact}`
  if (/order|buy|purchase/.test(q)) return 'Choose your honey in the shop, add it to your cart, and enter your delivery details at checkout. The team will contact you to confirm your order.'
  return `I can answer common questions about our honey, prices, delivery, storage and ordering. Please try one of those topics. ${contact}`
}
