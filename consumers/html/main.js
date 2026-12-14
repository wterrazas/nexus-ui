const appearance = NexusUI.createAppearance();
const dispose = NexusUI.mountFeedback(document.querySelector('main'));
function sync({ direction }) {
  document.querySelector('#bootstrap').href = direction === 'rtl' ? 'assets/bootstrap.rtl.min.css' : 'assets/bootstrap.min.css';
}
sync(appearance.getState());
appearance.subscribe(sync);
document.querySelector('#theme').onclick = () => appearance.setMode(appearance.getState().theme === 'dark' ? 'light' : 'dark');
document.querySelector('#direction').onclick = () => appearance.setDirection(appearance.getState().direction === 'ltr' ? 'rtl' : 'ltr');
window.addEventListener('pagehide', event => {
  if (!event.persisted) {
    dispose();
    appearance.dispose();
  }
});
