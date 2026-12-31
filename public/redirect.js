// GitHub Pages serves 404.html for deep links such as /about.
// Hand the path to the app, which only follows it if it is a known page.
window.location.replace('/index.html?redirect=' + encodeURIComponent(window.location.pathname));
