import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Eye, EyeOff, Feather, Check, ArrowLeft } from 'lucide-react';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export default function Register() {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    middleName: '',
    email: '',
    userName: '',
    phoneNumber: '',
    password: '',
  });
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const navigate = useNavigate();

  const handleNext = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      try {
        await api.post('/user', {
          firstName: formData.firstName,
          lastName: formData.lastName,
          middleName: formData.middleName,
          email: formData.email,
          userName: formData.userName,
          phoneNumber: formData.phoneNumber,
          password: formData.password
        });
        toast.success('Registration successful! Please log in with your new account.');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } catch (error) {
        console.log(error)
        toast.error(error.response.data.message || 'An error occurred during registration. Please try again.');
        return;
      }
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-6">
        <Link to="/" className="inline-flex items-center gap-2 text-[#0d4d3d]">
          <Feather className="w-6 h-6" />
          <span>Gorion Bank</span>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="max-w-md w-full space-y-8">
          <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 text-[#0d4d3d] hover:text-[#14b8a6]">
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <div className="text-center space-y-2">
            <h2 className="text-[#0d4d3d]">Create Account</h2>
            <p className="text-gray-600">
              {step === 1 ? 'Join Gorion Bank today' : 'Verify your phone number'}
            </p>
          </div>

          <div className="flex justify-center gap-2">
            <div className={`h-2 w-16 rounded-full transition-all ${step >= 1 ? 'bg-[#14b8a6]' : 'bg-gray-200'}`} />
            <div className={`h-2 w-16 rounded-full transition-all ${step >= 2 ? 'bg-[#14b8a6]' : 'bg-gray-200'}`} />
          </div>

          {step === 1 ? (
            <form onSubmit={handleNext} className="space-y-5">
              {/* Name Group */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-[#1a2e2a] block">First Name</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="input"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[#1a2e2a] block">Last Name</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="input"
                    required
                  />
                </div>
              </div>

              {/* Middle Name */}
              <div className="space-y-2">
                <label className="text-[#1a2e2a] block">
                  Middle Name <span className="text-gray-400 text-xs">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.middleName}
                  onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
                  className="input"
                />
              </div>

              {/* Username */}
              <div className="space-y-2">
                <label className="text-[#1a2e2a] block">Username</label>
                <input
                  type="text"
                  value={formData.userName}
                  onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                  className="input"
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-[#1a2e2a] block">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input"
                  required
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-[#1a2e2a] block">Phone Number</label>
                <input
                  type="tel"
                  placeholder="+63 XXX XXX XXXX"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  className="input"
                  required
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label className="text-[#1a2e2a] block">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="input pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="eye-btn"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              {/* <div className="space-y-2">
                <label className="text-[#1a2e2a] block">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="input pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="eye-btn"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div> */}

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-[#0d4d3d] text-white py-4 rounded-2xl hover:bg-[#0f766e] transition-all active:scale-95 disabled:opacity-50"
              >
                Continue
              </button>
            </form>
          ) : (
            <form onSubmit={handleNext} className="space-y-6">
              <div className="text-center space-y-2">
                <p className="text-gray-600 text-sm">
                  We sent a code to {formData.phoneNumber || '+63 XXX XXX XXXX'}
                </p>
                <p>Enter <span className="font-bold">123456</span> for testing</p>
              </div>

              <div className="flex justify-center gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    className="w-12 h-14 text-center bg-[#f0fdf9] border border-[#14b8a6]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14b8a6] transition-all"
                  />
                ))}
              </div>

              <div className="text-center">
                <button
                  type="button"
                  className="text-sm text-[#14b8a6] hover:text-[#0f766e] transition-colors"
                >
                  Resend Code
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0d4d3d] text-white py-4 rounded-2xl hover:bg-[#0f766e] transition-all active:scale-98 flex items-center justify-center gap-2"
              >
                <span>Verify & Create Account</span>
                <Check className="w-5 h-5" />
              </button>
            </form>
          )}

          <div className="text-center">
            <p className="text-gray-600 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-[#14b8a6] hover:text-[#0f766e] transition-colors">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
