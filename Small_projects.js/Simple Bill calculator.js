const TOTALMONEY = 10000

var foods =1200
var Sncks =2000
var accessories=2000

const TOTAL_COST = (foods + Sncks +accessories)
console.log(TOTAL_COST);

const Discount =(TOTAL_COST *0.1)
console.log(Discount);

const AFTER_DISCOUNT = (TOTAL_COST - Discount)
console.log(AFTER_DISCOUNT);


const Total_left =(TOTALMONEY - AFTER_DISCOUNT)
console.log(Total_left);
