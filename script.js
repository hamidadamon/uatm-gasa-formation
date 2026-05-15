// ===== MENU MOBILE =====
(function () {
    var toggle = document.getElementById('menu-toggle');
    var nav = document.querySelector('.nav-links');

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            nav.classList.toggle('open');
        });
        nav.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                nav.classList.remove('open');
            });
        });
    }

    // ===== FORMULAIRE CONTACT =====
    var form = document.querySelector('.contact-wrap');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var btn = form.querySelector('button[type="submit"]');
            btn.textContent = '✓ Message envoyé avec succès !';
            btn.style.background = '#16a34a';
            btn.disabled = true;
            setTimeout(function () {
                btn.textContent = 'Envoyer le message';
                btn.style.background = '';
                btn.disabled = false;
                form.reset();
            }, 4000);
        });
    }
})();