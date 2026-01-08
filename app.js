//  let HosnitalName='shifa'

// const displayInfo=  ()=>{
//    let  department='qeybta dumarka '

//     console.log(HosnitalName)
//     console.log(department)
// }
// displayInfo()
//   console.log(HosnitalName)
//     console.log(department)



// let userInfo=prompt('enter the price : ')
// if (userInfo>100){
//     let discount='your discount is 10%'
//     var note='welcome cutomer'
//     console.log(discount)
//     console.log(note)
// }// console.log(note,'out side funtion')// console.log(discount)


// const greete=Name=> console.log('hello ',Name)
// user=prompt('enter your name')
// user1=prompt('enter your name')
// greete(user)
// greete(user1)





// const age=age=> {
//     if (age>=18){
//         console.log('you are eligible to vote')
//     }
//     else{
//         console.log('you are not eligible to vote')
//     }

// }
// user=prompt('enter your age : ')
// age(user)

// short way 
// const age=age=> result=(age>18)?'you can vote':'you can,t vote'
// user=prompt('enter your age : ')
// console.log(age(user))







// -------------callback functio-------------

// resturant=(callbacl)=>{
//     console.log(' the food is ready')
//     callbacl()
// }

// delivery=()=>{
//     console.log('food delevrered succsesfull')

// }
// resturant(delivery)







// cleaningRoom=callback=>{ console.log('room cleaned')
//     callback()
// }  
//  santinizeRoom=()=>{
//     console.log('room santinized')
// }
// cleaningRoom()







// ananamous function

// processPaymant=callback=> callback()
// processPaymant(()=>console.log('paymant seccsfully')
// )



// callback delay
// 




// let password='ahmed'
// userpsw=prompt('enter password')
// let result=(password==userpsw)? "correct password":'incorrect password '
// console.log(result)


// let a=4
// console.log(a--)
// console.log(typeof a)




// fname='ahmed'
// phone=333
// usernmae=prompt('enter your name')
// userphone=prompt('enter your phone :')
// if (usernmae==fname ||userphone==phone){
//     console.log(`your name is ${fname} and your phone is ${phone}`)
// }else{
//     console.log('you are wrong')
// }




// let x=5
// console.log(--x)
// console.log(x--)
// console.log(x)

// console.log(typeof null)

//  a=20
//  b=10
// console.log(a)
// console.log(b)
//  temp=a
//  a=b
//  b=temp
//  console.log(a)
//  console.log(b)



// color=prompt('enter number 1=red 2= yellow 3= green')
// switch(color){
//     case 1:
//         console.log('the color is red')
//         break
//     case 2:
//         console.log('the color is yellow')
//           break
//     case 3:
//         console.log('the color is green')
//           break//     default://         console.log('wrong number')// }




// let a=5
// console.log(a++)
// console.log(a)


// for(i=0;i<3;i++){
//     console.log(i)
// }

// num=0
// while(num<10){
//     console.log(num)
//     ++num
// }

// for (num=1;num<8;num++){
//     console.log(`day ${num} keep wolking`)
// }

// for(num=1;num<22;num++){
//     if(num%2==1){
//         console.log(num)
//     }
// }

// password=1234
// userinput=prompt('enter your password')
// while (userinput!=password){
//      userinput=prompt('enter your password again')

   
  

// }console.log('correct password')
//  password++; 

// day=1
// do{
//     console.log(`day ${day} keep wolikhn`)
//     day++
// }while(day<8)


// for (num=1;num<10;num++){
//     if(num%2==1){
//         continue
//     }
//     console.log(num)
// }



// for(i=0;i<3;i++){
//     for(j=10;j<15;j++){
//         console.log(`${i} ${j}`)
//     }
// }

// const size=10

// for(i=1 ; i<=size;i++){
//     for(j=1;j<=size;j++){
//         const product=i*j
//         console.log(`${i} * ${j}= ${product}`)
//     }
// }



// function greete(username,hour){
//     if (hour<12){
//         console.log(`mr ${username} good moring `)
//     }
//     else if (hour>18){
//         console.log(`mr ${username} good afternoon `)

//     }    
//     else {
//         console.log(`mr ${username} good evining `)}

    
// }
// username=prompt('enter your name')
// hour=prompt('enter (the time')

// greete(username,hour)



// function eligiblity(age){

//     if(age>18){
//         console.log('you can vote')
//     }
//     else{
//         console.log('you cant vote')
//     }



// }
// userinput=prompt('enter your age')

// eligiblity(userinput)



// function calculateTotal(price,quantity){
//     total=price*quantity
   

//     if (total>100){
//         console.log('you have 10% discount')
//     }
//     total=total-(total*0.10)
//      return total

// }
// price=prompt('enter the price ')
// quantity=prompt('enter the quanity')
// result=calculateTotal(price,quantity)
// console.log(result)

 
// function checkevenodd(limit){
//     for(num=1;num<=limit;num++){
//         if(num%2==0){
//             console.log(`${num} it is odd`)
//         }
//         else{
//             console.log(`${num} is even`)
//         }

//     }
// }
// limit=prompt('enter the limit')
// checkevenodd(limit)


// function calculateGrade(score){
//     if(grade>=100){
//         console.log('the grade is A')
//     }
//    else if(grade>=90){
//         console.log('the grade is B')
//     }
//     else if(grade>=80){
//         console.log('the grade is C')
//     }
//    else if(grade>=70){
//         console.log('the grade is D')
//     }

//   else{
//      console.log('you fail')
//   }

// }
// grade=prompt('enter your score')
// calculateGrade(grade)


//  a =10
// b=20
// console.log(`${a} and ${b}`)
// temp=a
// a=b
// b=temp
// console.log(a,b)


// function greete(fname='ahmed', hour=10){
//     console.log(`hello mr ${fname} your time is ${hour}`)
// }
// fname=prompt('enter your name ')
// hour=prompt('enter the time ')

// greete(fname,hour)
// greete()


// const greete =function(fname,hour){
//      console.log(`hello mr ${fname} your time is ${hour}`)
// }


// greete=(fname,hour)=> console.log(`hello mr ${fname} your time is ${hour}`)
// fname=prompt('enter your name ')
// hour=prompt('enter the time ')

// greete(fname,hour)



//   calculateGrade=(score)=>{
//     if(grade>=100) console.log('the grade is A')
    
//    else if(grade>=90) console.log('the grade is B')
    
//     else if(grade>=80){
//         console.log('the grade is C')
//     }
//    else if(grade>=70){
//         console.log('the grade is D')
//     }

//   else{
//      console.log('you fail')
//   }

// }
// grade=prompt('enter your score')
// calculateGrade(grade)
    

//  greete=(fname)=>{
//     console.log('hello',fname)
// }
//  calculate=(callback)=>{
//     const fname='ali'
//     callback(fname)
// }
// calculate(greete)


// resturant=(callback)=>{
//     console.log('the food is ready')
//     callback()
// }

// resturant(()=>{
//     console.log('the food delivered')})



// cookingSteps=()=>console.log('cooking started')
// cookingSteps(setTimeout(()=>console.log('food is ready'),1000))
