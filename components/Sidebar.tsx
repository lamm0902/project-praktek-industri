'use client'

import { Home, FilePlus, Users, Mail, Book, UserCheck, Menu } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

export default function Sidebar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded shadow-md"
        onClick={() => setOpen(!open)}
      >
        <Menu size={20} />
      </button>
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-stone-100 shadow-md p-4 text-stone-800 z-40 transform transition-transform duration-300 ease-in-out
          ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:h-auto`}
      >
        <div className="flex items-center gap-3 mb-6">
          <Image src="/Logo.png" alt="Logo" width={60} height={60} className="rounded" />
          <div>
            <h1 className="text-lg font-bold">Surat Otomatis</h1>
            <p className="text-sm text-gray-500">GoDentist</p>
          </div>
        </div>

        <p className="text-xs font-bold text-gray-500 uppercase mb-2">Menu</p>
        <nav className="space-y-2 text-sm font-medium">
          <Link href="/" className="flex items-center gap-2 p-2 rounded hover:bg-blue-100">
            <Home size={18} /> Dashboard
          </Link>
          <Link href="/buat-surat" className="flex items-center gap-2 p-2 rounded hover:bg-blue-100">
            <FilePlus size={18} /> Buat Surat
          </Link>
          <Link href="/daftar-anggota" className="flex items-center gap-2 p-2 rounded hover:bg-blue-100">
            <Users size={18} /> Daftar Anggota
          </Link>
          <Link href="#" className="flex items-center gap-2 p-2 rounded hover:bg-blue-100">
            <Mail size={18} /> Daftar Jenis Surat
          </Link>
          <Link href="#" className="flex items-center gap-2 p-2 rounded hover:bg-blue-100">
            <Book size={18} /> Daftar Kegiatan
          </Link>
          <Link href="#" className="flex items-center gap-2 p-2 rounded hover:bg-blue-100">
            <UserCheck size={18} /> Daftar Penanggung Jawab
          </Link>
        </nav>
      </aside>
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  )
}
