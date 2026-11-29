import { test,expect } from "@playwright/test";
import { Page } from "@playwright/test";
import { text } from "node:stream/iter";
import process from "process";


  const EMAIL=process.env.EMAIL!;
  const PASSWORD=process.env.PASSWORD!;

/* async function login(page:Page,Email: string, Password: string) 
{
  await page.goto(`/login`);
  await page.locator("//input[@data-qa='login-email']").fill(Email);
  await page.locator("//input[@data-qa='login-password']").fill(Password);
  await page.locator("//button[@data-qa='login-button']").click();
} */


test.describe("Logged in to go -> Dashboard", () => {

  test.beforeEach(async ({ page }) => {
    await page.goto("/login");

    await page.locator("//input[@data-qa='login-email']").fill(EMAIL);
    await page.locator("//input[@data-qa='login-password']").fill(PASSWORD);

    await page.locator("//button[@data-qa='login-button']").click();
  });

  test("Verify login functionality", async ({ page }) => {

      const logout = page.locator("//a[@href='/logout']");
      await expect(logout).toBeVisible();

  });

});
