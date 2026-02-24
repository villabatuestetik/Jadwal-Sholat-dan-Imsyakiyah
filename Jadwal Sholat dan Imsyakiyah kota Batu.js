// Created by Irfan Prastiyanto - www.Desainew.com

// Fungsi untuk mengubah format "Senin, 03/02/2026" menjadi "3 Feb 2026"
    function formatTanggalIndo(teksTanggal) {
        const bulanIndo = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
        
        // Ambil bagian tanggalnya saja (setelah koma) -> "03/02/2026"
        const tanggalSaja = teksTanggal.split(', ')[1]; 
        const pecah = tanggalSaja.split('/'); // ["03", "02", "2026"]
        
        const hari = parseInt(pecah[0]); // Jadi "3" (menghilangkan nol di depan)
        const bulan = bulanIndo[parseInt(pecah[1]) - 1]; // Ambil nama bulan
        const tahun = pecah[2];
        
        return `${hari} ${bulan} ${tahun}`;
    }

    async function getJadwalMyQuran() {
    const kotaID = "1630"; // Contoh: 1638 untuk Surabaya 1630 Batu
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    
    // Ambil tanggal hari ini dalam format DD (misal: "23")
    const hariIniSaja = String(now.getDate()).padStart(2, '0'); 

    const endpoint = `https://api.myquran.com/v2/sholat/jadwal/${kotaID}/${year}/${month}`;

    try {
        const response = await fetch(endpoint);
        const data = await response.json();
        const jadwal = data.data.jadwal;
        
        document.getElementById('nama-kota').innerText = data.data.lokasi;
        
        let html = '';
        jadwal.forEach(hari => {
            const tanggalCantik = formatTanggalIndo(hari.tanggal);
            
            // CEK: Apakah tanggal di API (format 01-31) sama dengan tanggal hari ini?
            // hari.date biasanya berbentuk "2026-02-23"
            const tglAPI = hari.date.split('-')[2]; 
            const isToday = (tglAPI === hariIniSaja) ? 'class="hari-ini"' : '';

            html += `<tr ${isToday}>
                <td>${tanggalCantik}</td>
                <td>${hari.imsak}</td>
                <td>${hari.subuh}</td>
                <td>${hari.dzuhur}</td>
                <td>${hari.ashar}</td>
                <td>${hari.maghrib}</td>
                <td>${hari.isya}</td>
            </tr>`;
        });
        document.getElementById('data-jadwal').innerHTML = html;

        // OTOMATIS SCROLL ke baris hari ini (Opsional)
        const barisHariIni = document.querySelector('.hari-ini');
        if (barisHariIni) {
            barisHariIni.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

    } catch (e) {
        document.getElementById('data-jadwal').innerHTML = "<tr><td colspan='7'>Gagal memuat data</td></tr>";
    }
}
    getJadwalMyQuran();

