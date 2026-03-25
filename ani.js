const obs = new IntersectionObserver((entries) => {
  entries.forEach((enty) => {
    if (enty.isIntersecting) {
      enty.target.classList.add("show");
    }
  });
});

const animat = document.querySelectorAll(".hidden");
animat.forEach((el) => {
  obs.observe(el);
});

const obs2 = new IntersectionObserver((entries) => {
  entries.forEach((enty) => {
    if (enty.isIntersecting) {
      enty.target.classList.add("show2");
    }
  });
});

const animat2 = document.querySelectorAll(".hidden2");
animat2.forEach((el) => {
  obs2.observe(el);
});

const obs3 = new IntersectionObserver((entries) => {
  entries.forEach((enty) => {
    if (enty.isIntersecting) {
      enty.target.classList.add("show3");
    }
  });
});

const animat3 = document.querySelectorAll(".hidden3");
animat3.forEach((el) => {
  obs3.observe(el);
});
