
import React from 'react';
import { Link } from 'react-router-dom';
export default function Layout({children}){
  return (
    <div className="min-h-screen bg-yellow-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <header className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">SCME Kids</h1>
          <nav className="space-x-2">
            <Link to="/" className="text-sm">Home</Link>
            <Link to="/abc" className="text-sm">ABC</Link>
            <Link to="/numbers" className="text-sm">Numbers</Link>
          </nav>
        </header>
        <main className="bg-white rounded-2xl p-4 shadow-md">
          {children}
        </main>
      </div>
    </div>
  )
}
