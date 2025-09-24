import About from './components/About'
import Footer from './components/Footer'
import Info from "./components/Info"
import Interests from './components/Interests'
import './App.css'

function App() {

  return (
    <div className='flex items-center justify-center'>
      <div className='flex items-center  w-[550px] h-[868px] bg-[#23252C] mt-10'>
        <div className='w-[317px] h-[780px] bg-[#1A1B21] ml-[116.5px] rounded-3xl overflow-hidden'>
            <Info />
            <About />
            <Interests />
            <Footer />
        </div>
      </div>
    </div>
  )
}

export default App
