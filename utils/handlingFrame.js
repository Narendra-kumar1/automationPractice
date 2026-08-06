


// export function FrameHandling(page){

//     page.on("framenavigated", async frame => {
//        // console.log("New frame:", frame.url());

//        // if (frame.url().includes("doubleclick")) {
//           if(page.url().includes("#google_vignette")){
//             try {
//                 console.log("ad appeared and handled");
//                 // await frame.locator(".close").click();
//                await  page.locator('iframe[name="aswift_3"]').contentFrame().locator("#dismiss-button-element .continue-prompt-text").click();
//             } catch {

//                 console.log("unable to close the advertisements");
//             }
//         }
//     });
    
// }


export function FrameHandling(page) {

   // console.log("Listener Registered");

    page.on("frameattached", async frame => {
        if(frame.url().includes("doubleclick")){
        console.log("Frame Attached");
       // console.log("Frame URL:", frame.url());
        }
    });

    page.on("framenavigated", frame => {
        if(frame.url().includes("doubleclick") && page.url().includes("#google_vignette")){
            console.log("framenavigatged")
        //console.log("Frame Navigated:", frame.url());
        }
    });
}