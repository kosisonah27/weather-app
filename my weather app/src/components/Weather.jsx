import './weather.css'
import search_icon from '../assets/search2.png'
import cloud_icon from '../assets/cloud.png'
import drizzie_icon from '../assets/drizzie.png' 
import humidity_icon from '../assets/humidity.png'
import rain_icon from '../assets/rain.png'
import sun_cloud_icon from '../assets/sun_cloud.png'


const Weather = () => {

      const search = async ()=>{
        try {
           const url = `https://api.openweathermap.org/data/2.5/weather?q={city name}&appid=${import.meta}`; 
        } catch (error) {
            
        }
      }



    return (
        <div className='weather'>
            <div className='search-bar'>
                <input type="text" placeholder='Search' />
                <img src={search_icon} alt="" width=
                    {30} height={30} />
            </div>
            <img src={sun_cloud_icon} alt="" className='weather-icon' width={70} height={70}/>
            <p className='temperature'>16c</p>
            <p className='location'>london</p>
            <div className="weather-data">
                <div className="col">
                    <img src={humidity_icon} alt="" width={90} height={90}/>
                    <div>
                        <p>91 %</p>
                        <span>Humidity</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Weather
