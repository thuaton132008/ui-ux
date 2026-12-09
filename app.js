document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const statusEl = document.getElementById('statusMsg');
  statusEl.textContent = 'Đã nhận thông tin đăng nhập cho: ' + email;
});