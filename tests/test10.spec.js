//handle child and parent windows

const {test,expect}= require('@playwright/test');
const { exitCode } = require('node:process');

test('Handling child windows',async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    //await page.pause();

    const linkclk=page.locator("//a[contains(text(),'Free Access to InterviewQues')]");
    await expect(linkclk).toHaveAttribute('class','blinkingText');

    const [newPage]=await Promise.all([context.waitForEvent('page'),linkclk.click()]);
    const message=await newPage.locator('.im-para.red');
    await expect(message).toBeVisible();

    const text=await message.textContent();
    console.log(text);

    const domain=await text.split('@')[0].split(" ")[4];
    console.log("the domain vaule is: " +domain);

    const username=page.locator("#username");
    await username.fill(domain);

    const value=await username.inputValue();
    console.log("this is the only value: " +value);

    await expect(domain).toBe(value);


    // const password=page.locator("#password");
    // const signin=page.locator("#signInBtn");
    // const radiobtns=page.locator("//span[@class='radiotextsty']").last();
    // const dropdown=page.locator("//select[@class='form-control']");
    // const okbtn=page.locator("//button[@id='okayBtn']");
    // const checkbox=page.locator("//input[@id='terms']");
    // const linkclk=page.locator("//a[contains(text(),'Free Access to InterviewQues')]");

    // await username.fill("rahulshettyacademy");
    // await password.fill("Learning@830$3mK2");
    // await dropdown.selectOption('Teacher');
    // await radiobtns.click();
    // await okbtn.click();
    // await checkbox.click();
    // await expect(linkclk).toHaveAttribute('class','blinkingText');
    // await linkclk.click();

//context.waitForEvent('page');
    // 
    
})