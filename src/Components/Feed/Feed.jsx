import React, { useEffect, useState } from 'react'
import './Feed.css'
import thumbnail1 from '../../Assets/Images/thumbnail1.png'
import thumbnail2 from '../../Assets/Images/thumbnail2.png'
import thumbnail3 from '../../Assets/Images/thumbnail3.png'
import thumbnail4 from '../../Assets/Images/thumbnail4.png'
import thumbnail5 from '../../Assets/Images/thumbnail5.png'
import thumbnail6 from '../../Assets/Images/thumbnail6.png'
import thumbnail7 from '../../Assets/Images/thumbnail7.png'
import thumbnail8 from '../../Assets/Images/thumbnail8.png'
import { Link } from 'react-router-dom'
import { API_KEY, value_converter } from '../../data'
import moment from 'moment'
const Feed = ({ category }) => {
    // this will be performed asynchronously in background
    const [data, setData] = useState([]);
    const fetchdata = async () => {
        const videolist_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`
        await fetch(videolist_url).then(response => response.json()).then(data => setData(data.items))
    }
    useEffect(() => {
        fetchdata();
    }, [category])

    // when the category value gets updated this useEffect hook should be envoked.
    return (
        <div className="feed">
            {data.map((item, index) => (
                <Link to={`/video/${item.snippet.categoryId}/${item.id}`} className="card">
                    {/* when we tap in this video div the link will envoke video component in app.jsx */}
                    {/* when the video path url gets this url in app.jsx the video component will be rendered. */}
                    <img src={item.snippet.thumbnails.medium.url} alt="" />
                    <h2>{item.snippet.title}</h2>
                    <h3>{item.snippet.channelTitle}</h3>
                    <p>{value_converter(item.statistics.viewCount)} views &bull;{moment(item.snippet.publishedAt).fromNow()}</p>
                </Link>
            )
            )}


            {/* <div className="card">
                <img src={thumbnail2} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail3} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail4} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail5} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail6} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail7} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail8} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail1} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail2} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail3} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail4} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail5} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail6} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail7} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div>
            <div className="card">
                <img src={thumbnail8} alt="" />
                <h2>Best channel to learn the web development</h2>
                <h3>AnuzStack</h3>
                <p>15k views &bull;2 days ago</p>
            </div> */}
        </div>



    )
}

export default Feed
