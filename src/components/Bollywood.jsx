import Data from "../Data.js"
const Bollywood = () => {
    const BollywoodData = Data.filter(item => item.category==="Bollywood")
    console.log(BollywoodData)

    return (
        <div>
            {BollywoodData.map((bollydata)=>(
                <>
                <h1>bollydata.title</h1>
                <img src={bollydata.img_url}/>
                </>
            ))}
        </div>
    )
}

export default Bollywood