#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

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
