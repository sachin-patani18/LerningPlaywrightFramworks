import{test, expect} from "@playwright/test"

test("verify website direction", async ({page}) =>{
await page.goto("https://sdet.live");
console.log("Sdet page open");
});