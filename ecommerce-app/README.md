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

## API Endpoints (Assignments 1–4)

## Assignment Phase 5

- Verification checklist: [`docs/phase-5-verification-checklist.md`](docs/phase-5-verification-checklist.md)
- Verification report template: [`docs/phase-5-verification-report-template.md`](docs/phase-5-verification-report-template.md)

## Assignment: Next.js Search & Pagination

- Route: [`/search-pagination`](http://localhost:3000/search-pagination)
- Uses App Router `searchParams` as source of truth for state.
- URL shape: `?query=<keyword>&page=<number>`

Implemented features:

- Product grid with `title`, `category`, and `price`.
- Search bar that updates results through URL query params.
- Pagination with **Previous**, **Next**, and clickable page numbers.
- Reset logic: every new search sets `page=1` automatically.
- Tailwind CSS styling throughout the page and controls.

Base URL (local): `http://localhost:3000`

### Product Catalog APIs

#### `GET /api/products`

Returns all mock products from the in-memory store.

Query params:

- `limit` (optional): non-negative integer to limit returned results.

Success response:

- Status: `200`
- Headers: `Content-Type: application/json`, `Cache-Control: no-store`
- Body shape:

```json
{
	"success": true,
	"count": 4,
	"data": [
		{
			"id": 1,
			"title": "Wireless Mouse",
			"category": "Accessories",
			"price": 799,
			"inStock": true
		}
	]
}
```

Validation error (invalid `limit`):

- Status: `400`

#### `GET /api/products/[id]`

Returns a single product by id.

Responses:

- `200` when found
- `400` for invalid id (non-positive/non-integer)
- `404` when product does not exist

#### `PUT /api/products/[id]` (Bonus)

Partially updates a product.

Allowed fields in JSON body:

- `title` (non-empty string)
- `category` (non-empty string)
- `price` (non-negative number)
- `inStock` (boolean)

Responses:

- `200` on successful update
- `400` for invalid id/body/field values
- `404` when product not found

Example request body:

```json
{
	"title": "Wireless Mouse Pro",
	"price": 999,
	"inStock": true
}
```

### Cart APIs

#### `POST /api/cart`

Adds an item to cart (or increments quantity if item already exists).

Required JSON body:

```json
{
	"productId": 2,
	"quantity": 3
}
```

Responses:

- `201` on success
- `400` for invalid JSON, missing fields, or invalid values

#### `GET /api/cart`

Returns current in-memory cart state.

Responses:

- `200` with `items` and `totalItems`

#### `DELETE /api/cart/[id]`

Deletes cart item matching `productId`.

Responses:

- `200` when deleted
- `400` for invalid id
- `404` when cart item not found

### Quick Testing (PowerShell)

```powershell
Invoke-WebRequest -UseBasicParsing -Uri "http://localhost:3000/api/products"
Invoke-WebRequest -UseBasicParsing -Uri "http://localhost:3000/api/products?limit=1"
Invoke-WebRequest -UseBasicParsing -Uri "http://localhost:3000/api/products/1"
Invoke-WebRequest -UseBasicParsing -Uri "http://localhost:3000/api/products/1" -Method Put -ContentType "application/json" -Body '{"title":"Wireless Mouse Pro","price":999}'
Invoke-WebRequest -UseBasicParsing -Uri "http://localhost:3000/api/cart" -Method Post -ContentType "application/json" -Body '{"productId":2,"quantity":1}'
Invoke-WebRequest -UseBasicParsing -Uri "http://localhost:3000/api/cart"
Invoke-WebRequest -UseBasicParsing -Uri "http://localhost:3000/api/cart/2" -Method Delete
```
