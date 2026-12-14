/* MyBlackWhite · Chat Discord invité (WidgetBot Crate) + compteur en ligne */
const DISCORD = {
  SERVER_ID: 'COLLER_TON_SERVER_ID_ICI',   // Paramètres serveur > Widget > ID du serveur
  CHANNEL_ID: 'COLLER_TON_CHANNEL_ID_ICI'  // Clic droit sur le salon > Copier l'identifiant
};

/* 1. Compteur "X en ligne" sur le bouton #dc (API Widget publique de Discord) */
fetch(`https://discord.com/api/guilds/${DISCORD.SERVER_ID}/widget.json`)
  .then(r => r.ok ? r.json() : null)
  .then(d => {
    const b = document.getElementById('dc');
    if (d && b) b.insertAdjacentHTML('beforeend', ` <span class="dc-on">● ${d.presence_count} en ligne</span>`);
  }).catch(() => {}); // widget désactivé : le bouton reste tel quel

/* 2. Bulle de chat flottante noir/blanc (chargée après la page) */
addEventListener('load', () => {
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/@widgetbot/crate@3';
  s.async = true;
  s.onload = () => new Crate({
    server: DISCORD.SERVER_ID,
    channel: DISCORD.CHANNEL_ID,
    location: ['bottom', 'right'],
    color: '#000',                 // fond de la bulle
    glyph: ['https://scalariapp-byte.github.io/assets/logo.png', '60%'],
    notifications: true,
    indicator: true,
    css: `
      &:not(.open) .button { border: 2px solid #fff; box-shadow: 0 0 0 1px #000; filter: grayscale(1); transition: transform .2s }
      &:not(.open) .button:hover { transform: scale(1.06) }
      .button { border-radius: 50% }`
  });
  document.head.appendChild(s);
});
