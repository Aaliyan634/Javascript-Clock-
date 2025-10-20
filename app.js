const clockContainer = document.createElement('div');
clockContainer.style.fontSize = '5rem';
clockContainer.style.fontFamily = 'monospace';
clockContainer.style.textAlign = 'center';
clockContainer.style.height = '90vh';
clockContainer.style.display = 'flex';
clockContainer.style.justifyContent = 'center';
clockContainer.style.alignItems = 'center';
clockContainer.style.width = '100%';
clockContainer.style.color = 'white';
const videoBg = document.createElement('video');
videoBg.src = './live wallpaper/fotor-video_remover_object-preview-20250922205045.mp4';
videoBg.playbackRate = 1; // Normal speed
videoBg.addEventListener('canplay', () => {
    videoBg.play();
});
videoBg.addEventListener('ended', () => {
    videoBg.currentTime = 0;
    videoBg.play();
});
videoBg.loop = true;
videoBg.muted = true;
videoBg.style.position = 'fixed';
videoBg.style.top = '0';
videoBg.style.left = '0';
videoBg.style.width = '100vw';
videoBg.style.height = '100vh';
videoBg.style.objectFit = 'cover';
videoBg.style.zIndex = '-1';
document.body.appendChild(videoBg);
document.body.appendChild(clockContainer);

function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12;

    const timeString = 
        `${hours.toString().padStart(2, '0')}:` +
        `${minutes.toString().padStart(2, '0')}:` +
        `${seconds.toString().padStart(2, '0')} ${ampm}`;

    clockContainer.textContent = timeString;
}

setInterval(updateClock, 1000);
updateClock();