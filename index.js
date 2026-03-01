// let arr=[122,24,43,2,5757,4]

// // To find length 
// console.log(arr.length)

// // To change array value 
// arr[1]=90;

// // PUSH Operation: to add the elememt at end
// arr.push(999)
// arr.push(`Razat`)
// console.log(arr);


// // POP Operation : to remove the element from end 
// let a=arr.pop()
// console.log(a);
// console.log(arr);

// // unsift : to add element at the first
// let b=arr.unshift(101)
// console.log(b)
// console.log(arr)

// // shift : To remove element from first

//  let c=arr.shift()
//  console.log(c)
//  console.log(arr)

// To print array numbers one by one 

// let arr1=[1,2,3,4,5,55]
// for(let i=0; i<arr1.length; i++){
//     console.log(arr1[i])
// }

// for (num of arr1){
//     console.log(num)
// }


// Slice : to wohi Element kaat k return karta h par original array me kuch change nhi hota 
// let arr=[1,2,3,4,65,6,7]
// let a=arr.slice(2,6);
// console.log(a);
// console.log(arr);


// Splice : element add/remove kar sakte hai
// let arr=[1,2,3,4,65,6,7]
// arr.splice(2,2);
// arr.splice(4,1,"Razat")
// console.log(arr);

//Concat: 2 arrays ko jodne k liye

//  let arr1=[1,22,4,454,55]
//  let arr2=["razat", "payal", "sohna"]
//  let arr3=[1234,343,342342,2323,232,123]
//  let arr4=arr1.concat(arr2,arr3);
//  console.log(arr4)

//  //converting string into array
//  let name="razat";
//   let a=name.split("");
//  console.log(a);
//  console.log(typeof a)

// spread operator multiple work karta hai 

// let arr1=[1,22,4,454,55]
// let arr2=["razat", "payal", "sohna"]
// let arr3=[1234,343,342342,2323,232,123]
// let arr4=[...arr1,...arr2,...arr3]
// console.log(arr4)

// let a=[1,2,4]
// let b=[...a,55,"Razat"]
// console.log(b);
// console.log(typeof b)

// let a1="razat";
// let b1=[...a1]
// console.log(b1);
// console.log(typeof b1)

//join operator
// let a=["razat","Shona","payal" , "raghav"]
// let b=a.join("-")
// console.log(b)

//Reverse and Sort operation
// let arrr=[12,22,1,56,3,21]
// console.log(arrr.reverse())
// arrr.sort((a,b)=> a-b)
// console.log(arrr);

// to access nested array

// let ar= [1,2,3,4,[34,56,23, [123,54,33],111],80];
// console.log(ar[2]);
// console.log(ar[4]);
// console.log(ar[4][3]);
// console.log(ar[4][2]);
// console.log(ar[4][3][1]);

// flat Array 

let ar= [1,2,3,4,[34,56,23, [123,54,33],111],80];
console.log(ar.flat(2));
