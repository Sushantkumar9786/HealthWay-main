import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Phone,
  ArrowRight,
  ArrowLeft,
  Lock,
  AlertCircle,
  CreditCard,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

type LoginStep = 'method' | 'mobile' | 'otp' | 'abha' | 'abha_otp';

export default function PatientLogin() {
  const navigate = useNavigate();
  const { quickLogin } = useAuth();
  const [step, setStep] = useState<LoginStep>('method');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [abhaId, setAbhaId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOTP = () => {
    if (mobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1000);
  };

  const handleVerifyOTP = async () => {
    const entered = otp.join('');
    if (entered.length !== 6) {
      setError('Please enter complete 6-digit OTP');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      await quickLogin('sunita.patil');
    } catch (err) {
      console.warn('Auto auth login failed:', err);
    }
    setTimeout(() => {
      setIsLoading(false);
      navigate('/patient/dashboard');
    }, 600);
  };

  const handleQuickDemo = async () => {
    setError('');
    setIsLoading(true);
    try {
      await quickLogin('sunita.patil');
    } catch (err) {
      console.warn('Demo login failed:', err);
    }
    setIsLoading(false);
    navigate('/patient/dashboard');
  };

  const handleAbhaSubmit = () => {
    if (abhaId.trim().length < 8) {
      setError('Please enter a valid ABHA ID');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('abha_otp');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-between">
      {/* Top Header */}
      <div className="bg-[#1A4B8C] text-white px-6 py-4 border-b border-blue-900">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <div onClick={() => navigate('/')} className="flex items-center gap-2.5 cursor-pointer">
            <img
              src="/logo.png"
              alt="HealthWay"
              className="h-8 w-8 object-contain rounded bg-white p-0.5"
            />
            <div>
              <span className="font-extrabold text-base tracking-tight">HealthWay</span>
              <span className="text-xs text-blue-200 block leading-none">Patient Access Portal</span>
            </div>
          </div>
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-[#F57C00] via-[#FF9800] to-[#F57C00]" />

      {/* Main Login Card */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl border border-[#CFD8DC] shadow-sm p-8">
            {/* Header Icon & Title */}
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-[#E8F0FE] text-[#1A4B8C] rounded-full flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1C2B3A]">
                Patient Login
              </h1>
              <p className="text-xs sm:text-sm text-[#546E7A] mt-1">
                Access your ABHA health records, lab reports, and medicine availability
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-[#FFEBEE] border border-[#C62828]/40 rounded-xl text-xs text-[#C62828] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* STEP 1: METHOD SELECTION */}
            {step === 'method' && (
              <div className="space-y-3.5">
                <button
                  onClick={() => {
                    setError('');
                    setStep('mobile');
                  }}
                  className="w-full flex items-center justify-between p-4 border-2 border-[#CFD8DC] rounded-xl hover:border-[#1A4B8C] hover:bg-[#E8F0FE] transition-all group text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 bg-[#E8F0FE] group-hover:bg-[#1A4B8C] rounded-lg flex items-center justify-center transition-colors">
                      <Phone className="w-5 h-5 text-[#1A4B8C] group-hover:text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#1C2B3A]">Login with Mobile Number</p>
                      <p className="text-xs text-[#546E7A]">Fast and secure login via SMS OTP</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#1A4B8C] transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  onClick={() => {
                    setError('');
                    setStep('abha');
                  }}
                  className="w-full flex items-center justify-between p-4 border-2 border-[#CFD8DC] rounded-xl hover:border-[#2E7D32] hover:bg-[#E8F5E9] transition-all group text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 bg-[#E8F5E9] group-hover:bg-[#2E7D32] rounded-lg flex items-center justify-center transition-colors">
                      <CreditCard className="w-5 h-5 text-[#2E7D32] group-hover:text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#1C2B3A]">Login with ABHA Number</p>
                      <p className="text-xs text-[#546E7A]">Ayushman Bharat Health Account</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#2E7D32] transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  onClick={() => navigate('/login?role=patient')}
                  className="w-full flex items-center justify-between p-4 border-2 border-[#CFD8DC] rounded-xl hover:border-[#F57C00] hover:bg-amber-50 transition-all group text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 bg-amber-100 group-hover:bg-[#F57C00] rounded-lg flex items-center justify-center transition-colors">
                      <Lock className="w-5 h-5 text-[#F57C00] group-hover:text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#1C2B3A]">
                        Login with Username &amp; Password
                      </p>
                      <p className="text-xs text-[#546E7A]">
                        Standard account sign-in or registration
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#F57C00] transition-transform group-hover:translate-x-0.5" />
                </button>

                <div className="pt-3 border-t border-gray-200 text-center">
                  <button
                    type="button"
                    onClick={handleQuickDemo}
                    disabled={isLoading}
                    className="text-xs text-[#1A4B8C] font-bold hover:underline inline-flex items-center justify-center gap-1.5 mx-auto py-1.5 px-3 rounded-lg bg-blue-50 border border-blue-200 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#F57C00]" />
                    <span>Demo Patient Sign-In</span>
                    <ArrowRight className="w-3 h-3 text-[#1A4B8C]" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: MOBILE INPUT */}
            {step === 'mobile' && (
              <div className="space-y-4">
                <button
                  onClick={() => {
                    setError('');
                    setStep('method');
                  }}
                  className="text-xs text-[#546E7A] hover:text-[#1C2B3A] flex items-center gap-1 mb-2 font-medium"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to options</span>
                </button>

                <div>
                  <label className="block text-xs font-bold text-[#1C2B3A] mb-1.5 uppercase tracking-wide">
                    Mobile Number
                  </label>
                  <div className="flex gap-2">
                    <div className="flex items-center justify-center border-2 border-[#CFD8DC] rounded-xl px-3 bg-gray-50 text-xs font-bold text-[#546E7A]">
                      +91
                    </div>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="9822304912"
                      className="flex-1 border-2 border-[#CFD8DC] rounded-xl px-4 py-2.5 focus:border-[#1A4B8C] outline-none text-base font-mono text-[#1C2B3A]"
                      autoFocus
                    />
                  </div>
                  <p className="text-[11px] text-[#546E7A] mt-1">
                    A 6-digit OTP will be sent to your mobile
                  </p>
                </div>

                <button
                  onClick={handleSendOTP}
                  disabled={isLoading || mobile.length !== 10}
                  className="w-full bg-[#1A4B8C] hover:bg-[#0D3470] text-white py-3 rounded-xl font-bold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Sending OTP...' : 'Send OTP'}
                </button>
              </div>
            )}

            {/* STEP 3: OTP VERIFICATION */}
            {step === 'otp' && (
              <div className="space-y-4">
                <button
                  onClick={() => {
                    setError('');
                    setStep('mobile');
                  }}
                  className="text-xs text-[#546E7A] hover:text-[#1C2B3A] flex items-center gap-1 mb-2 font-medium"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Change Number</span>
                </button>

                <div className="text-center">
                  <p className="text-xs text-[#546E7A]">
                    Enter the 6-digit OTP sent to +91 {mobile}
                  </p>
                  <p className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 py-1 rounded-md mt-1 font-mono">
                    Demo OTP: 1 2 3 4 5 6
                  </p>
                </div>

                <div className="flex gap-2 justify-center my-4">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '').slice(-1);
                        const newOtp = [...otp];
                        newOtp[i] = val;
                        setOtp(newOtp);
                        if (val && i < 5) {
                          document.getElementById(`otp-${i + 1}`)?.focus();
                        }
                      }}
                      className="w-11 h-12 border-2 border-[#CFD8DC] rounded-xl text-center text-lg font-bold text-[#1C2B3A] focus:border-[#1A4B8C] outline-none"
                    />
                  ))}
                </div>

                <button
                  onClick={handleVerifyOTP}
                  disabled={isLoading || otp.join('').length !== 6}
                  className="w-full bg-[#1A4B8C] hover:bg-[#0D3470] text-white py-3 rounded-xl font-bold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Verifying...' : 'Verify & Continue'}
                </button>

                <p className="text-center text-xs text-[#546E7A] pt-2">
                  Didn&apos;t receive OTP?{' '}
                  <button
                    onClick={() => {
                      setOtp(['1', '2', '3', '4', '5', '6']);
                    }}
                    className="text-[#1A4B8C] font-bold hover:underline"
                  >
                    Resend (Auto Fill)
                  </button>
                </p>
              </div>
            )}

            {/* STEP 4: ABHA ID INPUT */}
            {step === 'abha' && (
              <div className="space-y-4">
                <button
                  onClick={() => {
                    setError('');
                    setStep('method');
                  }}
                  className="text-xs text-[#546E7A] hover:text-[#1C2B3A] flex items-center gap-1 mb-2 font-medium"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>

                <div>
                  <label className="block text-xs font-bold text-[#1C2B3A] mb-1.5 uppercase tracking-wide">
                    ABHA Address or 14-Digit Number
                  </label>
                  <input
                    type="text"
                    value={abhaId}
                    onChange={(e) => setAbhaId(e.target.value)}
                    placeholder="HW-24-00000001"
                    className="w-full border-2 border-[#CFD8DC] rounded-xl px-4 py-2.5 focus:border-[#2E7D32] outline-none text-base font-mono text-[#1C2B3A]"
                    autoFocus
                  />
                  <p className="text-[11px] text-[#546E7A] mt-1">
                    e.g. HW-24-00000001 or sunita@abdm
                  </p>
                </div>

                <button
                  onClick={handleAbhaSubmit}
                  disabled={isLoading || abhaId.length < 5}
                  className="w-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white py-3 rounded-xl font-bold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Verifying ABHA...' : 'Validate ABHA'}
                </button>
              </div>
            )}

            {/* STEP 5: ABHA OTP VERIFICATION */}
            {step === 'abha_otp' && (
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-xs text-[#546E7A]">
                    OTP sent to Aadhaar linked mobile number ending in ...4821
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleQuickDemo}
                  disabled={isLoading}
                  className="w-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white py-3 rounded-xl font-bold text-sm transition-colors cursor-pointer"
                >
                  {isLoading ? 'Authenticating...' : 'Confirm and Open Dashboard'}
                </button>
              </div>
            )}
          </div>

          <p className="text-center text-[11px] text-[#546E7A] mt-4 flex items-center justify-center gap-1.5">
            <Lock className="w-3 h-3 text-[#2E7D32]" />
            <span>Secured Portal · Compliant with ABDM Guidelines</span>
          </p>
        </div>
      </div>

      <div className="bg-white border-t border-[#CFD8DC] py-4 text-center text-xs text-[#546E7A]">
        © 2026 HealthWay · Integrated Healthcare Access Platform
      </div>
    </div>
  );
}
