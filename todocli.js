import { stdin } from "process";
import readline from "readline";
const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
});
const todos = []
const showmenu=()=>{
    console.log("\n1. Add a task:");
    console.log("2.view Tasks:");
    console.log("3.exit");
    rl.question("choose an option: ",handleInput)
}
const handleInput = (option)=>{
    if(option==="1"){
        rl.question("enter the task: ",(task)=>{
            todos.push(task);
            console.log("Task Added: ",task);
            showmenu();
        })
    }
    else if(option==="2"){
        if(todos.length===0){
            console.log("no task available");
        }else{
            console.log("\n Your Todo lists: ");
            todos.forEach((task,index)=>{
                console.log(`${index+1}. ${task}`);
            })
        }
        showmenu();
    }
    else if(option==="3"){
        console.log("Exiting from todo....");
        rl.close();
    }else{
        console.log("invalid option. please try again");
        showmenu();
    }
}
showmenu();