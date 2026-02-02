const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const question = document.getElementById('question');
const mainGif = document.getElementById('mainGif');

// Array of "No" texts to cycle through (optional fun feature)
const noTexts = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
];

let noClickCount = 0;

function handleNoInteraction() {
    noClickCount++;

    // Change text
    if (noClickCount < noTexts.length) {
        noBtn.textContent = noTexts[noClickCount];
    } else {
        noBtn.textContent = noTexts[noTexts.length - 1];
    }

    // Move the "No" button randomly
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate max bounds ensuring button stays somewhat visible but moves
    // We'll move it effectively by just absolute positioning it relative to viewport or container
    // To make it easy, let's use fixed positioning or absolute regarding the body

    const maxX = window.innerWidth - btnRect.width;
    const maxY = window.innerHeight - btnRect.height;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = 'fixed'; // Break it out of the flow
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';

    // Grow the "Yes" button
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (currentSize * 1.2) + 'px';
    // adjust padding too to keep proportions
    const currentPadding = parseFloat(window.getComputedStyle(yesBtn).paddingTop);
    yesBtn.style.padding = (currentPadding * 1.2) + 'px ' + (currentPadding * 2.4) + 'px';
}

function handleYesInteraction() {
    // Change the GIF to a happy one
    // Using a reliable source for the glitter/celebration gif
    // Change the GIF to a happy one
    mainGif.src = "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"; // Placeholder for Happy Cat, will use a reliable high-quality one.
    // Actually, let's use a known working Happy Cat GIF from a direct source if possible or a reliable tenor link.
    // Switching to a very standard and reliable "Happy Cat" gif URL.
    mainGif.src = "Happy Happy Dancing GIF.gif";

    // Change the text
    question.textContent = "YAY!";
    question.style.fontSize = "4rem"; // Make it big like the screenshot

    // Hide the buttons
    document.querySelector('.buttons').style.display = 'none';

    // Trigger confetti
    launchConfetti();
}

function launchConfetti() {
    var duration = 5 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInOut(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// Event Listeners
noBtn.addEventListener('click', handleNoInteraction);

// Change image on hover
noBtn.addEventListener('mouseover', () => {
    mainGif.src = "cat_sad_final.jpg";
    handleNoInteraction(); // Keeps the moving logic
});

// REMOVED 'mouseout' listener to prevent flickering/reverting logic as per user request.



yesBtn.addEventListener('click', handleYesInteraction);
