"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "../providers"
import { AlertCircle, Package, BarChart3, Pill } from "lucide-react"

export default function PharmacyDashboard() {
  const router = useRouter()
  const { userRole, isLoggedIn, setIsLoggedIn, setUserRole } = useAuth()
  const [activeTab, setActiveTab] = useState("overview")

  if (!isLoggedIn || userRole !== "pharmacy") {
    return router.push("/login")
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserRole(null)
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-green-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-white font-bold">
              M
            </div>
            <span className="font-bold text-gray-900">MediMind Pharmacy</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Pharmacy Manager</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-green-600 hover:bg-green-50 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-8 border-b border-green-200 mb-8 overflow-x-auto">
          {["overview", "inventory", "forecasting", "alerts"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-medium transition whitespace-nowrap border-b-2 ${
                activeTab === tab
                  ? "text-green-600 border-green-600"
                  : "text-gray-600 border-transparent hover:text-gray-900"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                {
                  label: "Total Stock Value",
                  value: "$45,230",
                  icon: Package,
                  color: "from-green-500 to-emerald-600",
                  trend: "+8.5%",
                  icon_bg: "bg-green-100",
                },
                {
                  label: "Expiry Alerts",
                  value: "3",
                  icon: AlertCircle,
                  color: "from-red-500 to-pink-600",
                  trend: "-2",
                  icon_bg: "bg-red-100",
                },
                {
                  label: "Reorder Items",
                  value: "12",
                  icon: Pill,
                  color: "from-blue-500 to-cyan-600",
                  trend: "+3",
                  icon_bg: "bg-blue-100",
                },
                {
                  label: "Forecast Accuracy",
                  value: "94%",
                  icon: BarChart3,
                  color: "from-purple-500 to-indigo-600",
                  trend: "+2.1%",
                  icon_bg: "bg-purple-100",
                },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-white rounded-xl shadow-md border border-green-100 hover:shadow-lg transition"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                      <p className="text-4xl font-bold text-gray-900 mt-2">{stat.value}</p>
                      <p className="text-xs text-green-600 font-semibold mt-2">{stat.trend}</p>
                    </div>
                    <div className={`w-12 h-12 ${stat.icon_bg} rounded-lg flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-gray-700" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Sales Trend */}
              <div className="bg-white rounded-xl shadow-md border border-green-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">7-Day Sales Trend</h3>
                <div className="space-y-4">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => (
                    <div key={day} className="flex items-center gap-3">
                      <span className="w-12 text-sm font-medium text-gray-600">{day}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-green-400 to-emerald-600 h-2 rounded-full"
                          style={{ width: `${60 + idx * 8}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">${1200 + idx * 150}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Medicines */}
              <div className="bg-white rounded-xl shadow-md border border-green-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Top Selling Medicines</h3>
                <div className="space-y-3">
                  {[
                    { name: "Amoxicillin 500mg", sales: 1245, icon: "💊" },
                    { name: "Paracetamol 500mg", sales: 1089, icon: "💉" },
                    { name: "Aspirin 100mg", sales: 876, icon: "🔬" },
                  ].map((med, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-transparent rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{med.icon}</span>
                        <span className="font-medium text-gray-800">{med.name}</span>
                      </div>
                      <span className="text-green-600 font-bold">{med.sales}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-md border border-green-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { icon: "📊", activity: "Stock updated: Amoxicillin 500mg", time: "2 hours ago" },
                  { icon: "⏰", activity: "Expiry warning: Paracetamol expires in 5 days", time: "1 hour ago" },
                  { icon: "📦", activity: "Reorder placed: Aspirin 100 tablets", time: "30 mins ago" },
                  { icon: "🤖", activity: "Forecast updated: Next week demand prediction", time: "10 mins ago" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 pb-3 border-b border-gray-200 last:border-0">
                    <span className="text-xl">{item.icon}</span>
                    <div className="flex-1">
                      <p className="text-gray-800 text-sm">{item.activity}</p>
                      <p className="text-xs text-gray-500">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Inventory Tab */}
        {activeTab === "inventory" && (
          <div className="bg-white rounded-xl shadow-md border border-green-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Inventory Management</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-green-200 bg-green-50">
                    <th className="text-left py-4 px-4 font-semibold text-gray-800">Medicine</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-800">Stock</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-800">Reorder Level</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-800">Expiry Date</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-800">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      name: "Amoxicillin 500mg",
                      stock: "1,245",
                      reorder: 500,
                      expiry: "2025-06-15",
                      status: "good",
                      bar: 80,
                    },
                    {
                      name: "Paracetamol 500mg",
                      stock: "89",
                      reorder: 200,
                      expiry: "2025-01-20",
                      status: "warning",
                      bar: 25,
                    },
                    { name: "Aspirin 100mg", stock: "24", reorder: 100, expiry: "2025-05-30", status: "low", bar: 15 },
                  ].map((item, idx) => (
                    <tr key={idx} className="border-b border-green-100 hover:bg-green-50 transition">
                      <td className="py-4 px-4 text-gray-900 font-medium">{item.name}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: `${item.bar}%` }}></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-800">{item.stock}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-700">{item.reorder}</td>
                      <td className="py-4 px-4 text-gray-700">{item.expiry}</td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            item.status === "good"
                              ? "bg-green-100 text-green-700"
                              : item.status === "warning"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {item.status === "good" ? "✓ Good" : item.status === "warning" ? "⚠ Warning" : "✗ Low"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Forecasting Tab */}
        {activeTab === "forecasting" && (
          <div className="bg-white rounded-xl shadow-md border border-green-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">AI Demand Forecasting</h3>
            <div className="space-y-6">
              {[
                { medicine: "Amoxicillin", current: 1245, forecast: 1420, confidence: 94, change: "+14%" },
                { medicine: "Paracetamol", current: 89, forecast: 156, confidence: 91, change: "+75%" },
                { medicine: "Aspirin", current: 24, forecast: 85, confidence: 87, change: "+254%" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="font-bold text-gray-900 text-lg">{item.medicine}</p>
                      <p className="text-sm text-gray-600">
                        Current: <span className="font-semibold text-gray-900">{item.current}</span> → Forecast:{" "}
                        <span className="font-semibold text-green-600">{item.forecast}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-green-600">{item.change}</p>
                      <p className="text-xs text-gray-600">Next 4 weeks</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Confidence Score</span>
                      <span className="font-semibold">{item.confidence}%</span>
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-green-400 to-emerald-600 h-2.5 rounded-full"
                        style={{ width: `${item.confidence}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Alerts Tab */}
        {activeTab === "alerts" && (
          <div className="space-y-4">
            {[
              {
                type: "warning",
                icon: "⏰",
                title: "Expiry Warning",
                message: "Paracetamol expires in 5 days",
                action: "Review Stock",
              },
              {
                type: "critical",
                icon: "🚨",
                title: "Low Stock Alert",
                message: "Aspirin stock below reorder point",
                action: "Reorder Now",
              },
              {
                type: "info",
                icon: "🤖",
                title: "Forecast Updated",
                message: "AI prediction ready for review",
                action: "View Forecast",
              },
            ].map((alert, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-lg border-2 flex items-start gap-4 ${
                  alert.type === "warning"
                    ? "bg-yellow-50 border-yellow-300"
                    : alert.type === "critical"
                      ? "bg-red-50 border-red-300"
                      : "bg-blue-50 border-blue-300"
                }`}
              >
                <span className="text-3xl">{alert.icon}</span>
                <div className="flex-1">
                  <p
                    className={`font-bold text-lg ${
                      alert.type === "warning"
                        ? "text-yellow-900"
                        : alert.type === "critical"
                          ? "text-red-900"
                          : "text-blue-900"
                    }`}
                  >
                    {alert.title}
                  </p>
                  <p className="text-sm text-gray-700 mt-1">{alert.message}</p>
                  <button
                    className={`mt-3 text-sm font-semibold px-4 py-2 rounded-lg transition ${
                      alert.type === "warning"
                        ? "bg-yellow-500 text-white hover:bg-yellow-600"
                        : alert.type === "critical"
                          ? "bg-green-500 text-white hover:bg-green-600"
                          : "bg-green-500 text-white hover:bg-green-600"
                    }`}
                  >
                    {alert.action}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
