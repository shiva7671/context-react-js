import "./App.css"
import {Component} from "react"
import Header from "./components/Header/Header.js"
import LandingSection from"./components/LandingSection/LandingSection.js"
import FeaturesSection from "./components/FeaturesSection/FeaturesSection.js"
import LanguageContext from "./context/LanguageContext.js"
class App extends Component{
  state={activeLanguage:"EN"}
  changeLanguage=(activeLanguage)=>{
    this.setState({activeLanguage})
  }
  render(){
    const {activeLanguage}=this.state
    return(
      <LanguageContext.Provider value={{
        activeLanguage,
        changeLanguage:this.changeLanguage
      }}>
        <Header/>
        <LandingSection/>
        <FeaturesSection />
      </LanguageContext.Provider>
    )
}
}
export default App