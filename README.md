This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Stripe Answer

1. When the applicant clicks “Pay Fee” we insert a `payment_requests` row (status = pending, amount = 5000₹ ).
2. Immediately after the insert, an Edge Function (or API route) creates a Stripe Checkout Session with `mode = payment`, `success_url` and `cancel_url` pointing back to our site.
3. We store the Checkout Session ID and Checkout URL returned by Stripe in the same `payment_requests` row so the front-end can redirect the user.
4. User is redirected to Stripe Hosted Checkout; no card data ever touches our servers.
5. After the payment, Stripe calls our `/webhooks/stripe` endpoint with event `checkout.session.completed`.
6. The webhook handler verifies the signature, extracts the Session ID, and updates `payment_requests` → status = succeeded, stripe_payment_intent_id = pi_xxx.
7. We then update the linked `applications` row to `fee_paid = true` (and optionally enqueue any post-payment tasks).
8. Idempotency is handled by checking the Session ID against already-processed rows, ensuring duplicate events are harmless.
