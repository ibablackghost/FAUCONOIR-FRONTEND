# FAUCONOIR Frontend

Boutique headless Next.js pour **FAUCONOIR** — WooCommerce Store API.

## Stack

Next.js App Router · TypeScript · Tailwind · Framer Motion · Lucide

## Setup

```bash
cp .env.example .env.local
# WOOCOMMERCE_URL=https://ton-site-woo.com
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

## Parcours

Accueil · Boutique · Fiche produit · Panier · Checkout · Compte

## Paiement UnitechPay

Le checkout headless utilise le gateway Woo **`unitechpay_gateway`**.

1. Installe / active le plugin **UnitechPay** sur WordPress  
2. WooCommerce → Réglages → Paiements → UnitechPay : colle ta clé API  
3. Configure le **webhook** affiché sur [pay.unitech.sn](https://pay.unitech.sn)  
4. Devise boutique = **XOF**

Le front envoie la méthode adaptée au pays + numéro (et OTP Orange Money CI), puis redirige vers l’URL de paiement renvoyée par Woo.

- **SN** : `wave`, `orange_qr`, `orange_maxit`
- **CI** : `wave_money`, `orange_money` (OTP `#144*82#`), `mtn_money`, `moov`
