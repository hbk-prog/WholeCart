# WholeCart Marketplace Playwright Test Plan

## Application Overview

Comprehensive Playwright plan for WholeCart marketplace covering buyer, seller, and operator journeys, CR-07 and CR-09 changes, integrations, role isolation, boundaries, and release quality risks.

## Test Scenarios

### 1. Suite A: Authentication and Role Isolation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Login and role landing pages

**File:** `tests/auth.spec.ts`

**Steps:**
  1. Start from /login with a logged-out context.
    - expect: Username, password, and Log in controls are displayed.
    - expect: The page title is Log in · WholeCart.
  2. For each valid account (buyer1, buyer2, buyer3, seller1, seller2, seller3, operator), enter credentials from environment variables and submit.
    - expect: Authentication succeeds.
    - expect: Each account reaches a role-appropriate landing page.
    - expect: No role sees controls belonging to a different role.
  3. Log out between accounts.
    - expect: Each role returns to the login page and cannot reuse the prior session after logout.

#### 1.2. Reject invalid credentials and unauthorised routes

**File:** `tests/auth.spec.ts`

**Steps:**
  1. Submit an unknown username and a deliberately incorrect password.
    - expect: Login is rejected with a clear error.
    - expect: No authenticated content or session cookie is created.
  2. As a buyer, directly open seller and operator URLs; repeat as seller and operator for ineligible routes.
    - expect: Unauthorised pages or actions are blocked.
    - expect: Buyer data is not disclosed across users.
  3. Clear storage and open protected routes directly.
    - expect: The application redirects to login or otherwise prevents anonymous access.

### 2. Suite B: Catalogue, Cart, and Stock

**Seed:** `tests/seed.spec.ts`

#### 2.1. Catalogue excludes out-of-stock products

**File:** `tests/catalogue.spec.ts`

**Steps:**
  1. Log in as buyer1 and browse or search the catalogue.
    - expect: Only in-stock products appear.
    - expect: Out-of-stock products do not appear in results or product listings.
  2. Search for a known out-of-stock SKU name and category.
    - expect: No matching result for the out-of-stock product is displayed.

#### 2.2. Cart quantity, unit, and piece stock boundaries

**File:** `tests/catalogue.spec.ts`

**Steps:**
  1. Open an in-stock piece-sold product and add it to the cart.
    - expect: The product, unit, and current unit price are visible.
    - expect: A one-row-per-product-and-unit representation is used.
  2. Set line quantity to 1, 99, and then 100.
    - expect: 1 and 99 are accepted within the 1–99 limit.
    - expect: 100 is rejected with validation and does not create an invalid line.
  3. Try to add quantity exceeding available piece stock.
    - expect: The cart cannot exceed stock.
    - expect: A clear stock or availability error is shown.

#### 2.3. Case and piece conversion

**File:** `tests/catalogue.spec.ts`

**Steps:**
  1. Add one case and a separate piece quantity of the same SKU if both units are supported.
    - expect: Case size is converted to pieces correctly.
    - expect: Stock is held and reserved in pieces.
    - expect: The cart line count and totals reflect the distinct unit rows accurately.
  2. Verify that available stock remains after concurrent test setup in two buyer contexts.
    - expect: Neither buyer can overbuy available pieces.
    - expect: One checkout succeeds and the competing submission receives stock or availability feedback.

#### 2.4. Reorder duplicates every prior order line

**File:** `tests/catalogue.spec.ts`

**Steps:**
  1. Create and complete an order containing at least two lines, then open it from order history.
    - expect: View opens order detail and Reorder is available.
  2. Use Reorder twice, separated by a return to order history.
    - expect: Every prior order line is added to the cart each time.
    - expect: Line quantity is accumulated or clearly multiplied according to application cart behavior without silently dropping a line.

### 3. Suite C: Checkout, Pricing, Slots, and Concurrency

**Seed:** `tests/seed.spec.ts`

#### 3.1. Seller minimum order boundary

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. For one seller, build a cart with a net value below ₹2,000, then attempt checkout.
    - expect: Checkout is blocked or prevented.
    - expect: A seller-level minimum message identifies the ₹2,000 requirement.
  2. Repeat at exactly ₹1,999.99 and ₹2,000.00.
    - expect: ₹1,999.99 remains below minimum.
    - expect: ₹2,000.00 meets the minimum and proceeds.
  3. Place the first cart in a multi-seller checkout where one seller is below minimum and another meets it.
    - expect: The entire checkout is rejected by the seller-level validation.
    - expect: No sub-order or payment side effect is created.

