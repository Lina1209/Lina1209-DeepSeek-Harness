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
  await writeFile(path, item.content + '\\n', 'utf8')
  process.stdout.write(`Created Lina1209 launcher resource: ${item.path}\\n`)
}

process.stdout.write('Lina1209 adaptive launcher icon resources generated.\\n')
