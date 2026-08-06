

 
class ConatctUs{
    constructor(page){
        this.page=page;
        this.name=page.getByTestId("name");
        this.email=page.getByTestId("email");
        this.subject=page.getByTestId("subject");
        this.message=page.getByTestId("message");
        this.uploadFile=page.locator('input[type="file"]');
        this.submit=page.getByRole("button",{name:"Submit"});

        this.homeButton=page.getByRole("StaticText","Home");
    }
    async upload(path){
       await  this.name.fill("random");
       await this.email.fill("rndom@gmail.com");
       await this.subject.fill("random");
       await this.message.fill("random");
       await this.uploadFile.setInputFiles(path);
       await this.submit.click();
        
     
    }



}

export default ConatctUs;