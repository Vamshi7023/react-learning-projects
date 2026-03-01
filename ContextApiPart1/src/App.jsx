import './App.css'
import UserContextProvider from './context/UserContext'
import Login from './Components/Login'
import Profile from './Components/Profile'

function App() {
  return (
    <UserContextProvider>
      <Login></Login>
      <Profile></Profile>
    </UserContextProvider>
  )
}

export default App
