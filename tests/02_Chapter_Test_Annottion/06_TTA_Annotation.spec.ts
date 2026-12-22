import {test,expect} from '@playwright/test';
// Normal test that we use 90 %  of the time
test("verify", async ({page}) =>{});

test.skip("checkout with paypal", async({page}) =>{
    // never execute skip the test
});

test.only("execute only test case", async({page})=>{
    // use only we need to execute only this test remove .only when debug comleted
});

test.fail("cart total is wrong", async({page})=>{
    //Delebratly failed the test case so it will showing the error // actully it's return the real result
});

test.fixme('Upload 2 gb file', async({page})=>{
  // it will skiped and it will flag as "need to fix."
});

test('full regression report',async({page})=>{
    test.slow();
    console.log(test.info().timeout);
});

test('mobile layout',async({page,browserName})=>{
test.fixme(browserName == 'webkit', 'safari render manu is wrong')
page.goto("https://sdet.live")
});

