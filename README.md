# Lampa: мой набор плагинов

Подходит для Lampa на Android, Android TV, webOS и в браузере.

## 1. Lampa

Android: скачайте APK из официального репозитория — <https://github.com/yumata/lampa> (раздел Releases).

## 2. TorrServer

Нужен для просмотра торрентов. Поставьте TorrServer (MatriX) на компьютер или мини-ПК в домашней сети
(<https://github.com/YouROK/TorrServer/releases>) или приложение TorrServe на приставку.
В Lampa: Настройки → TorrServer → адрес вида `http://IP:8090`.
В настройках самого TorrServer стоит включить TrackTimecode.

Парсер: Настройки → Парсер → включить, тип Jackett, адрес `jac.red`, ключ пустой.

## 3. Плагины

Настройки → Расширения → Добавить плагин, по одной ссылке:

| Плагин | Ссылка |
|---|---|
| Torrents Sort 4K (сортировка раздач, память озвучки и аудиодорожки, откат на 5 с после паузы) | `https://nonniks.github.io/lampa-plugins/plugins/torrents-sort-4k.js` |
| Кино-карточка (фон на весь экран) | `https://nonniks.github.io/lampa-plugins/plugins/cinema-card.js` |
| Настройки TorrServer | `https://lampaplugins.github.io/store/pavelpikta/torrserver-settings.js` |
| Магазин плагинов | `https://lampaplugins.github.io/store/store.js` |
| Интерфейс мод | `https://bywolf88.github.io/lampa-plugins/interface_mod.js` |
| Логотипы вместо названий | `https://lampaplugins.github.io/store/logo.js` |

Для «Кино-карточки»: Настройки → Интерфейс → выключить «Показать постер».

Torrents Sort 4K основан на Torrents Sort (MIT), лицензия внутри файла.
