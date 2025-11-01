import { useState } from "react";
import { useEffect } from "react";
import React from "react";
import axios from "axios";
const Fetchapi = () => {
    const [posts,setposts] = useState([])
    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/posts').then((response)=>{
            setposts(response.data);
        }).catch((error)=>{
            console.log(error)

        })
    })
    return(
        <>
            <h1>app</h1>
            <ul>
                {posts.map((post)=>{
                    <li> {post.title} </li>
                })}
            </ul>
        </>
    )
}
export default Fetchapi