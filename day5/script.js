// console.log("Hello World");
// const my_name = "Rachana";
// var currentprice = ;
// console.log(my_name + " is " + age + " years old.");

// var currentprice = document.getElementsByClassName("current-price");
// console.log(current-price);
var currentprice = document.getElementsByClassName("price-section")[0].textContent.replace("$","");
var currentprice = document.getElementsByClassName("current-price")[0];
var listprice = document.getElementsByClassName("old-price")[0].textContent.replace("$","");
console.log(currentprice);
console.log(listprice);
var discount = 30;
var finalsaleprice =  listprice - (listprice*discount/100);
console.log(finalsaleprice);
var discountedprice = document.getElementsByClassName("current-price")[0].textContent = "$" + finalsaleprice;
console.log(discountedprice);
var button = document.getElementsByClassName("add-to-cart")[0];
button.addEventListener("click", function() {
    alert("Item added to cart at price " + discountedprice);
    console.log("Item added to cart at price " + discountedprice);
});
var applyDiscountButton = document.getElementById("apply-discount");
applyDiscountButton.addEventListener("click", function() {
    var discountInput = document.getElementById("discount").value;      
     var salePrice = listprice - (listprice * discountInput / 100);
     var newDiscountedPrice = document.getElementsByClassName("current-price")[0].textContent = "$" + salePrice;
     console.log("New discounted price is " + newDiscountedPrice);
});
