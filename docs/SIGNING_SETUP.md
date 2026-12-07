# Настройка подписи Android APK Lina1209

Подпись создаётся и хранится владельцем проекта. **Не отправляйте keystore, пароль или Base64-строку в чат, Issue, Pull Request или исходный код.**

## 1. Создать собственный keystore

На компьютере с JDK или в Termux с установленным OpenJDK выполните:

```bash
keytool -genkeypair -v \
  -keystore dsh-lina1209-release.jks \
  -alias dsh-mobile \
  -keyalg RSA -keysize 4096 \
  -validity 10000 -storetype JKS
```

Задайте надёжный пароль. Для текущей Gradle-конфигурации пароль keystore и ключа должны совпадать. Сохраните пароль отдельно от файла.

## 2. Получить SHA-256 fingerprint

```bash
keytool -list -v \
  -keystore dsh-lina1209-release.jks \
  -alias dsh-mobile
```

Скопируйте значение **SHA256** целиком, включая двоеточия. Это публичный отпечаток сертификата, не секрет.

## 3. Подготовить Base64 для GitHub Actions

В Linux/Termux:

```bash
base64 dsh-lina1209-release.jks | tr -d '\\n' > dsh-keystore-base64.txt
```

Не публикуйте полученный текстовый файл. После добавления секрета удалите его и сохраните исходный JKS в двух защищённых резервных местах.

## 4. Добавить GitHub Actions secrets и variable

Откройте репозиторий → **Settings → Secrets and variables → Actions**.

В разделе **Secrets** добавьте:

- `DSH_KEYSTORE_BASE64` — всё содержимое `dsh-keystore-base64.txt`.
- `DSH_KEYSTORE_PASSWORD` — пароль keystore.

В разделе **Variables** добавьте:

- `DSH_CERT_SHA256` — SHA-256 fingerprint из шага 2.

Пароль и Base64-строка должны оставаться секретами. Fingerprint является публичной частью сертификата и хранится как variable.

## 5. Запустить подписанную сборку

После слияния подготовительных изменений откройте **Actions → Android CI (build + verify) → Run workflow**:

- Branch: `main`
- Release type: `stable`
- WebView smoke: выключено
- APK profile: `base`

При успешном прохождении проверок workflow соберёт подписанный APK, сверит подпись с вашим fingerprint и создаст GitHub Release `v0.4.7` с приложенным APK.

## Важно о старой preview-установке

Ранее собранный debug APK был подписан временным CI debug-сертификатом. Подписанный выпуск будет использовать новый Lina1209-сертификат и уникальный package ID `com.lina1209.mirrorstudio`. Поэтому он установится как отдельное приложение рядом со старым, а не обновит его поверх. Не удаляйте старую установку, пока не проверите новую и не перенесёте нужные данные.

Потеря keystore означает невозможность выпускать совместимые обновления для этого package ID. Не меняйте и не пересоздавайте его после первого публичного релиза.
