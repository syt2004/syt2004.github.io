document.querySelectorAll('.project-entry').forEach(card => {
  const video = card.querySelector('video');
  const toggle = card.querySelector('.project-toggle');
  const institution = card.querySelector('.project-institution');
  video.controls = false;
  video.muted = true;
  toggle.hidden = false;
  card.classList.add('interactive');

  function stop() {
    video.pause();
    if (video.currentTime) video.currentTime = 0;
    card.classList.remove('playing');
    toggle.setAttribute('aria-label', 'Play project video');
  }

  function play() {
    video.play().catch(error => {
      if (error.name !== 'AbortError') stop();
    });
  }

  video.addEventListener('playing', () => {
    if (video.paused) return;
    card.classList.add('playing');
    toggle.setAttribute('aria-label', 'Pause project video');
  });
  card.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && document.activeElement !== institution) play();
  });
  card.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') stop();
  });
  toggle.addEventListener('click', () => video.paused ? play() : stop());
  institution.addEventListener('focus', stop);
  card.addEventListener('keydown', event => {
    if (event.key === 'Escape') stop();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) stop();
  }).observe(card);
});
