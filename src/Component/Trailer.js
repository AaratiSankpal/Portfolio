import React, { useState } from "react";
import ReactPlayer  from 'react-player';
import movieTrailer from "movie-trailer";

function Trailer(){

    let [video,setVideo]=useState('');
    let[URL,setURL]=useState('https://www.youtube.com/');

    function submitHandler (){
        movieTrailer(video).then((response)=>{

            setURL(response)
        })
    }
    return<div>
        <h1>Movie Trailer</h1>
        <label>Search any Movie Trailer</label><br/><br/>
        <input type="text" onChange={(e)=>{setVideo(e.target.value)}}/>
        <button onClick={submitHandler}>Click</button>

        <ReactPlayer src={URL} controls={true}/>

    </div>
}export default Trailer;