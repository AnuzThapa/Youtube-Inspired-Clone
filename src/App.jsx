import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Homepage/Home';
import Video from './Pages/Video/Video';

const App = () => {

  const [sidebar, setSidebar] = useState(true)

  return (
    <div>
      <Navbar setSidebar={setSidebar} />
      <Routes>
        <Route path='/' element={<Home sidebar={sidebar} />} />
        <Route path='/video/:categoryId/:videoId' element={<Video />} />
      </Routes>
    </div>
  )
}

export default App























// npm create vite@latest
// npm install
// npm run dev


// map navbar component in app component
// we write the html in the component jsx file that is to be returned to the app component




// this is the main app component app.jsx
// npm install react-router-dom
// npm install moment


// make a tree of components folder and create a css and component jsx file for each
//    ./  current directory reached (now acess any file or folder in it)
//    ../ one step up in directory
//    ../../ two steps up in directory