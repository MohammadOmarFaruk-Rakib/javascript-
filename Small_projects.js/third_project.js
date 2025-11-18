// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Document</title>
// </head>
// <body>
//     <script>
        const MATH = Number(prompt('Enter the number'))
const ENGLISH =Number(prompt('Enter the number'))
const BIOLOGY = Number(prompt('Enter the number'))
const PHYSYCICS = Number(prompt('Enter the number'))
const LOGIC = Number(prompt('Enter the number'))


const AVG = (MATH + ENGLISH + BIOLOGY + PHYSYCICS + LOGIC)/5

console.log(AVG);

if (AVG==50) {
    console.log('Youre Fail');
    
}else if  (AVG==60){
    console.log('Youve gotten c');
}else if (AVG==70) {
    console.log('youve gotten B');
    
}else if  (AVG==80){
    console.log('youve gotten A');
}else if (AVG==100) {
    console.log('Youve gotten A+');
}else  {
    console.log('youve love someone thats why youre fail');
    
}


// const TOTAL_MARKS = (MATH + ENGLISH + BIOLOGY + PHYSYCICS + LOGIC)/5
//     </script>
// </body>
// </html>