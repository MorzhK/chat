import './App.css'

import {Route, Routes} from "react-router-dom";
import LoginPage from './components/LoginPage/LoginPage.tsx'
import RegisterPage from './components/RegisterPage/RegisterPage.tsx'
import ChatPage from './components/ChatPage/ChatPage.tsx'

function App() {

    return (
        <>
            <main>
                <Routes>
                    <Route path="/" element={<LoginPage/>}/>
                    <Route path="/chat" element={<ChatPage/>}/>
                    <Route path='/register' element={<RegisterPage/>}/>

                </Routes>
            </main>
        </>
    )
}

export default App
