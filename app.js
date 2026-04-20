
const content = document.getElementById('content');
function loadView(viewName) {
    import(`./views/${viewName}.js`)
        .then(module => {
            const viewFunction = module.default;
            content.innerHTML = viewFunction();
        })
        .catch(error => {
            console.error('Chyba při načítání view:', error);
            content.innerHTML = '<h1>Chyba 404</h1><p>Stránka nenalezena</p>';
        });
}
function navigateTo(viewName) {
    history.pushState({view: viewName}, '', `#${viewName}`);
    loadView(viewName);
}
window.addEventListener('popstate', (event) => {
    if (event.state && event.state.view) {
        loadView(event.state.view);
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const hash = window.location.hash.substring(1) || 'home';
    loadView(hash);
});