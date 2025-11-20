//problem1
let str =Number("123");
str+=7;
console.log(str)

//problem2
let x = 0
if (x==false){
    console.log("invalid")
}else{
    console.log("valid")
}

//problem3
let odd=[];
let data =[1,2,3,4,5,6,7,8,9,10];
for(i=0;i<=data.length;i++){
  if(i%2!==0){
    odd.push(i);
  }else {
    continue;
  }
}
console.log(odd)

//problem4
let nums =[1,2,3,4,5]
let filtered=nums.filter(function(ele ,index ,arr){
    return ele%2==0;

})
console.log(filtered)

//problem5
let first=[1,2,3];
let second =[4,5,6];
const mergedarr =[...first,...second];
console.log(mergedarr);




//problem6
let numb =2;
switch(numb){
    case 1 : console.log("sunday")
    break;
    case 2 : console.log("monday")
    break;
    case 3: console.log("tuesday")
    break;
    case 4: console.log("wensday")
    break;
    case 5: console.log("thurasday")
    break;
    case 6: console.log("friday")
    break;
    case 7: console.log("saturday")
    break;

}

//problem7
let dataaa=["a","ab","abc"]
let res=dataaa.map(function(ele ,index ,arr){
    return ele.length;
})
console.log(res)

//problem8
let numm=15
if(numm%3==0&&numm%5==0){
    console.log("divisible by both")
}else{
    console.log("not divisible by both")
}

//problem9
let variblee=(numberr)=>{
  return numberr**2;
}
console.log(variblee(5))

//problem10
function con(person){
 const {name,age} = person
 return `${name} is ${age} years old`
}
console.log(con({name:'john',age:25}))

//problem11
function sums (...arrayy){
  let ress=0;
  for(let i=0;i<arrayy.length;i++){
    ress+= arrayy[i];
  }
  return ress;
}
console.log(sums(3,5,7));

//problem12
function Success() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

Success().then(msg => console.log(msg));




//problem13
let biggestelement=0
function found (arrr){
 for(i=0;i<arrr.length;i++){
    if(arrr[i]>=biggestelement){
        biggestelement=arrr[i];}
    else{
       biggestelement=biggestelement
    }    

 }
 return biggestelement;
}
console.log(found([1,3,7,2,4]));

//problem14
function objkey (obj){
    return Object.keys(obj)
}
console.log(objkey({name:"john",age:30}));

//problem15
function spillt(message){
    return message.split(" ") ;
}
console.log(spillt("the quick brown fox"));

