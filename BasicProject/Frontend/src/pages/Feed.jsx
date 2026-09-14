import React, { useState, useEffect } from 'react'            // useEffect is used so that our api is called only once not lagataar.
import axios from "axios"

const Feed = ()=> {
     
     const [posts, setPosts] = useState([
        {
           _id: "1",
           image:"https://ik.imagekit.io/ansh9050/image_rAGSvajRy.jpg",
           caption: "Caption hai kuch"
        }
    ])

    useEffect(()=>{
        axios.get("http://localhost:3000/posts")
        .then((res)=>{
            console.log(res.data.posts)
            setPosts(res.data.posts)
        })
    }, [])              // we passed an empty array, known as dependency array (zaruri hai)

    return(

        <section className='feed-section'>
            {
                posts.length > 0 ? (
                    posts.map( (post) => (
                    <div key = {post._id}  className='post-card'>
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <h1>No posts available</h1>
            )
            }
        </section>
    )
}

export default Feed