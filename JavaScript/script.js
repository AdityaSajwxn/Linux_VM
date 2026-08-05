function register(price, q, isfood, ismember){
let finalprice = price*q;
if(isfood==true){
finalprice*=1.08;
}
if(ismember==true){
finalprice*=.9;
}
return Math.floor(finalprice)
}
console.log(register(100,3,true,false));
console.log(register(100,3,false,true));
console.log(register(100,3,true,true));
console.log(register(100,3,false,false));
