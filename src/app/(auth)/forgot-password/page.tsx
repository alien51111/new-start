'use client';

import { useState } from 'react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add forgot password logic here
    console.log('Password reset request for:', email);
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="backdrop-blur-md bg-white/5 border border-purple-500/20 rounded-2xl p-8 shadow-2xl">
              <h2 className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Check your email
              </h2>
              <p className="mt-4 text-sm text-gray-300">
                We&apos;ve sent a password reset link to <strong className="text-purple-400">{email}</strong>
              </p>
              <div className="mt-6">
                <p className="text-sm text-gray-400">
                  Didn&apos;t receive the email? Check your spam folder or{' '}
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="font-medium text-purple-400 hover:text-purple-300 transition-colors duration-300"
                  >
                    try again
                  </button>
                </p>
              </div>
              <div className="mt-6">
                <a
                  href="/login"
                  className="font-medium text-purple-400 hover:text-purple-300 transition-colors duration-300"
                >
                  Back to sign in
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Forgot your password?
          </h2>
          <p className="mt-2 text-sm text-gray-300">
            Enter your email address and we&apos;ll send you a link to reset your password.
          </p>
        </div>
        
        <div className="backdrop-blur-md bg-white/5 border border-purple-500/20 rounded-2xl p-8 shadow-2xl">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full px-4 py-3 bg-white/10 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-400/50 transition-all duration-300 backdrop-blur-sm"
                placeholder="Enter your email address"
                value={email}
                onChange={handleChange}
              />
            </div>

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
              >
                <span className="relative z-10">Send reset link</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>

            <div className="text-center">
              <a href="/login" className="font-medium text-purple-400 hover:text-purple-300 transition-colors duration-300">
                Back to sign in
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
