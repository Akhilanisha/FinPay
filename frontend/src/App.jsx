import './App.css'

function App() {
  return (
    <div className="container">
      <nav>
        <h2>FinPay</h2>
        <span>Digital Banking</span>
      </nav>

      <main>
        <h1>Welcome to FinPay</h1>
        <p>Your simulated digital banking dashboard</p>

        <div className="cards">
          <div className="card">
            <h3>Account Balance</h3>
            <h2>₹50,000.00</h2>
          </div>

          <div className="card">
            <h3>Total Transactions</h3>
            <h2>12</h2>
          </div>

          <div className="card">
            <h3>Account Status</h3>
            <h2>Active</h2>
          </div>
        </div>

        <h2>Recent Transactions</h2>

        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mobile Recharge</td>
              <td>- ₹500</td>
              <td>Success</td>
            </tr>
            <tr>
              <td>Salary Credit</td>
              <td>+ ₹30,000</td>
              <td>Success</td>
            </tr>
          </tbody>
        </table>
      </main>
    </div>
  )
}

export default App
