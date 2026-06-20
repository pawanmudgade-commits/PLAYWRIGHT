const {test,expect}= require('@playwright/test')

test('My radio button different operations',async({page})=>{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username=page.locator("#username");
    const password=page.locator("#password");
    const signin=page.locator("#signInBtn");
    const radiobtns=page.locator("//span[@class='radiotextsty']").last();
    const dropdown=page.locator("//select[@class='form-control']");
    const okbtn=page.locator("//button[@id='okayBtn']");
    const checkbox=page.locator("//input[@id='terms']");

    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");

    await dropdown.selectOption('Teacher');
    
    await radiobtns.click();

    await okbtn.click();
//radio btn toBeChecked and isChecked() function
    await expect(radiobtns).toBeChecked();

    const status=await radiobtns.isChecked();
    console.log(status);

//checkbox checked and uncheck function
    await page.pause();
    await checkbox.click();
    await expect(checkbox).toBeChecked();

    await checkbox.uncheck();
//or
    //await expect(await checkbox.isChecked()).toBeFalsy();
    await expect(await checkbox.isChecked()).toBe(false);
})