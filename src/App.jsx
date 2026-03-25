import { useState, useEffect } from "react";
import Chart from "./components/Chart";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("transactions");
    if (saved) {
      setTransactions(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(e) {
    e.preventDefault();

    if (!name || !amount || !category) {
      alert("Preencha todos os campos");
      return;
    }

    const newTransaction = {
      id: Math.random(),
      name,
      amount: Number(amount),
      category
    };

    setTransactions([...transactions, newTransaction]);

    setName("");
    setAmount("");
    setCategory("");
  }

  function deleteTransaction(id) {
    setTransactions(transactions.filter(t => t.id !== id));
  }

  const total = transactions.reduce((acc, t) => acc + t.amount, 0);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#0f0f1a"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "400px",
        padding: "25px",
        borderRadius: "15px",
        background: "#1e1e2f",
        color: "#fff",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
      }}>
        
        <h1 style={{
  textAlign: "center",
  fontSize: "40px"
}}>
  💰 Controle Financeiro
</h1>

        <h2 style={{
          textAlign: "center",
          marginBottom: "20px",
          color: total >= 0 ? "#00ff88" : "#ff4d4d"
        }}>
          Saldo: R$ {total.toFixed(2)}
        </h2>

        <form onSubmit={addTransaction}>
          <input
            placeholder="Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Valor (use negativo para gastos)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={inputStyle}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={selectStyle}
          >
            <option value="">Categoria</option>
            <option value="Comida">🍔 Comida</option>
            <option value="Transporte">🚗 Transporte</option>
            <option value="Lazer">🎮 Lazer</option>
            <option value="Salário">💰 Salário</option>
          </select>

          <button style={addButton}>
            Adicionar
          </button>
        </form>

        <ul style={{ listStyle: "none", padding: 0 }}>
          {transactions.map((t) => (
            <li key={t.id} style={itemStyle}>
              <span>
                {t.name} ({t.category})
                <br />
                <span style={{
                  color: t.amount >= 0 ? "#00ff88" : "#ff4d4d",
                  fontWeight: "bold"
                }}>
                  R$ {t.amount.toFixed(2)}
                </span>
              </span>

              <button
                onClick={() => deleteTransaction(t.id)}
                style={deleteButton}
              >
                ❌
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setTransactions([])}
          style={clearButton}
        >
          Limpar tudo
        </button>

        <Chart transactions={transactions} />
      </div>
    </div>
  );
}

// 🎨 estilos

const inputStyle = {
  width: "97%",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#2a2a40",
  color: "#fff"
};

const selectStyle = {
  width: "100%",
  padding: "8px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#2a2a40",
  color: "#fff",
  fontSize: "14px"
};

const addButton = {
  width: "100%",
  padding: "12px",
  background: "#00ff88",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer",
  marginBottom: "1px"
};

const itemStyle = {
  background: "#2a2a40",
  marginBottom: "10px",
  padding: "10px",
  borderRadius: "8px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const deleteButton = {
  background: "#ff4d4d",
  border: "none",
  color: "#fff",
  borderRadius: "6px",
  cursor: "pointer",
  padding: "5px 8px"
};

const clearButton = {
  width: "100%",
  padding: "12px",
  background: "#ff4d4d",
  border: "none",
  borderRadius: "8px",
  color: "#fff",
  cursor: "pointer",
  marginTop: "10px"
};

export default App;