export default function FinancialAidOptions() {
  return (
    <div className="min-h-screen px-10 bg-gray-900 flex items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full px-4 py-10">
        {/* Payment Plans */}
        <div className="bg-gray-800 rounded-xl p-6 flex flex-col">
          <span className="text-2xl mb-3">📄</span>
          <h3 className="text-white font-semibold text-lg mb-1">Payment Plans</h3>
          <p className="text-gray-300 text-sm">Pay in installments</p>
        </div>
        {/* Tuition Reimbursement */}
        <div className="bg-gray-800 rounded-xl p-6 flex flex-col">
          <span className="text-2xl mb-3">👤</span>
          <h3 className="text-white font-semibold text-lg mb-1">Tuition Reimbursement</h3>
          <p className="text-gray-300 text-sm">Learn what your employer covers</p>
        </div>
        {/* Animation Guild cSATTF */}
        <div className="bg-gray-800 rounded-xl p-6 flex flex-col">
          <span className="text-2xl mb-3">⚙️</span>
          <h3 className="text-white font-semibold text-lg mb-1">Animation guild cSATTF</h3>
          <p className="text-gray-300 text-sm">Earn partial reimbursement</p>
        </div>
        {/* Employment Development Dept */}
        <div className="bg-gray-800 rounded-xl p-6 flex flex-col">
          <span className="text-2xl mb-3">🎓</span>
          <h3 className="text-white font-semibold text-lg mb-1">Employment Development Dept</h3>
          <p className="text-gray-300 text-sm">Leverage deals for veterans and service members</p>
        </div>
        {/* Government Assistance */}
        <div className="bg-gray-800 rounded-xl p-6 flex flex-col">
          <span className="text-2xl mb-3">🏛️</span>
          <h3 className="text-white font-semibold text-lg mb-1">Government Assistance</h3>
          <p className="text-gray-300 text-sm">Discover what your country covers</p>
        </div>
        {/* Tax Write-off / Private Student Loans */}
        <div className="bg-gray-800 rounded-xl p-6 flex flex-col">
          <span className="text-2xl mb-3">💳</span>
          <h3 className="text-white font-semibold text-lg mb-1">
            Tax Write-off / Private Student Loans
          </h3>
          <p className="text-gray-300 text-sm">Optimize education loans and deductions</p>
        </div>
      </div>
    </div>
  );
}
