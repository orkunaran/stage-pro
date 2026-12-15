import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Yeni sürüm yayınlandığında: service worker arka planda yenisini kurar ama
// açık sayfa eski kodla kalır; iPad ana ekran uygulaması da çoğu zaman
// yeniden başlamadan kaldığı yerden açılır. Bu yüzden:
//  - uygulama öne her geldiğinde güncelleme var mı diye bak,
//  - yeni sürüm devraldığında sayfayı bir kez yenile.
if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller; // ilk kurulumda yenileme yapma
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });
  const checkForUpdate = () => {
    navigator.serviceWorker.getRegistration().then(reg => reg?.update()).catch(() => {});
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForUpdate();
  });
  window.setInterval(checkForUpdate, 30 * 60 * 1000);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);