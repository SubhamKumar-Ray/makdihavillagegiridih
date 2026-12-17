// Google Sheets Web App URL (Step-by-step instructions niche diye gaye hain)
const FEEDBACK_SHEET_URL = "https://script.google.com/macros/s/AKfycbxyTzI0WZDg79S3ptJLybxTK9nkkJb4pCcuybIfsjuizRoiJSTNr9Vp98-HFSoOcNAX/exec";

// 1. Mobile Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// 2. Render Notice Ticker
document.getElementById('noticeTicker').textContent = VILLAGE_NOTICES.join("   •   ");

// 3. Render Communities Badges
const communitiesContainer = document.getElementById('communitiesContainer');
VILLAGE_COMMUNITIES.forEach(c => {
  communitiesContainer.innerHTML += `
    <span class="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold px-3.5 py-1.5 rounded-full">
      ${c}
    </span>
  `;
});

// 4. Render Temples Section
const templesContainer = document.getElementById('templesContainer');
VILLAGE_TEMPLES.forEach(t => {
  templesContainer.innerHTML += `
    <div class="reveal bg-white border border-amber-200 rounded-2xl p-3.5 sm:p-6 shadow-sm hover:shadow-md transition">
      <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center text-lg sm:text-2xl mb-3">
        <i class="fa-solid ${t.icon}"></i>
      </div>
      <h3 class="font-bold text-sm sm:text-lg text-slate-900 leading-snug">${t.name}</h3>
      <p class="text-[11px] sm:text-xs text-amber-700 font-semibold mt-1"><i class="fa-solid fa-location-dot mr-1"></i>${t.location}</p>
      <p class="text-xs sm:text-sm text-slate-600 mt-2 sm:mt-3 leading-relaxed">${t.description}</p>
    </div>
  `;
});

// 5. Render Hamare Gaurav (Numbers Only + Load More)
const prideContainer = document.getElementById('prideContainer');
const loadMorePrideBtn = document.getElementById('loadMorePrideBtn');

let visiblePrideCount = 8;
const prideStepCount = 8;

function renderPride() {
  prideContainer.innerHTML = '';
  const visibleItems = VILLAGE_PRIDE.slice(0, visiblePrideCount);

  visibleItems.forEach(p => {
    prideContainer.innerHTML += `
      <div class="reveal active bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-6 text-center shadow-sm hover:shadow-md transition">
        <div class="w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center text-lg sm:text-xl mb-2.5 sm:mb-3">
          <i class="fa-solid ${p.icon}"></i>
        </div>
        <p class="text-2xl sm:text-3xl font-extrabold text-emerald-700">${p.count}</p>
        <h3 class="font-bold text-xs sm:text-base text-slate-900 mt-1">${p.title}</h3>
        <span class="inline-block mt-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
          ${p.category}
        </span>
      </div>
    `;
  });

  if (VILLAGE_PRIDE.length > visiblePrideCount) {
    loadMorePrideBtn.classList.remove('hidden');
  } else {
    loadMorePrideBtn.classList.add('hidden');
  }
}

loadMorePrideBtn.addEventListener('click', () => {
  visiblePrideCount += prideStepCount;
  renderPride();
});

renderPride();

// 6. Render Education & Coaching
const educationContainer = document.getElementById('educationContainer');
EDUCATION_CENTRES.forEach(e => {
  educationContainer.innerHTML += `
    <div class="reveal bg-white border border-emerald-200 rounded-2xl p-3.5 sm:p-6 shadow-sm hover:shadow-md transition">
      <div class="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-base sm:text-xl mb-3">
        <i class="fa-solid ${e.icon}"></i>
      </div>
      <span class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-emerald-700">${e.level}</span>
      <h3 class="font-bold text-xs sm:text-base text-slate-900 mt-1 leading-snug">${e.name}</h3>
      <p class="text-[11px] sm:text-xs text-slate-600 mt-2"><i class="fa-regular fa-clock mr-1 text-emerald-600"></i>${e.timing}</p>
      <p class="text-[11px] sm:text-xs text-slate-500 mt-1"><i class="fa-solid fa-location-dot mr-1 text-emerald-600"></i>${e.location}</p>
    </div>
  `;
});

// 7. Render Nearby Villages Table
const nearbyVillagesBody = document.getElementById('nearbyVillagesBody');
NEARBY_VILLAGES.forEach(v => {
  nearbyVillagesBody.innerHTML += `
    <tr class="hover:bg-slate-50 transition">
      <td class="px-6 py-3 font-semibold text-slate-900">${v.name}</td>
      <td class="px-6 py-3 text-emerald-700 font-medium">${v.distance}</td>
      <td class="px-6 py-3 text-slate-500">${v.direction}</td>
    </tr>
  `;
});

