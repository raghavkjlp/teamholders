"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "../providers"

export default function LoginPage() {
  const router = useRouter()
  const { setUserRole, setIsLoggedIn } = useAuth()
  const [userRole, setUserRoleState] = useState<"pharmacy" | "supplier" | null>(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!userRole) {
      setError("Please select your account type")
      return
    }

    if (!email || !password) {
      setError("Please enter both email and password")
      return
    }

    setUserRole(userRole)
    setIsLoggedIn(true)

    if (userRole === "pharmacy") {
      router.push("/pharmacy-dashboard")
    } else if (userRole === "supplier") {
      router.push("/supplier-dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white font-bold mx-auto mb-4">
            M
          </div>
          <h1 className="text-3xl font-bold text-foreground">MediMind</h1>
          <p className="text-foreground/70 mt-2">Smart Pharmacy Management</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6">Login to Your Account</h2>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-3">Account Type</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setUserRoleState("pharmacy")
                  setError("")
                }}
                className={`py-3 px-4 rounded-lg font-medium transition text-sm ${
                  userRole === "pharmacy"
                    ? "bg-primary text-white shadow-md"
                    : "bg-secondary text-foreground hover:bg-secondary/80 border border-border"
                }`}
              >
                🏥 Pharmacy
              </button>
              <button
                onClick={() => {
                  setUserRoleState("supplier")
                  setError("")
                }}
                className={`py-3 px-4 rounded-lg font-medium transition text-sm ${
                  userRole === "supplier"
                    ? "bg-primary text-white shadow-md"
                    : "bg-secondary text-foreground hover:bg-secondary/80 border border-border"
                }`}
              >
                🚚 Supplier
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2 rounded-lg border border-border bg-white text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-white text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/60 hover:text-foreground"
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
              />
              <label htmlFor="remember" className="ml-2 text-sm text-foreground/70">
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition mt-6"
            >
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border"></div>
            <span className="text-sm text-foreground/70">or</span>
            <div className="flex-1 h-px bg-border"></div>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-foreground/70 text-sm">
            Don't have an account?{" "}
            <Link href="/signup" className="text-primary font-medium hover:text-primary/80">
              Sign up here
            </Link>
          </p>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link href="/" className="text-sm text-primary hover:text-primary/80">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
