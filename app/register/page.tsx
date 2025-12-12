'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useAuthStore } from '@/lib/store';
import { useLanguageStore } from '@/lib/language-store';
import { useRegionStore } from '@/lib/region-store';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface RegisterForm {
  email?: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'STUDENT' | 'EMPLOYER' | 'RECRUITER' | 'MENTOR' | 'ADMIN';
  phoneNumber?: string;
  region?: string;
  language?: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const { language } = useLanguageStore();
  const { selectedRegion } = useRegionStore();
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: RegisterForm) => {
    setLoading(true);
    try {
      // Validate that at least email or phone is provided
      if (!data.email && !data.phoneNumber) {
        toast.error('Please provide either email or phone number');
        setLoading(false);
        return;
      }

      // Validate and clean role - ensure it's a valid enum value
      const validRoles = ['STUDENT', 'EMPLOYER', 'RECRUITER', 'MENTOR', 'ADMIN'];
      let selectedRole = data.role || 'STUDENT';
      
      // If role is not valid, default to STUDENT
      if (!validRoles.includes(selectedRole)) {
        console.warn(`Invalid role "${selectedRole}" provided, defaulting to STUDENT`);
        selectedRole = 'STUDENT';
      }

      // Clean up empty strings and set defaults
      const registrationData: any = {
        firstName: data.firstName,
        lastName: data.lastName,
        password: data.password,
        role: selectedRole,
      };

      // Only include email if it's not empty
      if (data.email && data.email.trim() !== '') {
        registrationData.email = data.email.trim();
      }

      // Only include phoneNumber if it's not empty
      if (data.phoneNumber && data.phoneNumber.trim() !== '') {
        registrationData.phoneNumber = data.phoneNumber.trim();
      }

      // Add region and language if available
      if (selectedRegion?.code) {
        registrationData.region = selectedRegion.code;
      } else if (data.region && data.region.trim() !== '') {
        registrationData.region = data.region.trim();
      }

      if (language) {
        registrationData.language = language;
      } else if (data.language && data.language.trim() !== '') {
        registrationData.language = data.language.trim();
      } else {
        registrationData.language = 'en';
      }

      console.log('Submitting registration:', { ...registrationData, password: '***' });
      
      // Final validation before sending
      if (!validRoles.includes(registrationData.role)) {
        toast.error(`Invalid role selected. Please select a valid role from the dropdown.`);
        setLoading(false);
        return;
      }

      const response = await api.post('/auth/register', registrationData);
      console.log('Registration response:', response.data);
      if (response.data && response.data.user && response.data.access_token) {
        setAuth(response.data.user, response.data.access_token);
        toast.success('Registration successful!');
        router.push('/dashboard');
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error: any) {
      console.error('Full registration error:', error);
      console.error('Error response:', error.response);
      let errorMessage = 'Registration failed';
      
      if (error.response) {
        // Server responded with error
        const errorData = error.response.data;
        console.error('Full error data:', JSON.stringify(errorData, null, 2));
        
        if (errorData) {
          // Handle NestJS validation errors
          if (Array.isArray(errorData.message)) {
            errorMessage = errorData.message.map((msg: any) => {
              if (typeof msg === 'string') return msg;
              if (msg?.constraints) {
                return Object.values(msg.constraints).join(', ');
              }
              return JSON.stringify(msg);
            }).join('. ');
          } else if (errorData.message) {
            errorMessage = errorData.message;
          } else if (errorData.error) {
            errorMessage = errorData.error;
          }
        }
        
        if (error.response.status === 409) {
          errorMessage = 'Email or phone number already registered. Please login instead.';
        } else if (error.response.status === 400) {
          if (!errorMessage || errorMessage === 'Registration failed') {
            errorMessage = 'Invalid data. Please check your input. Make sure you selected a valid role (STUDENT, EMPLOYER, RECRUITER, MENTOR, or ADMIN).';
          }
        }
      } else if (error.request) {
        // Request made but no response
        errorMessage = 'Cannot connect to server. Please check if backend is running at http://localhost:3001';
      } else {
        errorMessage = error.message || 'Registration failed';
      }
      
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-20">
        <div className="max-w-md mx-auto bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-gray-200">Sign Up</h1>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  First Name
                </label>
                <input
                  {...register('firstName', { required: 'First name is required' })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                />
                {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Last Name
                </label>
                <input
                  {...register('lastName', { required: 'Last name is required' })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                />
                {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Email (Optional - can use phone instead)
              </label>
              <input
                type="email"
                {...register('email')}
                placeholder="your@email.com"
                className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Password
              </label>
              <input
                type="password"
                {...register('password', { required: 'Password is required', minLength: 6 })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                I am a <span className="text-red-500">*</span>
              </label>
              <select
                {...register('role', { 
                  required: 'Role is required',
                  validate: (value) => {
                    const validRoles = ['STUDENT', 'EMPLOYER', 'RECRUITER', 'MENTOR', 'ADMIN'];
                    return validRoles.includes(value) || 'Please select a valid role';
                  }
                })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
                defaultValue="STUDENT"
              >
                <option value="STUDENT">Student / Job Seeker</option>
                <option value="EMPLOYER">Employer</option>
                <option value="RECRUITER">Recruiter</option>
                <option value="MENTOR">Mentor</option>
                <option value="ADMIN">Admin</option>
              </select>
              {errors.role && <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Phone Number (Optional - can use email instead)
              </label>
              <input
                type="tel"
                {...register('phoneNumber')}
                placeholder="+7 700 123 4567"
                className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Provide either email or phone number (or both)
              </p>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>
          <p className="mt-6 text-center text-gray-600 dark:text-gray-400">
            Already have an account?{' '}
            <Link href="/login" className="text-primary-600 dark:text-primary-400 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

