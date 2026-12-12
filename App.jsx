import React, { useState, useEffect } from 'react';
import { PlusCircle, Trash2, Wallet, TrendingDown, TrendingUp, PieChart, Sparkles } from 'lucide-react';

const KATEGORILER = [
  { ad: 'Market & Gıda', renk: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  { ad: 'Ulaşım', renk: 'bg-sky-100 text-sky-800 border-sky-200' },
  { ad: 'Fatura & Kira', renk: 'bg-amber-100 text-amber-800 border-amber-200' },
  { ad: 'Eğitim & Kitap', renk: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  { ad: 'Kafe & Sosyal', renk: 'bg-rose-100 text-rose-800 border-rose-200' },
  { ad: 'Diğer', renk: 'bg-slate-100 text-slate-800 border-slate-200' }
];

const VARSAYILAN_VERI = [
  { id: 1, aciklama: 'Haftalık Market Alışverişi', tutar: 1250, kategori: 'Market & Gıda', tarih: '2026-12-10' },
  { id: 2, aciklama: 'İstanbulkart Aylık Dolum', tutar: 450, kategori: 'Ulaşım', tarih: '2026-12-11' },
  { id: 3, aciklama: 'Yapay Zeka Kaynak Kitabı', tutar: 380, kategori: 'Eğitim & Kitap', tarih: '2026-12-12' }
];

export default function App() {
  const [harcamalar, setHarcamalar] = useState(() => {
    const kayitli = localStorage.getItem('akilli_butce_verileri');
    return kayitli ? JSON.parse(kayitli) : VARSAYILAN_VERI;
  });

  const [butceLimiti, setButceLimiti] = useState(() => {
    const kayitliLimit = localStorage.getItem('akilli_butce_limiti');
    return kayitliLimit ? Number(kayitliLimit) : 10000;
  });

  const [aciklama, setAciklama] = useState('');
  const [tutar, setTutar] = useState('');
  const [kategori, setKategori] = useState(KATEGORILER[0].ad);
  const [filtre, setFiltre] = useState('Tümü');

  useEffect(() => {
    localStorage.setItem('akilli_butce_verileri', JSON.stringify(harcamalar));
  }, [harcamalar]);

  useEffect(() => {
    localStorage.setItem('akilli_butce_limiti', String(butceLimiti));
  }, [butceLimiti]);

  const harcamaEkle = (e) => {
    e.preventDefault();
    if (!aciklama.trim() || !tutar || Number(tutar) <= 0) return;

    const yeniKayit = {
      id: Date.now(),
      aciklama: aciklama.trim(),
      tutar: parseFloat(tutar),
      kategori,
      tarih: new Date().toISOString().split('T')[0]
    };

    setHarcamalar([yeniKayit, ...harcamalar]);
    setAciklama('');
    setTutar('');
  };

  const harcamaSil = (id) => {
    setHarcamalar(harcamalar.filter((item) => item.id !== id));
  };

  const toplamHarcama = harcamalar.reduce((toplam, item) => toplam + item.tutar, 0);
  const kalanButce = butceLimiti - toplamHarcama;
  const kullanimYuzdesi = Math.min(100, Math.round((toplamHarcama / (butceLimiti || 1)) * 100));

  const filtrelenmisHarcamalar =
    filtre === 'Tümü' ? harcamalar : harcamalar.filter((h) => h.kategori === filtre);

  const kategoriRenkBul = (katAd) => {
    const bulunan = KATEGORILER.find((k) => k.ad === katAd);
    return bulunan ? bulunan.renk : 'bg-slate-100 text-slate-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Üst Başlık */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-600 text-white rounded-xl shadow-md">
              <Wallet className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Akıllı Bütçe & Harcama Takibi</h1>
              <p className="text-sm text-slate-500">Yapay Zeka Destekli Modern Web Uygulaması • Rabianur Sağlam</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-100">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-semibold text-indigo-800">LocalStorage Otomatik Kayıt Aktif</span>
          </div>
        </header>

        {/* Özet Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-sm font-medium">Aylık Hedef Bütçe</span>
              <TrendingUp className="w-5 h-5 text-indigo-500" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-slate-900">₺</span>
              <input
                type="number"
                value={butceLimiti}
                onChange={(e) => setButceLimiti(Number(e.target.value))}
                className="text-2xl font-bold text-slate-900 w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-sm font-medium">Toplam Harcama</span>
              <TrendingDown className="w-5 h-5 text-rose-500" />
            </div>
            <p className="text-3xl font-bold text-rose-600">₺{toplamHarcama.toLocaleString('tr-TR')}</p>
            <p className="text-xs text-slate-400 mt-1">Bütçenin %{kullanimYuzdesi} kadarı kullanıldı</p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-sm font-medium">Kalan Kullanılabilir Bütçe</span>
              <PieChart className="w-5 h-5 text-emerald-500" />
            </div>
            <p className={`text-3xl font-bold ${kalanButce >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
              ₺{kalanButce.toLocaleString('tr-TR')}
            </p>
            <div className="w-full bg-slate-100 h-2 rounded-full mt-2 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${kullanimYuzdesi > 85 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                style={{ width: `${kullanimYuzdesi}%` }}
              />
            </div>
          </div>
        </div>

        {/* Harcama Ekleme Formu */}
        <form onSubmit={harcamaEkle} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80">
          <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-indigo-600" />
            Yeni Harcama Ekle
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Harcama açıklaması (örn: Market)"
              value={aciklama}
              onChange={(e) => setAciklama(e.target.value)}
              className="sm:col-span-2 px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              required
            />
            <input
              type="number"
              step="0.01"
              placeholder="Tutar (₺)"
              value={tutar}
              onChange={(e) => setTutar(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              required
            />
            <select
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white"
            >
              {KATEGORILER.map((k) => (
                <option key={k.ad} value={k.ad}>{k.ad}</option>
              ))}
            </select>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2.5 rounded-xl transition shadow-sm flex items-center gap-2 text-sm cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              Harcamayı Kaydet
            </button>
          </div>
        </form>

        {/* Harcama Tablosu ve Filtreleme */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-semibold text-slate-800">Harcama Geçmişi ({filtrelenmisHarcamalar.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {['Tümü', ...KATEGORILER.map((k) => k.ad)].map((kat) => (
                <button
                  key={kat}
                  onClick={() => setFiltre(kat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                    filtre === kat
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {kat}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                  <th className="py-3 px-4">Açıklama</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Tarih</th>
                  <th className="py-3 px-4 text-right">Tutar</th>
                  <th className="py-3 px-4 text-center">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtrelenmisHarcamalar.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-slate-400">
                      Bu kategoride henüz harcama kaydı bulunmuyor.
                    </td>
                  </tr>
                ) : (
                  filtrelenmisHarcamalar.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3.5 px-4 font-medium text-slate-800">{item.aciklama}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${kategoriRenkBul(item.kategori)}`}>
                          {item.kategori}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500">{item.tarih}</td>
                      <td className="py-3.5 px-4 text-right font-bold text-slate-900">
                        ₺{item.tutar.toLocaleString('tr-TR')}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <button
                          onClick={() => harcamaSil(item.id)}
                          title="Kaydı Sil"
                          className="text-slate-400 hover:text-rose-600 transition p-1 rounded-lg hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
