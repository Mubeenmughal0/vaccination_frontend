// testimonial section
const testimonialsContainer = document.querySelector(".testimonials-container");
const testimonial = document.querySelector(".testimonial");
const userImage = document.querySelector(".user-image");
const username = document.querySelector(".username");
const role = document.querySelector(".role");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const progressDots = document.getElementById("progress-dots");

const testimonials = [
  {
    name: "June Cha",
    position: "Doctor",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    text:
      "The vaccination process was smooth and quick. I really appreciate the professional staff and care."
  },
  {
    name: "Iida Niskanen",
    position: "Doctor",
    photo: "https://randomuser.me/api/portraits/women/67.jpg",
    text:
      "I had a wonderful experience, very clean environment and excellent patient support."
  },
  {
    name: "Renee Sims",
    position: "Doctor",
    photo: "https://randomuser.me/api/portraits/women/8.jpg",
    text:
      "The team was very kind and helpful. I highly recommend their medical services."
  },
  {
    name: "Sasha Ho",
    position: "Doctor",
    photo:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?h=350&auto=compress&cs=tinysrgb",
    text:
      "I had a wonderful experience, very clean environment and excellent patient support."
  },
  {
    name: "Veeti Seppanen",
    position: "Doctor",
    photo: "https://randomuser.me/api/portraits/men/97.jpg",
    text:
    "The team was very kind and helpful. I highly recommend their medical services."
  }
];

let idx = 0;

testimonials.forEach((testimonial) => {
  const dot = document.createElement("div");
  dot.classList.add("progress-dot");
  progressDots.appendChild(dot);
});

function displayTestimonial() {
  const { name, position, photo, text } = testimonials[idx];

  testimonial.innerHTML = text;
  userImage.src = photo;
  username.innerHTML = name;
  role.innerHTML = position;

  updateProgressDots();
}

function updateProgressDots() {
  const dots = progressDots.children;
  [...dots].forEach((dot) => {
    dot.classList.remove("active");
  });
  dots[idx].classList.add("active");
}

btnNext.addEventListener("click", () => {
  idx === testimonials.length - 1 ? (idx = 0) : idx++;
  console.log(idx);

  displayTestimonial();
});

btnPrev.addEventListener("click", () => {
  idx === 0 ? (idx = testimonials.length - 1) : idx--;
  console.log(idx);

  displayTestimonial();
});

displayTestimonial();