// 8. Render Album / Group-Wise Photo Gallery (Full-Screen View + Load More)
const albumsGrid = document.getElementById('albumsGrid');
const loadMoreAlbumsBtn = document.getElementById('loadMoreAlbumsBtn');
const albumOverlay = document.getElementById('albumOverlay');
const overlayAlbumTitle = document.getElementById('overlayAlbumTitle');
const overlayAlbumCount = document.getElementById('overlayAlbumCount');
const overlayPhotosGrid = document.getElementById('overlayPhotosGrid');
const closeAlbumOverlayBtn = document.getElementById('closeAlbumOverlayBtn');

let visibleAlbumsCount = 9;
const albumStepCount = 9;
let activeAlbumPhotos = [];
let currentPhotoIndex = 0;

function renderAlbums() {
  albumsGrid.innerHTML = '';
  const visibleAlbums = GALLERY_ALBUMS.slice(0, visibleAlbumsCount);

  visibleAlbums.forEach(album => {
    const card = document.createElement('div');

    if (album.comingSoon) {
      card.className = "reveal bg-white rounded-2xl overflow-hidden border-2 border-dashed border-amber-300 shadow-sm";
      card.innerHTML = `
        <div class="relative h-56 bg-gradient-to-br from-amber-50 to-orange-50 flex flex-col items-center justify-center text-center p-4">
          <div class="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center text-2xl mb-3">
            <i class="fa-solid fa-clock"></i>
          </div>
          <span class="bg-amber-500 text-slate-950 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
            Coming Soon
          </span>
          <p class="text-xs text-slate-500 mt-2">Photos will be uploaded soon</p>
        </div>
        <div class="p-4 flex justify-between items-center">
          <h3 class="font-bold text-slate-900 text-base">${album.name}</h3>
          <span class="text-amber-700 text-xs font-semibold">Upcoming</span>
        </div>
      `;
    } else {
      card.className = "reveal group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition cursor-pointer";
      card.innerHTML = `
        <div class="relative h-56 overflow-hidden bg-slate-200">
          <img src="${album.coverImage}" alt="${album.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
          <span class="absolute top-3 right-3 bg-slate-900/75 text-white text-xs font-semibold px-3 py-1 rounded-full">
            <i class="fa-regular fa-images mr-1"></i> ${album.photos.length} Photos
          </span>
        </div>
        <div class="p-4 flex justify-between items-center">
          <h3 class="font-bold text-slate-900 text-base">${album.name}</h3>
          <span class="text-emerald-700 text-sm font-semibold group-hover:translate-x-1 transition">
            Open <i class="fa-solid fa-chevron-right text-xs ml-0.5"></i>
          </span>
        </div>
      `;
      card.addEventListener('click', () => openAlbum(album));
    }

    albumsGrid.appendChild(card);
  });

  if (GALLERY_ALBUMS.length > visibleAlbumsCount) {
    loadMoreAlbumsBtn.classList.remove('hidden');
  } else {
    loadMoreAlbumsBtn.classList.add('hidden');
  }

  observeReveals();
}

loadMoreAlbumsBtn.addEventListener('click', () => {
  visibleAlbumsCount += albumStepCount;
  renderAlbums();
});

function openAlbum(album) {
  activeAlbumPhotos = album.photos;
  overlayAlbumTitle.textContent = album.name;
  overlayAlbumCount.textContent = `${album.photos.length} Photos`;
  overlayPhotosGrid.innerHTML = '';

  album.photos.forEach((photo, index) => {
    const card = document.createElement('div');
    card.className = "group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition cursor-pointer";
    card.innerHTML = `
      <div class="h-64 overflow-hidden bg-slate-200">
        <img src="${photo.image}" alt="${photo.date}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
      </div>
      <div class="px-4 py-3 text-right">
        <p class="text-xs font-semibold text-slate-500"><i class="fa-regular fa-calendar mr-1.5 text-emerald-600"></i>${photo.date}</p>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(index));
    overlayPhotosGrid.appendChild(card);
  });

  albumOverlay.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
}

function closeAlbum() {
  albumOverlay.classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
}

closeAlbumOverlayBtn.addEventListener('click', closeAlbum);
renderAlbums();

// Lightbox Slider Logic
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxMeta = document.getElementById('lightboxMeta');
const prevPhotoBtn = document.getElementById('prevPhotoBtn');
const nextPhotoBtn = document.getElementById('nextPhotoBtn');

function updateLightboxView() {
  const photo = activeAlbumPhotos[currentPhotoIndex];
  lightboxImg.src = photo.image;
  lightboxMeta.textContent = photo.date;
  lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${activeAlbumPhotos.length}`;

  const showArrows = activeAlbumPhotos.length > 1;
  prevPhotoBtn.style.display = showArrows ? 'flex' : 'none';
  nextPhotoBtn.style.display = showArrows ? 'flex' : 'none';
}

function openLightbox(index) {
  currentPhotoIndex = index;
  updateLightboxView();
  lightbox.classList.add('lightbox-open');
}

function showPrevPhoto() {
  currentPhotoIndex = (currentPhotoIndex - 1 + activeAlbumPhotos.length) % activeAlbumPhotos.length;
  updateLightboxView();
}

function showNextPhoto() {
  currentPhotoIndex = (currentPhotoIndex + 1) % activeAlbumPhotos.length;
  updateLightboxView();
}

prevPhotoBtn.addEventListener('click', showPrevPhoto);
nextPhotoBtn.addEventListener('click', showNextPhoto);
document.getElementById('closeLightbox').addEventListener('click', () => lightbox.classList.remove('lightbox-open'));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.remove('lightbox-open');
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('lightbox-open')) return;
  if (e.key === 'ArrowLeft') showPrevPhoto();
  if (e.key === 'ArrowRight') showNextPhoto();
  if (e.key === 'Escape') lightbox.classList.remove('lightbox-open');
});

