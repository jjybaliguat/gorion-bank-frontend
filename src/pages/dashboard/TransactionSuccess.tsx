import { useLocation, useNavigate } from 'react-router';
import { CheckCircle, Download, Share2, Home, Feather } from 'lucide-react';
import { useEffect } from 'react';

interface TransactionDetails {
  type: 'deposit' | 'withdraw' | 'transfer';
  amount: string;
  referenceNumber: string;
  createdAt: string;
  accountName?: string;
  accountNumber?: string;
}

export default function TransactionSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const transaction = location.state as TransactionDetails;

  useEffect(() => {
    if (!transaction) {
      navigate('/dashboard');
    }
  }, [transaction, navigate]);

  if (!transaction) {
    return null;
  }

  const getTransactionTitle = () => {
    switch (transaction.type) {
      case 'deposit':
        return 'Deposit Successful';
      case 'withdraw':
        return 'Withdrawal Successful';
      case 'transfer':
        return 'Transfer Successful';
      default:
        return 'Transaction Successful';
    }
  };

  const getTransactionIcon = () => {
    switch (transaction.type) {
      case 'deposit':
        return '💰';
      case 'withdraw':
        return '💸';
      case 'transfer':
        return '📤';
      default:
        return '✅';
    }
  };

  return (
    <div className="min-h-screen bg-[#f0fdf9] flex flex-col">
      <div className="bg-gradient-to-br from-[#0d4d3d] to-[#14b8a6] pt-12 pb-16 px-6">
        <div className="flex items-center justify-center mb-6">
          <div className="flex items-center gap-2 text-white">
            <Feather className="w-6 h-6" />
            <span>Gorion Bank</span>
          </div>
        </div>

        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm mb-2">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-white">{getTransactionTitle()}</h2>
          <p className="text-teal-100 text-sm">Your transaction has been processed</p>
        </div>
      </div>

      <div className="flex-1 px-6 py-8 space-y-6">
        <div className="bg-white rounded-3xl p-6 shadow-lg space-y-6">
          <div className="text-center pb-4 border-b border-gray-100">
            <p className="text-5xl mb-4">{getTransactionIcon()}</p>
            <p className="text-gray-600 text-sm mb-2">Amount</p>
            <p className="text-[#0d4d3d] text-4xl">₱ {parseFloat(transaction.amount).toLocaleString()}</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600">Transaction Type</span>
              <span className="text-[#0d4d3d] capitalize">{transaction.type}</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600">Reference Number</span>
              <span className="text-[#0d4d3d] font-mono">{transaction.referenceNumber}</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600">Date & Time</span>
              <span className="text-[#0d4d3d]">{transaction.createdAt}</span>
            </div>

            {transaction.type === 'transfer' && transaction.accountName && (
              <>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-600">Recipient Name</span>
                  <span className="text-[#0d4d3d]">{transaction.accountName}</span>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-600">Account Number</span>
                  <span className="text-[#0d4d3d] font-mono">{transaction.accountNumber}</span>
                </div>
              </>
            )}

            <div className="flex items-center justify-between py-3">
              <span className="text-gray-600">Status</span>
              <span className="inline-flex items-center gap-2 text-[#14b8a6] bg-teal-50 px-3 py-1 rounded-full text-sm">
                <span className="w-2 h-2 bg-[#14b8a6] rounded-full"></span>
                Completed
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 py-4 bg-white border-2 border-[#14b8a6]/20 text-[#0d4d3d] rounded-2xl hover:bg-[#f0fdf9] transition-all active:scale-98">
            <Download className="w-5 h-5" />
            <span>Download</span>
          </button>

          <button className="flex items-center justify-center gap-2 py-4 bg-white border-2 border-[#14b8a6]/20 text-[#0d4d3d] rounded-2xl hover:bg-[#f0fdf9] transition-all active:scale-98">
            <Share2 className="w-5 h-5" />
            <span>Share</span>
          </button>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="w-full bg-[#0d4d3d] text-white py-4 rounded-2xl hover:bg-[#0f766e] transition-all active:scale-98 flex items-center justify-center gap-2"
        >
          <Home className="w-5 h-5" />
          <span>Back to Home</span>
        </button>
      </div>
    </div>
  );
}
