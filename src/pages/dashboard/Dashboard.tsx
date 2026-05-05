import { useEffect, useState } from 'react';
import { Eye, EyeOff, ArrowUpCircle, ArrowDownCircle, Send, Home, Receipt, User, Plus, TrendingUp, ArrowDownLeft, ArrowUpRight, Repeat, LogOutIcon } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { Navigate, useNavigate } from 'react-router-dom';
import type { Transaction } from '@/types/transaction';
import api from '@/lib/api';

export default function Dashboard() {
  const user = useAuthStore((s) => s.user);
  const [showBalance, setShowBalance] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState<Transaction[] | null>(null)

   if(!user) {
    return <Navigate to="/login" replace />;
  }

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await api.get(`/transaction/${user.id}`);
        const data = res.data
        // console.log('Fetched transactions:', data);
        setTransactions(data);
      } catch (error) {
        console.error('Failed to fetch transactions:', error);
      }
    };

    fetchTransactions();
  }, [user]);

  const formattedBalance = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(user?.account?.balance ?? 0);


  const handleLogout = async() => {
    try {
      api.post('/auth/logout');
      useAuthStore.getState().logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  }


  return (
    <div className="min-h-screen bg-[#f0fdf9] flex flex-col pb-20">
      <div className="bg-linear-to-br from-[#0d4d3d] to-[#14b8a6] pt-12 pb-24 px-6 rounded-b-[2rem]">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-teal-100 text-sm">Good morning,</p>
              <h3 className="text-white">{user?.userName.includes("@") ? `@${user?.userName.split("@")[1]}` : user?.userName}</h3>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center rounded-full bg-red-500 border-2 border-red-200 text-red-600 hover:bg-red-50 p-2 transition-all active:scale-98 shadow-sm hover:shadow-md"
              aria-label="Sign out"
            >
              <LogOutIcon className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-teal-100 text-sm">Total Balance</span>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="text-white hover:text-teal-100 transition-colors"
              >
                {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
            </div>
            <div className="text-white text-4xl">
              {showBalance ? formattedBalance : '₱ ••••••'}
            </div>
            <div className="flex items-center gap-2 text-teal-100 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>+12.5% this month</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-16 space-y-6">
        <div className="grid grid-cols-4 gap-3">
          <button 
          onClick={()=>navigate('/dashboard/deposit')}
          className="flex flex-col items-center gap-2 bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all active:scale-95">
            <div className="w-12 h-12 bg-[#0d4d3d] rounded-full flex items-center justify-center">
              <Plus className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs text-gray-700">Deposit</span>
          </button>

          <button 
          onClick={()=>navigate('/dashboard/withdraw')}
          className="flex flex-col items-center gap-2 bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all active:scale-95">
            <div className="w-12 h-12 bg-[#14b8a6] rounded-full flex items-center justify-center">
              <ArrowUpCircle className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs text-gray-700">Withdraw</span>
          </button>

          <button 
          onClick={()=>navigate('/dashboard/transfer')}
          className="flex flex-col items-center gap-2 bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all active:scale-95">
            <div className="w-12 h-12 bg-[#0f766e] rounded-full flex items-center justify-center">
              <Send className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs text-gray-700">Transfer</span>
          </button>

          <button className="flex flex-col items-center gap-2 bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all active:scale-95">
            <div className="w-12 h-12 bg-[#14b8a6] rounded-full flex items-center justify-center">
              <ArrowDownCircle className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs text-gray-700">Pay Bills</span>
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-[#0d4d3d]">Recent Transactions</h4>
            <button className="text-sm text-[#14b8a6] hover:text-[#0f766e] transition-colors">
              See all
            </button>
          </div>

          <div className="space-y-2 max-h-100 overflow-y-auto">
            {transactions?.map((transaction) => {
              const isIncoming = transaction.direction === "INCOMING";
              const formattedAmount = new Intl.NumberFormat("en-PH", {
                style: "currency",
                currency: "PHP",
              }).format(transaction.amount);

              const amountColor = isIncoming
                ? "text-emerald-500"
                : "text-red-500";

              const bgColor = isIncoming
                ? "bg-emerald-100"
                : "bg-red-100";

              const Icon =
                transaction.type === "DEPOSIT"
                  ? ArrowDownLeft
                  : transaction.type === "WITHDRAW"
                  ? ArrowUpRight
                  : Repeat;

              return (
                <div
                  key={transaction.id}
                  className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-all"
                >
                  {/* Icon */}
                  <div className={`p-2 rounded-xl ${bgColor}`}>
                    <Icon className={`w-5 h-5 ${amountColor}`} />
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#0d4d3d]">
                      {transaction.description || transaction.type}
                    </p>

                    <p className="text-xs text-gray-500">
                      {new Date(transaction.createdAt).toLocaleString()}
                    </p>

                    <p className="text-[10px] text-gray-400">
                      Ref: {transaction.referenceNumber}
                    </p>
                  </div>

                  {/* Amount */}
                  <div className={`font-semibold ${amountColor}`}>
                    {isIncoming ? "+" : "-"}
                    {formattedAmount}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* <div className="bg-gradient-to-br from-[#0d4d3d] to-[#0f766e] rounded-3xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-white">
              <p className="text-sm text-teal-100">Monthly Spending</p>
              <p className="text-2xl">₱ 18,340</p>
            </div>
            <div className="text-right text-white">
              <p className="text-sm text-teal-100">Budget</p>
              <p className="text-xl">₱ 25,000</p>
            </div>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: '73%' }} />
          </div>
          <p className="text-xs text-teal-100">73% of your monthly budget used</p>
        </div> */}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 safe-area-bottom">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'home' ? 'text-[#14b8a6]' : 'text-gray-400'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
{/* 
          <button
            onClick={() => setActiveTab('transactions')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'transactions' ? 'text-[#14b8a6]' : 'text-gray-400'
            }`}
          >
            <Receipt className="w-6 h-6" />
            <span className="text-xs">Transactions</span>
          </button> */}

          <button
            onClick={() => navigate('/dashboard/profile')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'profile' ? 'text-[#14b8a6]' : 'text-gray-400'
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
