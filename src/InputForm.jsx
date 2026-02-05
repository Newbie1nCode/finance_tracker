import { useState } from "react";

function InputForm() {
  const [type, setType] = useState("income");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const incomeCats = ["Investasi", "Gaji", "Freelancer", "Bonus", "Lainnya"];
  const expenseCats = ["Hangout", "Transportasi", "Makanan", "Belanja Bulanan", "Kebutuhan Rumah", "Lainnya"];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !category) {
      alert("Isi jumlah dan kategori!");
      return;
    }

    const transaction = {
      id: Date.now(),
      type,
      amount: parseFloat(amount),
      category,
      description,
      date: new Date().toISOString().split('T')[0]
    };

    const saved = JSON.parse(localStorage.getItem('finData')) || [];
    localStorage.setItem('finData', JSON.stringify([...saved, transaction]));
    
    alert(`${type === 'income' ? 'Pemasukan' : 'Pengeluaran'} tersimpan!`);
    setAmount(""); setCategory(""); setDescription("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Financial Tracker</h1>
        
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex mb-6">
            <button onClick={() => {setType("income"); setCategory("");}} 
              className={`flex-1 py-2 ${type==="income"?"bg-green-500 text-white":"bg-gray-200"}`}>
              💰 Pemasukan
            </button>
            <button onClick={() => {setType("expense"); setCategory("");}} 
              className={`flex-1 py-2 ${type==="expense"?"bg-red-500 text-white":"bg-gray-200"}`}>
              💸 Pengeluaran
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Jumlah (Rp)</label>
              <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
                className="w-full p-2 border rounded" placeholder="0" required />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Kategori</label>
              <div className="grid grid-cols-2 gap-2">
                {(type === "income" ? incomeCats : expenseCats).map(cat => (
                  <button type="button" key={cat} onClick={() => setCategory(cat)}
                    className={`p-2 rounded ${category===cat?type==="income"?"bg-green-100":"bg-red-100":"bg-gray-100"}`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 mb-1">Deskripsi (opsional)</label>
              <input type="text" value={description} onChange={(e) => setDescription(e.target.value)}
                className="w-full p-2 border rounded" />
            </div>

            <button type="submit" 
              className={`w-full py-2 text-white font-bold rounded ${type==="income"?"bg-green-600":"bg-red-600"}`}>
              {type === "income" ? "Simpan Pemasukan" : "Simpan Pengeluaran"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            Data tersimpan di LocalStorage
          </div>
        </div>
      </div>
    </div>
  );
}

export default InputForm;