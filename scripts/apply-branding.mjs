#!/usr/bin/env node
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const root = resolve(process.argv[2] ?? 'upstream')
const replacements = [
  {
    path: 'capacitor.config.ts',
    before: "appName: 'DeepSeek Harness'",
    after: "appName: 'Lina1209 Mirror Studio'",
  },
  {
    path: 'capacitor.config.ts',
    before: "appId: 'io.deepseekharness.mobile'",
    after: "appId: 'com.lina1209.mirrorstudio'",
  },
  {
    path: 'android/app/build.gradle',
    before: "applicationId 'io.deepseekharness.mobile'",
    after: "applicationId 'com.lina1209.mirrorstudio'",
  },
  {
    path: 'android/app/src/main/res/values/strings.xml',
    before: '<string name="app_name">DeepSeek Harness</string>',
    after: '<string name="app_name">Lina1209 Mirror Studio</string>',
  },
  {
    path: 'index.html',
    before: '<title>DeepSeek Harness</title>',
    after: '<title>Lina1209 Mirror Studio · DeepSeek Harness</title>',
  },
]

for (const item of replacements) {
  const path = resolve(root, item.path)
  const source = await readFile(path, 'utf8')
  const count = source.split(item.before).length - 1
  if (count !== 1) {
    throw new Error(`Expected exactly one branding anchor in ${item.path}; found ${count}`)
  }
  await writeFile(path, source.replace(item.before, item.after), 'utf8')
  process.stdout.write(`Branded: ${item.path}\n`)
}

process.stdout.write('Branding labels applied. Package ID remains upstream for this initial validation build.\n')


