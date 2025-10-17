import "./FeaturesSection.css"
import Playtime from "../Playtime/Playtime.js"
import NewWaysToConnect from "../NewWaysToConnect/NewWaysToConnect.js"


const FeaturesSection=()=>{
    return(
        <div className="features-section-container">
            <Playtime/>
            <NewWaysToConnect/>
        </div>
    )
}

export default FeaturesSection