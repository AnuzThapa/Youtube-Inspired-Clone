import React from 'react'
import './Navbar.css'
import logo from '../../Assets/Images/logo.png'  //go two folder up in directory one step up to reach Navbar Component folder and next step up to reach src folder where we can access assets folder
import menu_icon from '../../Assets/Images/menu.png'
import search_icon from '../../Assets/Images/search.png'
import upload_icon from '../../Assets/Images/upload.png'
import notification_icon from '../../Assets/Images/notification.png'
import profile_icon from '../../Assets/Images/user_profile.jpg'
import more_icon from '../../Assets/Images/more.png'
import { Link } from 'react-router-dom'
const Navbar = ({ setSidebar }) => {
    return (
        <nav className='flex-div'>
            <div className="nav-left flex-div">
                <img className="menu-icon" onClick={() => setSidebar(prev => prev === false ? true : false)} src={menu_icon} alt="" />
                <Link to='/'><img className='logo' src={logo} alt="" /></Link>
            </div>

            <div className="nav-middle flex-div">
                <div className="search-box flex-div">
                    <input type="text" placeholder="search" />
                    <img src={search_icon} alt="" />
                </div>
            </div>

            <div className="nav-right">
                <img src={upload_icon} alt="" />
                <img src={more_icon} alt="" />
                <img src={notification_icon} alt="" />
                <img src={profile_icon} alt="" />
            </div>
        </nav>
    )
}

export default Navbar


// navbar is directly mounted in the app component