#### 3.2. Tax and delivery fee calculations

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Build a mixed 5% and 18% tax cart with multiple line quantities.
    - expect: Catalogue prices exclude tax.
    - expect: Checkout separates per-seller net, 5% tax, 18% tax, fee, and total.
  2. Choose a seller sub-order net below ₹3,000 and another at or above ₹3,000.
    - expect: The below-threshold sub-order adds ₹100 plus 18% delivery tax (₹118).
    - expect: The at-or-above-threshold sub-order has no delivery fee.
    - expect: Each tax total is calculated once per rate and rounded half-up to the paisa.
  3. Verify rounding around paisa boundaries in mixed rates.
    - expect: Each tax bucket uses the summed net and half-up rounding.
    - expect: Checkout and invoice totals reconcile exactly.

#### 3.3. Delivery slot availability and same-day cut-off

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Open checkout on each available date from today through today plus seven days.
    - expect: The date range is today through today plus seven days.
    - expect: Only four slots are offered: 08–11, 11–14, 14–17, and 17–20.
  2. Change the operator clock to a time before and at/after 10:00.
    - expect: Before 10:00, same-day 14–17 and 17–20 may be enabled when permitted.
    - expect: At or after cut-off, same-day 14–17 and 17–20 are disabled with a reason.
    - expect: Booking remains subject to slot capacity.
  3. Fill a slot to its effective operator capacity, then submit another checkout for that slot.
    - expect: The unavailable slot is disabled or rejected.
    - expect: A reason for unavailability is visible.

#### 3.4. Successful multi-seller checkout and duplicate submission

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Add qualifying products from at least two sellers and submit checkout once.
    - expect: One checkout produces one sub-order per seller.
    - expect: Order numbers follow WC-<checkout>-<seller-index>, newest-first in history.
    - expect: Per-seller summary and total are accurate.
  2. Submit the same checkout twice rapidly, including a double-click or repeated confirmation.
    - expect: Only one sub-order set and one order history entry is created.
    - expect: No duplicate stock reservation or duplicate charge is created.
  3. After success, open order history.
    - expect: The page redirects or provides a success result and shows the new order.

#### 3.5. Concurrent checkout stock reservation

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. In two separate buyer sessions, add the final available stock of one SKU and submit checkout concurrently.
    - expect: At most the available stock is sold.
    - expect: One buyer obtains the order and the second is rejected or receives a stock error.
    - expect: No negative stock or oversell occurs.

### 4. Suite D: Order History and Seller Lifecycle

**Seed:** `tests/seed.spec.ts`

#### 4.1. Order history sorting and detail

**File:** `tests/order-history.spec.ts`

**Steps:**
  1. Log in as buyer1 after creating several orders.
    - expect: Order history lists order number, seller, placed date/time, delivery slot, status, and total.
    - expect: Newest orders appear first.
    - expect: Cancelled orders remain listed.
  2. Open an order and use browser back navigation.
    - expect: Order detail shows the correct sub-order information.
    - expect: Navigation returns to the history without stale or duplicate rows.

#### 4.2. Buyer cancellation at five-minute boundary

**File:** `tests/order-lifecycle.spec.ts`

**Steps:**
  1. Place an order and cancel at 4 minutes 59 seconds.
    - expect: Cancellation succeeds if the order has not shipped.
    - expect: Status becomes Cancelled and stock is returned.
    - expect: Cancelled order remains in history.
  2. Repeat and cancel at exactly 5 minutes 0 seconds and at 5 minutes 1 second.
    - expect: Exactly 5 minutes 0 seconds is eligible if unshipped.
    - expect: At 5 minutes 1 second cancellation is rejected.
    - expect: Stock is not restored for an invalid cancellation.
  3. Attempt cancellation after the seller has shipped.
    - expect: Cancellation is blocked or not displayed.
    - expect: Stock remains reserved/deducted.

#### 4.3. Seller valid status transitions

**File:** `tests/order-lifecycle.spec.ts`

**Steps:**
  1. As the seller, accept a placed order, then ship and deliver it.
    - expect: The status progresses placed → accepted → shipped → delivered.
    - expect: Only valid actions are shown for each status.
    - expect: Buyer history updates immediately or after the normal defined refresh.
  2. For a separate order, ship, mark delivery failed, request redelivery, and ship again.
    - expect: Status follows shipped → delivery failed → redelivery requested → shipped.
    - expect: Buyer and seller views show the current status consistently.
  3. Attempt out-of-sequence transitions through UI and direct API requests.
    - expect: Invalid transitions are rejected.
    - expect: No status or stock corruption occurs.

