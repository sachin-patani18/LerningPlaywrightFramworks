import { chromium } from "@playwright/test";

async function MultiUsertest(){
let browser = await chromium.launch({headless : false});

// create the admin context
let AdminContext = await browser.newContext();
let AdminPage = await AdminContext.newPage();
await AdminPage.goto("https://app.vwo.com/login");
console.log("Admin : On login page");

// Create the viewer context
let ViewerContext = await browser.newContext();
let Viewerpage = await ViewerContext.newPage();
await Viewerpage.goto("https://app.vwo.com/login");
console.log("Viewer : On login page");

await AdminContext.close();
await ViewerContext.close()
await browser.close();
}
MultiUsertest();