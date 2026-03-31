function kirimData() {
  var namaKucing = document.getElementById("namaKucing").value;
  var jenisKucing = document.getElementById("jenisKucing").value;
  var warna = document.querySelector("input[name=warna]:checked"); 
  var tanggal = document.getElementById("tanggalLahir").value; 
  var deskripsi = document.getElementById("deskripsi").value;

//validasi semua kolom terisi
  if (!namaKucing  !jenisKucing  !deskripsi  !warna  !tanggal) {
    alert("Mohon lengkapi semua data.");
    return;
  }

  // Pastikan warna sudah dipilih
  if (!warna) {
    alert("Mohon pilih warna.");
    return;
  }
  var nilaiwarna = warna.value; 

  alert(
    "namaKucing : " + namaKucing +
    "\njenisKucing : " + jenisKucing +
    "\nwarna : " + nilaiwarna +
    "\nTanggal : " + tanggal +  
    "\ndeskripsi : " + deskripsi 
  );

  clearForm();
}

function clearForm() {
  document.getElementById("namaKucing").value = ""; 
  document.getElementById("jenisKucing").value = "";   
  document.getElementById("deskripsi").value = "";
  document.getElementById("tanggalLahir").value = ""; 


  var radioButtons = document.querySelectorAll('input[name="warna"]');
  for (var i = 0; i < radioButtons.length; i++) {
    radioButtons[i].checked = false;
  }
}