import { useState} from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState('');
  const [temperature, setTemperature] = useState(null);
  const [loading, setLoading] = useState(false);
  async function fetchTemp(city){
    try{
      setLoading(true);
    
    const URL = "https://api.open-meteo.com/v1/forecast";
    const geoResponse = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );
    //console.log("this is geoResponse")
    //console.log(geoResponse)
    const latitude =  geoResponse.data.results[0].latitude
    const longitude = geoResponse.data.results[0].longitude
    //console.log(latitude,longitude)
    // const params = {
    //   latitude,
    //   longitude,
    //   current: "temperature_2m",
    // };
    const getResponse = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`);
    console.log("this is getResponse")
    console.log(getResponse);
    setTemperature(getResponse.data.current.temperature_2m);
  }
  finally{
    setLoading(false);
  }
}

  return (
    <>
    <div style={{color: "white", background: "Grey", padding: "60px"}}>
      <h1 style={{padding: "20px"}}>Weather App</h1>
      <p style={{fontSize: "40px"}}>Local weather forecast</p>

      <p>Enter city name</p>

      <div style={{padding: "20px"}}>
        <input style={{background: "Grey"}}
          type="text"
          value= {city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>
      
      <button onClick={()=> fetchTemp(city)}>Click</button>

      {loading && <p>Loading...</p>}
      {!loading && temperature!=null && (<p style={{fontSize: "20px"}}>Temperature:{temperature}</p>)}

    </div>
    </>
  );
}

export default App;
