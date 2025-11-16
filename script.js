// Fungsi untuk menyaring menu berdasarkan kategori
function filterMenu(category) {
  const items = document.querySelectorAll('.item');
  items.forEach(item => {
    if (category === 'all' || item.classList.contains(category)) {
      item.style.display = '';
      item.classList.add('fade-in');
    } else {
      item.style.display = 'none';
    }
  });

  // Update tombol aktif
  document.querySelectorAll('.btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Tambahkan kelas aktif ke tombol yang diklik
  const currentButton = event.target;
  currentButton.classList.add('active');
}

// Animasi saat tombol diklik
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function() {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = 'scale(1)';
    }, 200);
  });
});

// Animasi untuk WhatsApp button
document.querySelector('.whatsapp-button').addEventListener('click', function() {
  this.style.transform = 'scale(0.9)';
  setTimeout(() => {
    this.style.transform = 'scale(1)';
  }, 200);
});

// Animasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
  // Animasi untuk tombol
  document.querySelectorAll('.btn').forEach(btn => {
    btn.classList.add('fade-in');
  });
  
  // Animasi untuk setiap baris tabel
  const rows = document.querySelectorAll('tbody tr');
  rows.forEach((row, index) => {
    row.style.animationDelay = `${index * 0.05}s`;
    row.classList.add('fade-in');
  });
});



