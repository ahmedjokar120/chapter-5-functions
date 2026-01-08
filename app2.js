function menuList(){
    alert('1 greeting  2=check voite 3= check even and odd 4= calculate ')
    let user=prompt('enter number b/w 1/4')
    if (user==1){
        let userName=prompt('enter your name')
        let hour=prompt('enter current time')
        greatUser(userName,hour)
    }
    else if(user==2){
        let age=prompt('enter your age : ')
        checkVoid(age)
    }
    else if(user==3){
        let limit=prompt('enter the limit ')
        checkEvenOdd(limit)
    }
    else if (user==4){
        let price=prompt('enter the price')
let quantity=prompt('enter the quantity')
result=calculateTotal(price,quantity)
console.log(result)
    }
    else{
        console.log('invalid')
    }
        
        
    }


menuList()
 
// // ------------------------------------------------

function greatUser(name,hour){
    if (hour<=12){
        console.log(`good moring ${name}`)
    }
    else if (hour<=18){
        console.log(`good afternoon ${name}`)
    }
    else{
        console.log(`good evining ${name}`)
    }
}
// let userName=prompt('enter your name')
// let hour=prompt('enter current time')

// greatUser(userName,hour)




// -------------------------------

function checkVoid(age){
    if(age>=18){
        console.log('you can void')
    }
    else{ 
        console.log('you cant')
    }

}
// let age=prompt('enter your age : ')

// checkVoid(age)



// ------------------------------------

function checkEvenOdd(limit){
    for(i=1;i<=limit;i++){
        if (i%2==0){
            console.log(i+' its even')
        }
        else{
            console.log(i+' its odd')
        }
    }
}





// ----------------------------------

// function menuList(){
//     console.log('1 greeting  2=check voite 3= check even and odd')
   
//     let user=prompt('enter number b/w 1/3')
//     if (user==1){
//         greatUser(userName,hour)
//     }
//     else if(user==2){
//         checkVoid(age)
//     }
//     else if(user==3){
//         checkEvenOdd(limit)
//     }
//     else{
//         console.log('invalid ')
//     }
// }





function calculateTotal(price,quantity){
    total=price*quantity
    if (total>100){
        console.log('You get a 10% discount!')
    }
    total=total-(total*0.10)
    return total

}



