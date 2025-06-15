import React, { useEffect, useState } from 'react'
import './PlayVideo.css'
import video1 from './../../Assets/Images/video.mp4'
import like from './../../Assets/Images/like.png'
import dislike from './../../Assets/Images/dislike.png'
import share from './../../Assets/Images/share.png'
import save from './../../Assets/Images/save.png'
import jack from './../../Assets/Images/jack.png'
import user_profile from './../../Assets/Images/user_profile.jpg'
import moment from 'moment'
import { value_converter, API_KEY } from '../../data'
const PlayVideo = ({ videoId }) => {

    const [apiData, setApiData] = useState(null)

    const fetchvideodata = async () => {
        const videodetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`
        await fetch(videodetails_url).then(res => res.json()).then(data => setApiData(data.item[0]));
    }
    useEffect(() => {
        fetchvideodata();
    }, [videoId])
    return (
        <div className="play-video">
            {/* <video src={video1} controls autoPlay muted></video> */}
            <iframe width="1003" height="564" src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <h3>{apiData ? apiData.snippet.title : "title here"}</h3>
            <div className="play-video-info">
                <p>{apiData ? value_converter(apiData.statistics.viewCount) : "45K"} views &bull; {apiData ? moment(apiData.snippet.publishedAt).fromNow() : "4 days ago"}</p>
                <div>
                    <span><img src={like} alt="" />{apiData ? apiData.statistics.likeCount : 456}</span>
                    <span><img src={dislike} alt="" />{apiData ? apiData.statistics.dislikeCount : 456}</span>
                    <span><img src={share} alt="" />{apiData ? apiData.statistics.shareCount : 456}</span>
                    <span><img src={save} alt />{apiData ? apiData.statistics.saveCount : 456}</span>
                </div>
            </div>
            <hr />
            <div className="publisher">
                <img src={jack} alt="" />
                <div>
                    <p>{apiData ? apiData.snippet.channelTitle : "Title here"}</p>
                    <span>1M Subscribers</span>
                </div>
                <button>Subscribe</button>
            </div>
            <div className="vid-description">
                <p>{apiData ? apiData.snippet.description.slice(0, 240) : "Description Here"}</p>
                <p>Subscribe AnuzStack to watch more tutorials on Machine learning.</p>
                <hr />
                <h4>{apiData ? value_converter(apiData.statistics.commentCount) : 456} Comments</h4>
                <div className="comment">
                    <img src={user_profile} alt="" />
                    <div>
                        <h3>robert drownery <span>1 day ago</span></h3>
                        <p>Big fan sir.Make more on ML.</p>
                        <div className="comment-action">
                            <img src={like} alt="" />
                            <span>244</span>
                            <img src={dislike} alt="" />

                        </div>
                    </div>
                </div>
                <div className="comment">
                    <img src={user_profile} alt="" />
                    <div>
                        <h3>robert drownery <span>1 day ago</span></h3>
                        <p>Big fan sir.Make more on ML.</p>
                        <div className="comment-action">
                            <img src={like} alt="" />
                            <span>244</span>
                            <img src={dislike} alt="" />

                        </div>
                    </div>
                </div>
                <div className="comment">
                    <img src={user_profile} alt="" />
                    <div>
                        <h3>robert drownery <span>1 day ago</span></h3>
                        <p>Big fan sir.Make more on ML.</p>
                        <div className="comment-action">
                            <img src={like} alt="" />
                            <span>244</span>
                            <img src={dislike} alt="" />

                        </div>
                    </div>
                </div>
                <div className="comment">
                    <img src={user_profile} alt="" />
                    <div>
                        <h3>robert drownery <span>1 day ago</span></h3>
                        <p>Big fan sir.Make more on ML.</p>
                        <div className="comment-action">
                            <img src={like} alt="" />
                            <span>244</span>
                            <img src={dislike} alt="" />

                        </div>
                    </div>
                </div>
                <div className="comment">
                    <img src={user_profile} alt="" />
                    <div>
                        <h3>robert drownery <span>1 day ago</span></h3>
                        <p>Big fan sir.Make more on ML.</p>
                        <div className="comment-action">
                            <img src={like} alt="" />
                            <span>244</span>
                            <img src={dislike} alt="" />

                        </div>
                    </div>
                </div>
            </div>
        </div>
        // </div>
    )
}

export default PlayVideo
