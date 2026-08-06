






class Footer{
    constructor(page){
        this.page=page;
        this.subEmail=page.locator("#susbscribe_email");
        this.arrow=page.locator("#subscribe");
    }
    async subscription(){
         await this.subEmail.fill("12@gmail.com");
         await this.arrow.click();
    }
    
}


export default Footer;