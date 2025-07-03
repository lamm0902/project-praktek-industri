'use client'

import Image from 'next/image'
import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Instagram, Linkedin } from 'lucide-react'
import { useEffect } from 'react';

// Fungsi untuk generate nomor surat otomatis
const generateNomorSurat = (jenis: string) => {
  const bulan = new Date().toLocaleString('id-ID', { month: 'short' }).toUpperCase()
  const tahun = new Date().getFullYear()
  const kodeJenis = jenis ? jenis.slice(0, 2).toUpperCase() : 'XX'
  return `001/${kodeJenis}/${bulan}/${tahun}`
}

export default function BuatSurat() {
  const router = useRouter();

  const [jenisSurat, setJenisSurat] = useState('')
  const [perihal, setPerihal] = useState('')
  const [kepada, setKepada] = useState('')
  const [penanggungJawab, setPenanggungJawab] = useState('')
  const [suratList, setSuratList] = useState<any[]>([])
  const [editIndex, setEditIndex] = useState<number | null>(null)
    useEffect(() => {
      const stored = localStorage.getItem('suratList');
      if (stored) {
        setSuratList(JSON.parse(stored));
      }
    }, []);
    
  

  const nomorSurat = useMemo(() => generateNomorSurat(jenisSurat), [jenisSurat])

  const handleReset = () => {
    setJenisSurat('')
    setPerihal('')
    setKepada('')
    setPenanggungJawab('')
    setEditIndex(null)
  }

  const handleSubmit = () => {
    if (!jenisSurat || !perihal || !kepada || !penanggungJawab) return;
  
    const newSurat = {
      no: editIndex !== null ? suratList[editIndex].no : suratList.length + 1,
      jenis: jenisSurat,
      perihal,
      kepada,
      penanggungJawab,
      nomorSurat,
    };
  
    let updatedList = []
  
    if (editIndex !== null) {
      updatedList = [...suratList];
      updatedList[editIndex] = newSurat;
      setEditIndex(null);
    } else {
      updatedList = [...suratList, newSurat];
    }
  
    setSuratList(updatedList);
    localStorage.setItem('suratList', JSON.stringify(updatedList));
  
    handleReset();
  };
  

  const handleEdit = (index: number) => {
    const surat = suratList[index]
    setJenisSurat(surat.jenis)
    setPerihal(surat.perihal)
    setKepada(surat.kepada)
    setPenanggungJawab(surat.penanggungJawab)
    setEditIndex(index)
  }

  const handleDelete = (index: number) => {
    if (confirm('Yakin ingin menghapus surat ini?')) {
      const filtered = suratList.filter((_, i) => i !== index).map((item, i) => ({ ...item, no: i + 1 }));
      setSuratList(filtered);
      localStorage.setItem('suratList', JSON.stringify(filtered));
    }
  };
  
  const handleDownload = (index: number) => {
    const surat = suratList[index];
  
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
  
    printWindow.document.write(`
      <html>
        <head>
          <title>${surat.jenis}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              width: 794px;
              min-height: 1123px;
              margin: 0 auto;
              padding: 40px;
              box-sizing: border-box;
            }
            .header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
            }
            .logo {
              width: 120px;
              height: 120px;
            }
            .judul {
              text-align: center;
              flex: 1;
              color: #000;
            }
            .kontak {
              font-size: 11px;
              color: #555;
              text-align: right;
            }
            hr {
              margin-top: 60px;
              margin-bottom: 30px;
              border: 1px solid #ccc;
            }
            .isi {
              font-size: 14px;
              color: #333;
              line-height: 1.6;
            }
            .ttd {
              display: flex;
              justify-content: space-between;
              margin-top: 80px;
              font-size: 14px;
            }
            .ttd p {
              margin-top: 80px;
              text-decoration: underline;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <img src="${location.origin}/Logo.png" class="logo" />
            <div class="judul">
              <h2>${surat.jenis}</h2>
              <p>Nomor: ${surat.nomorSurat}</p>
            </div>
            <div class="kontak">
              <p>BTN Citra Daya Permai 2</p>
              <p>Jalan Basoka 1, No. 7, Blok A2</p>
              <p>Sudiang Raya, Biringkanaya</p>
              <p>Makassar, Sulawesi Selatan</p>
              <p>Kode Pos: 90241</p>
              <p>Email: periksagigiindonesia@gmail.com</p>
              <p>Instagram: godentist.id</p>
              <p>LinkedIn: godentist-indonesia</p>
            </div>
          </div>
          <hr />
          <div class="isi">
            <p><strong>Perihal:</strong> ${surat.perihal}</p>
            <p>
              Dengan ini kami menyampaikan bahwa jenis surat ini adalah <strong>${surat.jenis}</strong>.
              Surat ini ditujukan untuk <strong>${surat.kepada}</strong> terkait dengan perihal di atas.
            </p>
            <p>
              Harap dapat diperhatikan dan dilaksanakan sebagaimana mestinya.
              Jika ada pertanyaan lebih lanjut, silakan hubungi penanggung jawab di bawah.
            </p>
          </div>
          <div class="ttd">
            <div>
              <p>Hormat Kami,</p>
              <p>${surat.kepada}</p>
            </div>
            <div style="text-align: right;">
              <p>Penanggung Jawab,</p>
              <p>${surat.penanggungJawab}</p>
            </div>
          </div>
        </body>
      </html>
    `);
  
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };  

  return (
    <div className="p-6 space-y-8">
      <div
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-blue-600 cursor-pointer hover:underline"
      >
        ← Kembali
      </div>
      <div className="bg-white p-6 rounded-xl shadow space-y-4 border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-black">Buat Surat Baru</h2>
          <div className="flex gap-2">
            <button
              onClick={handleReset}
              className="bg-yellow-500 text-white text-sm px-4 py-2 rounded hover:bg-yellow-600"
            >
              🔁 Reset
            </button>
            <button
              onClick={handleSubmit}
              className="bg-green-600 text-white text-sm px-5 py-2 rounded hover:bg-green-700"
            >
              ✅ {editIndex !== null ? 'Update' : 'Submit'}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
          <div>
            <label className="block text-sm font-medium mb-1 text-black">Jenis Surat</label>
            <select
              value={jenisSurat}
              onChange={(e) => setJenisSurat(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm "
            >
              <option value="">-- Pilih Jenis Surat --</option>
              <option value="Surat Keputusan">Surat Keputusan</option>
              <option value="Surat Tugas">Surat Tugas</option>
              <option value="Surat Undangan">Surat Undangan</option>
              <option value="Surat Perjanjian Tugas">Surat Pernjanjian Tugas</option>
              <option value="Surat Izin Cuti">Surat Izin Cuti</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Perihal</label>
            <select
              value={perihal}
              onChange={(e) => setPerihal(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="">-- Pilih Perihal --</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Kepada</label>
            <select
              value={kepada}
              onChange={(e) => setKepada(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="">-- Pilih Penerima --</option>
              <option value="Muhammad Nur Ilham">Muhammad Nur Ilham</option>
              <option value="Muh Adam">Muh Adam</option>
              <option value="M Ismul Azzam">M Ismul Azzam</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Penanggung Jawab</label>
            <select
              value={penanggungJawab}
              onChange={(e) => setPenanggungJawab(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="">-- Pilih Penanggung Jawab --</option>
              <option value="Abdul Malik Shodiqin">Abdul Malik Shodiqin</option>
              <option value="Kholil Haq Alim Hakim">Kholil Haq Alim Hakim</option>
              <option value="Gabriel Timothy Noel">Gabriel Timothy Noel</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 md:p-10 shadow-xl border mx-auto mt-10 rounded-md w-full max-w-[794px] min-h-[1123px]">
        <div className="flex flex-col md:flex-row justify-between items-start gap-4 mt-6">
          <div>
            <Image src="/Logo.png" alt="Logo" width={120} height={120} />
          </div>
          <div className="text-center flex-1 text-black">
            <h2 className="text-xl font-bold uppercase mt-6">{jenisSurat || 'Judul Surat'}</h2>
            <p className="text-sm">Nomor: {nomorSurat}</p>
          </div>
          <div className="text-right text-xs text-gray-700">
            <p>BTN Citra Daya Permai 2</p>
            <p>Jalan Basoka 1, No. 7, Blok A2</p>
            <p>Sudiang Raya, Biringkanaya</p>
            <p>Makassar, Sulawesi Selatan</p>
            <p>Kode Pos: 90241</p>
            <p>Email: periksagigiindonesia@gmail.com</p>
            <div className="flex justify-end items-center gap-3 mt-1">
              <span className="flex items-center gap-1"><Instagram size={12} /> godentist.id</span>
              <span className="flex items-center gap-1"><Linkedin size={12} /> godentist-indonesia</span>
            </div>
          </div>
        </div>

        <hr className="mt-10 mb-8 border-gray-400" />

        <div className="text-sm text-gray-800 space-y-4 mt-6 leading-relaxed">
          <p><strong>Perihal:</strong> {perihal || '(Perihal Surat)'}</p>
          <p>
            Dengan ini kami menyampaikan bahwa jenis surat ini adalah <strong>{jenisSurat || '(Jenis Surat)'}</strong>.
            Surat ini ditujukan untuk <strong>{kepada || '(Nama Penerima)'}</strong> terkait dengan perihal di atas.
          </p>
          <p>
            Harap dapat diperhatikan dan dilaksanakan sebagaimana mestinya.
            Jika ada pertanyaan lebih lanjut, silakan hubungi penanggung jawab di bawah.
          </p>
        </div>
        <div className="flex justify-between items-end mt-30 text-sm text-black">
          <div>
            <p>Hormat Kami,</p>
            <p className="mt-16 underline">{kepada || '(Penerima Surat)'}</p>
          </div>
          <div className="text-right">
            <p>Penanggung Jawab,</p>
            <p className="mt-16 underline">{penanggungJawab || '(Penanggung Jawab)'}</p>
          </div>
        </div>
      </div>
      {suratList.length > 0 && (
 <div className="bg-white p-6 rounded-xl shadow border mt-10">
 <h3 className="text-lg font-bold mb-4 text-black">📄 Daftar Surat yang Sudah Dibuat</h3>
 
 <div className="overflow-x-auto">
   <table className="w-full min-w-[800px] text-sm text-black border">
     <thead className="bg-blue-400">
       <tr>
         <th className="border px-2 py-1">No</th>
         <th className="border px-2 py-1">Jenis Surat</th>
         <th className="border px-2 py-1">Perihal</th>
         <th className="border px-2 py-1">Kepada</th>
         <th className="border px-2 py-1">Penanggung Jawab</th>
         <th className="border px-2 py-1">Nomor Surat</th>
         <th className="border px-2 py-1">Aksi</th>
       </tr>
     </thead>
     <tbody>
       {suratList.map((surat, index) => (
         <tr key={index}>
           <td className="border px-2 py-1 text-center">{surat.no}</td>
           <td className="border px-2 py-1">{surat.jenis}</td>
           <td className="border px-2 py-1">{surat.perihal}</td>
           <td className="border px-2 py-1">{surat.kepada}</td>
           <td className="border px-2 py-1">{surat.penanggungJawab}</td>
           <td className="border px-2 py-1">{surat.nomorSurat}</td>
           <td className="border px-2 py-1 text-center space-x-2 whitespace-nowrap">
             <button onClick={() => handleEdit(index)} className="text-blue-600 hover:underline">✏️</button>
             <button onClick={() => handleDelete(index)} className="text-red-600 hover:underline">🗑️</button>
             <button onClick={() => handleDownload(index)} className="text-green-600 hover:underline">⬇️</button>
           </td>
         </tr>
       ))}
     </tbody>
   </table>
 </div>
</div>

)}

    </div>
  )
}