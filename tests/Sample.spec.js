const {test, expect} = require('@playwright/test');

// test.only('My first Sample browser',async({browser})=>{
//     const context=await browser.newContext();
//     const page=await context.newPage();
//     await page.goto("https://www.google.com/");
// })

// test('My first sample page',async({page})=>{
//     await page.goto("https://www.google.com/");
//     console.log(await page.title());
//     await expect(page).toHaveTitle("Google");
// });


test('LoginPageTest',async({page})=>{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator("//input[@name='username']").fill('Shivani');
await page.locator("//input[@id='password']").fill('Shivani@123');
await page.locator("//input[@value='Sign In']").click();
})