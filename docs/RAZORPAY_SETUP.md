# Razorpay activation checklist

Online payments are currently disabled. The existing integration creates an order on the server, verifies the checkout signature and accepts signed webhooks. The Vercel configuration allows the Razorpay checkout to load.

Before activation, provide or configure:

1. An approved Razorpay merchant account and its **test** key ID and key secret. Enter secrets directly in the Vercel project environment settings; never commit them or paste secrets into chat.
2. A webhook in Razorpay pointing to `https://www.ohoney.in/api/webhooks/razorpay`, subscribed to `payment.captured`, `order.paid`, and `payment.failed`, with a unique webhook secret.
3. In Vercel, set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` and `PAYMENTS_RAZORPAY_ENABLED=true`. Use the matching test credentials and webhook for a test deployment first. Redeploy after changing environment variables.
4. Confirm that `MONGODB_URI`, `SMTP_HOST`, `MAIL_FROM`, and `ORDER_NOTIFY_EMAIL` are configured for production; the API requires durable order storage and order notifications. See `backend/.env.example` for the complete list.
5. Place test orders for successful payment, failure and cancellation. Check the Razorpay dashboard, webhook deliveries, order record and notification email. Then configure live credentials and a live webhook, redeploy, and perform a small real payment and refund check.

The catalog prices and shipping rules in `shared/catalog.js` are placeholders and should be approved before accepting real orders. Product imagery is illustrative stock photography, not photographs of the listed varieties or their packaging.
