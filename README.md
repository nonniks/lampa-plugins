# Lampa: мой набор плагинов и настроек

## Установка (2 минуты)

1. **Lampa для Android** — APK из официального репозитория: <https://github.com/yumata/lampa> (Releases).
2. В Lampa: **Настройки → Расширения → Добавить плагин** и вставить одну ссылку:

   ```
   https://nonniks.github.io/lampa-plugins/setup.js
   ```

   Плагин один раз сам включит парсер (jac.red), уберёт постер в карточке, включит стеклянный стиль
   и трейлеры Mypl (без звука), а потом добавит все плагины ниже. Затем перезапустите Lampa.
3. **TorrServer** (для торрентов): поставьте MatriX на компьютер/мини-ПК в домашней сети
   (<https://github.com/YouROK/TorrServer/releases>) или приложение TorrServe на эту же приставку.
   В Lampa: Настройки → TorrServer → адрес `http://IP:8090` (для TorrServe на приставке — `http://127.0.0.1:8090`).
   Настройки TorrServer как у меня (веб-страница `http://IP:8090` или плагин «Настройки TorrServer» в Lampa):
   - Размер кэша: 512 МБ, в памяти (не на диске)
   - Предзагрузка: 20 %
   - Ретрекеры: добавлять
   - Лимит соединений: 25
   - TrackTimecode: включён

## Что ставится

| Плагин | Ссылка |
|---|---|
| Torrents Sort 4K: сортировка раздач, память озвучки и аудиодорожки, откат на 5 с после паузы | `https://nonniks.github.io/lampa-plugins/plugins/torrents-sort-4k.js` |
| Mypl: трейлер на фоне карточки и на главной | `https://nonniks.github.io/lampa-plugins/plugins/mypl.js` |
| Кино-карточка: фон на весь экран (ставится выключенной) | `https://nonniks.github.io/lampa-plugins/plugins/cinema-card.js` |
| Настройки TorrServer | `https://lampaplugins.github.io/store/pavelpikta/torrserver-settings.js` |
| Магазин плагинов | `https://lampaplugins.github.io/store/store.js` |
| Интерфейс мод | `https://bywolf88.github.io/lampa-plugins/interface_mod.js` |
| Логотипы вместо названий | `https://lampaplugins.github.io/store/logo.js` |

Torrents Sort 4K основан на Torrents Sort (MIT), лицензия внутри файла.