#### 4.4. Seller cancellation and buyer visibility

**File:** `tests/order-lifecycle.spec.ts`

**Steps:**
  1. As seller1, cancel a placed or accepted sub-order.
    - expect: Buyer immediately sees the sub-order as Cancelled.
    - expect: Stock is returned.
    - expect: Other seller sub-orders are not implicitly cancelled.
  2. Attempt seller cancellation of shipped or delivered sub-orders.
    - expect: Cancellation is blocked or not offered.

#### 4.5. Slot change and failed-delivery redelivery

**File:** `tests/order-lifecycle.spec.ts`

**Steps:**
  1. Before shipment, change the buyer's delivery slot to a valid date and slot.
    - expect: A date within today to today + 7 is accepted.
    - expect: BR-05 and BR-06 constraints are enforced.
    - expect: The seller logistics data reflects the selected slot.
  2. After delivery failure, request redelivery and choose a new valid slot.
    - expect: Redelivery requested status is applied.
    - expect: Slot capacity and same-day rules are checked.
    - expect: The order can progress to shipped.

### 5. Suite E: Refunds, Exchanges, Invoices, and Statements

**Seed:** `tests/seed.spec.ts`

#### 5.1. Delivered-only refund and exchange eligibility

**File:** `tests/refunds.spec.ts`

**Steps:**
  1. Attempt refund or exchange requests before delivery, at placed/accepted/shipped statuses.
    - expect: Requests are unavailable or rejected.
    - expect: No refund or exchange is created.
  2. Use a delivered order to create full, partial, and quantity-boundary requests.
    - expect: Full refund covers all lines.
    - expect: Partial refund accepts selected lines and quantities only.
    - expect: Refunded quantity cannot exceed ordered quantity or exceed the cumulative refunded quantity for that line.
  3. Submit a zero, negative, decimal, or over-maximum quantity.
    - expect: Invalid quantities are rejected with clear validation.
    - expect: No duplicate request or inventory change is created.

#### 5.2. Refund tax and seller decision

**File:** `tests/refunds.spec.ts`

**Steps:**
  1. Request refund for mixed 5% and 18% lines after delivery.
    - expect: Refund amount includes tax paid on refunded quantities.
    - expect: The calculation reconciles with invoice and order data.
  2. As the seller, approve and reject separate requests.
    - expect: Approved refunds update statement and seller totals.
    - expect: Rejected requests do not create refunds or money reversals.
    - expect: An exchange returns goods and no money.

#### 5.3. Invoice delivered status and CR-09 fields

**File:** `tests/invoices.spec.ts`

**Steps:**
  1. Deliver an order and open the resulting invoice.
    - expect: No invoice is available before delivery.
    - expect: Invoice shows seller name/GSTIN, buyer name/GSTIN/address, invoice date, order number, every item, quantity, unit price, net, tax rate and amount.
  2. Verify delivery fee and totals.
    - expect: Delivery fee is a separate invoice line with the same BR-08 calculation.
    - expect: Tax is grouped by rate.
    - expect: Invoice total equals order total.
  3. Verify CR-09 fields.
    - expect: Supply type is B2B.
    - expect: Place of supply shows state name and state code derived from buyer GSTIN.
    - expect: No invoice is accepted as complete without these fields.

#### 5.4. Monthly statement inclusion and exclusion

**File:** `tests/statements.spec.ts`

**Steps:**
  1. Open statements for a buyer with delivered, cancelled, pending, and approved-refund orders in the selected month.
    - expect: Only delivered orders are included.
    - expect: Cancelled orders are excluded.
    - expect: Approved refunds reduce the delivered order amount.
    - expect: Unapproved or rejected refunds do not reduce the statement.
  2. Verify a buyer can only open own statements and cannot enumerate another buyer's statements.
    - expect: A buyer sees only own statement records.
    - expect: Unauthorized invoice or statement access is denied.

### 6. Suite F: Seller, Operator, CSV, Export, and Partner API

**Seed:** `tests/seed.spec.ts`

#### 6.1. Seller order visibility and available actions

**File:** `tests/seller.spec.ts`

**Steps:**
  1. Log in as each seller and open its order list.
    - expect: Each seller sees only own orders and buyer names permitted by the screen.
    - expect: Actions shown are only valid for the current status.
  2. Verify order number, buyer, requested delivery date, status, and total.
    - expect: All five fields are present and match order data.

