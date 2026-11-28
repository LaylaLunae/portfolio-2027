import Navbar from './components/navbar/Navbar';
import Router from './components/Router';


function App() {
  return (
    <>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <Router />
      </div>
    </>
  )
}

export default App
