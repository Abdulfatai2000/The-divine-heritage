# API DOCUMENTATION (v1) — THE DIVINE HERITAGE

## 1. Overview & Conventions

All internal and webhook API endpoints reside under `/api/v1/`.

### Standards:
- **Base URL**: `/api/v1`
- **Format**: JSON (`Content-Type: application/json`)
- **Status Codes**:
  - `200 OK`: Successful retrieval / processing
  - `201 Created`: Successful creation
  - `400 Bad Request`: Validation failure (includes standard error object)
  - `401 Unauthorized`: Missing or invalid authentication token
  - `403 Forbidden`: Insufficient role or access permissions
  - `404 Not Found`: Entity not found
  - `429 Too Many Requests`: Rate limit exceeded
  - `500 Internal Server Error`: Server failure

---

## 2. Public API Endpoints

### 2.1 Checkout & Payments
- **`POST /api/v1/checkout/initialize`**
  - **Purpose**: Server-verified Paystack checkout initialization.
  - **Payload**:
    ```json
    {
      "email": "customer@example.com",
      "items": [
        { "variantId": "uuid-here", "quantity": 1 }
      ],
      "discountCode": "OPTIONAL_CODE",
      "shippingAddress": {
        "addressLine1": "123 Heritage Way",
        "city": "Lagos",
        "state": "Lagos",
        "country": "Nigeria"
      }
    }
    ```
  - **Response**:
    ```json
    {
      "success": true,
      "orderId": "order-uuid",
      "orderNumber": "TDH-202611-1001",
      "authorizationUrl": "https://checkout.paystack.com/access_code",
      "reference": "tdh_ref_1700000000"
    }
    ```

- **`POST /api/v1/payments/verify`**
  - **Purpose**: Verify a completed Paystack transaction reference before rendering post-purchase screen.
  - **Payload**: `{ "reference": "tdh_ref_1700000000" }`
  - **Response**: `{ "success": true, "status": "PAID", "orderNumber": "TDH-202611-1001" }`

### 2.2 Digital Deliveries
- **`GET /api/v1/downloads/[token]`**
  - **Purpose**: Secure token redemption for purchased digital goods.
  - **Logic**: Verifies download count (`download_count < max_downloads`) and expiration. If valid, redirects via 302 to temporary signed storage URL.

### 2.3 Marketing & Enquiries
- **`POST /api/v1/newsletter/subscribe`**
  - **Purpose**: Add subscriber to Brevo contact list.
  - **Payload**: `{ "email": "reader@example.com" }`
  - **Response**: `{ "success": true, "message": "Subscribed successfully" }`

- **`POST /api/v1/enquiries`**
  - **Purpose**: Submit contact, speaking, or ministerial inquiry.
  - **Payload**:
    ```json
    {
      "name": "Jane Doe",
      "email": "jane@example.com",
      "subject": "Speaking Invitation - Leadership Summit",
      "type": "SPEAKING_INVITATION",
      "message": "We would be honoured to invite Mr Emmanuel to speak..."
    }
    ```
  - **Response**: `{ "success": true, "message": "Enquiry received" }`

---

## 3. Webhook Endpoints

### 3.1 Paystack Webhook
- **`POST /api/v1/webhooks/paystack`**
  - **Security**: Verifies `x-paystack-signature` against `PAYSTACK_WEBHOOK_SECRET` with HMAC SHA512.
  - **Handled Events**:
    - `charge.success`: Reconciles order payment, updates order status to `PAID`, triggers digital asset download generation (if digital), and sends Brevo confirmation email.
    - `transfer.success` / `refund.processed`: Handles refunds and logs audit events.
  - **Idempotency**: Checked against the `payments` table by `reference`. Repeated events return `200 OK` immediately without duplicate actions.

---

## 4. Protected Admin Endpoints

- All admin routes require session verification via the auth middleware and server sessions.
- Endpoints cover CRUD for:
  - `/api/v1/admin/products`
  - `/api/v1/admin/orders`
  - `/api/v1/admin/discounts`
  - `/api/v1/admin/content`
  - `/api/v1/admin/subscribers`
