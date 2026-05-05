import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Feather, ArrowLeft, Eye, EyeOff, Check } from 'lucide-react';

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      navigate('/login');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index}`);
        nextInput?.focus();
      }
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-6 flex items-center justify-between">
        <Link to="/login" className="inline-flex items-center gap-2 text-[#0d4d3d]">
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </Link>
        <div className="flex items-center gap-2 text-[#0d4d3d]">
          <Feather className="w-6 h-6" />
          <span>Gorion Bank</span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-[#0d4d3d]">Reset Password</h2>
            <p className="text-gray-600">
              {step === 1 && 'Enter your phone number'}
              {step === 2 && 'Verify your identity'}
              {step === 3 && 'Create new password'}
            </p>
          </div>

          <div className="flex justify-center gap-2">
            <div className={`h-2 w-12 rounded-full transition-all ${step >= 1 ? 'bg-[#14b8a6]' : 'bg-gray-200'}`} />
            <div className={`h-2 w-12 rounded-full transition-all ${step >= 2 ? 'bg-[#14b8a6]' : 'bg-gray-200'}`} />
            <div className={`h-2 w-12 rounded-full transition-all ${step >= 3 ? 'bg-[#14b8a6]' : 'bg-gray-200'}`} />
          </div>

          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="phone" className="text-[#1a2e2a] block">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+63 XXX XXX XXXX"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-4 py-4 bg-[#f0fdf9] border border-[#14b8a6]/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#14b8a6] transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0d4d3d] text-white py-4 rounded-2xl hover:bg-[#0f766e] transition-all active:scale-98"
              >
                Send Code
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleNext} className="space-y-6">
              <div className="text-center space-y-2">
                <p className="text-gray-600 text-sm">
                  We sent a code to {phoneNumber || '+63 XXX XXX XXXX'}
                </p>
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
                className="w-full bg-[#0d4d3d] text-white py-4 rounded-2xl hover:bg-[#0f766e] transition-all active:scale-98"
              >
                Verify Code
              </button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleNext} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="newPassword" className="text-[#1a2e2a] block">
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="newPassword"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-4 bg-[#f0fdf9] border border-[#14b8a6]/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#14b8a6] transition-all pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#0d4d3d] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="confirmNewPassword" className="text-[#1a2e2a] block">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    id="confirmNewPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-4 bg-[#f0fdf9] border border-[#14b8a6]/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#14b8a6] transition-all pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#0d4d3d] transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0d4d3d] text-white py-4 rounded-2xl hover:bg-[#0f766e] transition-all active:scale-98 flex items-center justify-center gap-2"
              >
                <span>Reset Password</span>
                <Check className="w-5 h-5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
