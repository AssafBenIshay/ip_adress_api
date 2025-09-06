import Output from './SearchOutput/Output';
    
    
export default function SearchOutput({ data }) {
    
     return(
         <div className='so-div'>
             <Output title={"IP ADDRESS"} data={data.data.ip} last={false} />
             <Output title={"LOCATION"} data={`${data.data.city} ${data.data.postal_code ? data.data.postal_code :''}`} last={false} />
             <Output title={"TIMEZONE"} data={`UTC ${data.data.timezone.utc}`} last={false} />
             <Output title={"ISP"} data={data.data.connection.org} last={true} />
         </div>
    )
}