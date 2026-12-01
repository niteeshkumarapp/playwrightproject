
import { Page } from "@playwright/test";

export class HomePage {

   private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    private logoutcta = () => this.page.locator("a[href='/logout']");

    async getLogoutText() {
        return await this.logoutcta().textContent();
    }
}


