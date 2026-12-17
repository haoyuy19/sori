# Sori · 소리

A local Hangeul-first Korean learning PWA (Progressive Web App) with a **Seoul Café Cream** aesthetic connecting **Hangeul + Chinese Pinyin + English** for native Chinese speakers, runnable on Mac Chrome and installable to an iPhone Home Screen without an Apple Developer account.

## Quick Start · 快速启动

1. Start the local server on your Mac:
   ```bash
   ./start.sh
   # or: node server.js
   ```
2. **Mac Chrome**: Open `http://localhost:8765`
3. **iPhone Home Screen**:
   - Connect your iPhone to the same Wi-Fi network.
   - Open the LAN URL printed in Terminal (e.g. `http://192.168.x.x:8765`) in **Safari**.
   - Tap **Share (□↑)** → **Add to Home Screen (添加到主屏幕)**.

## 100% Offline Female Korean Audio · 离线女声发音

All 236 Korean clips (24 single-syllable Jamo + 24 words + 24 starter sentences + 24 daily/vlog sentences + 140 Syllable Lab blocks) can be pre-generated locally into `audio/` using Microsoft's female neural voice (`ko-KR-SunHiNeural`) so both Mac Chrome and iPhone Home Screen work **100% offline with zero internet**:

```bash
npm run generate-audio
```
