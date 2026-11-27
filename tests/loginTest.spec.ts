import { test,expect } from "@playwright/test";
import { Page } from "@playwright/test";


const Email = process.env.Email!;
const Password = process.env.Password!;

async function login(page:Page,Email: string, Password: string) 
{
  await page.goto(`/login`);
  await page.locator("//input[@data-qa='login-email']").fill(Email);
  await page.locator("//input[@data-qa='login-password']").fill(Password);
  await page.locator("//button[@data-qa='login-button']").click();
}
test('Verify login functionality', async ({ page }) => {
   
    await login(page,Email,Password);

});
