// Sends URLs from the previous site to their new homes. Loaded without defer so
// it redirects before the 404 page paints.
(function () {
    var path = window.location.pathname.replace(/\/+$/, '');
    var map = {
        '/portfolio': '/#companies',
        '/team': '/#team',
        '/privacy-policy': '/privacy-policy.html',
        '/amity-reserve': '/reserve.html',
        '/reserve': '/reserve.html',
        '/skill.md': '/skill.md'
    };
    if (map[path]) {
        window.location.replace(map[path]);
        return;
    }
    if (path.indexOf('/team/') === 0) {
        window.location.replace('/#team');
    }
})();
