import { Page, Locator, expect } from "@playwright/test";

export default class CheckoutPage {

    streetInput: Locator;
    cityInput: Locator;
    stateInput: Locator;
    countryInput: Locator;
    postalCodeInput: Locator;

    constructor(public page: Page){
        this.page = page;
        this.streetInput = page.getByTestId("street");
        this.cityInput = page.getByTestId("city");
        this.countryInput = page.getByTestId("country");
        this.stateInput = page.getByTestId("state");
        this.postalCodeInput = page.getByTestId("postal_code");
    }
    async addProductToCart(){
        await this.page.getByText("Claw Hammer with Shock Reduction Grip").click();
        await this.page.getByTestId("add-to-cart").click();
        await expect(this.page.getByTestId("cart-quantity")).toHaveText("1");
    }
    async proceedToCheckout(){
        await this.page.getByTestId("nav-cart").click();
        await this.page.getByTestId("proceed-1").click();
        await this.page.getByTestId("proceed-2").click();
        await expect(
          this.page.locator(".step-indicator").filter({ hasText: "2" })
        ).toHaveCSS("background-color", "rgb(51, 153, 51)");
    }
    async fillShippingDetails(){
        await this.streetInput.fill("Centralvägen 21");
        await this.cityInput.fill("Solna");
        await this.stateInput.fill("Stockholm");
        await this.countryInput.fill("Sweden");
        await this.postalCodeInput.fill("17168");
        await this.page.getByTestId("proceed-3").click();
    }
    async selectPaymentMethod(){  
        await expect(this.page.getByTestId("finish")).toBeDisabled();
        await this.page.getByTestId("payment-method").selectOption("Buy Now Pay Later");
        await this.page
          .getByTestId("monthly_installments")
          .selectOption("6 Monthly Installments");
        await this.page.getByTestId("finish").click();
        await expect(this.page.locator(".help-block")).toHaveText(
          "Payment was successful" );
    }
}
