const {test, expect}=require ('@playwright/test')

test('Demo test page',async({page})=>{
    await page.goto("https://practicetestautomation.com/practice.test.login/");

    const username=page.locator("//input[@name='username']")
    const password=page.locator("//input[@name='password']")
    const submit=page.locator("//button[@id='submit']")
    
    
    await username.fill("student");
    await password.fill("Password123");
    await submit.click();

    console.log(await page.title());
    await expect(page).toHaveTitle('Practice Test Automation | Learn Selenium WebDriver');
})