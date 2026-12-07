<div align="center">

<img src="./assets/brand-hero.svg" alt="Lina1209 DeepSeek Harness" width="100%"/>

# Lina1209 DeepSeek Harness

### Твоя мобильная AI-мастерская для идей, кода и экспериментов

**Lina1209 Mirror Studio** · Android · Русский интерфейс · Companion PWA · MIT для оригинальных файлов проекта

[Репозиторий](https://github.com/Lina1209/Lina1209-DeepSeek-Harness) · [Сайт-PWA](https://lina1209.github.io/Lina1209-DeepSeek-Harness/) · [Android-сборки](https://github.com/Lina1209/Lina1209-DeepSeek-Harness/actions)

</div>

---

> **Текущий статус: Android preview.** Последняя ранее проверенная Base-сборка успешно собрана в GitHub Actions. Полноценный подписанный публичный APK будет опубликован после настройки собственного Lina1209 keystore и прохождения release-проверок.

## Что это за проект?

**Lina1209 DeepSeek Harness** — независимый Android-проект Lina1209 Mirror Studio на основе открытого DeepSeek Harness и community Android implementation.

Наша цель — превратить телефон в удобную точку входа в мир AI-разработки: исследовать идеи, работать с AI-инструментами и постепенно перейти к созданию собственных сайтов, приложений и игр.

Проект развивается поэтапно. Мы отдельно отмечаем то, что уже проверено, и то, что пока находится в планах.

## Companion website / PWA

В репозитории есть лёгкий адаптивный сайт-компаньон, который можно установить на телефон как PWA:

- работает как мобильная витрина проекта и навигация по возможностям;
- содержит информацию о текущей Android-сборке, дорожной карте и ссылках;
- поддерживает установку на главный экран и кеширование основных страниц;
- не является самим AI Harness и не запускает модель или backend.

После включения GitHub Pages сайт будет доступен по адресу:
[https://lina1209.github.io/Lina1209-DeepSeek-Harness/](https://lina1209.github.io/Lina1209-DeepSeek-Harness/)

Для публикации: **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**.

## Что уже есть в Android preview

- **Android Base APK** — сборка ARM64 с локальным runtime-комплектом.
- **Русский язык интерфейса** — начальная локализация; часть второстепенных и длинных текстов пока остаётся на английском.
- **Ограниченный Base-профиль разрешений** — удалены отдельные широкие разрешения и интеграции, не нужные базовому сценарию.
- **Автоматическая проверка сборки** — GitHub Actions выполняет проверки и собирает APK.
- **Брендинг Lina1209 Mirror Studio** — собственное имя, иконка и визуальное направление.

## Плагины и инструменты: направление развития

| Направление | Что планируется |
|---|---|
| 🧩 Плагины и инструменты | Подключаемые инструменты с понятными разрешениями |
| 💻 Код и проекты | Дерево файлов, редактор, поиск, история изменений |
| 🌐 Сайты и приложения | Создание веб-приложений и PWA по описанию идеи |
| 🎮 Игры | Стартовые проекты и прототипы небольших 2D/browser-игр |
| 🧠 AI Work / агенты | Разбиение задач на этапы, контроль прогресса и подтверждение действий |
| 🔧 Запуск и тесты | Изолированная среда, логи, проверки и диагностика |
| 🐙 GitHub | Репозитории, ветки, коммиты, Pull Requests и CI |
| 📚 Файлы и исследования | Импорт материалов, анализ документации и экспорт результатов |
| 🎙️ Голос | Дополнительный голосовой ввод и озвучивание |

**Важно:** это дорожная карта, а не перечень функций, уже доступных в текущем APK.

## Модели и провайдеры

В дорожной карте предусмотрена архитектура для нескольких AI-провайдеров:

- DeepSeek
- Anthropic Claude
- xAI Grok
- Google Gemini
- OpenAI

Каждый провайдер будет отмечаться как доступный только после реализации и проверки адаптера. Подписка на чат-сервис не означает, что API входит в неё бесплатно: API может требовать отдельного ключа и оплаты.

**Никогда не публикуйте API-ключи** в Issues, Pull Requests, скриншотах, исходном коде или APK.

## Скачать Android preview

Ранее проверенная сборка:
- [GitHub Actions run #47794754879](https://github.com/Lina1209/Lina1209-DeepSeek-Harness/actions/runs/47794754879)
- Artifact: `dsh-harness-android-base-debug`
- Внутри ZIP: `app-debug.apk`

Это debug/preview артефакт, а не подписанный стабильный выпуск. Не удаляйте старую установку до проверки новой подписи и сохранения данных.

## Подписанный публичный релиз

Подготовлен workflow для выпуска `v0.4.7`: он собирает APK с Lina1209 keystore, проверяет SHA-256 сертификата, runtime bundle и юридические материалы, затем публикует GitHub Release с APK и контрольной суммой.

Для включения подписи владельцу репозитория нужно настроить Actions secrets и variable по инструкции: [Настройка подписи](docs/SIGNING_SETUP.md).

Проверочный список: [Stable release checklist](docs/RELEASE_CHECKLIST.md).

## Дизайн и постер

<img src="./assets/poster-preview.svg" alt="Lina1209 DeepSeek Harness Android preview poster" width="420"/>

## Лицензия

Оригинальные файлы, созданные для Lina1209 Mirror Studio в этом репозитории, распространяются по лицензии [MIT](LICENSE).

MIT не заменяет лицензии upstream-проектов, зависимостей, runtime-компонентов и сторонних материалов. Их условия и уведомления сохраняются отдельно: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Принципы проекта

- Никаких встроенных общих API-ключей.
- Никакого скрытого доступа к устройству или другим приложениям.
- Изолированное выполнение создаваемого кода.
- Подтверждение перед удалением, публикацией, развёртыванием и другими важными действиями.
- Сохранение лицензий и уведомлений сторонних компонентов.
- Чёткое разделение готовых функций и планов.

## Полезные ссылки

- [Официальный DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)
- [Community Android implementation](https://github.com/dphmoblie/deepseek-harness-android)
- [AI Work product specification](docs/AI_WORK_PRODUCT_SPEC.md)
- [Android build plan](docs/ANDROID_BUILD_PLAN.md)
- [Signing setup](docs/SIGNING_SETUP.md)
- [Release checklist](docs/RELEASE_CHECKLIST.md)
- [Repository topics](TAGS.md)
- [GitHub Actions](https://github.com/Lina1209/Lina1209-DeepSeek-Harness/actions)

---

<div align="center">

**Lina1209 Mirror Studio**

*Создавай. Исследуй. Воплощай идеи.*

</div>
