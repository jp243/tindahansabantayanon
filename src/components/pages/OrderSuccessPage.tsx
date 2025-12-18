import React from 'react';
import { CheckCircle, Package, Truck, Home, ArrowRight } from 'lucide-react';

interface OrderSuccessPageProps {
  orderId: string;
  onContinueShopping?: () => void;
  onViewOrders?: () => void;
}

export const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({
  orderId,
  onContinueShopping,
  onViewOrders,
}) => {
  const steps = [
    { icon: CheckCircle, label: 'Order Placed', status: 'completed' },
    { icon: Package, label: 'Processing', status: 'current' },
    { icon: Truck, label: 'Shipping', status: 'pending' },
    { icon: Home, label: 'Delivered', status: 'pending' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        {/* Success Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-once">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>

          <h1 className="text-2xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h1>
          <p className="text-gray-500 mb-6">
            Thank you for your purchase. Your order has been received and is being processed.
          </p>

          {/* Order ID */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <p className="text-sm text-gray-500 mb-1">Order Number</p>
            <p className="text-xl font-bold text-gray-800">{orderId}</p>
          </div>

          {/* Order Timeline */}
          <div className="mb-8">
            <div className="flex items-center justify-between relative">
              {/* Progress Line */}
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200">
                <div className="h-full bg-green-500 w-1/4" />
              </div>

              {steps.map((step, index) => (
                <div key={index} className="relative flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center z-10 ${
                      step.status === 'completed'
                        ? 'bg-green-500 text-white'
                        : step.status === 'current'
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs mt-2 ${
                      step.status === 'completed' || step.status === 'current'
                        ? 'text-gray-800 font-medium'
                        : 'text-gray-400'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="text-sm text-gray-500 mb-6 space-y-2">
            <p>A confirmation email has been sent to your email address.</p>
            <p>You can track your order status in your account.</p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onViewOrders}
              className="flex-1 py-3 border border-orange-500 text-orange-500 font-bold rounded-xl hover:bg-orange-50 transition-colors"
            >
              View Orders
            </button>
            <button
              onClick={onContinueShopping}
              className="flex-1 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
            >
              Continue Shopping
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>
            Need help?{' '}
            <a href="#" className="text-orange-600 hover:underline">
              Contact Support
            </a>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes bounce-once {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-once {
          animation: bounce-once 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};
