const countUpandDown = (n) =>{
    console.log("Count From Up :-")
    for(let i= 0 ;i<=n; i++){
        console.log(i);
    }
    console.log("Count From Down :-")
     for (let j = n; j>=0;j--){
        console.log(j);
     }
       console.log("BOOM....."); 
}
countUpandDown(10);