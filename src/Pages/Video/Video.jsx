import React from 'react'
import './Video.css'
import PlayVideo from '../../Components/PlayVideo/PlayVideo'
import Recommended from '../../Components/Recommended/Recommended'
import { useParams } from 'react-router-dom'
const Video = () => {

    const { videoId, categoryId } = useParams();
    // this extracts the video and category id from the route url in app.jsx
    return (
        <div>
            <div className="play-container">
                <PlayVideo videoId={videoId} />
                <Recommended />
            </div>
        </div>
    )
}

export default Video


// in react implement every part of website as a component