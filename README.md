# Could bounty hunting work for fraud prevention?

A thought exercise exploring whether authorized outside hunters could help fraud teams find unknown weaknesses. It presents a controlled test-shop concept, its privacy and operational constraints, and a small synthetic illustration.

Available at [https://fraudbounty.netlify.app/](https://fraudbounty.netlify.app/)

## What's here

A static React + TypeScript site (Vite) in [`frontend/`](frontend/), deployed to Netlify ([`netlify.toml`](netlify.toml)). There is no backend: the checkout in chapter 3 is an illustration with fictional data and does not run a fraud decision system.

- [`BountyApp.tsx`](frontend/src/BountyApp.tsx): the four chapters and navigation
- [`TransactionPreview.tsx`](frontend/src/TransactionPreview.tsx): the illustrative test-shop checkout

## Run locally

```sh
cd frontend
npm install
npm run dev    # local dev server
npm test       # component tests
npm run build  # production build into frontend/dist
```
