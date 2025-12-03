// تأثير بسيط لما تضغط على أزرار الواتساب أو التليفون
const icons = document.querySelectorAll('.icon a');

icons.forEach(icon => {
  icon.addEventListener('click', (e) => {
    e.preventDefault();

    const url = icon.href;

    // رسالة بسيطة قبل التحويل
    alert("جاري تحويلك الآن…");

    // فتح الرابط
    window.open(url, "_blank");
  });
});

// تأثير hover على الكروت (location - الملابس)
const cols = document.querySelectorAll('.col');

cols.forEach(col => {
  col.addEventListener('mouseover', () => {
    col.style.transform = "scale(1.05)";
    col.style.transition = "0.3s";
  });

  col.addEventListener('mouseout', () => {
    col.style.transform = "scale(1)";
  });
});
/* 1) تأثير تكبير الصورة عند المرور Hover Zoom */
document.querySelectorAll(".image img").forEach(img => {
  img.addEventListener("mouseover", () => {
    img.style.transform = "scale(1.1)";
    img.style.transition = "0.3s";
  });

  img.addEventListener("mouseout", () => {
    img.style.transform = "scale(1)";
  });
});


/* 2) Scroll To Top Button */
let topBtn = document.createElement("button");
topBtn.innerText = "↑";
topBtn.id = "topBtn";
document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.padding = "10px 15px";
topBtn.style.fontSize = "22px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "10px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


/* 3) رسالة ترحيب جميلة */
window.onload = () => {
  setTimeout(() => {
    alert("أهلاً بيك في متجر The Best 👕🔥");
  }, 800);
};


/* 4) سلايدر صور لو حبيت تستخدمه */
let sliderIndex = 0;

function startSlider() {
  const sliderImages = document.querySelectorAll(".slider img");

  sliderImages.forEach(img => img.style.display = "none");

  sliderIndex++;
  if (sliderIndex > sliderImages.length) sliderIndex = 1;

  sliderImages[sliderIndex - 1].style.display = "block";

  setTimeout(startSlider, 2000);
}

// شغل السلايدر بس لو موجود في الصفحة
if (document.querySelector(".slider")) startSlider();
/* تأثير الظهور Scroll */
const animatedImages = document.querySelectorAll('.animate');

function checkImages() {
  animatedImages.forEach(img => {
    const rect = img.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      img.classList.add('show');
    }
  });
}
window.addEventListener('scroll', checkImages);
checkImages();

/* Popup عند الضغط */
const popupBg = document.createElement("div");
popupBg.className = "popup-bg";
document.body.appendChild(popupBg);

const popupImg = document.createElement("img");
popupBg.appendChild(popupImg);

document.querySelectorAll(".popup").forEach(img => {
  img.addEventListener("click", () => {
    popupImg.src = img.src;
    popupBg.style.display = "flex";
  });
});

popupBg.addEventListener("click", () => {
  popupBg.style.display = "none";
});

/* Auto Slider */
let slideIndex = 0;
function autoSlider() {
  const slides = document.querySelectorAll(".slider img");
  slides.forEach(s => s.classList.remove("active"));
  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add("active");
}
setInterval(autoSlider, 2500);

