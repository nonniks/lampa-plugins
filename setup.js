/*! Lampa setup: one-time settings and plugin list, then stays quiet. */
(function () {
    'use strict';

    var DONE = 'nonniks_setup_v1';
    var BASE = 'https://nonniks.github.io/lampa-plugins/plugins/';

    var settings = {
        parser_use: true,
        parser_torrent_type: 'jackett',
        jackett_url: 'jac.red',
        jackett_key: '',
        card_interfice_poster: false,
        glass_style: true,
        advanced_animation: true,
        mypl_run_trailers: true,
        mypl_sound_off: true
    };

    var plugins = [
        { url: BASE + 'torrents-sort-4k.js', name: 'Torrents Sort 4K', author: 'diviper, 4K edition' },
        { url: BASE + 'cinema-card.js', name: 'Кино-карточка', author: 'nonniks', off: true },
        { url: 'https://lampaplugins.github.io/store/pavelpikta/torrserver-settings.js', name: 'TorrServer Settings', author: '@pavelpikta' },
        { url: 'https://lampaplugins.github.io/store/store.js', name: 'Pirate Store', author: 'lampaplugins' },
        { url: 'https://bywolf88.github.io/lampa-plugins/interface_mod.js', name: 'Интерфейс мод', author: 'bywolf88' },
        { url: 'https://lampaplugins.github.io/store/logo.js', name: 'Логотипы вместо названий', author: 'lampaplugins' },
        { url: BASE + 'mypl.js', name: 'Mypl трейлеры', author: 'nonniks' }
    ];

    function run() {
        if (Lampa.Storage.get(DONE, false)) return;

        Object.keys(settings).forEach(function (key) {
            Lampa.Storage.set(key, settings[key]);
        });

        var have = Lampa.Plugins.get().map(function (p) { return p.url; });
        plugins.forEach(function (p) {
            if (have.indexOf(p.url) === -1) Lampa.Plugins.add({ url: p.url, status: p.off ? 0 : 1, name: p.name, author: p.author });
        });

        Lampa.Storage.set(DONE, true);
        Lampa.Noty.show('Настройки применены. Осталось указать адрес TorrServer.');
    }

    if (window.appready) run();
    else Lampa.Listener.follow('app', function (e) { if (e.type === 'ready') run(); });
})();
