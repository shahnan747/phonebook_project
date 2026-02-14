let result = document.getElementById("list");
let contacts = [];

async function viewContacts() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        contacts = data;
        displayContacts(contacts);
    }
    catch (error) {
        console.error("Error Occured", error);
    }

}

async function searchContacts() {
    const searchContact = document.getElementById("search").value.toLowerCase();

    const filterContacts = contacts.filter(contact => 
        contact.name.toLowerCase().includes(searchContact) || contact.phone.includes(searchContact));

    displayContacts(filterContacts);
}

async function updateContacts(index) {
     const updatedName = prompt("Enter new name:",contacts[index].name);
     const updatedPhone = prompt("Enter new phone:",contacts[index].phone);
      
     if(updatedName === "" || updatedPhone === "") {
        alert("All the fields are required");
        return;
     }

     contacts[index].name = updatedName;
     contacts[index].phone = updatedPhone;

     displayContacts(contacts);
    
}

function addContacts() {
     const name = document.getElementById("name").value;
     const phone = document.getElementById("phone").value;

     if(name === "" || phone === "") {
        alert("Enter both name and phone number");
        return;
     }

     const newContact = {
        name,phone
     }

     contacts.push(newContact);
     displayContacts(contacts);
}

function displayContacts(data) {
    result.innerHTML = "";

    data.forEach((contact,index) => {
        const li = document.createElement("li");
        li.innerHTML = 
        `<span>${contact.name} - ${contact.phone}</span>
        <div>
           <button onclick="updateContacts(${index})">Update</button>
           <button onclick= "deleteContacts(${index})">Delete</button>
        </div>   
        `;
        result.appendChild(li);
    });
}

async function deleteContacts(index) {
    contacts.splice(index,1)

    displayContacts(contacts);
}







