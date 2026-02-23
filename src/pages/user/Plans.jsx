// src/pages/user/Plans.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const availablePlans = [
  { id: 1, name: "Basic", amount: 1000, tasks: 5, features: ["5 follow tasks", "Basic support", "30 days validity"] },
  { id: 2, name: "Premium", amount: 10000, tasks: 5, features: ["5 follow tasks", "Priority support", "90 days validity", "Rank boost"] },
  { id: 3, name: "Growth Booster", amount: 5000, tasks: 5, features: ["5 follow tasks", "Fast approval", "60 days validity"] },
];

export default function Plans() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handlePurchase = (plan) => {
    // Navigate to payment or form
    navigate("/form");
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 dark:text-white">Available Plans</h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        {availablePlans.map(plan => (
          <div
            key={plan.id}
            className={`border dark:border-gray-700 rounded-xl p-6 bg-white dark:bg-gray-800 cursor-pointer transition-all hover:shadow-lg ${
              selectedPlan?.id === plan.id ? 'ring-2 ring-green-500' : ''
            }`}
            onClick={() => setSelectedPlan(plan)}
          >
            <h3 className="text-xl font-bold mb-2 dark:text-white">{plan.name}</h3>
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-4">
              Rs. {plan.amount}
            </div>
            <ul className="space-y-2 mb-6">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <span className="text-green-500">✓</span> {feature}
                </li>
              ))}
            </ul>
            <button
              onClick={() => handlePurchase(plan)}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition-colors"
            >
              Purchase
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}