#### 6.2. Operator settings and store clock take effect immediately

**File:** `tests/operator.spec.ts`

**Steps:**
  1. As operator, change slot capacity and same-day cut-off.
    - expect: Changes take effect without restart or relogin.
    - expect: Same-day and capacity behavior updates in checkout immediately.
  2. Set the store clock to a fixed test time, then restore real time.
    - expect: Checkout, cancellation, and cut-off rules use the fixed time.
    - expect: Restoring real time removes the fixed clock override.
  3. Approve sellers and export logistics data.
    - expect: Approved seller state changes immediately.
    - expect: Logistics export is available and access is operator-only.

#### 6.3. CSV import validates rows and updates by SKU

**File:** `tests/integrations.spec.ts`

**Steps:**
  1. Upload the sample CSV with documented column order and UTF-8 encoding.
    - expect: Valid rows import or update by SKU for the seller.
    - expect: Stock is interpreted in pieces.
    - expect: 5% and 18% tax rates are accepted.
  2. Upload a CSV containing duplicate SKU, missing required fields, invalid tax, invalid case size, invalid price, and invalid stock.
    - expect: Every invalid row is reported with line number and reason.
    - expect: No row is silently dropped.
    - expect: Valid rows are processed independently.
    - expect: A SKU not belonging to another seller is not incorrectly reused.

#### 6.4. Logistics export format and filtering

**File:** `tests/integrations.spec.ts`

**Steps:**
  1. Run the operator logistics export while accepted, shipped, and redelivery-requested orders exist.
    - expect: The UTF-8 CSV contains only accepted, shipped, and redelivery-requested orders.
    - expect: Columns are order_number, buyer_name, delivery_address, delivery_date, slot_start, slot_end, and pieces.
    - expect: Hourly export behavior is stable and data matches UI orders.

#### 6.5. Partner API authentication, pagination, isolation, and offers

**File:** `tests/api.spec.ts`

**Steps:**
  1. Call GET /partner/v1/orders without a key and with an invalid X-Api-Key.
    - expect: Unauthorized requests are rejected.
    - expect: No seller order data is disclosed.
  2. Page through a seller's order list with 20 orders per page.
    - expect: No duplicate or missing order occurs across all pages.
    - expect: Exactly the seller's own orders are returned.
  3. Call PUT /partner/v1/offers/{id} for own and another seller's offer.
    - expect: Own offer price and stock update successfully.
    - expect: Another seller's offer is denied.
    - expect: Subsequent catalogue or cart reads reflect the validated update.

### 7. Suite G: Non-Functional and Release Evidence

**Seed:** `tests/seed.spec.ts`

#### 7.1. Checkout latency and concurrent 30-buyer load

**File:** `tests/performance.spec.ts`

**Steps:**
  1. Run 30 buyers through valid checkout submissions simultaneously in a controlled test.
    - expect: 95% complete within 3 seconds.
    - expect: No duplicate, oversell, or stock inconsistency occurs.
    - expect: Results are tied to measured evidence rather than UI-only confirmation.

#### 7.2. Search latency

**File:** `tests/performance.spec.ts`

**Steps:**
  1. Run representative catalogue searches at normal and repeated load.
    - expect: 95% of search requests complete within 2 seconds.
    - expect: Searches still exclude out-of-stock products.

#### 7.3. Rate limit and metrics endpoint

**File:** `tests/performance.spec.ts`

**Steps:**
  1. Send traffic below and above 50 requests per second to application endpoints.
    - expect: Up to 50 requests per second are accepted.
    - expect: Above 50, excess requests return HTTP 429.
    - expect: Monitoring data is available at /api/metrics.
  2. Stop load and verify application recovery.
    - expect: No lasting error or stock state corruption remains.
    - expect: 429 behavior does not affect unrelated existing sessions.

#### 7.4. Release evidence and cross-browser smoke

**File:** `tests/release.spec.ts`

**Steps:**
  1. Run the critical buyer, seller, and operator flows in Chromium and one additional configured browser or viewport.
    - expect: Core flows complete without console errors or broken controls.
    - expect: No console or application exception is left unresolved.
  2. Capture logs, screenshots, network evidence, API responses, and test data for each failure.
    - expect: Every defect includes reproducible steps, expected versus actual result, environment, severity, and evidence.
    - expect: Automated regression is runnable with one command and documented instructions.