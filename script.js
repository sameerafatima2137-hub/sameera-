const actionButton = document.getElementById('actionButton');
const actionMessage = document.getElementById('actionMessage');

const messages = [
  'Nice! You clicked the button.',
  'This site is ready for your content.',
  'Build something amazing with this page.',
  'JavaScript interaction is working fine.'
];

actionButton.addEventListener('click', () => {
  const index = Math.floor(Math.random() * messages.length);
  actionMessage.textContent = messages[index];
  actionButton.textContent = 'Clicked!';
  actionButton.style.opacity = '0.96';
});
