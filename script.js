// js/script.js

// رسالة ترحيبية في الكونسول
console.log("Loving Homes for Dogs website loaded");

// مثال: تنبيه عند الضغط على زر الحجز
document.addEventListener("DOMContentLoaded", function() {
    const bookingBtn = document.querySelector(".btn");
    if(bookingBtn) {
        bookingBtn.addEventListener("click", function(e) {
            alert("Thank you! You will be redirected to the booking form.");
        });
    }
});

// مثال: تغيير لون زر عند المرور بالفأرة
const buttons = document.querySelectorAll(".btn");
buttons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        btn.style.backgroundColor = "#ff9900";
    });
    btn.addEventListener("mouseleave", () => {
        btn.style.backgroundColor = "#333";
    });
});