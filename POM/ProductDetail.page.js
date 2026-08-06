import { reverse } from "node:dns";



class ProductDetail{
    constructor(page){
        this.page=page;
        this.quantity=page.locator("#quantity");
        this.addToCart=page.getByRole("button",{name:"Add to cart"});
        this.viewCart=page.getByRole('link',{name:"View Cart"});
        this.name=page.getByPlaceholder("Your Name");
        this.email=page.getByPlaceholder("Email Address");
        this.review=page.getByPlaceholder("Add Review Here!");
        this.submitButton=page.getByRole('button',{name:"Submit"});
    }
    async giveReview(name,email,review){
       await  this.name.fill(name)
       await this.email.first().fill(email)
       await this.review.fill(review);
       await this.submitButton.click();
    }
}

export default ProductDetail;