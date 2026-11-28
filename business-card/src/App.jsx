import './App.css'
import Info from './components/info'
import About from './components/About'
import Intrests from './components/Intrests'
import Footer from './components/footer'

function App() {

  return (
    <>
    <div className='main-container'>
      <Info />
      <About />
      <Intrests />
      <Footer />
    </div>
    </>
  )
}

export default App
