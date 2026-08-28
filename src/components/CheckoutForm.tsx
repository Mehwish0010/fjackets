'use client';
import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '16px',
      color: '#424770',
      '::placeholder': {
        color: '#aab7c4',
      },
    },
    invalid: {
      color: '#9e2146',
    },
  },
};

interface CheckoutFormProps {
  onSuccess: (orderId: string) => void;
  onError: (error: string) => void;
  shippingAddress: string;
  shippingCity: string;
  shippingState: string;
  shippingZip: string;
  shippingCountry: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

function CheckoutFormContent({
  onSuccess,
  onError,
  shippingAddress,
  shippingCity,
  shippingState,
  shippingZip,
  shippingCountry,
  firstName,
  lastName,
  phoneNumber,
}: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const { items, subtotal, clear } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');

  // Discount state
  const [discountCode, setDiscountCode] = useState('');
  const [discountLoading, setDiscountLoading] = useState(false);
  const [discountError, setDiscountError] = useState<string | null>(null);
  const [appliedDiscount, setAppliedDiscount] = useState<{
    code: string;
    type: string;
    value: number;
    discountAmount: number;
  } | null>(null);

  const discountAmount = appliedDiscount?.discountAmount || 0;
  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyDiscount = async () => {
    if (!discountCode.trim()) return;

    setDiscountLoading(true);
    setDiscountError(null);

    try {
      const res = await fetch('/api/discounts/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: discountCode.toUpperCase(), orderTotal: subtotal }),
      });

      const data = await res.json();

      if (!data.success) {
        setDiscountError(data.error);
        setAppliedDiscount(null);
      } else {
        setAppliedDiscount(data.data);
        setDiscountError(null);
      }
    } catch {
      setDiscountError('Failed to validate code');
    } finally {
      setDiscountLoading(false);
    }
  };

