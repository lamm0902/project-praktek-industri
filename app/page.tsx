'use client'

import { useEffect, useState, useMemo } from 'react'
import CardStatistik from '@/components/CardStatistik'
import { MailCheck, Users, CalendarCheck2, UserCheck } from 'lucide-react'

interface Surat {
  no: number
  jenis: string
  perihal: string
  kepada: string
  penanggungJawab: string
  nomorSurat: string
  dateAdded?: string
}

interface Anggota {
  no: number
  nama: string
  telepon: string
  jabatan: string
  divisi: string
}

const ITEMS_PER_PAGE = 5

export default function Dashboard() {
  const [suratList, setSuratList] = useState<Surat[]>([])
  const [anggotaList, setAnggotaList] = useState<Anggota[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    const storedSurat = localStorage.getItem('suratList')
    if (storedSurat) {
      const parsedSurat = JSON.parse(storedSurat) as Surat[]
      const withDate = parsedSurat.map((item) => ({
        ...item,
        dateAdded: item.dateAdded || new Date().toISOString(),
      }))
      localStorage.setItem('suratList', JSON.stringify(withDate))
      setSuratList(withDate.reverse())
    }

    const storedAnggota = localStorage.getItem('anggotaList')
    if (storedAnggota) {
      setAnggotaList(JSON.parse(storedAnggota) as Anggota[])
    }
  }, [])

  const filteredSurat = useMemo(() => {
    return suratList.filter((item) =>
      `${item.jenis} ${item.perihal} ${item.kepada} ${item.penanggungJawab}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
  }, [suratList, searchTerm])

  const totalPages = Math.ceil(filteredSurat.length / ITEMS_PER_PAGE)

  const paginatedSurat = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredSurat.slice(start, start + ITEMS_PER_PAGE)
  }, [filteredSurat, currentPage])

  return (
    <div className="space-y-6 p-6">
      <h2 className="text-xl font-semibold text-stone-700">Home &gt; Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <CardStatistik
        title="Total Surat"
        count={suratList.length}
        icon={<MailCheck className="text-blue-600" size={20} />}
        color="bg-blue-100"
      />
      <CardStatistik
        title="Total Anggota"
        count={anggotaList.length}
        icon={<Users className="text-green-600" size={20} />}
        color="bg-green-100"
      />
      <CardStatistik
        title="Total Kegiatan"
        count={5}
        icon={<CalendarCheck2 className="text-yellow-600" size={20} />}
        color="bg-yellow-100"
      />
      <CardStatistik
        title="Total Penanggung Jawab"
        count={
          Array.from(new Set(suratList.map((s) => s.penanggungJawab))).length
        }
        icon={<UserCheck className="text-red-600" size={20} />}
        color="bg-red-100"
      />
      </div>
      <div className="bg-white p-4 rounded-xl shadow">
        <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-2">
          <h3 className="font-semibold text-black">Surat Terbaru</h3>
          <input
            type="text"
            placeholder="🔍 Cari surat..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
            className="border px-3 py-1 text-sm rounded-md w-full md:w-72 text-black"
          />
        </div>

        {filteredSurat.length === 0 ? (
          <p className="text-sm text-gray-500">Tidak ada surat ditemukan.</p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border">
                <thead className="bg-blue-400 text-gray-700">
                  <tr>
                    <th className="p-2">No</th>
                    <th className="p-2">Jenis Surat</th>
                    <th className="p-2">Penerima</th>
                    <th className="p-2">Tanggal Dibuat</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedSurat.map((item, index) => (
                    <tr key={index} className="border-t hover:bg-gray-50">
                      <td className="p-2 text-black">
                        {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                      </td>
                      <td className="p-2 text-black">{item.jenis}</td>
                      <td className="p-2 text-black">{item.kepada}</td>
                      <td className="p-2 text-black">
                        {item.dateAdded
                          ? new Date(item.dateAdded).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })
                          : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-center items-center gap-2 mt-4 text-sm">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
                className={`px-2 py-1 border rounded text-black ${
                  currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'hover:bg-gray-100'
                }`}
              >
                &lt;
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 rounded border ${
                    page === currentPage
                      ? 'bg-blue-600 text-white'
                      : 'hover:bg-gray-100 text-black'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
                className={`px-2 py-1 border text-black rounded ${
                  currentPage === totalPages
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'hover:bg-gray-100'
                }`}
              >
                &gt;
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
