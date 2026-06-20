const {test,expect}= require('@playwright/test')

test('Different actions and blink link click',async({page})=>{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username=page.locator("#username");
    const password=page.locator("#password");
    const signin=page.locator("#signInBtn");
    const radiobtns=page.locator("//span[@class='radiotextsty']").last();
    const dropdown=page.locator("//select[@class='form-control']");
    const okbtn=page.locator("//button[@id='okayBtn']");
    const checkbox=page.locator("//input[@id='terms']");
    const linkclk=page.locator("//a[contains(text(),'Free Access to InterviewQues')]");

    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await dropdown.selectOption('Teacher');
    await radiobtns.click();
    await okbtn.click();
    await checkbox.click();
    await expect(linkclk).toHaveAttribute('class','blinkingText');
    await linkclk.click();
})