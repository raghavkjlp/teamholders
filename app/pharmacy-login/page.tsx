"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"
import { useAuth } from "../providers"

export default function PharmacyLogin() {
  const router = useRouter()
  const { setUserRole, setIsLoggedIn } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setUserRole("pharmacy")
      setIsLoggedIn(true)
      router.push("/pharmacy-dashboard")
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
              M
            </div>
            <span className="text-2xl font-bold text-foreground">MediMind</span>
          </Link>
          <h1 className="text-3xl font-bold text-foreground mb-2">Pharmacy Login</h1>
          <p className="text-foreground/70">Sign in to manage your inventory and forecasts</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-border">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-foreground">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="admin@pharmacy.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition text-foreground placeholder:text-foreground/50"
                required
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-foreground">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition text-foreground placeholder:text-foreground/50"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/50 hover:text-foreground transition"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border accent-primary" />
                <span className="text-foreground/70">Remember me</span>
              </label>
              <a href="#" className="text-primary hover:text-primary/80 font-medium transition">
                Forgot Password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 disabled:opacity-50 transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Signing in...
                </>
              ) : (
                "Sign In to Pharmacy"
              )}
            </button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-foreground/70">New to MediMind?</span>
              </div>
            </div>

            {/* Sign Up Link */}
            <Link
              href="/signup"
              className="w-full py-3 border-2 border-primary text-primary font-medium rounded-lg hover:bg-primary/5 transition text-center block"
            >
              Create Pharmacy Account
            </Link>
          </form>

          {/* Additional Links */}
          <div className="mt-6 pt-6 border-t border-border space-y-3 text-center">
            <p className="text-sm text-foreground/70">
              Are you a supplier?{" "}
              <Link href="/supplier-login" className="text-primary font-medium hover:text-primary/80 transition">
                Sign in here
              </Link>
            </p>
            <p className="text-sm text-foreground/70">
              Back to{" "}
              <Link href="/" className="text-primary font-medium hover:text-primary/80 transition">
                Home
              </Link>
            </p>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 p-4 bg-white/50 rounded-lg border border-border backdrop-blur-sm">
          <p className="text-sm text-foreground/70 text-center">
            Secure login with industry-standard encryption. Your data is protected.
          </p>
        </div>
      </div>
    </div>
  )
}
