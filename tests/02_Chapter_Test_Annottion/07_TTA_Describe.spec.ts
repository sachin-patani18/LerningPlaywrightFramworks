import{test,expect} from '@playwright/test'

test.describe('login related test case', ()=>{

test('valid cradential', async({page})=>{
await page.goto("https://app.thetestingacademy.com/playwright/");
});

test('invalid cradential', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/");
});

test.fixme('1checkout with paypal',async({page})=>{
    // it will nevee execute it's only flag the error that you can fix it latter
await page.goto("https://app.thetestingacademy.com/playwright/");
});

test.skip('checkout with paypal', async({page})=>{
// Never execute the test it will skip the test 
await page.goto("https://app.thetestingacademy.com/playwright/");
});

// test.only('login success',async({page})=>{
//     // it will be execute only this test and remain skip or not execute between the test
// await page.goto("https://app.thetestingacademy.com/playwright/");
// });

});