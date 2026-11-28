const request = require("request")

const forecast = require("./data1/forecast")
const geocode = require("./data1/geocode")

const country =process.argv[2]

if(!country){
   console.log("ERROR: Please provide a country name")
   process.exit(1);
}

 geocode( country , (error , data) => {
   if(error){
      console.log("ERROR: " , error);
      
      return;
   }

     forecast(data.lat , data.lon , (forecastError , forecastData) => {

      if(forecastError){
          console.log("ERROR: " , forecastError)
          return
      }

      console.log("latitude:", data.lat)
      console.log("longitude:", data.lon)
      console.log("weather:", forecastData)
   })

 })
    
 

   

   