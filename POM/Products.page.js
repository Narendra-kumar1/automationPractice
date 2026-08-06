

class Products{
    constructor(page){
        this.page=page;
        this.product=page.locator(".product-image-wrapper");
        this.search=page.locator("#search_product");
        this.icon=page.locator("#submit_search");
        this.addToCart=page.getByRole("link",{name:"Add to cart"});
        this.continueShopping=page.getByRole("button",{name:"Continue Shopping"});
        this.viewProduct=page.getByRole("link",{name:"View Product"});

        this.recommendedContainer=page.locator("#recommended-item-carousel");
        this.viewCart=page.getByRole("link",{name:"View Cart"});
        
    }
}

export default Products;