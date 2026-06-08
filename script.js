const card = document.getElementById('tilt-card');

document.addEventListener('mousemove', (e) => {
    if (!card) return;
    
    // حساب موقع المؤشر بالنسبة لمنتصف الشاشة
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    
    // تطبيق تدوير ثلاثي الأبعاد خفيف
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${-yAxis}deg)`;
});

// إعادة الكارت لوضعه الطبيعي فور خروج المؤشر
document.addEventListener('mouseleave', () => {
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
    card.style.transition = "transform 0.5s ease";
});

document.addEventListener('mouseenter', () => {
    card.style.transition = "none";
});