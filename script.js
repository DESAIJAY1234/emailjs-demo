//! We have to initilize the emailjs to your 

(function(){
    emailjs.init("YxyCDHDFDjcxC4bb4z")
})();

//! accessing the form data :

let feedbackForm = document.getElementById("feedbackForm");
feedbackForm.addEventListener("submit",async(e) =>{
    e.preventDefault();
    let username = document.getElementById("name").value;
    let useremail = document.getElementById("email").value;
    let usermsg = document.getElementById("message").value;

    // emailjs.send("service_dm8pgdc","template_q0eyuma",{
    //     title : username,
    //     name:username,
    //     email : usermsg,
    // });

    sendBtn.innerText = "sending....";
    sendBtn.disabled = true;

    try {
        let response = await emailjs.send("service_l27b5wj","template_cro7q7k",{
            title :username,
            name:username,
            email:useremail,
            message:usermsg,
        });
        console.log("response :",response);
        alert("Email sent succsessfully ");
        feedbackForm.reset();
        sendBtn.innerText = "send email";
        sendBtn.disabled = false;
        
    } catch (error) {
        console.log("fail to send " ,error);
        alert("fail to send ")
        sendBtn.innerText = "send email";
        sendBtn.disabled = false;
    }
});
