// LP Login modal, shared by index.html, privacy-policy.html and 404.html.
(function() {
    var modal = document.getElementById('lp-login-modal');

    function close() {
        modal.classList.remove('active');
    }

    document.getElementById('lp-login-open').addEventListener('click', function(e) {
        e.preventDefault();
        modal.classList.add('active');
    });
    modal.querySelector('.lp-modal-close').addEventListener('click', close);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) close();
    });
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') close();
    });
})();
