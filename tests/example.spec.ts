import {expect, test} from '@playwright/test'
test.skip("Hello",async({page,context})=>{
    await page.goto("https://automationteststore.com/index.php?rt=account/login")
    // await page.locator("a[class='w5hRs']").last().click()
    // await page.locator("a[class='w5hRs']").nth(1).click()
    // await page.locator("a").nth(2).click()
    // await page.getByPlaceholder("you@clinic.com").first().fill("trainer@way2automation.com")
    // await page.getByTestId("password_id").fill("way2automation")
    // await page.getByText("Sign in").last().click()
    // await expect(page.getByTestId("home_greeting")).toBeVisible()
    
    await page.locator("input#loginFrm_loginname").fill("admin1")
    await page.locator("input#loginFrm_password").fill("admin")
    await page.locator("button[class='btn btn-orange pull-right']").last().click()
    await page.waitForLoadState()
    await context.storageState({path:"anisha.json"})

    
    await page.pause()
})

test("okay",async({page})=>{
    await page.goto("https://automationteststore.com/index.php?rt=account/login")
    await page.pause()
})