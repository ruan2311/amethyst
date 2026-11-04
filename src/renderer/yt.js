// YouTube tocando dentro de um <webview> (Palco do notebook e TV): visual só do player,
// leitura do estado do vídeo e comandos (tocar, pausar, pular, volume).
(function () {
  // Deixa só o player do YouTube, ocupando a área inteira.
  const CSS = `
    #masthead-container, ytd-masthead, #secondary, #below, #related, ytd-comments, tp-yt-app-drawer, #guide,
    ytd-mini-guide-renderer, .ytp-chrome-top, .ytp-pause-overlay, .ytp-endscreen-content, .ytp-ce-element { display: none !important; }
    html, body { overflow: hidden !important; background: #000 !important; }
    #movie_player, .html5-video-player { position: fixed !important; inset: 0 !important; width: 100vw !important; height: 100vh !important; z-index: 99999 !important; background: #000 !important; }
    #movie_player video.html5-main-video { width: 100vw !important; height: 100vh !important; left: 0 !important; top: 0 !important; object-fit: contain !important; }`;
  const STATE = "(()=>{const v=document.querySelector('video.html5-main-video')||document.querySelector('video'),p=document.querySelector('#movie_player');" +
    "return v?{t:v.currentTime,d:v.duration||0,ended:v.ended,paused:v.paused,ad:!!(p&&p.classList.contains('ad-showing'))}:null})()";
  // Usa os comandos do próprio player do YouTube; sem eles, mexe direto no <video>.
  function cmd(action, v) {
    const n = Number(v) || 0;
    const body = {
      play: 'p&&p.playVideo?p.playVideo():x&&x.play()',
      pause: 'p&&p.pauseVideo?p.pauseVideo():x&&x.pause()',
      toggle: 'x&&(x.paused?(p&&p.playVideo?p.playVideo():x.play()):(p&&p.pauseVideo?p.pauseVideo():x.pause()))',
      restart: `p&&p.seekTo?(p.seekTo(0,true),p.playVideo()):x&&(x.currentTime=0,x.play())`,
      seek: `p&&p.seekTo?p.seekTo(${n},true):x&&(x.currentTime=${n})`,
      volume: `p&&p.setVolume?(p.unMute&&p.unMute(),p.setVolume(${Math.round(Math.max(0, Math.min(1, n)) * 100)})):x&&(x.volume=${Math.max(0, Math.min(1, n))})`
    }[action];
    if (!body) return '';
    return `(()=>{const p=document.querySelector('#movie_player'),x=document.querySelector('video.html5-main-video')||document.querySelector('video');${body};return 1})()`;
  }
  const url = (id, t) => 'https://www.youtube.com/watch?v=' + id + (t >= 1 ? '&t=' + Math.floor(t) + 's' : '');
  window.AmethystYT = { CSS, STATE, cmd, url };
})();
