const myForm=document.getElementById("myForm");
const main=document.querySelector(".main");
const details=document.querySelector(".details");
const fullName=document.getElementById("fullName");
const email=document.getElementById("email");
const userName=document.getElementById("userName");
const fileUpload=document.getElementById("fileUpload");
const uploadImage=document.querySelector(".uploadImage");
const imageHelp=document.querySelector(".imageHelp");

const formData={};
const regex={fullNameRegex:/^[a-zA-Z]{3,}(\s[a-zA-Z]{3,})*$/,emailRegex:/^\w{3,}@\w{3,}(\.[a-zA-Z]{2,})+$/,userNameRegex:/^@\w{3,}$/ };

myForm.addEventListener("click",generateTicket);
myForm.addEventListener("keyup",handleInputs);

function createErrorElement(inputField){
    const element=document.createElement("p");
    element.classList.add("errorElement","text-Orange700");
    inputField.appendChild(element);
    return element;
}

function showErrors(input,errorMessage){
    const inputField=input.closest(".inputField");
    let errorElement=inputField.querySelector(".errorElement");
    if(!errorElement){
        errorElement=createErrorElement(inputField);
    }
    errorElement.innerText=errorMessage;
}

function hideErrors(input){
    const inputField=input.closest(".inputField");
    const errorElement=inputField.querySelector(".errorElement");
    if(errorElement){
        errorElement.remove();
    }
}

function validateTextInput(element){
    formData[`${element.id}`]=element.value.trim();
    if(!(regex[`${element.id}Regex`].test(formData[`${element.id}`]))){
        showErrors(element,`Please Enter a  valid ${element.id}`);
        return false;
    }
    hideErrors(element);
    return true;
}

function validateFileInput(element){
    if (!element.files.length > 0) {
        element.closest(".inputField").querySelector(".infoMsg").classList.add("hidden");
        showErrors(element,"Please upload a photo under 500KB.");
        return false;
    }
    fileUpload.closest(".inputField").querySelector(".infoMsg").classList.remove("hidden");
    hideErrors(element);
    return true;
}

function validateInputFields(){
    const isValidFullName=validateTextInput(fullName);
    const isValidEmail=validateTextInput(email);
    const isValidUserName=validateTextInput(userName);
    const isValidFile=validateFileInput(fileUpload);

    return (isValidFullName && isValidEmail && isValidUserName && isValidFile);
}

function handleInputs(e){
    const element=e.target;
    if(element.classList.contains("input")){
        formData[`${element.id}`]=element.value.trim();
        if((regex[`${element.id}Regex`].test(formData[`${element.id}`]))){
            hideErrors(element);
        }
    }
}

function displayTicket(){
    const ticket=document.createElement("div");
    ticket.classList.add("ticket", "w-[90%]", "mx-auto", "flex", "flex-col", "items-center", "py-10", "md:w-[60%]", "relative", "z-50")
    ticket.innerHTML=`<img src="./assets/images/logo-full.svg" alt="logo-full">
      <h1 class="text-neutral0 text-3xl text-center font-[700] mt-10 mb-5 md:text-5xl">Congrats, <span class="name">${formData.fullName}</span>! Your ticket is ready.</h1>
      <p class="text-center text-neutral300 text-xl font-[500]">We've emailed your ticket to <span class="email text-Orange500">${formData.email}</span> and will send updates in the run up to the event.</p>
      <div class="mt-20 relative">
        <img class="" src="./assets/images/pattern-ticket.svg" alt="pattern-ticket" >
        <div class="absolute inset-0 w-full h-full py-3 px-2 flex justify-between">
            <div class="flex flex-col justify-between">
                <div class="flex space-x-2 items-start">
                    <img class="mt-2 w-6 h-6 md:w-12 md:h-12" src="./assets/images/logo-mark.svg" alt="logo-mark">
                    <div>
                        <p class="text-neutral0 text-lg md:text-3xl font-[700]">Coding Conf</p>
                        <p class="text-neutral300 text-sm md:text-lg">Jan 31, 2025 / Austin, TX</p>
                    </div>
                </div>
                <div class="flex space-x-2 items-center">
                    <img class="w-6 h-6 md:w-12 md:h-12 rounded-lg" src=${formData.filePath} alt="image-avatar">
                    <div>
                        <p class="name text-neutral0 text-xl">${formData.fullName}</p>
                        <div class="flex space-x-1">
                            <img src="./assets/images/icon-github.svg" alt="icon-github">
                            <p class="github text-neutral300">${formData.userName}</p>
                        </div>
                    </div>
                </div>
            </div>
            <p class="self-center rotate-90 text-neutral500 text-lg">#01609</p>
        </div>
      </div>
     `
      main.appendChild(ticket);
}

function generateTicket(e){
    const element=e.target;
    if(element.classList.contains("generate")){
        e.preventDefault();
        if(validateInputFields()){
            console.log("Details Entered Correctly");
            details.classList.add("hidden");
            displayTicket();
        }
        else{
            console.log("Invalid Details");
        }
    }
    else if(element.classList.contains("upload")){
        fileUpload.click();
    }
}

function createRemoveAndChangeButtons(){
    const buttonsGroup=document.createElement("div");
    buttonsGroup.classList.add("buttonsGroup","flex","space-x-3","justify-center");
    const change=document.createElement("button");
    const remove=document.createElement("button");

    change.classList.add("flex","items-center","justify-center","px-2","bg-neutral500","text-neutral0","hover:cursor-pointer");
    change.setAttribute("type","button");
    change.innerText="Change Image";
    remove.classList.add("flex","items-center","justify-center","px-2","bg-neutral500","text-neutral0","hover:cursor-pointer");
    remove.setAttribute("type","button");
    remove.innerText="Remove Image";

    buttonsGroup.appendChild(remove);
    remove.addEventListener("click",() => {
        formData.filePath="";
        fileUpload.value="";
        uploadImage.src="./assets/images/icon-upload.svg";
        uploadImage.classList.add("upload");
        document.querySelector(".fileBox").querySelector(".buttonsGroup").remove();
        imageHelp.classList.remove("hidden");
    });
    buttonsGroup.appendChild(change);
    change.addEventListener("click",()=> {
        fileUpload.click();
    })
    document.querySelector(".fileBox").appendChild(buttonsGroup);
}

fileUpload.addEventListener("change", () => {
    if (fileUpload.files.length > 0) {
        fileUpload.closest(".inputField").querySelector(".infoMsg").classList.remove("hidden");
        hideErrors(fileUpload);
        const file = fileUpload.files[0];
        formData.filePath = URL.createObjectURL(file);
        console.log(formData.filePath);
        uploadImage.src = formData.filePath;
        uploadImage.classList.remove("upload");
        imageHelp.classList.add("hidden");
        if(!document.querySelector(".buttonsGroup")){
            createRemoveAndChangeButtons();
        }
    }
});