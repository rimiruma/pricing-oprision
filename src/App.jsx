
import { Suspense } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import PricingOptions from './components/PricingOptiions/PricingOptions'

const pricingPromise = fetch('pricingData.json')
.then(res => res.json());


function App() {

  return (
    <>
      <Navbar></Navbar>

      <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
      
        <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
      </Suspense>
      
    </>
  )
}

export default App
