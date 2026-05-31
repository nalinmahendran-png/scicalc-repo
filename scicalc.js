const screen = document.getElementById("scr");
const buttons=document.querySelectorAll(".btn");

let exp="";

buttons.forEach((button)=>{
    button.addEventListener("click",()=>{
        let value=button.innerText;
        if(value==="clear"){
            exp="";
            screen.value="";
        }
         else if(value==="<-"){
            exp=exp.slice(0,-1);
            screen.value=exp;
         }
         else if(value==="ac"){
            exp="";
            screen.value=exp;
         }
         else if(value==="="){
            try{


                exp=exp.replace(/sin/g,"Math.sin");
                exp=exp.replace(/cos/g,"Math.cos");
                exp=exp.replace(/tan/g,"Math.tan");
                exp=exp.replace(/log/g,"Math.log");
                exp=exp.replace(/sqrt/g,"Math.sqrt");
                exp=exp.replace(/e/g,"Math.E");
                exp=exp.replace(/\^/g,"**");
            exp=exp.replace(/pi/g,"Math.PI");
            exp=exp.replace(/x/g,"*");
                screen.value=eval(exp);
                exp=screen.value;
            }
            catch(err){
                screen.value="Error";
            }
         }
         else if(value==="x^y"){
            exp+="**";
            screen.value=exp;
         }
        
            else{
                if(value==="sin"||value==="cos"||value==="tan"||value==="log"){
                        exp+=value+"(";
                }
                else{
                    exp+=value;
                }
                screen.value=exp;

         }
    })
})