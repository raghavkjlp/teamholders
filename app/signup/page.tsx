"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const router = useRouter()
  const [userType, setUserType] = useState<"pharmacy" | "supplier" | null>(null)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    organizationName: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.email) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email"

    if (!formData.password) newErrors.password = "Password is required"
    else if (formData.password.length < 8) newErrors.password = "Password must be 8+ characters"

    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords don't match"

    if (!formData.organizationName) newErrors.organizationName = "Organization name is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsLoading(true)
    // Simulate signup
    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (userType === "pharmacy") {
      router.push("/pharmacy-login")
    } else {
      router.push("/supplier-login")
    }
    setIsLoading(false)
  }

  if (!userType) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                M
              </div>
              <span className="text-2xl font-bold text-foreground">MediMind</span>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Join MediMind</h1>
            <p className="text-lg text-foreground/70">Choose your role to get started</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Pharmacy Card */}
            <button
              onClick={() => setUserType("pharmacy")}
              className="p-8 rounded-xl border-2 border-border hover:border-primary hover:shadow-lg transition bg-white"
            >
              <div className="text-5xl mb-4">💊</div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Pharmacy</h2>
              <p className="text-foreground/70 mb-4">Optimize inventory and reduce waste</p>
              <ul className="text-sm text-foreground/60 space-y-2">
                <li>✓ Real-time inventory tracking</li>
                <li>✓ AI demand forecasting</li>
                <li>✓ Waste reduction</li>
                <li>✓ Smart alerts</li>
              </ul>
            </button>

            {/* Supplier Card */}
            <button
              onClick={() => setUserType("supplier")}
              className="p-8 rounded-xl border-2 border-border hover:border-primary hover:shadow-lg transition bg-white"
            >
              <div className="text-5xl mb-4">🚚</div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Supplier</h2>
              <p className="text-foreground/70 mb-4">Scale your business intelligently</p>
              <ul className="text-sm text-foreground/60 space-y-2">
                <li>✓ Growth analytics</li>
                <li>✓ Demand insights</li>
                <li>✓ Performance tracking</li>
                <li>✓ Market opportunities</li>
              </ul>
            </button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-foreground/70">
              Already have an account?{" "}
              <Link href="/pharmacy-login" className="text-primary hover:underline font-medium">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <button onClick={() => setUserType(null)} className="mb-4 text-primary hover:text-primary/80 font-medium">
          ← Back
        </button>

        <div className="bg-white rounded-xl p-8 border border-border">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Sign Up as {userType === "pharmacy" ? "Pharmacy" : "Supplier"}
            </h1>
            <p className="text-foreground/70">Create your account to get started</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Organization Name</label>
              <input
                type="text"
                name="organizationName"
                value={formData.organizationName}
                onChange={handleChange}
                placeholder={userType === "pharmacy" ? "Pharmacy Name" : "Supplier Name"}
                className="w-full px-4 py-2 rounded-lg border border-border bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.organizationName && <p className="text-sm text-destructive mt-1">{errors.organizationName}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full px-4 py-2 rounded-lg border border-border bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Min. 8 characters"
                className="w-full px-4 py-2 rounded-lg border border-border bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.password && <p className="text-sm text-destructive mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className="w-full px-4 py-2 rounded-lg border border-border bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {errors.confirmPassword && <p className="text-sm text-destructive mt-1">{errors.confirmPassword}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="mt-6 text-center text-foreground/70">
            Already have an account?{" "}
            <Link
              href={userType === "pharmacy" ? "/pharmacy-login" : "/supplier-login"}
              className="text-primary hover:underline font-medium"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
