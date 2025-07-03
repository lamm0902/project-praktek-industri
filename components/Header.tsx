'use client'

import { Bell, UserCircle } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-blue-500 shadow px-4 py-3 flex flex-col md:flex-row md:justify-between md:items-center gap-3 md:gap-0 text-white">
      <div className="w-full md:w-1/3">
        <input
          type="text"
          placeholder="Cari surat..."
          className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm text-black bg-white placeholder:text-gray-400"
        />
      </div>
      <div className="flex justify-end items-center gap-4">
        <button className="hover:bg-gray-600/20 p-2 rounded-full transition">
          <Bell size={20} className="text-white" />
        </button>
        <button className="hover:bg-gray-600/20 p-2 rounded-full transition">
          <UserCircle size={20} className="text-white" />
        </button>
      </div>
    </header>
  )
}
