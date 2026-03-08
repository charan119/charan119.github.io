document.addEventListener('DOMContentLoaded', () => {
    /* ======= PARTICLES ======= */
    const canvas = document.getElementById('particleCanvas'), ctx = canvas.getContext('2d'); let particles = [];
    function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resizeCanvas(); window.addEventListener('resize', resizeCanvas);
    class Particle {
        constructor() { this.reset() }
        reset() { this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height; this.size = Math.random() * 2 + .5; this.speedX = (Math.random() - .5) * .4; this.speedY = (Math.random() - .5) * .4; this.opacity = Math.random() * .4 + .1; this.color = `hsla(${340 + Math.random() * 30},80%,60%,${this.opacity})` }
        update() { this.x += this.speedX; this.y += this.speedY; if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset() }
        draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fillStyle = this.color; ctx.fill() }
    }
    for (let i = 0; i < 100; i++)particles.push(new Particle());
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height); particles.forEach(p => { p.update(); p.draw() });
        for (let i = 0; i < particles.length; i++)for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y, dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) { ctx.beginPath(); ctx.strokeStyle = `rgba(230,57,70,${.04 * (1 - dist / 100)})`; ctx.lineWidth = .5; ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke() }
        }
        requestAnimationFrame(animateParticles)
    } animateParticles();

    /* ======= FLOATING HEARTS ======= */
    const heartsBg = document.getElementById('heartsBg');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '✨', '🌹', '💘'];
    function createFloatingHeart() { const h = document.createElement('span'); h.className = 'floating-heart'; h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)]; h.style.left = Math.random() * 100 + '%'; h.style.animationDuration = (Math.random() * 10 + 8) + 's'; h.style.fontSize = (Math.random() * 1.5 + .8) + 'rem'; heartsBg.appendChild(h); setTimeout(() => h.remove(), 18000) }
    setInterval(createFloatingHeart, 1000); for (let i = 0; i < 8; i++)setTimeout(createFloatingHeart, i * 200);

    /* ======= ROSE PETALS ======= */
    const petalsLayer = document.getElementById('petalsLayer');
    function createPetal() { const p = document.createElement('div'); p.className = 'petal'; p.style.left = Math.random() * 100 + '%'; p.style.animationDuration = (Math.random() * 8 + 6) + 's'; p.style.width = (Math.random() * 8 + 8) + 'px'; p.style.height = p.style.width; petalsLayer.appendChild(p); setTimeout(() => p.remove(), 14000) }
    setInterval(createPetal, 2000);

    /* ======= SPARKLE TRAIL ======= */
    let sparkleCount = 0;
    document.addEventListener('mousemove', e => { sparkleCount++; if (sparkleCount % 5 !== 0) return; const s = document.createElement('span'); s.className = 'sparkle'; s.textContent = ['✨', '💖', '⭐', '💕'][Math.floor(Math.random() * 4)]; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.style.fontSize = '12px'; document.body.appendChild(s); setTimeout(() => s.remove(), 1000) });

    /* ======= SCROLL PROGRESS ======= */
    const scrollProgress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => { const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100; scrollProgress.style.width = pct + '%' });

    /* ======= NAV DOTS ======= */
    const navDots = document.querySelectorAll('.nav-dot');
    const sections = document.querySelectorAll('.section[id]');
    const navObserver = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { navDots.forEach(d => d.classList.remove('active')); const dot = document.querySelector(`.nav-dot[data-section="${e.target.id}"]`); if (dot) dot.classList.add('active') } }) }, { threshold: .3 });
    sections.forEach(s => navObserver.observe(s));

    /* ======= FADE IN OBSERVER ======= */
    const fadeObserver = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }) }, { threshold: .12 });
    document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

    /* ======= ENVELOPE ======= */
    const envelope = document.getElementById('envelope'), heroText = document.getElementById('heroText');
    envelope.addEventListener('click', () => { envelope.classList.add('opened'); setTimeout(() => { envelope.style.opacity = '0'; envelope.style.transform = 'scale(.5) translateY(-50px)'; setTimeout(() => { envelope.style.display = 'none'; heroText.classList.remove('hidden'); heroText.classList.add('show'); typewriterEffect() }, 400) }, 600) });

    /* ======= TYPEWRITER ======= */
    function typewriterEffect() { const text = "I have something really important to tell you... please scroll down 💕"; const el = document.getElementById('heroSubtitle'); let i = 0; el.textContent = ''; function type() { if (i < text.length) { el.textContent += text.charAt(i); i++; setTimeout(type, 40) } }; type() }

    /* ======= LOVE COUNTER ======= */
    const loveCounter = document.getElementById('loveCounter'), loveCountEl = document.getElementById('loveCount');
    let loveCount = 0;
    document.addEventListener('click', () => { loveCount++; loveCountEl.textContent = loveCount; if (loveCount >= 1) { loveCounter.classList.remove('hidden'); loveCounter.classList.add('show') } });

    /* ======= CLICK HEARTS ======= */
    document.addEventListener('click', e => { for (let i = 0; i < 4; i++) { const h = document.createElement('span'); h.className = 'sparkle'; h.textContent = ['❤️', '💕', '✨'][Math.floor(Math.random() * 3)]; h.style.left = (e.clientX + (Math.random() - .5) * 40) + 'px'; h.style.top = (e.clientY + (Math.random() - .5) * 40) + 'px'; h.style.fontSize = (Math.random() * 8 + 12) + 'px'; document.body.appendChild(h); setTimeout(() => h.remove(), 1000) } });

    /* ======= PROMISE ANIMATION ======= */
    const promiseSection = document.getElementById('promise'); let promiseAnimated = false;
    const promiseObs = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting && !promiseAnimated) { promiseAnimated = true; document.querySelectorAll('.promise-item').forEach((p, i) => { setTimeout(() => p.classList.add('visible'), i * 400 + 200) }) } }) }, { threshold: .2 });
    promiseObs.observe(promiseSection);

    /* ===================================================
       RUNAWAY NO BUTTON — PROPERLY CODED
       =================================================== */
    const playfulMessages = ["Nuh uh! 😤", "Nice try! 😏", "You can't click me! 🏃‍♂️", "Come on, say YES! 💕", "Please? 🥺", "I knew you'd say Yes! 😊", "The No button is scared! 😳", "Stop chasing me! 🏃‍♀️", "Just click Yes already! ❤️", "Hehe! Can't catch me! 😜", "You love him, admit it! 💖", "No is NOT an option! 🚫", "Almost got me! But nope! 😂", "Seriously? Try Yes instead! 🥰"];
    let msgIdx = 0;

    function showPlayfulMessage() {
        const existing = document.querySelector('.playful-msg'); if (existing) existing.remove();
        const msg = document.createElement('div'); msg.className = 'playful-msg';
        msg.textContent = playfulMessages[msgIdx % playfulMessages.length]; msgIdx++;
        document.body.appendChild(msg); setTimeout(() => msg.remove(), 2200);
    }

    function runAway(btn) {
        const vw = window.innerWidth, vh = window.innerHeight;
        const bw = btn.offsetWidth || 120, bh = btn.offsetHeight || 50;
        const margin = 15;
        let newX, newY, attempts = 0;
        do {
            newX = margin + Math.random() * (vw - bw - 2 * margin);
            newY = margin + Math.random() * (vh - bh - 2 * margin);
            attempts++;
        } while (attempts < 30 && isNearYes(newX, newY));
        btn.style.position = 'fixed';
        btn.style.left = newX + 'px';
        btn.style.top = newY + 'px';
        btn.style.zIndex = '999';
        btn.style.margin = '0';
        btn.style.transition = 'none';
        showPlayfulMessage();
    }

    function isNearYes(x, y) {
        const yesBtn = document.querySelector('.forgive-buttons .btn-yes') || document.querySelector('.valentine-buttons .btn-valentine-yes');
        if (!yesBtn) return false;
        const r = yesBtn.getBoundingClientRect();
        return Math.abs(x - r.left) < 200 && Math.abs(y - r.top) < 100;
    }

    /* Forgiveness Buttons */
    const forgiveYes = document.getElementById('forgiveYes');
    const forgiveNo = document.getElementById('forgiveNo');
    const forgiveMessage = document.getElementById('forgiveMessage');
    const forgiveButtonsContainer = document.getElementById('forgiveButtonsContainer');
    const forgiveQuestion = document.querySelector('.forgive-question');
    const valentineSection = document.getElementById('valentine');

    forgiveNo.addEventListener('mouseenter', () => runAway(forgiveNo));
    forgiveNo.addEventListener('mouseover', () => runAway(forgiveNo));
    forgiveNo.addEventListener('touchstart', e => { e.preventDefault(); runAway(forgiveNo) });
    forgiveNo.addEventListener('click', e => { e.preventDefault(); runAway(forgiveNo) });
    // Also move if they try to focus/tab to it
    forgiveNo.addEventListener('focus', () => runAway(forgiveNo));

    forgiveYes.addEventListener('click', () => {
        forgiveButtonsContainer.style.display = 'none';
        forgiveQuestion.style.display = 'none';
        forgiveNo.style.display = 'none';
        createHeartBurst();
        forgiveMessage.classList.remove('hidden'); forgiveMessage.classList.add('show');
        setTimeout(() => { valentineSection.classList.remove('hidden'); valentineSection.classList.add('show') }, 1200);
    });

    /* Valentine Buttons */
    const valentineYes = document.getElementById('valentineYes');
    const valentineNo = document.getElementById('valentineNo');
    const valentineButtonsContainer = document.getElementById('valentineButtonsContainer');
    const valentineQuestion = document.querySelector('.valentine-question');
    const valentineTitle = document.querySelector('.valentine-title');
    const valentineCelebration = document.getElementById('valentineCelebration');

    valentineNo.addEventListener('mouseenter', () => runAway(valentineNo));
    valentineNo.addEventListener('mouseover', () => runAway(valentineNo));
    valentineNo.addEventListener('touchstart', e => { e.preventDefault(); runAway(valentineNo) });
    valentineNo.addEventListener('click', e => { e.preventDefault(); runAway(valentineNo) });
    valentineNo.addEventListener('focus', () => runAway(valentineNo));

    valentineYes.addEventListener('click', () => {
        valentineButtonsContainer.style.display = 'none';
        valentineQuestion.style.display = 'none';
        valentineTitle.style.display = 'none';
        const roses = document.querySelector('.valentine-rose-container'); if (roses) roses.style.display = 'none';
        valentineNo.style.display = 'none';
        valentineCelebration.classList.remove('hidden'); valentineCelebration.classList.add('show');
        createHeartBurst(); launchFireworks(); launchConfetti();
        let c = 0; const ci = setInterval(() => { launchFireworks(); c++; if (c > 6) clearInterval(ci) }, 2500);
    });

    /* ======= HEART BURST ======= */
    function createHeartBurst() {
        const hb = document.getElementById('heartBurst');
        const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '🥰', '😍', '💘'];
        for (let i = 0; i < 50; i++) {
            const h = document.createElement('span'); h.className = 'burst-heart';
            h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            const angle = (Math.PI * 2 * i) / 50, dist = Math.random() * 500 + 200;
            h.style.left = '50%'; h.style.top = '50%';
            h.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
            h.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
            h.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
            h.style.animationDelay = Math.random() * .3 + 's';
            hb.appendChild(h)
        } setTimeout(() => hb.innerHTML = '', 3000);
    }

    /* ======= FIREWORKS ======= */
    function launchFireworks() {
        const fw = document.getElementById('fireworks');
        const colors = ['#ff758f', '#e63946', '#ffd700', '#ff4081', '#ffccd5', '#c9184a', '#f50057', '#9c27b0'];
        for (let f = 0; f < 5; f++) {
            setTimeout(() => {
                const cx = Math.random() * window.innerWidth, cy = Math.random() * (window.innerHeight * .6);
                for (let i = 0; i < 30; i++) {
                    const p = document.createElement('div'); p.className = 'firework-particle';
                    const angle = (Math.PI * 2 * i) / 30, dist = Math.random() * 180 + 60, size = Math.random() * 4 + 2;
                    p.style.cssText = `left:${cx}px;top:${cy}px;width:${size}px;height:${size}px;background:${colors[Math.floor(Math.random() * colors.length)]};--fx:${Math.cos(angle) * dist}px;--fy:${Math.sin(angle) * dist}px;animation-delay:${Math.random() * .2}s;box-shadow:0 0 8px currentColor`;
                    fw.appendChild(p)
                }
            }, f * 350)
        }
        setTimeout(() => fw.innerHTML = '', 4000);
    }

    /* ======= CONFETTI ======= */
    function launchConfetti() {
        const colors = ['#e63946', '#ffd700', '#ff758f', '#ff4081', '#ffccd5', '#4caf50', '#2196f3', '#9c27b0', '#ff9800'];
        for (let i = 0; i < 120; i++) {
            setTimeout(() => {
                const c = document.createElement('div'); c.className = 'confetti';
                c.style.cssText = `left:${Math.random() * 100}%;background:${colors[Math.floor(Math.random() * colors.length)]};width:${Math.random() * 10 + 5}px;height:${Math.random() * 15 + 8}px;animation-duration:${Math.random() * 3 + 2}s;border-radius:${Math.random() > .5 ? '50%' : '2px'};transform:rotate(${Math.random() * 360}deg)`;
                document.body.appendChild(c); setTimeout(() => c.remove(), 5000)
            }, i * 25)
        }
    }

    /* ======= QUIZ ======= */
    let quizScore = 0, currentQ = 1;
    const wrongMsgs = ["Abadhal aadodhu bro 😤", "Enduke intha kopam 🥺", "Bro pls 😭", "Adi kaadu ra, correct answer chudu 💀", "Ayyo paapam, wrong answer 😂", "Enti ee answer 😑 correct one highlight ayyindi chudu!", "Nuvvu serious ga cheppav aa? 😏"];
    let wrongMsgIdx = 0;
    window.handleQuiz = function (btn) {
        const card = btn.closest('.quiz-card');
        const isCorrect = btn.dataset.correct === 'true';
        const feedback = card.querySelector('.quiz-feedback');
        // Disable all options & always highlight correct answer
        card.querySelectorAll('.quiz-option').forEach(o => { o.classList.add('disabled'); if (o.dataset.correct === 'true') o.classList.add('correct') });
        if (isCorrect) { btn.classList.add('correct'); quizScore++; feedback.textContent = '✅ You know me so well! 💕'; feedback.style.background = 'rgba(76,175,80,.1)'; feedback.style.color = '#81c784' }
        else { btn.classList.add('wrong'); feedback.textContent = '❌ ' + wrongMsgs[wrongMsgIdx % wrongMsgs.length]; wrongMsgIdx++; feedback.style.background = 'rgba(244,67,54,.1)'; feedback.style.color = '#ef9a9a' }
        feedback.classList.remove('hidden'); feedback.classList.add('show');
        setTimeout(() => {
            card.classList.remove('active'); card.style.display = 'none'; currentQ++;
            const next = document.querySelector(`.quiz-card[data-q="${currentQ}"]`);
            if (next) { next.classList.add('active') } else {
                const result = document.getElementById('quizResult'); result.classList.remove('hidden'); result.classList.add('show');
                document.getElementById('quizScore').textContent = quizScore;
                const msg = document.getElementById('quizMsg');
                if (quizScore === 5) msg.textContent = "PERFECT SCORE! You're my soulmate fr! 🥺💖";
                else if (quizScore >= 3) msg.textContent = "Not bad! You know me pretty well 😏💕";
                else msg.textContent = "Hmm... we need more quality time! 😜 (starting now)";
            }
        }, 1800);
    };

    /* ======= FEELINGS ======= */
    window.handleFeeling = function (btn, response) {
        const card = btn.closest('.feeling-card');
        card.querySelectorAll('.feel-btn').forEach(b => { b.classList.remove('selected'); b.style.pointerEvents = 'none' });
        btn.classList.add('selected');
        const resp = card.querySelector('.feeling-response');
        resp.textContent = response; resp.classList.remove('hidden'); resp.classList.add('show');
    };

    /* ======= RATING SLIDER ======= */
    const slider = document.getElementById('ratingSlider');
    const ratingNumber = document.getElementById('ratingNumber');
    const ratingText = document.getElementById('ratingText');
    const ratingTexts = { 1: "Really? 😭", 2: "You're breaking my heart! 💔", 3: "Come on, a little higher? 🥺", 4: "I can do better, right? 😅", 5: "Hmm, just average? 😐", 6: "Getting warmer! 🔥", 7: "That's more like it! 😊", 8: "Aww, you're sweet! 💕", 9: "So close to perfect! 🥰", 10: "NOW we're talking! 💖🔥" };

    slider.addEventListener('input', () => {
        const v = parseInt(slider.value); ratingNumber.textContent = v;
        ratingText.textContent = ratingTexts[v] || '';
        // Gently nudge toward 10
        if (v < 5) { setTimeout(() => { if (parseInt(slider.value) < 5) { slider.value = Math.min(10, parseInt(slider.value) + 1); slider.dispatchEvent(new Event('input')) } }, 800) }
    });

    window.submitRating = function () {
        // Always animate to 10
        let current = parseInt(slider.value);
        function animateTo10() {
            if (current < 10) {
                current++; slider.value = current; ratingNumber.textContent = current; ratingText.textContent = ratingTexts[current] || '';
                setTimeout(animateTo10, 150)
            } else {
                slider.style.display = 'none';
                document.querySelector('.slider-labels').style.display = 'none';
                document.getElementById('submitRating').style.display = 'none';
                document.querySelector('.rating-slider-container').style.display = 'none';
                const result = document.getElementById('ratingResult'); result.classList.remove('hidden'); result.classList.add('show');
                const msgs = ["No matter what you picked, I'll always be a 10/10 boyfriend-material in progress! 😏💖", "I rigged it. Just like my heart is rigged to love you forever! 🎰❤️", "Did you really think any other number was an option? 😂💕"];
                result.querySelector('.rating-message').textContent = msgs[Math.floor(Math.random() * msgs.length)];
                ratingNumber.textContent = '10'; ratingText.textContent = "PERFECT! Just like you! 💖";
                createHeartBurst();
            }
        }
        animateTo10();
    };

    /* ======= MUSIC ======= */
    const musicToggle = document.getElementById('musicToggle');
    let audioCtx = null, isPlaying = false;
    musicToggle.addEventListener('click', () => {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (!isPlaying) { playTune(); musicToggle.querySelector('.music-icon').textContent = '🔊'; isPlaying = true }
        else { stopMusic(); musicToggle.querySelector('.music-icon').textContent = '🎵'; isPlaying = false }
    });
    let musicInterval;
    function playTune() {
        const notes = [{ f: 523.25, s: 0, d: .5 }, { f: 587.33, s: .5, d: .5 }, { f: 659.25, s: 1, d: .75 }, { f: 587.33, s: 1.75, d: .5 }, { f: 523.25, s: 2.25, d: .75 }, { f: 493.88, s: 3, d: .5 }, { f: 523.25, s: 3.5, d: 1 }, { f: 659.25, s: 4.5, d: .5 }, { f: 698.46, s: 5, d: .75 }, { f: 783.99, s: 5.75, d: 1 }, { f: 698.46, s: 6.75, d: .5 }, { f: 659.25, s: 7.25, d: .75 }, { f: 587.33, s: 8, d: .5 }, { f: 523.25, s: 8.5, d: 1.5 }];
        function play(offset) {
            notes.forEach(n => {
                const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = 'sine'; o.frequency.value = n.f;
                g.gain.setValueAtTime(0, audioCtx.currentTime + n.s + offset); g.gain.linearRampToValueAtTime(.06, audioCtx.currentTime + n.s + offset + .05);
                g.gain.linearRampToValueAtTime(0, audioCtx.currentTime + n.s + n.d + offset); o.connect(g); g.connect(audioCtx.destination);
                o.start(audioCtx.currentTime + n.s + offset); o.stop(audioCtx.currentTime + n.s + n.d + offset + .1)
            })
        }
        play(0); musicInterval = setInterval(() => { if (isPlaying) play(0) }, 10500);
    }
    function stopMusic() { if (musicInterval) clearInterval(musicInterval) }

    /* ======= KONAMI EASTER EGG ======= */
    const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let ki = 0;
    document.addEventListener('keydown', e => { if (e.key === konami[ki]) { ki++; if (ki === konami.length) { ki = 0; loveRain() } } else ki = 0 });
    function loveRain() {
        const m = document.createElement('div'); m.className = 'playful-msg'; m.textContent = '🎉 SECRET: Love is literally raining! 🎉'; document.body.appendChild(m); setTimeout(() => m.remove(), 4000);
        for (let i = 0; i < 150; i++)setTimeout(() => { const h = document.createElement('span'); h.className = 'floating-heart'; h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)]; h.style.left = Math.random() * 100 + '%'; h.style.animationDuration = (Math.random() * 4 + 3) + 's'; h.style.fontSize = (Math.random() * 2 + 1) + 'rem'; h.style.opacity = '.5'; heartsBg.appendChild(h); setTimeout(() => h.remove(), 7000) }, i * 20)
    }
});