const launcherFiles = [
  {
    path: 'android/app/src/main/res/drawable/ic_launcher_foreground.xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path android:fillColor="#061A26" android:pathData="M0,0h108v108h-108z" />
    <path android:fillColor="#00D9E8" android:pathData="M12,30 L20,18 L28,30 L36,18 L44,30 L52,18 L60,30 L60,38 L12,38z" />
    <path android:fillColor="#F6C85F" android:pathData="M18,26 L23,12 L31,23 L38,9 L45,23 L53,12 L58,26 L58,32 L18,32z" />
    <path android:fillColor="#D84A22" android:pathData="M15,53 C16,37 31,30 44,35 C57,39 62,53 57,67 C54,78 45,84 34,82 C20,80 12,68 15,53z" />
    <path android:fillColor="#FF7A36" android:pathData="M13,49 C10,34 25,25 38,28 C48,29 55,35 58,43 C48,38 43,40 37,44 C29,49 22,48 13,49z" />
    <path android:fillColor="#FCE6D4" android:pathData="M24,53 C24,49 28,46 32,47 C36,48 37,53 34,56 C31,59 25,58 24,53z M41,53 C41,49 45,46 49,47 C53,48 54,53 51,56 C48,59 42,58 41,53z" />
    <path android:fillColor="#17212B" android:pathData="M28,51 C28,49 30,48 32,49 C34,51 33,54 31,54 C29,54 28,53 28,51z M45,51 C45,49 47,48 49,49 C51,51 50,54 48,54 C46,54 45,53 45,51z" />
    <path android:fillColor="#FCE6D4" android:pathData="M33,66 C38,70 44,70 48,65 C46,73 37,75 33,66z" />
    <path android:fillColor="#168BFF" android:pathData="M57,73 C59,62 70,57 81,61 C89,64 93,72 91,80 C89,88 80,92 70,89 C62,87 56,81 57,73z" />
    <path android:fillColor="#EAFBFF" android:pathData="M59,76 C67,82 81,83 90,75 C88,86 78,91 69,87 C63,85 60,81 59,76z" />
    <path android:fillColor="#00D9E8" android:pathData="M72,60 C69,55 70,51 74,48 C74,54 78,56 80,60z M80,60 C81,54 86,51 90,53 C86,56 86,59 86,63z" />
    <path android:fillColor="#061A26" android:pathData="M79,70a2,2 0,1 0,0.1 0z" />
    <path android:fillColor="#00D9E8" android:pathData="M8,96 C28,89 49,91 68,96 C81,99 94,98 101,94 L101,100 C81,106 60,101 43,99 C27,97 17,98 8,102z" />
</vector>`
  },
  {
    path: 'android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>`
  },
  {
    path: 'android/app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>`
  },
  {
    path: 'android/app/src/main/res/values/ic_launcher_background.xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#061A26</color>
</resources>`
  }
]

for (const item of launcherFiles) {
  const path = resolve(root, item.path)
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, item.content + '\n', 'utf8')
  process.stdout.write(`Created Lina1209 launcher resource: ${item.path}\n`)
}

process.stdout.write('Lina1209 adaptive launcher icon resources generated.\\n')


// Add Russian as a first-class UI language. Untranslated long-form copy safely falls
// back to the existing English dictionary until its Russian wording is reviewed.
const russianLocale = `import { english } from './en'

// Russian translations for navigation, settings and common actions.
// Remaining entries use the English fallback to avoid mixed Chinese/English UI.
export const russian: Readonly<Record<string, string>> = {
  ...english,
  "关于与条款": "О приложении и условиях",
  "免责条款": "Отказ от ответственности",
  "查看软件使用声明与风险告知": "Условия использования и предупреждения о рисках",
  "模型与密钥": "Модели и API-ключи",
  "账号登录、供应商与 API Key": "Вход в аккаунт, провайдеры и API-ключи",
  "外观与显示": "Внешний вид",
  "语言、主题配色、方向与对话页同步": "Язык, тема, ориентация и синхронизация чата",
  "运行与网络": "Работа и сеть",
  "后台保活、预启动、悬浮球与网络 · 未开启": "Фоновая работа, предзапуск, плавающая кнопка и сеть · выключено",
  "Ubuntu 运行时": "Среда Ubuntu",
  "安装、更新、修复与重置运行环境": "Установка, обновление, восстановление и сброс среды",
  "版本管理": "Управление версиями",
  "运行时版本、Harness 版本、快照与应用更新": "Версии среды и Harness, снимки и обновления приложения",
  "文件管理": "Управление файлами",
  "工作区、投递区与共享目录": "Рабочая область, входящие файлы и общие папки",
  "设备与安全": "Устройство и безопасность",
  "设备控制": "Управление устройством",
  "Shizuku、设备 Shell 与 Root 通道 · 未安装": "Shizuku, оболочка устройства и Root-доступ · не установлено",
  "安全与权限": "Безопасность и разрешения",
  "系统权限引导与 AI 高危操作控制": "Настройка системных разрешений и контроль опасных действий ИИ",
  "自动化": "Автоматизация",
  "无障碍服务、副屏与自动化规则": "Специальные возможности, виртуальный экран и правила автоматизации",
  "诊断与关于": "Диагностика и сведения",
  "诊断与自检": "Диагностика и проверка",
  "日志记录、环境自检与设备能力 · 记录中": "Журналы, проверка среды и возможностей устройства · запись",
  "关于与反馈": "О приложении и обратная связь",
  "问题反馈、交流群与免责说明": "Сообщить о проблеме, сообщество и отказ от ответственности",
  "首页": "Главная",
  "插件": "Плагины",
  "设置": "Настройки",
  "界面语言": "Язык интерфейса",
  "立即生效并保存": "Изменения применяются сразу и сохраняются",
  "语言": "Язык",
  "正在加载语言包…": "Загрузка языкового пакета…",
  "重新加载语言包": "Загрузить языковой пакет повторно",
  "语言已切换，但本机存储不可用，下次启动可能再次询问。": "Язык изменён, но локальное сохранение недоступно. При следующем запуске выбор может потребоваться снова.",
  "选择语言 / Choose your language": "Выберите язык",
  "请选择应用语言，之后可在设置中更改。": "Выберите язык приложения. Позже его можно изменить в настройках.",
  "跳过，使用简体中文": "Пропустить и использовать китайский",
  "同意并继续": "Согласиться и продолжить",
  "不同意并退出": "Не согласен — выйти",
  "我已完整阅读、充分理解并同意以上免责条款": "Я прочитал(а), понял(а) и принимаю условия выше",
  "保存": "Сохранить",
  "取消": "Отмена",
  "返回": "Назад",
  "确定": "Подтвердить",
  "关闭": "Закрыть",
  "重试": "Повторить",
  "搜索设置项或功能": "Поиск настроек и функций",
}
`

const localePath = resolve(root, 'src/locales/ru.ts')
await mkdir(dirname(localePath), { recursive: true })
await writeFile(localePath, russianLocale + '\n', 'utf8')

async function replaceExactly(path, before, after) {
  const target = resolve(root, path)
  const source = await readFile(target, 'utf8')
  const count = source.split(before).length - 1
  if (count !== 1) throw new Error(`Expected one Russian localization anchor in ${path}; found ${count}`)
  await writeFile(target, source.replace(before, after), 'utf8')
  process.stdout.write(`Russian localization patched: ${path}\n`)
}

await replaceExactly(
  'src/i18n.ts',
  "export const LANGUAGES = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko'] as const",
  "export const LANGUAGES = ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'ru'] as const"
)
await replaceExactly(
  'src/i18n.ts',
  "  ko: () => import('./locales/ko').then(module => module.korean),",
  "  ko: () => import('./locales/ko').then(module => module.korean),\n  ru: () => import('./locales/ru').then(module => module.russian),"
)
await replaceExactly(
  'src/i18n.ts',
  "const exportName = { 'zh-TW': 'traditionalChinese', en: 'english', ja: 'japanese', ko: 'korean' }[language]",
  "const exportName = { 'zh-TW': 'traditionalChinese', en: 'english', ja: 'japanese', ko: 'korean', ru: 'russian' }[language]"
)
await replaceExactly(
  'src/downloadTelemetry.ts',
  "  ko: { second: '초', minute: '분', minuteShort: '분', hour: '시간', space: '' },\n}",
  "  ko: { second: '초', minute: '분', minuteShort: '분', hour: '시간', space: '' },\n  ru: { second: 'сек', minute: 'мин', minuteShort: 'мин', hour: 'ч', space: ' ' },\n}"
)
await replaceExactly(
  'android/app/src/main/java/io/deepseekharness/mobile/AppLanguage.kt',
  'val SUPPORTED = listOf("zh-CN", "zh-TW", "en", "ja", "ko")',
  'val SUPPORTED = listOf("zh-CN", "zh-TW", "en", "ja", "ko", "ru")'
)
await replaceExactly(
  'src/components/LanguageSettings.tsx',
  "  ko: '한국어',",
  "  ko: '한국어',\n  ru: 'Русский',"
)

// Android system strings inherit the English resource set until reviewed Russian
// translations are supplied, preventing fallback to Chinese system notifications.
const enStrings = await readFile(resolve(root, 'android/app/src/main/res/values-en/strings.xml'), 'utf8')
const ruStrings = enStrings
  .replace('<resources>', '<resources>\n    <!-- Russian locale; untranslated system copy intentionally falls back to readable English. -->')
  .replace('<string name="app_name">DeepSeek Harness</string>', '<string name="app_name">Lina1209 Mirror Studio</string>')
  .replace('Could not save floating ball settings. Please retry.', 'Не удалось сохранить настройки плавающей кнопки. Повторите попытку.')
  .replace('Harness chat', 'Чат Harness')
  .replace('Back to app', 'Вернуться в приложение')
  .replace('Open app settings', 'Открыть настройки приложения')
const ruStringsDir = resolve(root, 'android/app/src/main/res/values-ru')
await mkdir(ruStringsDir, { recursive: true })
await writeFile(resolve(ruStringsDir, 'strings.xml'), ruStrings, 'utf8')
process.stdout.write('Russian language resources generated.\n')
