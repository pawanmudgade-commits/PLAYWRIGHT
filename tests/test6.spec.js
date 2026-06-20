//static dropdown and radio button handle a popup by using pause 

const {test, expect}=require ('@playwright/test')

test('positive Test',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username=page.locator("#username");
    const password=page.locator("#password");
    const signin=page.locator("#signInBtn");
    const radiobtns=page.locator("//span[@class='radiotextsty']")
    const dropdown=page.locator("//select[@class='form-control']");
    const okbtn=page.locator("//button[@id='okayBtn']");

    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    // await signin.click();
    await page.pause();

    //select dd value
    await dropdown.selectOption('Teacher');

    //select radiobtn
    await radiobtns.last().click();

    //click on okey btn
    await okbtn.click();
})