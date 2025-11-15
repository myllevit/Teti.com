const v = document.querySelector('.tetiit');

v.addEventListener('mouseenter', () => v.play());
v.addEventListener('mouseleave', () => {
    v.pause();
    v.currentTime = 0;
});

