# Manual Fix for Stuck "Processing" Orders

## Problem
Orders that were paid successfully but stuck showing "processing" status in admin panel.

## Solution Options

### Option 1: Via D1 Console (Cloudflare Dashboard)

1. Go to: **Cloudflare Dashboard** → **Workers & Pages** → **D1** → **kalpataru-store-db** → **Console**

2. **Check which orders are stuck:**
```sql
SELECT id, order_number, customer_email, total, payment_status, order_status, payment_id
FROM orders
WHERE payment_status = 'pending' OR payment_status = 'processing'
ORDER BY created_at DESC;
```

3. **Update specific order to completed** (if you know payment was successful):
```sql
-- Replace ORDER_NUMBER with the actual order number (e.g., KKS-1771234567-ABC123)
UPDATE orders
SET 
  payment_status = 'completed',
  order_status = 'confirmed',
  payment_id = 'TRANSACTION_ID_FROM_PAYWB',
  updated_at = CURRENT_TIMESTAMP
WHERE order_number = 'ORDER_NUMBER';
```

Example:
```sql
UPDATE orders
SET 
  payment_status = 'completed',
  order_status = 'confirmed',
  payment_id = '145115405034',
  updated_at = CURRENT_TIMESTAMP
WHERE order_number = 'KKS-1771886013846-9QBTMITQE';
```

4. **Update ALL paid orders** (if you're sure they all paid):
```sql
-- Only if you're 100% sure all pending orders were actually paid!
UPDATE orders
SET 
  payment_status = 'completed',
  order_status = 'confirmed'
WHERE payment_status = 'pending' 
  AND payment_id IS NOT NULL
  AND payment_id != '';
```

### Option 2: Via Admin Panel (Future Feature)

We can add a "Mark as Completed" button in admin panel if needed.

---

## How to Verify Which Orders Need Fixing

Check your PayWB dashboard or email receipts:
- Find all transactions that were **actually paid**
- Note the Order Numbers (KKS-...)
- Note the Transaction IDs
- Use SQL above to update them

---

## Prevention (Already Fixed!)

The new code deployed now automatically:
- ✅ Reads PayWB status when customer returns to site
- ✅ Updates order to 'completed' immediately
- ✅ Shows success page with order details

**All future orders will work correctly!**

---

## Quick Reference: PayWB Status Codes

- `0` = Pending
- `1` = Completed (Success)
- `2` = Failed
- `9` = Completed (Test Transaction)
