import { chromium } from 'playwright';
import * as path from 'path';
import * as fs from 'fs';

async function captureScreenshots() {
  const browser = await chromium.launch({ headless: true });
  const outputDir = path.join(__dirname, '..', 'docs', 'design-references');
  fs.mkdirSync(outputDir, { recursive: true });

  // Desktop viewport
  const desktopViewport = { width: 1920, height: 1080 };
  
  // Capture source
  console.log('Capturing source (desktop)...');
  const sourceContext = await browser.newContext({ viewport: desktopViewport, deviceScaleFactor: 1 });
  const sourcePage = await sourceContext.newPage();
  await sourcePage.goto('https://vtj.pro/village/dist/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await sourcePage.waitForTimeout(5000);
  await sourcePage.screenshot({ path: path.join(outputDir, 'source-desktop.png'), fullPage: false });
  await sourceContext.close();

  // Capture clone
  console.log('Capturing clone (desktop)...');
  const cloneContext = await browser.newContext({ viewport: desktopViewport, deviceScaleFactor: 1 });
  const clonePage = await cloneContext.newPage();
  await clonePage.goto('http://localhost:3000/village/dist/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await clonePage.waitForTimeout(5000);
  await clonePage.screenshot({ path: path.join(outputDir, 'clone-desktop.png'), fullPage: false });
  await cloneContext.close();

  // Mobile viewport
  const mobileViewport = { width: 390, height: 844 };
  
  // Capture source mobile
  console.log('Capturing source (mobile)...');
  const sourceMobileContext = await browser.newContext({ viewport: mobileViewport, deviceScaleFactor: 2 });
  const sourceMobilePage = await sourceMobileContext.newPage();
  await sourceMobilePage.goto('https://vtj.pro/village/dist/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await sourceMobilePage.waitForTimeout(5000);
  await sourceMobilePage.screenshot({ path: path.join(outputDir, 'source-mobile.png'), fullPage: false });
  await sourceMobileContext.close();

  // Capture clone mobile
  console.log('Capturing clone (mobile)...');
  const cloneMobileContext = await browser.newContext({ viewport: mobileViewport, deviceScaleFactor: 2 });
  const cloneMobilePage = await cloneMobileContext.newPage();
  await cloneMobilePage.goto('http://localhost:3000/village/dist/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await cloneMobilePage.waitForTimeout(5000);
  await cloneMobilePage.screenshot({ path: path.join(outputDir, 'clone-mobile.png'), fullPage: false });
  await cloneMobileContext.close();

  await browser.close();
  console.log('Screenshots saved to', outputDir);
}

captureScreenshots().catch(console.error);
