# FreeMarket

[Español](README.md) · **English**

A marketplace built with React, TypeScript and Django REST Framework. Buyers can search or filter listings. Sellers can publish and edit their own products.

[Try the sample catalog](https://freemarket.riverflow.dpdns.org/demo) · [Open the storefront](https://freemarket.riverflow.dpdns.org/)

## Explore without signing in

Open the demo, select **Audio**, sort by price and save the speaker. Select **Saved** to see your selection. The six illustrated products are fictional. Your selection resets on reload.

The [sample catalog](frontend/src/pages/DemoCatalog.tsx) runs entirely in the browser. It also appears when the live storefront has no listings. It never creates accounts, orders or inventory.

## Follow a real search

The [product page](frontend/src/pages/ProductsPage.tsx) sends a search term to the [Django view set](backend/apps/products/views.py). The API filters by name and supports category and price constraints. Public read access and permissions for edits are handled separately.

## Development

From the repository root, install the frontend dependencies and run the app.

```sh
cd frontend
npm install
npm run dev
```

Visit `/demo` to explore the sample catalog. For the live API, install the [Python dependencies](backend/requirements.txt) in a Python 3.12 virtual environment, configure the Django settings and run migrations from the repository root.

```sh
python backend/manage.py migrate
python backend/manage.py runserver
```

Run `npm run lint`, `npm run build` and `npm run test:run` in `frontend/`. The [catalog test](frontend/src/pages/DemoCatalog.test.tsx) covers search, filtering, sorting, saved items and reset behavior.
