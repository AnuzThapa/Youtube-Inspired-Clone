import React, { useState } from 'react'
import './Home.css'
import Sidebar from '../../Components/Sidebar/Sidebar';
import Feed from '../../Components/Feed/Feed';
const Home = ({ sidebar }) => {

    const [category, setCategory] = useState(0);



    return (
        <>
            <Sidebar sidebar={sidebar} category={category} setCategory={setCategory} />
            {/* mounting sidebar in home.jsx */}
            <div className={`container ${sidebar ? "" : 'large-container'}`}>
                <Feed category={category} />
            </div>
            {/* this is called template literal */}
        </>
    )
}

export default Home


// this is home function component which is mounted to app component