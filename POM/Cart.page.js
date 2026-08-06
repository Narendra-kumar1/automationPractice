import {expect} from "@playwright/test"


class Cart{
    constructor(page)
    {
        this.page=page;
        this.quantity=page.locator(".disabled");
        this.proceedCheckout=page.getByText("Proceed To Checkout");
        this.register_login=page.getByRole("link",{name:"Register / Login"});
        this.address=page.locator('li[class="address_city address_state_name address_postcode"]');
        this.comment=page.locator('textarea[name="message"]');
        this.placeOrder=page.getByRole("link",{name:"Place Order"});


        this.cardName=page.getByTestId("name-on-card");
        this.cardId=page.getByTestId("card-number");
        this.cvv=page.getByTestId('cvc');
        this.expMonth=page.getByTestId("expiry-month");
        this.expYear=page.getByTestId("expiry-year");
        this.confirmOrder=page.getByRole("button",{name:"Pay and Confirm Order"});

        this.removeItemIcon=page.locator(".cart_quantity_delete")

        this.productsList=page.locator("#cart_info_table tbody tr");

        this.invoice=page.getByRole("link",{name:"Download Invoice"});

    }

    async cardDetails(name,id,cvv,mm,year){
        await this.cardName.fill(name)
        await this.cardId.fill(id);
        await this.cvv.fill(cvv);
        await this.expMonth.fill(mm);
        await this.expYear.fill(year);
        await this.confirmOrder.click();
       
    }
}

export default Cart;