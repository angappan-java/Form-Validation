class FormValidation{
    formvalues={
        username:"",
        emailid:"",
        phonenumber:"",
        password:"",
        comfirmpassword:""
    }
    errorvalues={
        usernameerr:"",
        emailiderr:"",
        phonenumbererr:"",
        passworderr:"",
        confirmpassworderr:""
    }
    showErrorMsg(index,msg){
             const form_group=document.getElementsByClassName("form-group")[index];
             form_group.classList.add("error");
             form_group.getElementsByTagName("span")[0].textContent=msg;
    }
    showSuccessMsg(index){
            const form_group=document.getElementsByClassName("form-group")[index];
            form_group.classList.remove("error");
            form_group.classList.add("success");
            
    }
    getInputs(){
            this.formvalues.username=document.getElementById("username").value.trim();
            this.formvalues.emailid=document.getElementById("email").value.trim();
            this.formvalues.phonenumber=document.getElementById("phonenumber").value.trim();
            this.formvalues.password=document.getElementById("password").value.trim();
            this.formvalues.comfirmpassword=document.getElementById("cpassword").value.trim();
    }
    validUsername(){
             if(this.formvalues.username===""){
                this.errorvalues.usernameerr="*Please Enter Name";
                this.showErrorMsg(0,this.errorvalues.usernameerr);
             }else if(this.formvalues.username.length<=4){
                this.errorvalues.usernameerr="*Username Must Be Atleast 5 Characters";
                this.showErrorMsg(0,this.errorvalues.usernameerr);
             }else if(this.formvalues.username.length>14){
                this.errorvalues.usernameerr="*Username Should Not exceeds 14 Characters";
                this.showErrorMsg(0,this.errorvalues.usernameerr);
             }else{
                this.errorvalues.usernameerr="";
                this.showSuccessMsg(0);
             }

    }
    validEmailid(){
            const regEx=/^([a-zA-Z0-9-_\.]+)@([a-zA-Z0-9]+)\.([a-zA-Z]{2,9})(\.[a-zA-Z]{2,9})?$/;
            if(this.formvalues.emailid===""){
                this.errorvalues.emailiderr="* Please Enter Email Id";
                this.showErrorMsg(1,this.errorvalues.emailiderr);
            }else if(!(regEx.test(this.formvalues.emailid))){
                 this.errorvalues.emailiderr="*Invalid Email Id";
                 this.showErrorMsg(1,this.errorvalues.emailiderr);
            }else{
                this.errorvalues.emailiderr="";
                this.showSuccessMsg(1);
            }
    }
    validPhonenumber(){
        const Phone_NO=/^\d{10}$/;
        if(this.formvalues.phonenumber===""){
            this.errorvalues.phonenumbererr="* Please Enter Phone Number";
            this.showErrorMsg(2,this.errorvalues.phonenumbererr);
        }else if(Phone_NO.test(this.formvalues.phonenumber)){
            this.errorvalues.phonenumbererr="";
            this.showSuccessMsg(2);
        }else{
            this.errorvalues.phonenumbererr="*Enter Valid Phone Number";
            this.showErrorMsg(2,this.errorvalues.phonenumbererr);
        }

    }
    validPassword(){
        if(this.formvalues.password===""){
            this.errorvalues.passworderr="*Please Enter Password";
            this.showErrorMsg(3,this.errorvalues.passworderr);
        }else if(this.formvalues.password.length<5){
            this.errorvalues.passworderr="*Password Must Be Atleast 5 Characters";
            this.showErrorMsg(3,this.errorvalues.passworderr);
        }else if(this.formvalues.password.length>10){
            this.errorvalues.passworderr="*Password Should Not Exceeds 10 characters";
            this.showErrorMsg(3,this.errorvalues.passworderr);
        }else{
            this.errorvalues.passworderr="";
            this.showSuccessMsg(3);
        }
    }
    validConfirmPassword(){
        if(this.formvalues.comfirmpassword===""){
            this.errorvalues.confirmpassworderr="*Enter Your Password";
            this.showErrorMsg(4,this.errorvalues.confirmpassworderr);
        }
        else if(this.formvalues.password===this.formvalues.comfirmpassword && this.errorvalues.passworderr===""){
            this.errorvalues.confirmpassworderr="";
            this.showSuccessMsg(4);
        }else if(this.errorvalues.passworderr){
            this.errorvalues.confirmpassworderr="*An Error Occured In Password Fields.";
            this.showErrorMsg(4,this.errorvalues.confirmpassworderr);
        }
        else{
            this.errorvalues.confirmpassworderr="*Incorrect Password";
            this.showErrorMsg(4,this.errorvalues.confirmpassworderr);
        }
    }
    alertMessage(){
        const {usernameerr,emailiderr,phonenumbererr,passworderr,confirmpassworderr}=this.errorvalues;
        if(usernameerr===""&&emailiderr===""&&phonenumbererr===""&&passworderr===""&&confirmpassworderr===""){
             swal("Registration SuccesFully","Thank You ,"+this.formvalues.username,"success").then(()=>{
                console.log(this.formvalues);
                this.removeInputs();
             });
        }else{
            swal("Give Users Inputs","Click On Ok Continue","error");
        }
    }
    removeInputs(){
        const form_group=document.getElementsByClassName("form-group");
        Array.from(form_group).forEach((element)=>{
            element.getElementsByTagName("input")[0].value="";
            element.getElementsByTagName("span")[0].textContent="";
            element.classList.remove("success");
        })
    }

}
    
const UserInput=new FormValidation();

document.getElementsByClassName("form")[0].addEventListener("submit",event=>{
    event.preventDefault();
    UserInput.getInputs();
    UserInput.validUsername();
    UserInput.validEmailid();
    UserInput.validPhonenumber();
    UserInput.validPassword();
    UserInput.validConfirmPassword();
    UserInput.alertMessage();
})