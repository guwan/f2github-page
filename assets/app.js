(() => {
  'use strict';

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    });
    nav.addEventListener('click', (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.querySelectorAll('.copy-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const text = button.dataset.copy || '';
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = '已复制';
      } catch {
        button.textContent = '复制失败';
      }
      window.setTimeout(() => { button.textContent = '复制'; }, 1800);
    });
  });

  const latest = document.getElementById('latest-release');
  if (latest) {
    fetch('https://api.github.com/repos/guwan/f2github/releases/latest')
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error('no release'))))
      .then((release) => {
        latest.textContent = `最新版本 ${release.tag_name} · ${release.published_at.slice(0, 10)} · 前往 Releases 下载`;
      })
      .catch(() => {
        latest.textContent = '暂无发布记录，可在仓库 Releases 页面查看更新。';
      });
  }
})();
