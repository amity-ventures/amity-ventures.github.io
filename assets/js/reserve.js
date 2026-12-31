var glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+=?/\\|{}[]<>~^';
var container = document.getElementById('scramble-text');
var originalText = container.textContent.trim();
var chars = [];
var pixelRadius = 60;
var scrambleSpeed = 40;
var mouseX = -9999;
var mouseY = -9999;
var animFrame = null;
var isHovering = false;

// Split into words, wrap each word in a span (preserves normal word-wrap),
// then wrap each character within words
var words = originalText.split(/(\s+)/);
container.innerHTML = '';
for (var w = 0; w < words.length; w++) {
    var word = words[w];
    // Whitespace chunks become text nodes to preserve spacing
    if (/^\s+$/.test(word)) {
        container.appendChild(document.createTextNode(word));
        continue;
    }
    var wordSpan = document.createElement('span');
    wordSpan.className = 'scramble-word';
    for (var c = 0; c < word.length; c++) {
        var span = document.createElement('span');
        span.textContent = word[c];
        span.className = 'scramble-char';
        span.dataset.original = word[c];
        wordSpan.appendChild(span);
        chars.push(span);
    }
    container.appendChild(wordSpan);
}

function scrambleLoop() {
    if (!isHovering) {
        animFrame = null;
        return;
    }

    for (var i = 0; i < chars.length; i++) {
        var ch = chars[i];
        var rect = ch.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var dx = mouseX - cx;
        var dy = mouseY - cy;
        var dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < pixelRadius) {
            // Closer = more likely to scramble each frame
            var intensity = 1 - (dist / pixelRadius);
            if (Math.random() < intensity * 0.5) {
                ch.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
                ch.classList.add('scrambling');
            }
        } else if (ch.classList.contains('scrambling')) {
            // Outside radius: resolve back
            ch.textContent = ch.dataset.original;
            ch.classList.remove('scrambling');
        }
    }

    animFrame = requestAnimationFrame(scrambleLoop);
}

container.addEventListener('mousemove', function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!isHovering) {
        isHovering = true;
        scrambleLoop();
    }
});

container.addEventListener('mouseleave', function() {
    isHovering = false;
    // Resolve all chars back
    for (var i = 0; i < chars.length; i++) {
        chars[i].textContent = chars[i].dataset.original;
        chars[i].classList.remove('scrambling');
    }
});
