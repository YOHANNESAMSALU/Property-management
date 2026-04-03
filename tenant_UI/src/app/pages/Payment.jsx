"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, ArrowLeft, CheckCircle } from "lucide-react";

export function Payment() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("credit-card");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      router.push("/payments");
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-2xl font-semibold text-foreground mb-2">Payment Successful!</h2>
          <p className="text-muted-foreground">Redirecting you to payments page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Back</span>
      </button>

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Make Payment</h1>
        <p className="text-muted-foreground mt-1">Complete your monthly rent payment</p>
      </div>

      {/* Payment Form */}
      <form onSubmit={handleSubmit} className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm space-y-6">
        {/* Amount */}
        <div>
          <label htmlFor="amount" className="block text-sm text-muted-foreground mb-2">
            Payment Amount
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-semibold text-foreground">
              $
            </span>
            <input
              type="text"
              id="amount"
              value="1,450.00"
              readOnly
              className="w-full pl-10 pr-4 py-4 bg-muted rounded-lg text-2xl font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <p className="text-sm text-muted-foreground mt-2">Monthly rent for April 2026</p>
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-sm text-muted-foreground mb-3">
            Payment Method
          </label>
          <div className="space-y-3">
            <label
              className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                paymentMethod === "credit-card"
                  ? "border-primary bg-primary/5"
                  : "border-border bg-white hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name="payment-method"
                value="credit-card"
                checked={paymentMethod === "credit-card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-4 h-4 text-primary"
              />
              <CreditCard className="w-5 h-5 text-primary" />
              <div className="flex-1">
                <p className="font-medium text-foreground">Credit Card</p>
                <p className="text-sm text-muted-foreground">Pay with Visa, Mastercard, or Amex</p>
              </div>
            </label>

            <label
              className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                paymentMethod === "bank-transfer"
                  ? "border-primary bg-primary/5"
                  : "border-border bg-white hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name="payment-method"
                value="bank-transfer"
                checked={paymentMethod === "bank-transfer"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-4 h-4 text-primary"
              />
              <div className="w-5 h-5 bg-primary rounded flex items-center justify-center">
                <span className="text-xs text-white font-bold">$</span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Bank Transfer</p>
                <p className="text-sm text-muted-foreground">Direct bank account transfer</p>
              </div>
            </label>

            <label
              className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                paymentMethod === "debit-card"
                  ? "border-primary bg-primary/5"
                  : "border-border bg-white hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name="payment-method"
                value="debit-card"
                checked={paymentMethod === "debit-card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-4 h-4 text-primary"
              />
              <CreditCard className="w-5 h-5 text-secondary" />
              <div className="flex-1">
                <p className="font-medium text-foreground">Debit Card</p>
                <p className="text-sm text-muted-foreground">Pay with your debit card</p>
              </div>
            </label>
          </div>
        </div>

        {/* Payment Details (conditional based on method) */}
        {paymentMethod === "credit-card" && (
          <div className="space-y-4 pt-4 border-t border-border">
            <div>
              <label htmlFor="card-number" className="block text-sm text-muted-foreground mb-2">
                Card Number
              </label>
              <input
                type="text"
                id="card-number"
                placeholder="1234 5678 9012 3456"
                className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="expiry" className="block text-sm text-muted-foreground mb-2">
                  Expiry Date
                </label>
                <input
                  type="text"
                  id="expiry"
                  placeholder="MM/YY"
                  className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="cvv" className="block text-sm text-muted-foreground mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  id="cvv"
                  placeholder="123"
                  className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
          >
            Complete Payment - $1,450.00
          </button>
        </div>

        {/* Security Note */}
        <p className="text-xs text-center text-muted-foreground">
          🔒 Your payment information is encrypted and secure
        </p>
      </form>
    </div>
  );
}
