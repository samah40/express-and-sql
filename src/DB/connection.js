const mysql2=require("mysql2");
const connection  = mysql2.createConnection({
    host:"127.0.0.1",
    database:"retail_store",
    user:"root",
    password:""
})
const checkConnectionDB=()=>{
    connection.connect((err)=>{
    if(err){
        console.log("db is error",err);
        
    }else{
        console.log("db is connection");
        
    }
})
}
 
module.exports={
    connection,checkConnectionDB
}