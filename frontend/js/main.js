// ===== TOAST =====

function showToast(message, type = 'success') {

  const toast = document.createElement('div');

  toast.className = `toast toast-${type}`;

  toast.textContent = message;

  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 3000);

}



// ===== RENDER HEADER =====

function renderHeader() {

   const user = getUser();

  const authEl = document.getElementById('header-auth');

  if (!authEl) return;



  const base = getBasePath();



  if (user) {

    authEl.innerHTML = `

      <div class="user-info">

        Xin chào, <span>${user.username}</span>

      </div>

      <button class="btn-logout" onclick="logout()">Đăng xuất</button>

    `;

  } else {

    authEl.innerHTML = `

      <a href="${base}login.html" class="btn-login">Đăng nhập</a>

      <a href="${base}register.html" class="btn-register">Đăng ký</a>

    `;

  }

}

function logout() {

  clearAuth();

  showToast('Đã đăng xuất!');

  const base = window.location.pathname.includes('/pages/') ? '../' : './';

  setTimeout(() => window.location.href = base + 'index.html', 1000);

}

// ===== SEARCH =====

function initSearch() {

  const btn   = document.querySelector('.search-btn');

  const input = document.querySelector('.header-search input');

  if (!btn || !input) return;



 const doSearch = () => {

  const q = input.value.trim();

  if (q) {

    const isInPages = window.location.pathname.includes('/pages/');

    const basePath = isInPages ? '' : 'pages/';

    window.location.href = `${basePath}manga-list.html?search=${encodeURIComponent(q)}`;

  }

};



  btn.addEventListener('click', doSearch);

  input.addEventListener('keypress', (e) => { if (e.key === 'Enter') doSearch(); });

}



// ===== FORMAT =====

function formatViews(n) {

  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';

  if (n >= 1000)    return (n / 1000).toFixed(1) + 'K';

  return n;

}



function renderMangaCard(manga) {

  // Tự động tính path dựa vào vị trí hiện tại

  const isInPages = window.location.pathname.includes('/pages/');

  const basePath = isInPages ? '' : 'pages/';

 

  return `

    <div class="manga-card" onclick="window.location.href='${basePath}manga-detail.html?slug=${manga.slug}'">

      <div class="manga-cover">

        ${manga.cover

          ? `<img src="${manga.cover}" alt="${manga.title}" onerror="this.parentElement.textContent='No Image'">`

          : manga.title}

      </div>

      <div class="manga-info">

        <span class="status-badge status-${manga.status}">${manga.status === 'ongoing' ? 'Đang ra' : 'Hoàn thành'}</span>

        <div class="manga-name">${manga.title}</div>

        <div class="manga-views">👁 ${formatViews(manga.views)} lượt xem</div>

      </div>

    </div>

  `;

}

function getBasePath() {

  return window.location.pathname.includes('/pages/') ? '' : 'pages/';

}



function renderPagination(pagination, onPageChange) {

  const el = document.getElementById('pagination');

  if (!el) return;



  let html = '';

  for (let i = 1; i <= pagination.totalPages; i++) {

    html += `<button class="page-btn ${i === pagination.page ? 'active' : ''}" onclick="(${onPageChange})(${i})">${i}</button>`;

  }

  el.innerHTML = html;

}



document.addEventListener('DOMContentLoaded', () => {

  renderHeader();

  initSearch();



  const path = window.location.pathname;



  // Luồng 1: Nếu đang ở trang chủ

  if (path.includes('index.html') || path === '/' || path.endsWith('/')) {

    console.log("Đang chạy logic Trang Chủ...");

    // Gọi hàm load danh sách truyện của bạn ở đây (nếu có)

  }



  // Luồng 2: Nếu đang ở trang Admin

  else if (path.includes('admin.html')) {

    console.log("Đang chạy logic Trang Admin...");

    renderAdminDashboard();

  }

});

function renderAdminDashboard() {

  // Lấy dữ liệu từ localStorage (nơi bạn lưu danh sách truyện và user)

  const mangaList = JSON.parse(localStorage.getItem('mangas')) || [];

  const userList = JSON.parse(localStorage.getItem('users')) || [];



  // Đổ số lượng vào các ID tương ứng

  const elManga = document.getElementById('stat-manga');

  const elUser = document.getElementById('stat-user');



  if (elManga) elManga.textContent = mangaList.length; // Hiện tổng số truyện đang có

  if (elUser) elUser.textContent = userList.length;   // Hiện tổng số user đang có

}



// Quan trọng: Phải gọi hàm này khi trang web tải xong

document.addEventListener('DOMContentLoaded', () => {

  renderHeader();

  initSearch();



  // Kiểm tra nếu đang ở trang admin thì mới chạy

  if (window.location.pathname.includes('admin.html')) {

    renderAdminDashboard();

  }

});