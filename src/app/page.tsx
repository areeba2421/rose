// src/app/page.tsx
export default function FinanceDashboard() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 to-green-600 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold">FinanceTrack</h1>
          <nav className="space-x-6 font-medium">
            <a href="#" className="hover:text-yellow-300">Home</a>
            <a href="#" className="hover:text-yellow-300">Features</a>
            <a href="#" className="hover:text-yellow-300">Plans</a>
            <a href="#" className="hover:text-yellow-300">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Banner (Pic 1 with overlay) */}
      <section className="relative">
        <img
          src="a.jpg"
          alt="Finance Banner"
          className="w-full h-[400px] object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg">
            Take Control of Your Finances
          </h2>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl">
            Track expenses, set budgets, and save smarter with FinanceTrack.
          </p>
          <button className="mt-6 px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-400 transition">
            Get Started Free
          </button>
        </div>
      </section>

      {/* Features (step-like layout) */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-center text-blue-700 mb-12">
          Why FinanceTrack?
        </h3>
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="flex-1 text-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-green-600">📊 Track Spending</h4>
            <p className="text-gray-600 mt-2">
              Log every expense and watch your daily, weekly, and monthly flow.
            </p>
          </div>
          <div className="flex-1 text-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-green-600">💳 Control Budgets</h4>
            <p className="text-gray-600 mt-2">
              Set budgets by category and receive alerts before you overspend.
            </p>
          </div>
          <div className="flex-1 text-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-green-600">💡 Save Smarter</h4>
            <p className="text-gray-600 mt-2">
              AI-driven insights to grow your savings and reduce unnecessary costs.
            </p>
          </div>
        </div>
      </section>

      {/* Dashboard Preview (Pic 2, text right) */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <img
            src="b.jpg"
            alt="Dashboard Preview"
            className="w-full h-72 object-cover rounded-lg shadow-lg"
          />
          <div>
            <h3 className="text-2xl font-bold text-blue-700 mb-4">Smart Dashboard</h3>
            <p className="text-gray-700 leading-relaxed">
              All your financial data in one clean dashboard. Analyze income, 
              expenses, and savings at a glance with interactive reports.
            </p>
            <button className="mt-6 px-5 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-600 transition">
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Mobile App (Pic 3, text left) */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl font-bold text-blue-700 mb-4">Finance on the Go</h3>
            <p className="text-gray-700">
              Access your accounts anywhere with our mobile app. Track transactions 
              in real time and stay in control no matter where you are.
            </p>
            <button className="mt-6 px-5 py-2 bg-green-500 text-white rounded-lg hover:bg-green-400 transition">
              Download App
            </button>
          </div>
          <img
            src="c.jpg"
            alt="Mobile App"
            className="w-full h-72 object-cover rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-blue-700 to-green-600 text-center py-12 text-white">
        <h3 className="text-2xl font-bold">Ready to Manage Your Money Smarter?</h3>
        <p className="mt-2">Sign up today and take the first step to financial freedom.</p>
        <button className="mt-4 px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg hover:bg-gray-200 transition">
          Sign Up Free
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center p-4">
        © 2025 FinanceTrack. All rights reserved.
      </footer>
    </div>
  );
}
