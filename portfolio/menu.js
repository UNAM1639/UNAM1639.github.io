// ハンバーガー
document.getElementById("menuBtn").addEventListener("click", function () {
  this.classList.toggle("active");
  document.getElementById("nav").classList.toggle("active");
});

// ===== ここから追加 =====
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const images = document.querySelectorAll('.work-card img');

images.forEach(img => {
  img.addEventListener('click', () => {
    modal.classList.add('active');
    modalImg.src = img.src;
  });
});

// クリックで閉じる
modal.addEventListener('click', () => {
  modal.classList.remove('active');
});