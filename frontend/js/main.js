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

  if (user) {
    authEl.innerHTML = `
      <div class="user-info">
        Xin chào, <span>${user.username}</span>
      </div>
      <button class="btn-logout" onclick="logout()">Đăng xuất</button>
    `;
  } else {
    authEl.innerHTML = `
      <a href="/pages/login.html" class="btn-login">Đăng nhập</a>
      <a href="/pages/register.html" class="btn-register">Đăng ký</a>
    `;
  }
}

function logout() {
  clearAuth();
  showToast('Đã đăng xuất!');
  setTimeout(() => window.location.href = '/index.html', 1000);
}

// ===== SEARCH =====
function initSearch() {
  const btn   = document.querySelector('.search-btn');
  const input = document.querySelector('.header-search input');
  if (!btn || !input) return;

  const doSearch = () => {
    const q = input.value.trim();
    if (q) window.location.href = `/pages/manga-list.html?search=${encodeURIComponent(q)}`;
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
  return `
    <div class="manga-card" onclick="window.location.href='/pages/manga-detail.html?slug=${manga.slug}'">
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
});
