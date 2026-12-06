
//import Home from './pages/Home'
// function App() {
//     return <Home />
//   }
//   export default App
// In Home.jsx, replace the word "Home" with an image and a welcome message.
import welcomeImg from '../assets/welcome.png'
function Home() {
    return (
        <div>
            <img src={welcomeImg} alt="Welcome" />
            <h1>welcome to the book explorer</h1>
        </div>
    )
}

export default Home;
