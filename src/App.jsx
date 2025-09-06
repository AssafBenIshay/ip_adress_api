import React from 'react'
import './App.css'
import SearchInput from './components/SearchInput'
import SearchOutput from './components/SearchOutput'
import { MapContainer, TileLayer, Marker,useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { Icon } from 'leaflet'
import LocIcon from './assets/icon-location.svg'

function App() {
  const [locationData, setLocationData] = React.useState(null);
  const [error, setError] = React.useState(null);
  const [ip, setIp] = React.useState("")

  function RecenterMap({ lat, lng }) {
    const map = useMap()

    React.useEffect(() => {
      if (lat && lng) {
        map.setView([lat, lng], map.getZoom())
      }
    }, [lat, lng, map])

    return null
  }

  React.useEffect(() => {
    var endPointMe = ""
    if (!ip) {
      endPointMe = "https://api.ipwho.org/me"
      fetchIPData(endPointMe)
    } else {
      endPointMe = `https://api.ipwho.org/ip/${ip}?format=json`
      fetchIPData(endPointMe)

    }
    async function fetchIPData(endPointMe) {
      try {
        // Create a Request object
        const request = new Request(endPointMe, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
        });

        // Fetch the data using the Request object
        const response = await fetch(request);

        // Check if the response is OK
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // Parse the response
        const data = await response.json();

        // Store the data in state
        setLocationData(data);
        console.log("location data :", { data });

      } catch (err) {
        setError(err.message);
      }
    };

  }, [ip]);

  const cIcon = new Icon({
    iconUrl: LocIcon,
    iconSize: [48, 56]
  })


  return (

    <div className='app'>
      <h1 className='rubik5'>IP Address Tracker</h1>
      <SearchInput setIp={setIp} />
      {error && <p>Error: {error}</p>}
      {
        locationData ? (
          <>
            <SearchOutput ip={ip} data={locationData} />
            <div className='map'>
              <MapContainer
                center={[locationData.data.latitude, locationData.data.longitude]} zoom={13} >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[locationData.data.latitude, locationData.data.longitude]} icon={cIcon}></Marker>
                <RecenterMap lat={locationData.data.latitude} lng={locationData.data.longitude} />
              </MapContainer>
            </div>
          </>
        ) : (
          <h1>Loading...</h1>
        )
      }



    </div>
  )
}

export default App
