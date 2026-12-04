export const BAGIAN = ['persiapan', 'dosen', 'mahasiswa', 'pemulihan', 'batas']

export const TITLES = {
  beranda: 'Beranda',
  panduan: 'Panduan Demo',
  dosen: 'Dasbor Kurasi Dosen',
  siswa: 'Kuis Mahasiswa',
}

export function parseHash(hash) {
  const path = hash.toLowerCase().replace(/^#\/?/, '').replace(/\/+$/, '')
  const [page, bagian, ...extra] = path.split('/')
  if (page === 'panduan') {
    if (!extra.length && BAGIAN.includes(bagian)) {
      return { page, bagian, canonical: '#/panduan/' + bagian }
    }
    return { page, bagian: null, canonical: '#/panduan' }
  }
  if (path === 'dosen' || path === 'siswa') return { page, bagian: null, canonical: '#/' + page }
  return { page: 'beranda', bagian: null, canonical: '#/' }
}
