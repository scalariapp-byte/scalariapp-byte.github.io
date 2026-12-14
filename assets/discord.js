/* MyBlackWhite · Chat Discord invité (WidgetBot Crate) + compteur en ligne */
const DISCORD = {
  SERVER_ID: '1565867934293823609',   // Paramètres serveur > Widget > ID du serveur
  CHANNEL_ID: '1565867934763458621'  // Clic droit sur le salon > Copier l'identifiant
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
    location: [-130, 'right'],     // remonté : 130 px au-dessus du bas de l'écran
    color: '#000',                 // fond de la bulle
    glyph: ['https://scalariapp-byte.github.io/assets/logo.png', '60%'],
    notifications: true,
    indicator: true,
    css: `
      &:not(.open) .button { border: 1px solid #ffffff55; width: 48px; height: 48px; opacity: .85; filter: grayscale(1); transition: transform .2s }
      &:not(.open) .button:hover { transform: scale(1.06); opacity: 1 }
      .button { border-radius: 50% }`
  });
  document.head.appendChild(s);
});
