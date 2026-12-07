#!/usr/bin/env node
/**
 * Apply the deliberately restricted Base Android manifest profile.
 * This is a build-time transformation only; it does not change the upstream source.
 * The Full profile is built from the untouched manifest.
 */
import fs from "node:fs";

const manifestPath = process.argv[2] ?? "android/app/src/main/AndroidManifest.xml";
let xml = fs.readFileSync(manifestPath, "utf8");
const original = xml;

function removeSelfClosing(tag, attr, value) {
  const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`\\s*<${tag}\\b(?=[^>]*\\b${attr}="${escaped}")[^>]*/>\\s*`, "g");
  const before = xml;
  xml = xml.replace(re, "\n");
  if (before === xml) throw new Error(`Expected ${tag} ${attr}="${value}" was not found`);
}
function removeBlock(tag, attr, value) {
  const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`\\s*<${tag}\\b(?=[^>]*\\b${attr}="${escaped}")[^>]*>[\\s\\S]*?<\\/${tag}>\\s*`, "g");
  const before = xml;
  xml = xml.replace(re, "\n");
  if (before === xml) throw new Error(`Expected ${tag} ${attr}="${value}" block was not found`);
}

for (const permission of [
  "android.permission.QUERY_ALL_PACKAGES",
  "com.android.permission.GET_INSTALLED_APPS",
  "moe.shizuku.manager.permission.API_V23",
  "android.permission.MANAGE_EXTERNAL_STORAGE",
  "android.permission.SYSTEM_ALERT_WINDOW",
  "android.permission.REQUEST_INSTALL_PACKAGES",
  "android.permission.RECEIVE_BOOT_COMPLETED",
  "android.permission.READ_MEDIA_IMAGES",
  "android.permission.READ_MEDIA_VIDEO",
  "android.permission.READ_EXTERNAL_STORAGE"
]) removeSelfClosing("uses-permission", "android:name", permission);

removeSelfClosing("provider", "android:name", "rikka.shizuku.ShizukuProvider");
removeBlock("service", "android:name", ".shizuku.DeviceShellUserService");
removeBlock("service", "android:name", ".OverlayBallService");
removeBlock("service", "android:name", ".virtualscreen.VirtualScreenService");
removeBlock("service", "android:name", ".accessibility.DeepSeekAccessibilityService");
removeBlock("receiver", "android:name", ".BootRecoveryReceiver");
removeSelfClosing("activity", "android:name", ".virtualscreen.VirtualScreenActivity");

// Remove only Shizuku discovery entries. Browser VIEW queries remain for normal link handling.
removeSelfClosing("package", "android:name", "moe.shizuku.privileged.api");
removeSelfClosing("provider", "android:authorities", "moe.shizuku.privileged.api.shizuku");

const required = [
  'android:name="android.permission.INTERNET"',
  'android:name="android.permission.ACCESS_NETWORK_STATE"',
  'android:name="android.permission.WAKE_LOCK"',
  "HarnessKeepAliveService",
  "HarnessActivity",
  "MainActivity"
];
for (const marker of required) {
  if (!xml.includes(marker)) throw new Error(`Base profile accidentally removed required core entry: ${marker}`);
}
const forbidden = [
  "android.permission.QUERY_ALL_PACKAGES",
  "com.android.permission.GET_INSTALLED_APPS",
  "moe.shizuku.manager.permission.API_V23",
  "android.permission.MANAGE_EXTERNAL_STORAGE",
  "android.permission.SYSTEM_ALERT_WINDOW",
  "android.permission.REQUEST_INSTALL_PACKAGES",
  "android.permission.RECEIVE_BOOT_COMPLETED",
  "android.permission.READ_MEDIA_IMAGES",
  "android.permission.READ_MEDIA_VIDEO",
  "android.permission.READ_EXTERNAL_STORAGE",
  "rikka.shizuku.ShizukuProvider",
  ".shizuku.DeviceShellUserService",
  ".OverlayBallService",
  ".virtualscreen.VirtualScreenService",
  ".accessibility.DeepSeekAccessibilityService",
  ".BootRecoveryReceiver",
  ".virtualscreen.VirtualScreenActivity"
];
const activeXml = xml.replace(/<!--[\\s\\S]*?-->/g, "");
for (const marker of forbidden) {
  if (activeXml.includes(marker)) throw new Error(`Base profile still contains restricted entry: ${marker}`);
}
if (xml === original) throw new Error("Base profile made no changes");
fs.writeFileSync(manifestPath, xml);
console.log("Base profile applied: removed app enumeration, Shizuku, accessibility automation, overlay, virtual display, all-files access, package-install request and boot recovery.");
console.log("Core chat/runtime permissions and the local Harness keep-alive service remain.");
