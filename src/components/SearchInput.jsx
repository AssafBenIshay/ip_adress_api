   import React from 'react';
import Arrow from '../assets/icon-arrow.svg'
    
export default function SearchInput({setIp}) {
    const [inpt,setInpt] = React.useState("")
    
    function testInput() {
        const ipv4Regex = /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;
        if (ipv4Regex.test(inpt) === true) {
            setIp(inpt)
        }
    }

    //var map = L.map('map').setView([51.505, -0.09], 13);
    
     return(
         <div className='search-bar'>
             <input
                 name='ip-input'
                 id='ip-inp'
                 type='text'
                 className='rubik4'
                 placeholder='Search for any IP address or domain'
                 onChange={(e) => setInpt(e.target.value)} value={inpt}/>
             <button className='img-btn' onClick={testInput}>
                 <img src={Arrow} />
             </button>
         </div>
    )
}