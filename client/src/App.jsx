import {Routes} from "react-router-dom";
import {useAuth} from "./context/AuthContext"
import LandingPage from "./pages/LandingPage.jsx" 

function App() {
  const {user,loading} = useAuth();

  if(loading) {
    return <p>Loading...</p>
  }

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Routes path="/" element={<LandingPage/>}/>
      </Routes>
    </Router>
  )
}

export default App
