import{Page} from "@playwright/test";


export class LoginPage {

    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }


     private enteremail=()=>this.page.locator("//input[@data-qa='login-email']");
     private password=()=>this.page.locator("//input[@data-qa='login-password']");
     private loginCTA=()=>this.page.locator("//button[@data-qa='login-button']");


    async navigate() {
        await this.page.goto("/login");
    }

    async enterusername(email: string) {
        await this.enteremail().fill(email);
    }

    async enterpassword(password: string) {
        await this.password().fill(password);
    }

    async clickloginbutton() {
        await this.loginCTA().click();
    }
}
