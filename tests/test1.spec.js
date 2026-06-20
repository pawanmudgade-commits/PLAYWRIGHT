const {test, expect}=require('@playwright/test');

test('My first test', async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://www.google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
    // await page.locator("//textarea[@class='gLFyf']").fill("rahualshettyacademy");
    // await page.locator("//div[@aria-label='rahul shetty academy']").click();
    // console.log(await page.title());
    // await expect(page).toHaveTitle("rahul shetty academy - Google Search");
})