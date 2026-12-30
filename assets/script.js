const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.navlinks');

if (btn && nav) {
  btn.addEventListener('click', () => nav.classList.toggle('open'));

}

document.querySelectorAll('[data-year]').forEach(
  el => el.textContent = new Date().getFullYear()
);

// 공통 사업정보 불러오기
const cfg = window.BUSINESS_CONFIG;

if (cfg) {

  // 페이지 안의 사업정보 자동 적용
  document.querySelectorAll('[data-phone]').forEach(
    el => el.textContent = cfg.phone
  );

  document.querySelectorAll('[data-address]').forEach(
    el => el.textContent = cfg.address
  );

  document.querySelectorAll('[data-store-name]').forEach(
    el => el.textContent = cfg.storeName
  );
}
