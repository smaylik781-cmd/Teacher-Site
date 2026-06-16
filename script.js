document.addEventListener('DOMContentLoaded', () => {
  // 1. ТЁМНАЯ ТЕМА
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const savedTheme = localStorage.getItem('theme');
  
  if (savedTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
  }
  
  themeToggle.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
      body.removeAttribute('data-theme');
      themeToggle.textContent = '🌙';
      localStorage.setItem('theme', 'light');
    } else {
      body.setAttribute('data-theme', 'dark');
      themeToggle.textContent = '☀️';
      localStorage.setItem('theme', 'dark');
    }
  });

  // 2.  АНИМАЦИЯ ПРИ СКРОЛЛЕ (Оставлена как в оригинале)
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15 });
  
  reveals.forEach(el => observer.observe(el));

  // 3. 📱 МОБИЛЬНОЕ МЕНЮ
  const navToggle = document.getElementById('navToggle');
  const navList = document.querySelector('.nav__list');
  
  navToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
    navToggle.textContent = navList.classList.contains('active') ? '✕' : '☰';
  });

  // Закрытие меню при клике на ссылку
  document.querySelectorAll('.nav__list a').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('active');
      navToggle.textContent = '☰';
    });
  });

  // 4. ФОРМА (Демо)
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Сообщение отправлено! (Демо-режим)');
    form.reset();
  });
});