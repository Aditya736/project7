/*function sum(a,b){
    console.log(a+b);
}

function calculator(a,b,sum){
    sum(a,b);
}
calculator(1,2,sum);
*/
//call back hell example
/*
function getData(dataId, getData){
    setTimeout(() => {
    console.log("data",dataId);
    if(getData){
        getData();
    }
    },2000)
}

getData(1,()=>{
    getData(2, ()=>{
    getData(3);
    });
});
*/

//Promise example

function getData(dataId,getNextData){
         return new Promise((resolve,reject)=>{
            setTimeout(()=>{
                console.log("data", dataId);
                if(getNextData){
                    getNextData();
                }
                
            },5000);
         });
}