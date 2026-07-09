document.addEventListener('DOMContentLoaded', function() {
  const startArBtn = document.getElementById('start-ar');
  const arView = document.getElementById('ar-view');
  const closeArBtn = document.getElementById('close-ar');
  const tryArButtons = document.querySelectorAll('.try-ar');
  const arProduct = document.getElementById('ar-product');
  const arCanvas = document.getElementById('ar-canvas');
  const captureBtn = document.getElementById('ar-capture');
  const resetBtn = document.getElementById('ar-reset');

  function openAR(productName = 'منتج') {
    arView.style.display = 'flex';
    // تحديث صورة المنتج (محاكاة)
    const productImages = {
      'sofa': 'https://via.placeholder.com/400x300?text=أريكة+AR',
      'table': 'https://via.placeholder.com/400x300?text=طاولة+AR',
      'shirt': 'https://via.placeholder.com/400x300?text=قميص+AR',
      'dress': 'https://via.placeholder.com/400x300?text=فستان+AR'
    };
    const imgSrc = productImages[productName] || 'https://via.placeholder.com/400x300?text=المنتج+AR';
    arProduct.innerHTML = `<img src="${imgSrc}" alt="${productName}">`;
    // تأثير دخول
    arProduct.style.animation = 'pulse 2s infinite';
  }

  function closeAR() {
    arView.style.display = 'none';
  }

  // زر البدء الرئيسي
  startArBtn.addEventListener('click', function() {
    openAR('sofa');
  });

  // أزرار جرب المنتج
  tryArButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      const product = this.getAttribute('data-product');
      openAR(product);
    });
  });

  // إغلاق AR
  closeArBtn.addEventListener('click', closeAR);

  // إغلاق عند الضغط خارج المحتوى
  arView.addEventListener('click', function(e) {
    if (e.target === arView) {
      closeAR();
    }
  });

  // التقاط صورة (محاكاة)
  captureBtn.addEventListener('click', function() {
    alert('تم التقاط الصورة! (محاكاة)');
  });

  // إعادة تعيين
  resetBtn.addEventListener('click', function() {
    arProduct.style.animation = 'none';
    setTimeout(() => {
      arProduct.style.animation = 'pulse 2s infinite';
    }, 10);
    alert('تم إعادة تعيين العرض');
  });

  // تأثيرات إضافية عند التمرير
  const productCards = document.querySelectorAll('.product-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  productCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
});