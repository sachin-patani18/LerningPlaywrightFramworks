import { chromium, Browser,BrowserContext,Page } from "@playwright/test";

async function run(){
// Setup
let browser : Browser = await chromium.launch({headless : false});
let context : BrowserContext = await browser.newContext();
let page = await context.newPage();

await page.goto("https://google.com");
console.log("Title : ", await page.title());

// Teardown
await page.close();
await context.close();
await browser.close();

}
run();