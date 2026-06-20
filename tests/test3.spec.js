const {test, expect}=require ('@playwright/test')

test.only('My third test',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    await page.locator("//input[@name='username']").fill('Shivani');
    await page.locator("//input[@id='password']").fill('Shivani@123');
    await page.locator("//input[@value='Sign In']").click();
    const errormsg=page.locator("//div[contains(@style,'block')]");
    console.log(await errormsg.textContent());
    await expect(errormsg).toContainText("Incorrect");
    await page.locator("//input[@name='terms']").click();
})

test('positive Test',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username=page.locator("#username");
    const password=page.locator("#password");
    const signin=page.locator("#signInBtn");
    const errormsg=page.locator("//div[contains(@style,'block')]");
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signin.click();
    console.log(await page.title());
   await expect(errormsg).toContainText(Incorrect);
})
