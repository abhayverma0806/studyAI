import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Check, Crown, Sparkles, Rocket, Zap, TrendingUp } from 'lucide-react';

const PricingModal = ({ isOpen, onClose }) => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const plans = [
    {
      id: 'free',
      name: 'Free',
      icon: Sparkles,
      price: { monthly: 0, yearly: 0 },
      period: 'forever',
      description: 'Perfect for casual learners',
      features: [
        '50 AI requests per day',
        'Basic explanations',
        'Text summaries only',
        '5 quiz questions per day',
        'Standard response speed',
        'Email support (48hr response)',
        'Basic PDF upload (10MB)'
      ],
      color: 'gray',
      buttonText: 'Current Plan',
      popular: false,
      savings: ''
    },
    {
      id: 'basic',
      name: 'Basic',
      icon: Rocket,
      price: { monthly: 299, yearly: 2990 },
      period: 'month',
      description: 'For serious students',
      yearlySavings: 'Save ₹598/year',
      features: [
        '500 AI requests per day',
        'Priority explanations',
        'Bullet point summaries',
        'Unlimited quizzes',
        '2x faster response speed',
        'Priority email support (24hr)',
        'PDF upload up to 30MB',
        'Export chat history',
        'Ad-free experience',
        'Text-to-speech access'
      ],
      color: 'purple',
      buttonText: 'Upgrade to Basic',
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      icon: Zap,
      price: { monthly: 599, yearly: 5990 },
      period: 'month',
      description: 'For power users & professionals',
      yearlySavings: 'Save ₹1,198/year',
      features: [
        '2000 AI requests per day',
        'Premium AI models (faster & smarter)',
        'Advanced analytics dashboard',
        'Custom study plans generation',
        'Voice recognition input',
        '24/7 priority chat support',
        'PDF upload up to 50MB',
        'Batch PDF processing (5 at once)',
        'Collaboration & sharing',
        'API access for developers',
        'Export all data (PDF/JSON)',
        'Study session recording'
      ],
      color: 'purple',
      buttonText: 'Upgrade to Pro',
      popular: true,
      popularBadge: '🔥 Most Popular'
    },
    {
      id: 'ultimate',
      name: 'Ultimate',
      icon: Crown,
      price: { monthly: 999, yearly: 9990 },
      period: 'month',
      description: 'For institutions & teams',
      yearlySavings: 'Save ₹1,998/year',
      features: [
        'Unlimited AI requests',
        'Enterprise-grade AI models',
        'Dedicated account manager',
        '99.9% uptime SLA guarantee',
        'Custom AI model training',
        'Advanced security & encryption',
        'Unlimited PDF uploads (200MB each)',
        'Team management (up to 10 users)',
        'White-label option available',
        'Custom integrations & webhooks',
        'Analytics & reporting dashboard',
        'Onboarding training session'
      ],
      color: 'yellow',
      buttonText: 'Contact Sales',
      popular: false
    }
  ];

  const handleSubscribe = (planId, price) => {
    if (planId === 'free') {
      alert('You are already on the Free plan!');
      return;
    }
    
    if (planId === 'ultimate') {
      alert('📞 Please contact our sales team at sales@studyai.com for enterprise pricing and custom solutions!');
      return;
    }
    
    alert(`✨ You selected the ${plans.find(p => p.id === planId).name} plan!\n\n💰 Price: ₹${price}/${billingCycle === 'monthly' ? 'month' : 'year'}\n\n🚀 This would redirect to payment gateway in production.\n\nIn this demo, we'll proceed with showing how the subscription works.`);
  };

  return createPortal(
    // Fixed position that covers entire viewport, HIGHEST z-index
    <div 
      className="fixed inset-0 z-[9999] overflow-y-auto"
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999
      }}
    >
      {/* Backdrop - full screen overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-70 transition-opacity"
        style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 9998
        }}
        onClick={onClose}
      ></div>

      {/* Modal Container - centered */}
      <div 
        className="relative min-h-screen flex items-center justify-center p-4"
        style={{ 
          position: 'relative',
          zIndex: 9999,
          minHeight: '100vh'
        }}
      >
        <div 
          className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
          style={{ 
            position: 'relative',
            zIndex: 10000,
            margin: 'auto'
          }}
        >
          {/* Header */}
          <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center z-10">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Choose Your Plan</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Get unlimited access to AI-powered studying</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
            >
              <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            </button>
          </div>

          {/* Billing Toggle */}
          <div className="px-6 pt-6 pb-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex justify-center">
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-1 inline-flex">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-6 py-2 rounded-lg font-medium transition ${
                    billingCycle === 'monthly'
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Monthly Billing
                </button>
                <button
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-6 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                    billingCycle === 'yearly'
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Yearly Billing
                  <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">Save 20%</span>
                </button>
              </div>
            </div>
          </div>

          {/* Plans Grid */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const price = billingCycle === 'monthly' ? plan.price.monthly : plan.price.yearly;
              const periodText = billingCycle === 'monthly' ? 'per month' : 'per year';
              
              return (
                <div
                  key={plan.id}
                  className={`relative rounded-xl border-2 transition-all hover:shadow-lg ${
                    plan.popular
                      ? 'border-purple-500 dark:border-purple-400 shadow-lg scale-105'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
                      <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                        {plan.popularBadge}
                      </span>
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-2 rounded-lg ${
                        plan.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30' :
                        plan.color === 'yellow' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                        'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        <Icon className={`w-6 h-6 ${
                          plan.color === 'purple' ? 'text-purple-600 dark:text-purple-400' :
                          plan.color === 'yellow' ? 'text-yellow-600 dark:text-yellow-400' :
                          'text-gray-600 dark:text-gray-400'
                        }`} />
                      </div>
                      {plan.yearlySavings && billingCycle === 'yearly' && (
                        <div className="flex items-center gap-1 text-green-600 dark:text-green-400 text-xs font-medium bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full">
                          <TrendingUp size={12} />
                          {plan.yearlySavings}
                        </div>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {plan.description}
                    </p>

                    <div className="mb-4">
                      <span className="text-3xl font-bold text-gray-900 dark:text-white">
                        ₹{price}
                      </span>
                      {price > 0 && (
                        <span className="text-gray-600 dark:text-gray-400">
                          /{periodText}
                        </span>
                      )}
                      {price === 0 && (
                        <span className="text-gray-600 dark:text-gray-400"> forever</span>
                      )}
                    </div>

                    <button
                      onClick={() => handleSubscribe(plan.id, price)}
                      disabled={plan.id === 'free'}
                      className={`w-full py-2 rounded-lg font-medium transition mb-6 ${
                        plan.id === 'free'
                          ? 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 cursor-default'
                          : plan.id === 'ultimate'
                          ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                          : 'bg-purple-600 hover:bg-purple-700 text-white'
                      }`}
                    >
                      {plan.buttonText}
                    </button>

                    <div className="space-y-2">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-4 bg-gray-50 dark:bg-gray-800 rounded-b-2xl">
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                🔒 All plans include a 14-day money-back guarantee. Cancel anytime.
                <br />
                📞 Need a custom plan? Contact us at <a href="mailto:sales@studyai.com" className="text-purple-600 dark:text-purple-400">sales@studyai.com</a>
              </p>
              <div className="flex justify-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-500">
                <span>✓ Secure payment</span>
                <span>✓ GST invoice available</span>
                <span>✓ Student discounts available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default PricingModal;