  const handleRemoveDiscount = () => {
    setAppliedDiscount(null);
    setDiscountCode('');
    setDiscountError(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (paymentMethod === 'card' && (!stripe || !elements)) {
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      if (paymentMethod === 'cod') {
        const response = await fetch('/api/payment/cod', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderData: {
              items: items.map(item => ({
                id: item.productId,
                title: item.title,
                quantity: item.quantity,
                price: item.price,
                size: item.size,
              })),
              subtotal,
              total,
              discountCode: appliedDiscount?.code || '',
              discountAmount,
              customerName: [firstName, lastName].filter(Boolean).join(' ') || 'Guest',
              shippingAddress,
              shippingCity,
              shippingState,
              shippingZip,
              shippingCountry,
              phoneNumber,
            },
          }),
        });

        const result = await response.json();

        if (result.success) {
          clear();
          onSuccess(result.data.orderId);
        } else {
          throw new Error(result.error || 'Failed to place order');
        }
      } else {
        const response = await fetch('/api/payment/create-payment-intent', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            amount: total,
            currency: 'usd',
            metadata: {
              items: JSON.stringify(items.map(item => ({
                id: item.productId,
                title: item.title,
                quantity: item.quantity,
                price: item.price,
                size: item.size,
              }))),
              shippingAddress,
              shippingCity,
              shippingState,
              shippingZip,
              shippingCountry,
              firstName,
              lastName,
              phoneNumber,
              discountCode: appliedDiscount?.code || '',
              discountAmount: String(discountAmount),
            },
          }),
        });

        const { success, data, error: apiError } = await response.json();

        if (!success) {
          throw new Error(apiError || 'Failed to create payment intent');
        }

        const { error: confirmError, paymentIntent } = await stripe!.confirmCardPayment(
          data.clientSecret,
          {
            payment_method: {
              card: elements!.getElement(CardElement)!,
            },
          }
        );

        if (confirmError) {
          throw new Error(confirmError.message || 'Payment failed');
        }

        if (paymentIntent.status === 'succeeded') {
          const confirmResponse = await fetch('/api/payment/confirm', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              paymentIntentId: paymentIntent.id,
              orderData: {
                items,
                subtotal,
                total,
                discountCode: appliedDiscount?.code || '',
                discountAmount,
              },
            }),
          });

          const confirmResult = await confirmResponse.json();

          if (confirmResult.success) {
            clear();
            onSuccess(confirmResult.data.orderId);
          } else {
            throw new Error(confirmResult.error || 'Failed to confirm order');
          }
        }
      }
    } catch (err: any) {
      setError(err.message || 'Payment failed');
      onError(err.message || 'Payment failed');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-[#001B52] mb-4">Payment Method</h3>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            type="button"
            onClick={() => setPaymentMethod('card')}
            className={`p-4 rounded-lg border-2 text-left transition-all ${
              paymentMethod === 'card'
                ? 'border-[#001B52] bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="font-semibold text-sm text-[#001B52]">Credit/Debit Card</div>
            <div className="text-xs text-gray-500 mt-1">Pay securely with Stripe</div>
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod('cod')}
            className={`p-4 rounded-lg border-2 text-left transition-all ${
              paymentMethod === 'cod'
                ? 'border-[#001B52] bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="font-semibold text-sm text-[#001B52]">Cash on Delivery</div>
            <div className="text-xs text-gray-500 mt-1">Pay when you receive</div>
          </button>
        </div>

        {paymentMethod === 'card' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Details
              </label>
              <div className="border border-gray-300 rounded-lg p-3">
                <CardElement options={CARD_ELEMENT_OPTIONS} />
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              You will pay in cash when your order is delivered. Please have the exact amount ready.
            </p>
          </div>
        )}
      </div>

      {/* Discount Code Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-[#001B52] mb-4">Discount Code</h3>
        {appliedDiscount ? (
          <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
            <div>
              <span className="text-green-700 font-semibold">{appliedDiscount.code}</span>
              <span className="text-green-600 text-sm ml-2">
                {appliedDiscount.type === 'percentage'
                  ? `${appliedDiscount.value}% off`
                  : appliedDiscount.type === 'fixed'
                  ? `$${appliedDiscount.value} off`
                  : 'Free shipping'}
              </span>
              <span className="text-green-700 font-bold ml-2">-${discountAmount.toFixed(2)}</span>
            </div>
            <button
              type="button"
              onClick={handleRemoveDiscount}
              className="text-red-500 hover:text-red-700 text-sm font-medium"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              value={discountCode}
              onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
              placeholder="Enter discount code"
              className="flex-1 border border-gray-300 rounded-lg p-3 text-sm uppercase focus:ring-[#001B52] focus:border-[#001B52] outline-none"
            />
            <button
              type="button"
              onClick={handleApplyDiscount}
              disabled={discountLoading || !discountCode.trim()}
              className="bg-[#001B52] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#D31E37] disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {discountLoading ? 'Checking...' : 'Apply'}
            </button>
          </div>
        )}
        {discountError && (
          <p className="text-red-500 text-sm mt-2">{discountError}</p>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      <div className="bg-gray-50 p-4 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">Subtotal:</span>
          <span className="font-semibold">${subtotal.toFixed(2)}</span>
        </div>
        {appliedDiscount && (
          <div className="flex justify-between items-center mb-2">
            <span className="text-green-600">Discount ({appliedDiscount.code}):</span>
            <span className="text-green-600 font-semibold">-${discountAmount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">Shipping:</span>
          <span className="text-green-600 font-semibold">FREE</span>
        </div>
        <div className="border-t border-gray-200 pt-2">
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-[#001B52]">Total:</span>
            <span className="text-xl font-bold text-[#D31E37]">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={(paymentMethod === 'card' && !stripe) || isProcessing}
        className="w-full bg-[#001B52] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#D31E37] disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200"
      >
        {isProcessing
          ? 'Processing...'
          : paymentMethod === 'cod'
          ? `Place Order - $${total.toFixed(2)}`
          : `Pay $${total.toFixed(2)}`}
      </button>
    </form>
  );
}

export default function CheckoutForm(props: CheckoutFormProps) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutFormContent {...props} />
    </Elements>
  );
}
