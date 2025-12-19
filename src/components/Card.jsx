import React from 'react'
import Clock from 'react-clock';
import { useState, useEffect } from 'react';
import 'react-clock/dist/Clock.css';

const Card = ({ data }) => {

  const [value, setValue] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setValue(new Date()), 1000); // current date and time

    return () => {
      clearInterval(interval);
    };
  }, []);

  // console.log(data);
  
  if(JSON.stringify(data) !== '{}'){
    return (
    <div className='d-flex flex-column align-items-center mt-4'>
        <Clock value={value} className="my-2"/>
        <h2>{data.name}, {data.sys.country}</h2>
        <h1><img src={`https://openweathermap.org/img/w/${data.weather[0].icon}.png`} />{data.main.temp}°C</h1>
        <h4>{data.weather[0].main}</h4>
        <h5>Humidity: {data.main.humidity}%</h5>
        <h5>Visibility: {data.visibility/1000}km</h5>
    </div>
  )
  }else{
    return( <h1 className='text-center'>Loading...</h1> )
  }
}

export default Card