import React, { useEffect, useState } from "react";

function Tempapp() {

    const [city, setCity] = useState(null);
    const [search, setSearch] = useState('indore');

    useEffect(() => {
        const fetchApi = async () => {
            const url = `http://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric&appid=d247507cb618703b8f1022beaa44f1a6`;
            const response = await fetch(url);
            const resJson =  await response.json();
            setCity(resJson.main);
        }

       fetchApi();
    }, [search])
  return (
    <div className="box">
            <div className="wave -one"></div>
            <div className="wave -two"></div>
            <div className="wave -three"></div>
            <div className="mb-3">
                <input 
                type="search" 
                placeholder="city name"
                className="form-control"
                onChange={(event) => { setSearch(event.target.value) } } />
            </div>

            {!city ? (<h3>No data found</h3>) : (
                <div>
                    <div id="weathercon">
                        <i className="fas fa-sun" style={{color: "#eccc68"}}></i>
                        {search}, India
                    </div>

                    <div className="info">
                        <h2 className="location"><i className="fas fa-street-view" style={{color: "#fff"}}></i></h2>
                        <h1 className="temp">{city.temp}&deg;C</h1>
                        <h3 className="tempmin_max">
                        Min {city.temp_min}&deg;C | Max {city.temp_max}&deg;C
                        </h3>
                    </div>
                </div>
                
            )}
        </div>
        
    )
}

export default Tempapp;
