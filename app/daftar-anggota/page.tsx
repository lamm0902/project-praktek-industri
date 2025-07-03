'use client'

import { useEffect, useState } from 'react'

export default function DaftarAnggota() {
  const [anggotaList, setAnggotaList] = useState<any[]>([])
  const [nama, setNama] = useState('')
  const [telepon, setTelepon] = useState('')
  const [jabatan, setJabatan] = useState('')
  const [divisi, setDivisi] = useState('')
  const [search, setSearch] = useState('')
  const [editIndex, setEditIndex] = useState<number | null>(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('anggotaList')
    if (stored) {
      setAnggotaList(JSON.parse(stored))
    }
  }, [])

  const handleSubmit = () => {
    if (!nama || !telepon || !jabatan || !divisi) return

    const newData = {
      no: editIndex !== null ? anggotaList[editIndex].no : anggotaList.length + 1,
      nama,
      telepon,
      jabatan,
      divisi,
    }

    let updatedList = []

    if (editIndex !== null) {
      updatedList = [...anggotaList]
      updatedList[editIndex] = newData
      setEditIndex(null)
    } else {
      updatedList = [...anggotaList, newData]
    }

    setAnggotaList(updatedList)
    localStorage.setItem('anggotaList', JSON.stringify(updatedList))

    setNama('')
    setTelepon('')
    setJabatan('')
    setDivisi('')
    setShowForm(false)
  }

  const handleEdit = (index: number) => {
    const anggota = anggotaList[index]
    setNama(anggota.nama)
    setTelepon(anggota.telepon)
    setJabatan(anggota.jabatan)
    setDivisi(anggota.divisi)
    setEditIndex(index)
    setShowForm(true)
  }

  const handleDelete = (index: number) => {
    if (confirm('Yakin ingin menghapus anggota ini?')) {
      const filtered = anggotaList
        .filter((_, i) => i !== index)
        .map((item, i) => ({ ...item, no: i + 1 }))
      setAnggotaList(filtered)
      localStorage.setItem('anggotaList', JSON.stringify(filtered))
    }
  }

  const filteredAnggota = anggotaList.filter((item) =>
    item.nama.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 space-y-6">
      <div className="text-sm text-blue-600">Home &gt; Daftar Anggota</div>
      <h2 className="text-xl font-bold text-black">Daftar Anggota PT Godentist</h2>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-black">
        <input
          type="text"
          placeholder="Cari anggota..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 px-4 py-2 rounded-md w-full md:w-1/2 text-sm"
        />
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-md w-full md:w-fit"
        >
          {showForm ? 'Tutup Form' : '➕ Tambah Anggota'}
        </button>
      </div>
      {showForm && (
        <div className="bg-white p-4 rounded-xl border shadow space-y-4 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
            <input
              type="text"
              placeholder="Nama"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Telepon"
              value={telepon}
              onChange={(e) => setTelepon(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Jabatan"
              value={jabatan}
              onChange={(e) => setJabatan(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Divisi"
              value={divisi}
              onChange={(e) => setDivisi(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              className="bg-green-600 text-white px-4 py-2 text-sm rounded hover:bg-green-700"
            >
              {editIndex !== null ? '✅ Update Anggota' : '💾 Tambah Anggota'}
            </button>
          </div>
        </div>
      )}
      <div className="overflow-x-auto bg-white mt-4 border rounded-xl shadow">
        <table className="min-w-full text-sm">
          <thead className="bg-blue-400 text-white">
            <tr>
              <th className="border px-3 py-2">No</th>
              <th className="border px-3 py-2">Nama</th>
              <th className="border px-3 py-2">Telepon</th>
              <th className="border px-3 py-2">Jabatan</th>
              <th className="border px-3 py-2">Divisi</th>
              <th className="border px-3 py-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredAnggota.map((anggota, index) => (
              <tr className='text-black text-center' key={index}>
                <td className="border px-3 py-2">{anggota.no}</td>
                <td className="border px-3 py-2">{anggota.nama}</td>
                <td className="border px-3 py-2">{anggota.telepon}</td>
                <td className="border px-3 py-2">{anggota.jabatan}</td>
                <td className="border px-3 py-2">{anggota.divisi}</td>
                <td className="border px-3 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="text-blue-600 hover:underline"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="text-red-600 hover:underline"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
            {filteredAnggota.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-4 text-gray-500">
                  Tidak ada anggota ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
