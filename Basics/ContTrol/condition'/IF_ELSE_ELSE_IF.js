/**
 * Syntax
 * 
 * if(){
 * }
 * 
 * else{
 * 
 * 
 * }
 */


/***************PROGRAMME-1 */
// let positive_negative = prompt(Number("Enter the number"))


// if(positive_negative<0){
//     console.log("The numbr you entred is positive");
    
// }

// else{
//     console.log("The number is negative");
    
// }


/********************************PROGRMME-TWO */


// let numOne=prompt(Number('enter any nuber'))



// if (numOne%2 ==0 ){
//     console.log("ITS EVEN NUMBER");
    

// }

// else{
//     console.log("ITS ODD NUMBER");
    
// }


/****************PROGRMMAE-THREE */

// var age = prompt('enter age')

// if(age > 18){
//     alert("hola youre  a adult")
// }
// else{
//     alert("youre not an adult")
// }
/********************** Check if a given character is a vowel or consonant. */


// var sentence = prompt('ENTER THE SENTENCE')

// var mode = sentence.toLowerCase();

// var max = mode[0]

// var lawda=['a','i','o','u','e']

// if(lawda.includes(max)){
//     console.log("congrats its a vowel");
    
// }else{
//     console.log("its a consonent");
    
// }



///palindrome


// var value = prompt(String("enter the name"))                
// let rever = value.split().reverse().join()
// if(value == rever){
//     console.log(rever);
    
//     console.log("palindrome");

    
    

// }

// else{
//     console.log("not an palindrome");
    
// }











/*******************************************************************Electricity Bill Calculator ************************************************************************/


// let UsedElectricit = 400;

//    let total_cost = UsedElectricit*5;
// if (UsedElectricit>=0 && UsedElectricit<=100){

//     console.log(total_cost);

// }else if (UsedElectricit>101 && UsedElectricit<=200){
//     let SECOND_COST = UsedElectricit*7;
//     console.log(SECOND_COST);

// }else if (UsedElectricit>201 && UsedElectricit<=300){
//     let SIXTH_COST = UsedElectricit*10;
//     console.log(SIXTH_COST);
    

// }else if (UsedElectricit>301 && UsedElectricit<=400){
//     let FIFTH_COST = UsedElectricit*15;
//     console.log(FIFTH_COST);
    

// }else if (UsedElectricit>401 && UsedElectricit<=500){
//     let FORTH_COST = UsedElectricit*28;
//     console.log(FORTH_COST);
    

// }else if (UsedElectricit>501 && UsedElectricit<=600){
//     let THIRD_COST = UsedElectricit*30;
//     console.log(THIRD_COST);
    

// }

// else{
//     console.log("GET OUT");
    
// }

///CALCULATOR PROGRAMME


// let Num_One = 20;

// let Num_Two = 20;

// let Num_Three = 20;


// while(!isNAN(Num_One) && !isNAN(Num_Two) && !isNaN(Num_Three)){
//     console.log(`the Num_One is :${Num_One} <br> and the num_two is : ${Num_Two} <br> and the number three is :${Num_Three}`);

// }
//     var  Num_One = CAMEL =Number( prompt('ENTE THE VALUE '))
//     var  Select_Operation =prompt('seclect operation from (+ , - , * , /)')
// var  Num_One = CAMEL =Number( prompt('ENTE THE VALUE '))

    // do {
    //     var  Num_One = CAMEL =Number( prompt('ENTE THE VALUE '))
    //     var  Num_Two = CAMEL_two =Number( prompt('ENTE THE VALUE '))
    //     var  Select_Operation =prompt('seclect operation from (+ , - , * , /)')
    // }
    // while(isNaN(Num_One) && isNaN (Num_Two)){
        
    // }
    // switch(Select_Operation){
    //     case '+' :
    //         let op =(Num_One) + (Num_Two)
    //         console.log(op);
    //         break
            
    //     case '-' :
    //         let opec = (Num_One) - (Num_Two)
    //         console.log(opec);
    //         break
    //     case '*' :
    //         let opece =(Num_One )* (Num_Two)
    //         console.log(opece);
    //         break
    //     case '/' :
    //         let opecen = (Num_One) / (Num_Two)
    //         console.log(opecen);
    //         break
    //         default:
    //             console.log("the number is invalid");
                

    // console.log(` the first number${Num_One}`);
    // console.log(`second number:${Num_Two}`);
    // console.log(`third number :${Num_Three}`);
    
    
    
    

//}



// console.log("You entered a valid number:", Num_One);



// do{
// var math =      Number(prompt('Enter the number'))

// var English =       Number(prompt('Enter the number '))

// var Sceience =      Number(prompt('Enter the number'))

// var Attendence =        Number(prompt('Enter the number'))

// var Behavior =      Number(prompt('Enter the number'))

// var Extra =     Number(prompt('Enter the number'))

// var family_Income =15000 //Number(prompt('Enter the number'))
// }while(isNaN(math) && isNaN(English) && isNaN(Sceience)&& isNaN(Attendence) && isNaN(Behavior) && isNaN(Extra) && isNaN(family_Income)){
//     math =Number(prompt('Enter the number'))
//     Extra =     Number(prompt('Enter the number'))
//     Behavior =      Number(prompt('Enter the number'))
//     Attendence =        Number(prompt('Enter the number'))
//     Sceience =      Number(prompt('Enter the number'))
//     English =       Number(prompt('Enter the number '))
//     math =      Number(prompt('Enter the number'))
// }

// //Full Scolarship 


// if(math>=90 && English >= 85 && Sceience>=88 && Attendence>=95 && Behavior>=4 && Extra>=70 && family_Income >=15000){

//     console.log('Full Sholarship');
    

// }
// else if(math>=80 && English >= 75 && Sceience>=78 && Attendence>=90 && Behavior>=3 && Extra>=50 && family_Income >=25000){

//     console.log('Haif Sholarship');
    

// }
// else if(math>=70 && English >= 65 && Sceience>=68 && Attendence>=80 && Behavior>=3 && Extra>=40 && family_Income >=35000){

//     console.log('Quarter Scholarship');
    

// }else{
//     console.log('Rejected');
// }


/************nested if -else */

// let ATTENDENCE= 90
// let names = 'mohammad omar faruk'


// if(ATTENDENCE <=90){
//     if(names =='Mohammad omar faruk'){
//         console.log(`name is in capitalize :${names}`);
        

//     }else if (names == String ){
//         console.log(`oKay it is string :${names}`);
        
        
//     }else{
//         console.log('go go bulshit');
        
//     }

// } else{
//     console.log('all the condition i tried but at last i can run it');
    
// }