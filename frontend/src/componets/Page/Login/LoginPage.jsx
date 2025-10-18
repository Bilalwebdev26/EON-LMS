import React, { useState } from 'react';

export default function TherapyLogin() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      console.log('Login attempt:', formData);
      alert('Login successful! (Demo)');
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="mb-10  relative overflow-hidden flex items-center justify-center bg-[#325343]" style={{
      background: 'bg-[#325343]'
    }}>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-white" style={{
        clipPath: 'ellipse(100% 100% at 50% 100%)'
      }}></div>

      <div className="relative z-10 w-full max-w-md mx-4 bg-white rounded-3xl border-2 border-[#325343] shadow-2xl p-6 sm:p-8">
        <div className="text-center mb-1 text-xl font-semibold" style={{ color: '#2d5f4f' }}>
          Logo
        </div>
        
        <h1 className="text-center text-2xl sm:text-3xl font-bold mb-1" style={{ color: '#2d5f4f' }}>
          Welcome Back
        </h1>
        
        <p className="text-center text-gray-600 text-sm mb-6">
          Login to continue your journey to happiness
        </p>
        
        <div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 font-medium mb-1.5 text-sm">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={`w-full px-3 py-2.5 border-2 rounded-xl text-sm outline-none transition-all ${
                errors.email 
                  ? 'border-red-400' 
                  : 'border-gray-200'
              }`}
              onFocus={(e) => {
                if (!errors.email) {
                  e.target.style.borderColor = '#4a8570';
                  e.target.style.boxShadow = '0 0 0 3px rgba(74, 133, 112, 0.1)';
                }
              }}
              onBlur={(e) => {
                if (!errors.email) {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.boxShadow = 'none';
                }
              }}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>
          
          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700 font-medium mb-1.5 text-sm">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={`w-full px-3 py-2.5 border-2 rounded-xl text-sm outline-none transition-all ${
                errors.password 
                  ? 'border-red-400' 
                  : 'border-gray-200'
              }`}
              onFocus={(e) => {
                if (!errors.password) {
                  e.target.style.borderColor = '#4a8570';
                  e.target.style.boxShadow = '0 0 0 3px rgba(74, 133, 112, 0.1)';
                }
              }}
              onBlur={(e) => {
                if (!errors.password) {
                  e.target.style.borderColor = '#e5e7eb';
                  e.target.style.boxShadow = 'none';
                }
              }}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
            <div className="text-right mt-2">
              <a 
                href="#forgot" 
                className="text-sm transition-colors"
                style={{ color: '#4a8570' }}
                onMouseEnter={(e) => e.target.style.color = '#2d5f4f'}
                onMouseLeave={(e) => e.target.style.color = '#4a8570'}
              >
                Forgot Password?
              </a>
            </div>
          </div>

          <div className="flex items-center my-5">
            <input
              type="checkbox"
              id="remember"
              name="remember"
              checked={formData.remember}
              onChange={handleChange}
              className="w-4.5 h-4.5 mr-2.5 cursor-pointer"
              style={{ accentColor: '#4a8570' }}
            />
            <label htmlFor="remember" className="text-gray-600 cursor-pointer text-sm">
              Remember me
            </label>
          </div>
          
          <button
            onClick={handleSubmit}
            className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all mt-5 cursor-pointer"
            style={{ background: '#4a8570' }}
            onMouseEnter={(e) => {
              e.target.style.background = '#2d5f4f';
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 5px 15px rgba(74, 133, 112, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#4a8570';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
            onMouseDown={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Login
          </button>
        </div>

        <div className="relative text-center my-5">
          <div className="absolute left-0 top-1/2 w-full h-px bg-gray-200"></div>
          <span className="relative bg-white px-4 text-gray-400 text-xs">OR</span>
        </div>

        <div className="text-center text-gray-600 text-sm">
          Don't have an account?{' '}
          <a
            href="/signup" 
            className="font-semibold transition-colors"
            style={{ color: '#4a8570' }}
            onMouseEnter={(e) => e.target.style.color = '#2d5f4f'}
            onMouseLeave={(e) => e.target.style.color = '#4a8570'}
          >
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
}