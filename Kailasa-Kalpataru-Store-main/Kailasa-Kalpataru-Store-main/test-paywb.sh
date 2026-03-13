#!/bin/bash

# Create a test order first
echo "Creating test order..."
ORDER_RESPONSE=$(curl -s -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "Test Customer",
    "customer_email": "test@example.com",
    "customer_phone": "+1234567890",
    "shipping_address": "123 Test St, Test City, TS 12345",
    "billing_address": "123 Test St, Test City, TS 12345",
    "payment_method": "paywb",
    "items": [
      {
        "product_id": 1,
        "product_name": "Test Product",
        "product_type": "physical",
        "price": 10.00,
        "quantity": 1,
        "image_url": ""
      }
    ]
  }')

echo "Order Response:"
echo "$ORDER_RESPONSE" | jq '.'

ORDER_ID=$(echo "$ORDER_RESPONSE" | jq -r '.order.id')
echo ""
echo "Order ID: $ORDER_ID"

if [ "$ORDER_ID" != "null" ] && [ ! -z "$ORDER_ID" ]; then
  echo ""
  echo "Initiating PayWB payment..."
  PAYWB_RESPONSE=$(curl -s -X POST http://localhost:3000/api/paywb/initiate \
    -H "Content-Type: application/json" \
    -d "{\"orderId\": $ORDER_ID}")
  
  echo "PayWB Response:"
  echo "$PAYWB_RESPONSE" | jq '.'
else
  echo "Failed to create order"
fi