// 9. Render & Search Local Services & Shops Directory
const directoryContainer = document.getElementById('directoryContainer');
const directorySearch = document.getElementById('directorySearch');

function renderDirectory(query = '') {
  directoryContainer.innerHTML = '';
  const q = query.toLowerCase();
  const filtered = LOCAL_SERVICES.filter(s =>
    s.name.toLowerCase().includes(q) ||
    s.type.toLowerCase().includes(q) ||
    s.detail.toLowerCase().includes(q)
  );
  filtered.forEach(s => {
    const helplineHtml = s.helpline
      ? `<a href="tel:${s.helpline}" class="inline-block mt-3 text-sm font-bold text-emerald-700 hover:underline"><i class="fa-solid fa-phone mr-1"></i> Helpline: ${s.helpline}</a>`
      : '';

    directoryContainer.innerHTML += `
      <div class="reveal active bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
        <span class="text-xs font-bold uppercase tracking-wider text-emerald-700">${s.type}</span>
        <h3 class="font-bold text-slate-900 mt-1">${s.name}</h3>
        <p class="text-xs text-slate-500 mt-1">${s.detail}</p>
        ${helplineHtml}
      </div>
    `;
  });
}
directorySearch.addEventListener('input', (e) => renderDirectory(e.target.value));
renderDirectory();

// 10. Smooth Scroll Reveal Observer
function observeReveals() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => {
    if (!el.classList.contains('active')) {
      observer.observe(el);
    }
  });
}
observeReveals();

// 11. Back to Top Floating Button
const backToTopBtn = document.getElementById('backToTopBtn');
window.addEventListener('scroll', () => {
  if (window.scrollY > 350) {
    backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
  } else {
    backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
  }
});
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 12. Feedback Form (Google Sheets + SweetAlert2 + Auto Reset)
const feedbackForm = document.getElementById('feedbackForm');
const feedbackSubmitBtn = document.getElementById('feedbackSubmitBtn');

feedbackForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('fName').value.trim();
  const village = document.getElementById('fVillage').value.trim();
  const phone = document.getElementById('fPhone').value.trim();
  const message = document.getElementById('fMessage').value.trim();

  feedbackSubmitBtn.disabled = true;
  feedbackSubmitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

  // Agar Google Sheets URL set nahi kiya hai toh demo SweetAlert2 dikhayega
  if (FEEDBACK_SHEET_URL === "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE") {
    setTimeout(() => {
      feedbackForm.reset(); // Form automatic clear ho jayega
      feedbackSubmitBtn.disabled = false;
      feedbackSubmitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Feedback';
      Swal.fire({
        icon: 'success',
        title: 'Thank You!',
        text: 'Your feedback has been received successfully.',
        confirmButtonColor: '#047857'
      });
    }, 500);
    return;
  }

  // Real Google Sheets Submission
  fetch(FEEDBACK_SHEET_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, village, phone, message })
  })
  .then(() => {
    feedbackForm.reset(); // Submit hone ke baad form automatic hat/clear ho jayega
    Swal.fire({
      icon: 'success',
      title: 'Thank You!',
      text: 'Your feedback has been saved successfully.',
      confirmButtonColor: '#047857'
    });
  })
  .catch(() => {
    Swal.fire({
      icon: 'error',
      title: 'Oops!',
      text: 'Could not send feedback. Please try again later.',
      confirmButtonColor: '#dc2626'
    });
  })
  .finally(() => {
    feedbackSubmitBtn.disabled = false;
    feedbackSubmitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Feedback';
  });
});
