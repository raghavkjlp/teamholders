"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "../providers"
import { TrendingUp, Users, Zap, Target } from "lucide-react"

export default function SupplierDashboard() {
  const router = useRouter()
  const { userRole, isLoggedIn, setIsLoggedIn, setUserRole } = useAuth()
  const [activeTab, setActiveTab] = useState("overview")

  if (!isLoggedIn || userRole !== "supplier") {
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
      <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-emerald-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold">
              M
            </div>
            <span className="font-bold text-gray-900">MediMind Supplier</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Supplier Dashboard</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-8 border-b border-emerald-200 mb-8 overflow-x-auto">
          {["overview", "growth", "analytics", "opportunities"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-medium transition whitespace-nowrap border-b-2 ${
                activeTab === tab
                  ? "text-emerald-600 border-emerald-600"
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
                  label: "Total Orders",
                  value: "2,847",
                  icon: Users,
                  color: "from-emerald-500 to-teal-600",
                  trend: "+12%",
                  icon_bg: "bg-emerald-100",
                },
                {
                  label: "Revenue Growth",
                  value: "+34%",
                  icon: TrendingUp,
                  color: "from-green-500 to-emerald-600",
                  trend: "+8%",
                  icon_bg: "bg-green-100",
                },
                {
                  label: "Response Time",
                  value: "2.3h",
                  icon: Zap,
                  color: "from-yellow-500 to-orange-600",
                  trend: "-15%",
                  icon_bg: "bg-yellow-100",
                },
                {
                  label: "Pharmacy Partners",
                  value: "156",
                  icon: Target,
                  color: "from-blue-500 to-cyan-600",
                  trend: "+6",
                  icon_bg: "bg-blue-100",
                },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-white rounded-xl shadow-md border border-emerald-100 hover:shadow-lg transition"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                      <p className="text-4xl font-bold text-gray-900 mt-2">{stat.value}</p>
                      <p
                        className={`text-xs font-semibold mt-2 ${stat.trend.includes("+") ? "text-green-600" : "text-blue-600"}`}
                      >
                        {stat.trend}
                      </p>
                    </div>
                    <div className={`w-12 h-12 ${stat.icon_bg} rounded-lg flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-gray-700" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* KPIs */}
            <div className="bg-white rounded-xl shadow-md border border-emerald-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Key Performance Metrics</h3>
              <div className="space-y-5">
                {[
                  {
                    metric: "Order Fulfillment Rate",
                    value: "98.5%",
                    target: "95%",
                    bar: 98,
                    color: "from-green-400 to-emerald-600",
                  },
                  {
                    metric: "Customer Satisfaction",
                    value: "4.8/5",
                    target: "4.5/5",
                    bar: 96,
                    color: "from-blue-400 to-cyan-600",
                  },
                  {
                    metric: "Waste Reduction Impact",
                    value: "28%",
                    target: "20%",
                    bar: 85,
                    color: "from-emerald-400 to-teal-600",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="pb-5 border-b border-emerald-100 last:border-0">
                    <div className="flex justify-between mb-3">
                      <div>
                        <span className="text-gray-900 font-bold text-sm">{item.metric}</span>
                        <p className="text-xs text-gray-600 mt-1">Target: {item.target}</p>
                      </div>
                      <span className="text-emerald-600 font-bold text-lg">{item.value}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className={`bg-gradient-to-r ${item.color} h-2.5 rounded-full`}
                        style={{ width: `${item.bar}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Growth Tab */}
        {activeTab === "growth" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Revenue Growth */}
            <div className="bg-white rounded-xl shadow-md border border-emerald-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue Growth Trajectory</h3>
              <div className="space-y-5">
                {[
                  { quarter: "Q1 2025", revenue: "$125K", status: "Completed", bar: 75, icon: "✓" },
                  { quarter: "Q2 2025", revenue: "$168K", status: "Projected", bar: 100, icon: "📈" },
                  { quarter: "Q3 2025", revenue: "$205K", status: "Target", bar: 100, icon: "🎯" },
                ].map((item, idx) => (
                  <div key={idx} className="pb-4 border-b border-emerald-100 last:border-0">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-bold text-gray-900">{item.quarter}</p>
                        <p className="text-xs text-gray-600">{item.status}</p>
                      </div>
                      <span className="text-emerald-600 font-bold text-lg">{item.revenue}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-emerald-400 to-teal-600 h-2.5 rounded-full"
                        style={{ width: `${item.bar}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Market Expansion */}
            <div className="bg-white rounded-xl shadow-md border border-emerald-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Market Expansion by Region</h3>
              <div className="space-y-4">
                {[
                  {
                    region: "Metro Area",
                    pharmacies: 45,
                    status: "Stable",
                    icon: "🏙️",
                    color: "bg-blue-50 border-blue-200",
                  },
                  {
                    region: "Suburban",
                    pharmacies: 62,
                    status: "Growing",
                    icon: "📍",
                    color: "bg-emerald-50 border-emerald-200",
                  },
                  {
                    region: "Rural",
                    pharmacies: 49,
                    status: "Expanding",
                    icon: "🌾",
                    color: "bg-green-50 border-green-200",
                  },
                ].map((item, idx) => (
                  <div key={idx} className={`p-4 rounded-lg border-2 ${item.color}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{item.icon}</span>
                        <div>
                          <p className="font-bold text-gray-900">{item.region}</p>
                          <p className="text-sm text-gray-600">{item.pharmacies} pharmacies</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-white border border-emerald-200 text-emerald-600">
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="bg-white rounded-xl shadow-md border border-emerald-100 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Sales Analytics & Performance</h3>
            <div className="space-y-4">
              {[
                {
                  product: "Antibiotics",
                  sales: "$45,230",
                  trend: "+12%",
                  icon: "💊",
                  color: "from-red-400 to-pink-500",
                  bar: 92,
                },
                {
                  product: "Painkillers",
                  sales: "$38,900",
                  trend: "+8%",
                  icon: "💉",
                  color: "from-blue-400 to-cyan-500",
                  bar: 79,
                },
                {
                  product: "Vitamins",
                  sales: "$25,670",
                  trend: "+5%",
                  icon: "🧪",
                  color: "from-yellow-400 to-orange-500",
                  bar: 65,
                },
                {
                  product: "Supplements",
                  sales: "$18,340",
                  trend: "+15%",
                  icon: "🔬",
                  color: "from-green-400 to-emerald-500",
                  bar: 59,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-gradient-to-r from-emerald-50 to-transparent rounded-lg border border-emerald-200 hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{item.icon}</span>
                      <div>
                        <p className="font-bold text-gray-900">{item.product}</p>
                        <p className="text-sm text-gray-600">{item.sales}</p>
                      </div>
                    </div>
                    <p className="text-emerald-600 font-bold text-lg">{item.trend}</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`bg-gradient-to-r ${item.color} h-2 rounded-full`}
                      style={{ width: `${item.bar}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Opportunities Tab */}
        {activeTab === "opportunities" && (
          <div className="space-y-4">
            {[
              {
                title: "New Market Expansion",
                description: "Opportunity to expand into 3 new suburban areas with high pharmacy density",
                potential: "$89K revenue",
                action: "Explore",
                icon: "🚀",
                color: "from-blue-50 to-cyan-50",
              },
              {
                title: "Product Line Extension",
                description: "Demand for specialty medicines is growing 25% YoY - high margin opportunity",
                potential: "$54K additional revenue",
                action: "Learn More",
                icon: "📈",
                color: "from-emerald-50 to-teal-50",
              },
              {
                title: "Partnership Growth",
                description: "7 new pharmacy partners are ready to sign contracts this quarter",
                potential: "$45K projected revenue",
                action: "Review",
                icon: "🤝",
                color: "from-green-50 to-emerald-50",
              },
            ].map((opp, idx) => (
              <div
                key={idx}
                className={`p-6 bg-gradient-to-r ${opp.color} rounded-xl border-2 border-emerald-200 hover:shadow-lg transition`}
              >
                <div className="flex gap-4">
                  <span className="text-4xl">{opp.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg">{opp.title}</h4>
                    <p className="text-sm text-gray-700 mt-2">{opp.description}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-emerald-600 font-bold">{opp.potential}</span>
                      <button className="text-white bg-green-600 hover:bg-green-700 font-semibold px-4 py-2 rounded-lg transition flex items-center gap-1">
                        {opp.action} →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
