const fs = require('fs');
const path = require('path');

async function save(page, name) {
  const repoRoot = path.join(__dirname, '..');
  const dir = path.join(repoRoot, 'screenshots');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `${name}_${timestamp}.png`;
  const filepath = path.join(dir, filename);
  await page.screenshot({ path: filepath, fullPage: true });
  return filepath;
}

module.exports = { save };
