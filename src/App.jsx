
import React from 'react';

export default function App() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#f1f5f9',
      fontFamily: 'Arial, sans-serif',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <header style={{
        background: '#172554',
        color: 'white',
        padding: '25px',
        borderRadius: '16px',
        textAlign: 'center'
      }}>
        <h1>NOOT BOOK</h1>
        <p>Customer Service & Ledger</p>
      </header>

      <main style={{
        marginTop: '25px',
        background: 'white',
        padding: '25px',
        borderRadius: '16px',
        textAlign: 'center'
      }}>
        <h2>Welcome to NOOT BOOK</h2>
        <p>Manage your customers and payments easily.</p>
        <p>Track Payments • Manage Customers • View Reports</p>
      </main>

      <footer style={{
        textAlign: 'center',
        marginTop: '30px',
        color: '#64748b'
      }}>
        Powered by NOOT BOOK
      </footer>
    </div>
  );
}
