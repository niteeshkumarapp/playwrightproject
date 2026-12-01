
import { test, expect } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { HomePage } from "../Pages/HomePage";

const EMAIL= process.env.EMAIL!;
const PASSWORD= process.env.PASSWORD!;

test.describe("Logged in to go -> Dashboard", () => {

    test.beforeEach(async ({ page }) => {

        const loginpage = new LoginPage(page);

        await loginpage.navigate();
        await loginpage.enterusername(EMAIL);
        await loginpage.enterpassword(PASSWORD);
        await loginpage.clickloginbutton();

    });

   test("Verify login functionality", async ({ page }) => {

    const homepage = new HomePage(page);

    const logoutText = await homepage.getLogoutText();

    expect(logoutText?.trim()).toBe("Logout");

});

});
