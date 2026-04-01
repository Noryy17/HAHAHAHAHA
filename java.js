// 1. Menampilkan tanggal saat ini
// new Date() adalah mesin waktu bawaan JS untuk mengambil waktu detik ini juga
let tanggal = new Date();

// Kita cari elemen HTML yang id-nya "tanggal", lalu isi dalamnya (innerHTML) diganti pakai data waktu tadi
document.getElementById("tanggal").innerHTML = "Diakses pada: " + tanggal;


// 2. Fungsi tampil() untuk tombol Submit
function tampil() {
  // Alert adalah kotak pesan yang muncul tiba-tiba di layar
  alert("Ini adalah button Submit! Data peminatanmu sudah masuk antrean.");
}


// 3. Fungsi show() untuk pop up tulisan perkenalan
function show() {
  alert("Halo, perkenalkan! Ini adalah pop up untuk tulisan perkenalan dari mahasiswa UMY pembuat form ini.");
}