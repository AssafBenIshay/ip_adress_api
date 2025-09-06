

export default function Output({ title, data,last}) {

    return (
        <div className={`output ${last?'last':''}`}>
                <p className='rubik7'>{title}</p>
                <h2 className='rubik5'>{data}</h2>
        </div>
    )
}