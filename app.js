/*
===========
General
===========
*/

function getElement(element) {
    const temp = document.querySelector(element);
    if(temp){
        return temp;
    }
    throw new Error(`This element wasn't found, please check "${element}"`)
}

/*
===========
Variables
===========
*/
const groceryItem = getElement('#groceryItem');
const form = getElement('.groceryBud')
const submitBtn = getElement('.submitBtn');
const groceryList = getElement('.items');

// edit variables
let gItem;
let editSwitch = false;

// ******Event listeners**********

    form.addEventListener('submit', addItem);

// ******** Functions **********

    // contructor function to manipulate each element created
    function GroceryItemBtns (element) {
        this.gib = element;
        this.delBtn = element.querySelector('.delBtn');
        this.editBtn = element.querySelector('.editBtn');
        this.dataId = element.getAttribute('data-id');
        this.grocery = element.querySelector('.grocery');
    
        // Event listeners
        this.delBtn.addEventListener("click",()=>this.gib.remove());

        this.editBtn.addEventListener("click",itemEdit.bind(this));
    
    }

    // Editing the item
    function itemEdit () {
        submitBtn.textContent = "Edit";
        groceryItem.value = this.grocery.textContent;
        gItem = this;
        editSwitch = true;
    }

    // Adding the item
    function addItem(event) {
    event.preventDefault();

    // buttons added dynamically
    const newEditBtn = `<button class="editBtn"> <i class="fas fa-edit fa-1x"></i></button>`;
    const newDelBtn = `<button class="delBtn"> <i class="fas fa-trash fa-1x"></i></button>`;
    let value = groceryItem.value;

    if (value && !editSwitch){
    
    // new item
    const newItem = document.createElement('div');
    newItem.classList.add('item');
    
    // Id number
    const id = new Date().getTime().toString();
    // id attr created and added
    const attr = document.createAttribute('data-id');
    newItem.setAttribute('data-id', id);
    // End of Id number
    
    // grocery item added to the list
    groceryList.appendChild(newItem);
    
    // content for each item
    newItem.innerHTML = `<span class="grocery">${groceryItem.value}</span> <span>${newEditBtn} ${newDelBtn}</span>`;
        
    new GroceryItemBtns(newItem);
    backToDefault();
    console.log('New item added');

    } else if(value && editSwitch){
        console.log('item edited');
        gItem.grocery.textContent = groceryItem.value;
        backToDefault();
    } 
}

/*
===================
Set back to default
===================
*/
const backToDefault = function () {
    groceryItem.value = '';
    editSwitch = false;
    submitBtn.textContent = "Submit";
}

/* 
==================
Hex color mixer
==================
*/

function hexColorMixer() {
    const hexValues = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

    setInterval(randomColor,5000);

    // function to get a random number
    function getRandomNumber (item) {
    return Math.floor(Math.random() * item.length);
}
    // function to generate a random color using hex values
    function randomColor () {
    let hexColor = '#';
    
    for (let i = 0; i < 6; i++) {
        hexColor += hexValues[getRandomNumber(hexValues)];
        document.body.style.backgroundColor = hexColor;
    }  
};
}
hexColorMixer();



