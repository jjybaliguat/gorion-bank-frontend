import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Feather, ArrowUpCircle, Check } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { toast } from 'react-hot-toast';
import api from '@/lib/api';

export default function Withdraw() {
  const [amount, setAmount] = useState('');
  const navigate = useNavigate();
  const auth = useAuthStore();
  const [amountError, setAmountError] = useState('');

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
        const response = await api.post(`/transaction/${auth.user?.id}`, {
          amount: parseFloat(amount),
          type: 'WITHDRAW',
        });
        const data = response.data;
        if (data.error) {
          toast.error(data.message || data.error);
          return;
        }else{
            auth.createTransaction('WITHDRAW', parseFloat(data.amount));
            navigate('/dashboard/transaction-success', {
              state: {
                type: 'withdraw',
                amount: data.amount,
                referenceNumber: data.referenceNumber,
                createdAt: data.createdAt
              },
            });
        }
    } catch (error) {
        // console.error('Withdrawal error:', error.response.data.message || error.message);
        toast.error(error.response.data.message || 'An error occurred while processing your withdrawal. Please try again.');
    }
  };

  useEffect(() => {
    if(amount && parseFloat(amount) > auth.user?.account.balance!) {
      setAmountError('Amount exceeds available balance');
    } else {
      setAmountError('');
    }
  }, [amount]);

  const quickAmounts = [500, 1000, 2000, 5000];

    const numericAmount = Number(amount);

    const isInvalidAmount =
    !amount ||
    isNaN(numericAmount) ||
    numericAmount <= 0;

    const exceedsBalance =
    numericAmount > (auth.user?.account?.balance ?? 0);

    const isDisabled =
    isInvalidAmount ||
    !!amountError ||
    exceedsBalance;

      const formattedBalance = new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP",
    }).format(auth.user?.account?.balance ?? 0);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="bg-gradient-to-br from-[#0d4d3d] to-[#14b8a6] pt-12 pb-8 px-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-white hover:text-teal-100 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2 text-white">
            <Feather className="w-6 h-6" />
            <span>Gorion Bank</span>
          </div>
          <div className="w-6" />
        </div>

        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm mb-2">
            <ArrowUpCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-white">Withdraw Money</h2>
          <p className="text-teal-100 text-sm">Take out funds from your account (Testing purposes only)</p>
        </div>
      </div>

      <div className="flex-1 px-6 py-8 space-y-6">
        <div className="bg-[#f0fdf9] rounded-3xl p-6 space-y-2">
          <p className="text-gray-600 text-sm">Available Balance</p>
          <p className="text-[#0d4d3d] text-3xl">{formattedBalance}</p>
        </div>

        <form onSubmit={handleWithdraw} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="amount" className="text-[#1a2e2a] block">
              Amount to Withdraw
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₱</span>
              <input
                id="amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-10 pr-4 py-4 bg-[#f0fdf9] border border-[#14b8a6]/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#14b8a6] transition-all text-2xl"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-gray-600">Quick Amount</p>
            <div className="grid grid-cols-4 gap-2">
              {quickAmounts.map((quickAmount) => (
                <button
                  key={quickAmount}
                  type="button"
                  onClick={() => setAmount(quickAmount.toString())}
                  className="py-3 bg-[#f0fdf9] border border-[#14b8a6]/20 rounded-xl hover:bg-[#14b8a6] hover:text-white transition-all text-sm"
                >
                  ₱{quickAmount.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#f0fdf9] rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Withdrawal Amount</span>
              <span className="text-[#0d4d3d]">₱ {amount ? parseFloat(amount).toLocaleString() : '0.00'}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Transaction Fee</span>
              <span className="text-[#0d4d3d]">₱ 0.00</span>
            </div>
            <div className="border-t border-[#14b8a6]/20 pt-2 flex items-center justify-between">
              <span className="text-[#0d4d3d]">Total</span>
              <span className="text-[#0d4d3d] text-xl">₱ {amount ? parseFloat(amount).toLocaleString() : '0.00'}</span>
            </div>
          </div>

          {amountError && (
            <div className="bg-red-100 border border-red-200 rounded-2xl p-4">
              <p className="text-red-800 text-sm">{amountError}</p>
            </div>
          )}

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <p className="text-amber-800 text-sm">
              ⚠️ Make sure you have sufficient balance before withdrawing
            </p>
          </div>

          <button
            type="submit"
            disabled={isDisabled}
            className="disabled:opacity-50 w-full bg-[#0d4d3d] text-white py-4 rounded-2xl hover:bg-[#0f766e] transition-all active:scale-98 flex items-center justify-center gap-2"
          >
            <Check className="w-5 h-5" />
            <span>Confirm Withdrawal</span>
          </button>
        </form>
      </div>
    </div>
  );
}
