"use client"

import { useState } from "react"
import Link from "next/link"

export default function LandingPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-border">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">M</div>
            <span className="text-xl font-bold text-foreground">MediMind</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#about" className="text-sm font-medium text-foreground/70 hover:text-foreground">
              About
            </a>
            <a href="#contact" className="text-sm font-medium text-foreground/70 hover:text-foreground">
              Contact
            </a>
            <Link href="/login" className="px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition">
              Login
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Smart Pharmacy Management</h1>
          <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Intelligent inventory tracking, demand forecasting, and waste reduction for modern pharmacies and suppliers.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/login"
              className="px-8 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition"
            >
              Get Started
            </Link>
            <Link
              href="/dashboard-preview"
              className="px-8 py-3 bg-white text-primary font-medium rounded-lg border border-primary hover:bg-primary/5 transition"
            >
              View Dashboard
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-foreground/5 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why Choose MediMind?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "📦",
                  title: "Real-time Inventory",
                  desc: "Track stock levels, expiry dates, and reorder points automatically.",
                },
                {
                  icon: "🤖",
                  title: "AI Forecasting",
                  desc: "Predict demand with 94% accuracy using advanced analytics.",
                },
                {
                  icon: "♻️",
                  title: "Waste Reduction",
                  desc: "Minimize expired stock and optimize inventory turnover.",
                },
              ].map((feature, idx) => (
                <div key={idx} className="p-8 bg-white rounded-xl border border-border hover:shadow-lg transition">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-foreground/70">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Supplier Growth Solutions</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Market Expansion",
                desc: "Reach new pharmacy partners and expand your distribution network with our intelligent matching system.",
                metrics: "3x faster growth",
              },
              {
                title: "Reduce Wastage",
                desc: "Optimize supply chain and reduce expired inventory through AI-powered demand forecasting.",
                metrics: "40% less waste",
              },
              {
                title: "Revenue Growth",
                desc: "Increase sales with better inventory visibility and supplier relationship management tools.",
                metrics: "35% revenue increase",
              },
              {
                title: "Smart Analytics",
                desc: "Get detailed insights into market trends, customer behavior, and sales performance.",
                metrics: "Real-time reporting",
              },
            ].map((benefit, idx) => (
              <div
                key={idx}
                className="p-8 bg-primary/5 rounded-xl border border-primary/20 hover:bg-primary/10 transition"
              >
                <h3 className="text-xl font-bold text-primary mb-2">{benefit.title}</h3>
                <p className="text-foreground/70 mb-4">{benefit.desc}</p>
                <div className="text-sm font-semibold text-primary">{benefit.metrics}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-destructive/5 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Combat Pharmaceutical Waste</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {[
                {
                  number: "40%",
                  label: "Average waste reduction",
                  desc: "Our AI model prevents overstock and expiration issues.",
                },
                {
                  number: "94%",
                  label: "Forecast accuracy",
                  desc: "Predict demand patterns with machine learning precision.",
                },
                {
                  number: "24/7",
                  label: "Real-time monitoring",
                  desc: "Continuous tracking of inventory health and alerts.",
                },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-4xl font-bold text-destructive mb-2">{stat.number}</div>
                  <h3 className="font-semibold text-foreground mb-2">{stat.label}</h3>
                  <p className="text-sm text-foreground/70">{stat.desc}</p>
                </div>
              ))}
            </div>
            <div className="bg-white p-8 rounded-xl border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">How We Reduce Waste</h3>
              <ul className="space-y-3">
                {[
                  "Smart inventory optimization to prevent overstocking",
                  "Expiry date tracking with automatic alerts and FIFO rotation",
                  "AI-powered demand forecasting to match supply with real needs",
                  "Supplier collaboration tools to streamline reordering",
                  "Real-time wastage analytics and improvement recommendations",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center text-sm font-bold text-destructive">
                      ✓
                    </span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">About MediMind</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-foreground/70 mb-4">
                MediMind is revolutionizing pharmaceutical supply chain management by combining AI-powered analytics
                with practical inventory solutions. We help pharmacies and suppliers work smarter, reduce waste, and
                grow together.
              </p>
              <p className="text-foreground/70 mb-4">
                Founded by pharmacy industry veterans and tech experts, our platform brings together two decades of
                healthcare experience with cutting-edge artificial intelligence.
              </p>
              <h3 className="text-xl font-bold text-foreground mt-8 mb-4">Why We Exist</h3>
              <ul className="space-y-2">
                {[
                  "Reduce pharmaceutical waste globally",
                  "Enable better decision-making through data",
                  "Build stronger supplier-pharmacy partnerships",
                  "Improve medication accessibility and affordability",
                ].map((reason, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-foreground/70">
                    <span className="text-primary font-bold">•</span>
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-primary/10 rounded-xl p-8 border border-primary/20">
              <h3 className="text-2xl font-bold text-foreground mb-6">Our Impact</h3>
              <div className="space-y-6">
                {[
                  { number: "500+", label: "Active Pharmacies" },
                  { number: "150+", label: "Suppliers" },
                  { number: "2M+", label: "Medicines Tracked" },
                  { number: "40%", label: "Average Waste Reduction" },
                ].map((impact, idx) => (
                  <div key={idx}>
                    <div className="text-3xl font-bold text-primary">{impact.number}</div>
                    <div className="text-sm text-foreground/70">{impact.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-foreground/5 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Get In Touch</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-6">Contact Information</h3>
                <div className="space-y-4">
                  {[
                    { label: "Email", value: "support@medimind.com", icon: "📧" },
                    { label: "Phone", value: "+1 (555) 123-4567", icon: "📞" },
                    { label: "Address", value: "123 Healthcare Ave, Medical City, HC 12345", icon: "📍" },
                    { label: "Hours", value: "Monday - Friday, 9AM - 6PM EST", icon: "🕐" },
                  ].map((contact, idx) => (
                    <div key={idx} className="flex gap-4">
                      <span className="text-2xl">{contact.icon}</span>
                      <div>
                        <p className="font-semibold text-foreground text-sm">{contact.label}</p>
                        <p className="text-foreground/70">{contact.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white p-8 rounded-xl border border-border">
                <h3 className="text-xl font-bold text-foreground mb-6">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Your message..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-4 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition"
                  >
                    Send Message
                  </button>
                  {submitted && (
                    <p className="text-center text-sm text-accent font-medium">
                      Thanks for reaching out! We'll reply soon.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-border bg-foreground/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                    M
                  </div>
                  <span className="font-bold text-foreground">MediMind</span>
                </div>
                <p className="text-sm text-foreground/70">Smart pharmacy management for modern healthcare.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">Product</h4>
                <ul className="space-y-2 text-sm">
                  {["Features", "Pricing", "Security", "Status"].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-foreground/70 hover:text-foreground">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">Company</h4>
                <ul className="space-y-2 text-sm">
                  {["About", "Blog", "Careers", "Contact"].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-foreground/70 hover:text-foreground">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">Legal</h4>
                <ul className="space-y-2 text-sm">
                  {["Privacy", "Terms", "Cookies", "License"].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-foreground/70 hover:text-foreground">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="border-t border-border pt-8 text-center text-sm text-foreground/70">
              <p>&copy; 2025 MediMind. All rights reserved. Smart pharmacy management for modern healthcare.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
