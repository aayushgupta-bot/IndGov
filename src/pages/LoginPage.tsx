import React, { useState } from 'react';
import { Lock, Mail, User, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoginPageProps {
  onLogin: () => void;
}

function LoginPage({ onLogin }: LoginPageProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 to-white p-4">
      <div className="flex w-full max-w-6xl shadow-2xl rounded-2xl overflow-hidden bg-white">
        
        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 p-10">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              
              <h1 className="text-xl font-bold text-blue-700">🇮🇳 IndiaGov Portal</h1>
            </div>
            <p className="text-sm text-gray-500">One Nation, One Portal</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={isFlipped ? 'register' : 'login'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-semibold mb-2">{isFlipped ? 'Create Account' : 'Welcome Back'}</h2>
              <p className="text-gray-500 mb-6">
                {isFlipped ? 'Join the portal for access to government services' : 'Login to access all government services'}
              </p>

              <form onSubmit={isFlipped ? handleRegisterSubmit : handleSubmit} className="space-y-5">
                {isFlipped && (
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Email or Aadhaar</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your email or Aadhaar"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                </div>

                {isFlipped && (
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Confirm Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                        placeholder="Confirm your password"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center text-sm text-gray-600">
                  {!isFlipped && (
                    <>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        Remember me
                      </label>
                      <a href="#" className="text-blue-600 hover:underline">Forgot Password?</a>
                    </>
                  )}
                </div>

                <button
                  type="submit"
                  className={`w-full py-2 rounded-lg text-white font-semibold shadow transition duration-300 ${
                    isFlipped
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600'
                  }`}
                >
                  {isFlipped ? 'Create Account' : 'Sign In'}
                </button>
              </form>

              <div className="mt-6 text-center">
                <button
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="text-blue-600 hover:text-purple-600 transition-colors font-medium"
                >
                  {isFlipped ? 'Already have an account? Sign in' : "Don't have an account? Register"}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Emblem */}
        <div className="hidden md:flex w-1/2 bg-gray-100 items-center justify-center relative flex-col text-center p-30">
          <img
            src="img.png"
            alt="Emblem"
            className="h-90 w-auto object-contain mb-4"
          />
          <h1 className="text-xl font-semibold">One Nation, One Portal</h1>
          <p className="text-sm text-gray-600 mt-2">Your gateway to all government services</p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;