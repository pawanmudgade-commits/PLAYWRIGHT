const {test, expect}=require ('@playwright/test')

test('positive Test',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username=page.locator("#username");
    const password=page.locator("#password");
    const signin=page.locator("#signInBtn");
    //const errormsg=page.locator("//div[contains(@style,'block')]");
    const cardtitle=page.locator("//h4[@class='card-title']//a");
//.card-body a
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signin.click();
    //await cardtitle.first().waitFor();
    await expect(cardtitle.first()).toBeVisible();
    const title=await cardtitle.allTextContents();
    console.log(title);
    console.log(await page.title());
    await expect(page).toHaveTitle('ProtoCommerce');
})