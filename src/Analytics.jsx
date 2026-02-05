import { useState, useEffect } from "react";

function Analytics() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState("all"); // all, income, expense
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    transactionId: null,
    transactionName: ""
  });

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('finData')) || [];
    setTransactions(savedData);
  }, []);

  // Fungsi untuk membuka modal delete
  const openDeleteModal = (id, description = "transaksi ini") => {
    setDeleteModal({
      isOpen: true,
      transactionId: id,
      transactionName: description || "transaksi tanpa deskripsi"
    });
  };

  // Fungsi untuk menutup modal
  const closeDeleteModal = () => {
    setDeleteModal({
      isOpen: false,
      transactionId: null,
      transactionName: ""
    });
  };

  // Fungsi untuk menghapus transaksi
  const handleDeleteTransaction = () => {
    if (!deleteModal.transactionId) return;
    
    const updatedTransactions = transactions.filter(
      t => t.id !== deleteModal.transactionId
    );
    
    // Update state
    setTransactions(updatedTransactions);
    
    // Update localStorage
    localStorage.setItem('finData', JSON.stringify(updatedTransactions));
    
    // Tutup modal
    closeDeleteModal();
  };

  // Filter transaksi berdasarkan jenis
  const filteredTransactions = transactions.filter(t => 
    filter === "all" ? true : t.type === filter
  );

  // Hitung total
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  // Hitung jumlah transaksi per kategori
  const categoryStats = {};
  transactions.forEach(t => {
    categoryStats[t.category] = (categoryStats[t.category] || 0) + t.amount;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Analytics Dashboard</h1>
        <p className="text-gray-600 mb-8">Analisis keuangan Anda dari data yang tersimpan</p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-sm text-gray-500 mb-1">Total Saldo</div>
            <div className={`text-2xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              Rp {balance.toLocaleString('id-ID')}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-sm text-gray-500 mb-1">Total Pemasukan</div>
            <div className="text-2xl font-bold text-green-600">
              Rp {totalIncome.toLocaleString('id-ID')}
            </div>
            <div className="text-sm text-gray-500 mt-1">
              {transactions.filter(t => t.type === "income").length} transaksi
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-sm text-gray-500 mb-1">Total Pengeluaran</div>
            <div className="text-2xl font-bold text-red-600">
              Rp {totalExpense.toLocaleString('id-ID')}
            </div>
            <div className="text-sm text-gray-500 mt-1">
              {transactions.filter(t => t.type === "expense").length} transaksi
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-sm text-gray-500 mb-1">Jumlah Transaksi</div>
            <div className="text-2xl font-bold text-blue-600">
              {transactions.length}
            </div>
            <div className="text-sm text-gray-500 mt-1">Total catatan</div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6">
          <button onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded ${filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200"}`}>
            Semua
          </button>
          <button onClick={() => setFilter("income")}
            className={`px-4 py-2 rounded ${filter === "income" ? "bg-green-500 text-white" : "bg-gray-200"}`}>
            Pemasukan
          </button>
          <button onClick={() => setFilter("expense")}
            className={`px-4 py-2 rounded ${filter === "expense" ? "bg-red-500 text-white" : "bg-gray-200"}`}>
            Pengeluaran
          </button>
        </div>

        {/* Tabel Transaksi */}
        <div className="bg-white rounded-xl shadow overflow-hidden mb-8">
          <div className="px-6 py-4 border-b flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">Riwayat Transaksi</h2>
            <span className="text-sm text-gray-500">
              {filteredTransactions.length} transaksi ditemukan
            </span>
          </div>
          
          {filteredTransactions.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              Tidak ada data transaksi
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tanggal</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kategori</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Deskripsi</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jenis</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Jumlah</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredTransactions.map(t => (
                    <tr key={t.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">{t.date}</td>
                      <td className="px-6 py-4">{t.category}</td>
                      <td className="px-6 py-4">{t.description || "-"}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs ${t.type === "income" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                          {t.type === "income" ? "Pemasukan" : "Pengeluaran"}
                        </span>
                      </td>
                      <td className={`px-6 py-4 font-medium ${t.type === "income" ? "text-green-600" : "text-red-600"}`}>
                        {t.type === "income" ? "+" : "-"} Rp {t.amount.toLocaleString('id-ID')}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => openDeleteModal(t.id, t.description || t.category)}
                          className="px-3 py-1 bg-red-100 text-red-600 hover:bg-red-200 rounded text-sm transition-colors"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modal Delete Confirmation */}
        {deleteModal.isOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full transform transition-all duration-300 scale-100">
              <div className="p-6">
                {/* Icon Warning */}
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-center text-gray-800 mb-2">
                  Hapus Transaksi
                </h3>
                
                {/* Message */}
                <p className="text-gray-600 text-center mb-6">
                  Apakah benar Anda ingin menghapus transaksi "<span className="font-semibold">{deleteModal.transactionName}</span>"?
                </p>
                
                <p className="text-sm text-gray-500 text-center mb-6">
                  Tindakan ini tidak dapat dibatalkan. Data akan dihapus secara permanen.
                </p>
                
                {/* Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={closeDeleteModal}
                    className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg font-medium transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleDeleteTransaction}
                    className="flex-1 px-4 py-3 bg-red-600 text-white hover:bg-red-700 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Ya, Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analytics Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Chart Kategori Pengeluaran */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Kategori Pengeluaran</h2>
            <div className="space-y-3">
              {Object.entries(categoryStats)
                .filter(([cat]) => transactions.find(t => t.category === cat && t.type === "expense"))
                .sort((a, b) => b[1] - a[1])
                .map(([cat, total]) => {
                  const percentage = totalExpense > 0 ? (total / totalExpense * 100).toFixed(1) : 0;
                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-gray-700">{cat}</span>
                        <span className="font-medium">Rp {total.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500" style={{ width: `${percentage}%` }}></div>
                      </div>
                      <div className="text-xs text-gray-500">{percentage}% dari total pengeluaran</div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Ringkasan */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Ringkasan Keuangan</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <div>
                  <div className="text-sm text-gray-600">Rata-rata Pemasukan</div>
                  <div className="font-bold">Rp {transactions.filter(t => t.type === "income").length > 0 
                    ? (totalIncome / transactions.filter(t => t.type === "income").length).toLocaleString('id-ID') 
                    : "0"}</div>
                </div>
                <div className="text-2xl">📈</div>
              </div>

              <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                <div>
                  <div className="text-sm text-gray-600">Rata-rata Pengeluaran</div>
                  <div className="font-bold">Rp {transactions.filter(t => t.type === "expense").length > 0 
                    ? (totalExpense / transactions.filter(t => t.type === "expense").length).toLocaleString('id-ID') 
                    : "0"}</div>
                </div>
                <div className="text-2xl">📉</div>
              </div>

              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <div>
                  <div className="text-sm text-gray-600">Status Keuangan</div>
                  <div className={`font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {balance >= 0 ? 'Sehat' : 'Perlu Perhatian'}
                  </div>
                </div>
                <div className="text-2xl">{balance >= 0 ? '✅' : '⚠️'}</div>
              </div>

              <div className="text-sm text-gray-500 p-3 bg-gray-50 rounded-lg">
                Total data di LocalStorage: {transactions.length} transaksi
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;