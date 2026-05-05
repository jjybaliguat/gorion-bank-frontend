import { Link } from 'react-router';
import { Feather, Shield, TrendingUp, ArrowRight } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d4d3d] via-[#0f766e] to-[#14b8a6] flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full text-center space-y-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm mb-4">
            <Feather className="w-10 h-10 text-white" />
          </div>

          <div className="space-y-4">
            <h1 className="text-white text-4xl tracking-tight">
              Gorion Bank
            </h1>
            <p className="text-teal-50/90 text-lg">
              Banking that soars to new heights
            </p>
          </div>

          <div className="space-y-3 py-4">
            <div className="flex items-center gap-3 text-white/90 justify-center">
              <Shield className="w-5 h-5 text-teal-200" />
              <span className="text-sm">Secure & Trusted</span>
            </div>
            <div className="flex items-center gap-3 text-white/90 justify-center">
              <TrendingUp className="w-5 h-5 text-teal-200" />
              <span className="text-sm">Grow Your Wealth</span>
            </div>
            <div className="flex items-center gap-3 text-white/90 justify-center">
              <Feather className="w-5 h-5 text-teal-200" />
              <span className="text-sm">Simple & Fluid</span>
            </div>
          </div>

          <div className="space-y-3 pt-4">
            <Link
              to="/register"
              className="flex items-center justify-center gap-2 w-full bg-white text-[#0d4d3d] py-4 rounded-2xl transition-all hover:bg-teal-50 active:scale-98"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/login"
              className="flex items-center justify-center w-full border-2 border-white/30 text-white py-4 rounded-2xl backdrop-blur-sm bg-white/5 transition-all hover:bg-white/10 active:scale-98"
            >
              Login
            </Link>
          </div>

          <p className="text-white/60 text-xs pt-4">
            Your trusted partner in financial freedom
          </p>
        </div>
      </div>
    </div>
  );
}
