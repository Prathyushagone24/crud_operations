// ... rest (rhs) and spread (lhs)

// rest :- destructuring and function parameters

//destructuring
let arr = [10,20,30,40,50,60,70,80];
[,,...values]=arr;
console.log(values);

let obj={
    x:10,y:20,z:"React"
}
let {x,y,...others}=obj;
console.log(others)

// function parameters
function total(...price) 
{
    let sum= price.reduce((acc,val)=>acc+val)
    console.log(sum)
}
total(10,20,30,40,50,60)

// spread

let arr1= [10,20,30]
let arr2= [40,50,60]
let arr3= [...arr1,...arr2]
let copy= [...arr3]
console.log(copy)