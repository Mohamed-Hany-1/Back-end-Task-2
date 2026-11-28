const request = require("request")

const forecast =(latitude , longtitude , callback) =>{


const url = "https://api.weatherapi.com/v1/current.json?key=43faab1538ad4f4c85c195516262711&q=" + latitude + "," + longtitude

request ({url , json : true} , (error , response) => {
    
    if(error){
      callback ( "UNABLE TO CONNECT WEATHER API SERVICE" , undefined)
    }
        else if (response.body.error){
            callback (response.body.error.message , undefined)
        }
        else {
           callback (undefined , response.body.location.name + " it is " + response.body.current.condition.text
            + " " + "and temp is:" + response.body.current.temp_c) 
        }
 })

   }
   
   module.exports = forecast