import React from 'react'
import './Sidebar.css'
import home from './../../Assets/Images/home.png'
import game_icon from './../../Assets/Images/game_icon.png'
import automobiles from './../../Assets/Images/automobiles.png'
import sports from './../../Assets/Images/sports.png'
import entertainment from './../../Assets/Images/entertainment.png'
import tech from './../../Assets/Images/tech.png'
import music from './../../Assets/Images/music.png'
import blogs from './../../Assets/Images/blogs.png'
import news from './../../Assets/Images/news.png'
import jack from './../../Assets/Images/jack.png'
import simon from './../../Assets/Images/simon.png'
import tom from './../../Assets/Images/tom.png'
import megan from './../../Assets/Images/megan.png'
import cameron from './../../Assets/Images/cameron.png'

const Sidebar = ({ sidebar, category, setCategory }) => {
    return (
        <div className={`sidebar ${sidebar ? "" : "small-sidebar"}`}>
            <div className="shortcut-links">
                <div className={`side-link ${category === 0 ? "active" : ""}`} onClick={() => setCategory(0)}>
                    <img src={home} alt="" />
                    <p>Home</p>
                </div>
                <div className={`side-link ${category === 20 ? "active" : ""}`} onClick={() => setCategory(20)}>
                    <img src={game_icon} alt="" />
                    <p>Gaming</p>
                </div>
                <div className={`side-link ${category === 2 ? "active" : ""}`} onClick={() => setCategory(2)}>
                    <img src={automobiles} alt="" />
                    <p>Automobiles</p>
                </div>
                <div className={`side-link ${category === 17 ? "active" : ""}`} onClick={() => setCategory(17)}>
                    <img src={sports} alt="" />
                    <p>Sports</p>
                </div>
                <div className={`side-link ${category === 24 ? "active" : ""}`} onClick={() => setCategory(24)}>
                    <img src={entertainment} alt="" />
                    <p>Entertainment</p>
                </div>
                <div className={`side-link ${category === 28 ? "active" : ""}`} onClick={() => setCategory(28)}>
                    <img src={tech} alt="" />
                    <p>Technology</p>
                </div>
                <div className={`side-link ${category === 10 ? "active" : ""}`} onClick={() => setCategory(10)}>
                    <img src={music} alt="" />
                    <p>music</p>
                </div>
                <div className={`side-link ${category === 22 ? "active" : ""}`} onClick={() => setCategory(22)}>
                    <img src={blogs} alt="" />
                    <p>Blogs</p>
                </div>
                <div className={`side-link ${category === 25 ? "active" : ""}`} onClick={() => setCategory(25)}>
                    <img src={news} alt="" />
                    <p>News</p>
                </div>
                <hr />
            </div>

            <div className="subscribed-list">
                <h3>Subscribed</h3>
                <div className="side-link">
                    <img src={jack} alt="" /><p>PewDiePie</p>
                </div>
                <div className="side-link">
                    <img src={simon} alt="" /><p>MrBeast</p>
                </div>
                <div className="side-link">
                    <img src={tom} alt="" /><p>Justin Bieber</p>
                </div>
                <div className="side-link">
                    <img src={megan} alt="" /><p>5-Minute Craft </p>
                </div>
                <div className="side-link">
                    <img src={cameron} alt="" /><p>Nas Daily</p>
                </div>
            </div>
        </div>
    )
}

export default Sidebar
// sidebar is mounted to Home.jsx