
// Basic search + modal player for static site


document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('searchBar');
  const cards = Array.from(document.querySelectorAll('.card'));

  // Search filtering (title & row category)
  search.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    cards.forEach(card => {
      const title = card.dataset.title?.toLowerCase() || '';
      const row = card.closest('.movie-row')?.dataset.category?.toLowerCase() || '';
      if (!q || title.includes(q) || row.includes(q)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });

  // Modal elements
  const modal = document.getElementById('mediaModal');
  const modalVideo = document.getElementById('modalVideo');
  const modalImage = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');
  const modalClose = document.querySelector('.modal-close');

  // Open modal when card clicked
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const videoSrc = card.dataset.video;
      const imageSrc = card.dataset.image;
      const title = card.dataset.title || '';

      // show video if available else image
      if (videoSrc) {
        modalVideo.src = videoSrc;
        modalVideo.style.display = 'block';
        modalImage.style.display = 'none';
        modalVideo.play().catch(()=>{/* ignore autoplay block */});
      } else if (imageSrc) {
        modalImage.src = imageSrc;
        modalImage.style.display = 'block';
        modalVideo.style.display = 'none';
      }
      modalCaption.textContent = title;
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  // Close modal
  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    if (!modalVideo.paused) {
      modalVideo.pause();
    }
    modalVideo.src = '';
    modalImage.src = '';
  }
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });

    // ===== HERO BUTTON VIDEO =====
  const exploreBtn = document.getElementById('exploreBtn');
  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      const modal = document.getElementById('mediaModal');
      const modalVideo = document.getElementById('modalVideo');
      const modalImage = document.getElementById('modalImage');
      const modalCaption = document.getElementById('modalCaption');

      // path to your hero video
      const heroVideo = "explore.mp4"; // change file name if needed

      modalVideo.src = heroVideo;
      modalVideo.style.display = 'block';
      modalImage.style.display = 'none';
      modalCaption.textContent = "Welcome to Zeal College 🎓";
      modal.setAttribute('aria-hidden', 'false');
      
      // autoplay
      modalVideo.play().catch(()=>{/* ignore autoplay errors */});
    });
  }



});
// === SIMPLE LOGIN POPUP FUNCTIONALITY ===
const signinBtn = document.querySelector('.signin-btn');
const loginBox = document.getElementById('loginBox');
const loginSubmit = document.getElementById('loginSubmit');
const loginClose = document.getElementById('loginClose');
const allRows = document.querySelectorAll('.movie-row');

// Step 1: Show only Academics first
allRows.forEach(row => {
  if (row.dataset.category !== "Academics") row.style.display = "none";
});

// Step 2: Open login popup
signinBtn.addEventListener('click', () => {
  loginBox.style.display = 'flex';
});

// Step 3: Close popup
loginClose.addEventListener('click', () => {
  loginBox.style.display = 'none';
});

// Step 4: Handle login
loginSubmit.addEventListener('click', () => {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value.trim();

  if (email === "user@zealflix.com" && pass === "student@1234") {
    alert("✅ Login successful!");
    signinBtn.textContent = "Welcome 🎉";
    loginBox.style.display = 'none';
    // Show all rows
    allRows.forEach(row => row.style.display = 'block');
  } else {
    alert("❌ Invalid email or password");
  }
});

// ===== SUPPORT BOX LOGIC =====
document.addEventListener("DOMContentLoaded", () => {
  // Get all open buttons and their modals
  const modals = {
    openHelp: document.getElementById("helpBox"),
    openFAQ: document.getElementById("faqBox"),
    openContact: document.getElementById("contactBox"),
    openTerms: document.getElementById("termsBox")
  };

  // Attach event listeners to open each modal
  Object.keys(modals).forEach(id => {
    const btn = document.getElementById(id);
    const modal = modals[id];
    const closeBtn = modal.querySelector(".support-close");

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      modal.setAttribute("aria-hidden", "false");
    });

    closeBtn.addEventListener("click", () => {
      modal.setAttribute("aria-hidden", "true");
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.setAttribute("aria-hidden", "true");
    });
  });

  // Contact form submission alert
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for contacting ZealFlix! We'll reach out soon.");
      contactForm.reset();
      document.getElementById("contactBox").setAttribute("aria-hidden", "true");
    });
  }
});