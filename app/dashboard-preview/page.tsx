"use client"

import { useState } from "react"
import Link from "next/link"

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-border">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                M
              </div>
              <span className="text-xl font-bold text-foreground">MediMind</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-foreground/70">Dashboard Preview</span>
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition"
            >
              Login
            </Link>
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard Preview</h1>
          <p className="text-foreground/70">See what you can manage with MediMind</p>
        </div>

        {/* KPI Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Inventory", value: "$48,520", change: "+12.5%", icon: "📦" },
            { label: "Waste Reduced", value: "2,380 units", change: "+28.3%", icon: "♻️" },
            { label: "Supplier Growth", value: "+$145K", change: "+18.7%", icon: "📈" },
            { label: "Active Orders", value: "284", change: "+5.2%", icon: "✅" },
          ].map((kpi, idx) => (
            <div key={idx} className="p-6 bg-white rounded-xl border border-border hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">{kpi.icon}</span>
                <span className="text-sm font-medium text-secondary">{kpi.change}</span>
              </div>
              <p className="text-foreground/70 text-sm mb-1">{kpi.label}</p>
              <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Demand Forecast */}
          <div className="p-6 bg-white rounded-xl border border-border">
            <h3 className="text-lg font-bold text-foreground mb-4">Demand Forecast (4 Weeks)</h3>
            <div className="space-y-3">
              {[
                { label: "Week 1", value: 78, color: "bg-primary" },
                { label: "Week 2", value: 85, color: "bg-secondary" },
                { label: "Week 3", value: 92, color: "bg-primary" },
                { label: "Week 4", value: 88, color: "bg-secondary" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <span className="w-16 text-sm font-medium text-foreground/70">{item.label}</span>
                  <div className="flex-1 bg-foreground/10 rounded-full h-3 overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.value}%` }}></div>
                  </div>
                  <span className="w-12 text-sm font-medium text-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Medicines */}
          <div className="p-6 bg-white rounded-xl border border-border">
            <h3 className="text-lg font-bold text-foreground mb-4">Top Selling Medicines</h3>
            <div className="space-y-4">
              {[
                { name: "Amoxicillin", sales: 1240, trend: "↑" },
                { name: "Ibuprofen", sales: 980, trend: "↑" },
                { name: "Metformin", sales: 850, trend: "↓" },
                { name: "Lisinopril", sales: 720, trend: "↑" },
              ].map((med, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-foreground/5 rounded-lg">
                  <span className="font-medium text-foreground">{med.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-foreground">{med.sales} units</span>
                    <span className={`text-lg ${med.trend === "↑" ? "text-secondary" : "text-primary"}`}>
                      {med.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Analytics Tabs */}
        <div className="bg-white rounded-xl border border-border p-6">
          <div className="flex gap-4 mb-6 border-b border-border">
            {["overview", "pharmacy", "supplier"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-medium text-sm transition border-b-2 -mb-6 ${
                  activeTab === tab ? "text-primary border-primary" : "text-foreground/70 border-transparent"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "overview" && (
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { metric: "Inventory Accuracy", value: "98.5%", desc: "Stock levels match records" },
                { metric: "Avg. Order Time", value: "2.3 hrs", desc: "From order to delivery" },
                { metric: "Customer Retention", value: "94.2%", desc: "Repeat purchase rate" },
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-foreground/5 rounded-lg">
                  <p className="text-foreground/70 text-sm mb-2">{item.metric}</p>
                  <p className="text-3xl font-bold text-primary mb-1">{item.value}</p>
                  <p className="text-sm text-foreground/60">{item.desc}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "pharmacy" && (
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Stock Status",
                  items: ["✓ 450 medicines in stock", "⚠ 12 low stock alerts", "✗ 3 items expired"],
                },
                {
                  title: "Recent Alerts",
                  items: [
                    "High-demand Paracetamol low",
                    "Expiry: Antibiotic batch expires in 5 days",
                    "New supplier pricing available",
                  ],
                },
              ].map((section, idx) => (
                <div key={idx} className="p-4 bg-foreground/5 rounded-lg">
                  <h4 className="font-bold text-foreground mb-3">{section.title}</h4>
                  <ul className="space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="text-sm text-foreground/70">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === "supplier" && (
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Growth Metrics",
                  items: ["Revenue: $2.4M (↑22%)", "Market share: 12.3% (↑5%)", "New regions: 3 expanded"],
                },
                {
                  title: "Opportunities",
                  items: [
                    "5 high-demand medicines identified",
                    "Bulk order from 8 new pharmacies",
                    "Seasonal demand peak predicted",
                  ],
                },
              ].map((section, idx) => (
                <div key={idx} className="p-4 bg-foreground/5 rounded-lg">
                  <h4 className="font-bold text-foreground mb-3">{section.title}</h4>
                  <ul className="space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="text-sm text-foreground/70">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="mt-12 p-8 bg-primary/10 rounded-xl border border-primary/20 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-2">Ready to Get Started?</h2>
          <p className="text-foreground/70 mb-6">Join hundreds of pharmacies using MediMind for smarter operations</p>
          <Link
            href="/login"
            className="inline-block px-8 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition"
          >
            Login or Sign Up
          </Link>
        </div>
      </main>
    </div>
  )
}
