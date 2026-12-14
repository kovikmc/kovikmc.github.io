(function() {
  function mountDonateCard() {
    if (document.getElementById('kovik-donate-card')) return;
    var links = document.querySelectorAll('a');
    var ghBtn = null;
    for (var i = 0; i < links.length; i++) {
      var txt = (links[i].textContent || '').replace(/\s+/g, ' ').trim();
      if (txt.indexOf('Открыть на GitHub') !== -1 || txt.indexOf('Open on GitHub') !== -1) {
        ghBtn = links[i];
        break;
      }
    }
    if (!ghBtn) return;
    var ghCard = ghBtn.parentElement;
    if (!ghCard || !ghCard.parentElement) return;
    var grid = ghCard.parentElement;

    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(280px, 1fr))';
    grid.style.gap = '24px';

    var card = ghCard.cloneNode(true);
    card.id = 'kovik-donate-card';

    var badge = card.querySelector('span.rounded-full');
    if (badge) badge.textContent = 'DonationAlerts';

    var iconBox = card.querySelector('span.grid');
    if (iconBox) {
      iconBox.style.color = '#F57C00';
      iconBox.innerHTML = '<svg class="h-7 w-7" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
    }

    var isEn = document.documentElement.lang === 'en';
    var h3 = card.querySelector('h3');
    if (h3) h3.textContent = isEn ? 'Support the project' : 'Поддержать проект';

    var desc = card.querySelector('p');
    if (desc) desc.textContent = isEn
      ? 'Help support KovikMC development and server infrastructure for multiplayer.'
      : 'Помоги развитию KovikMC и оплате серверов для стабильного мультиплеера.';

    var btn = card.querySelector('a');
    if (btn) {
      btn.href = 'https://www.donationalerts.com/r/kanzy_dev';
      btn.style.backgroundColor = '#F57C00';
      btn.style.color = '#ffffff';
      btn.innerHTML = (isEn ? 'Donate via DonationAlerts' : 'Поддержать на DonationAlerts') +
        ' <svg class="h-4 w-4 opacity-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>';
    }

    grid.appendChild(card);
  }

  setInterval(function() {
    var card = document.getElementById('kovik-donate-card');
    if (!card) { mountDonateCard(); return; }
    var isEn = document.documentElement.lang === 'en';
    var h3 = card.querySelector('h3');
    var desc = card.querySelector('p');
    var btn = card.querySelector('a');
    if (h3) h3.textContent = isEn ? 'Support the project' : 'Поддержать проект';
    if (desc) desc.textContent = isEn
      ? 'Help support KovikMC development and server infrastructure for multiplayer.'
      : 'Помоги развитию KovikMC и оплате серверов для стабильного мультиплеера.';
    if (btn && btn.dataset.lang !== String(isEn)) {
      btn.dataset.lang = String(isEn);
      btn.innerHTML = (isEn ? 'Donate via DonationAlerts' : 'Поддержать на DonationAlerts') +
        ' <svg class="h-4 w-4 opacity-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>';
    }
  }, 400);
})();