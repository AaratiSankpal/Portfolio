import React from "react";
import { useParams } from "react-router";

function User(){

let params=useParams();

let {name}=params;




    return <div>
        <h1>Hello ,This is ABC</h1>
        <h2>Hello this is{name} Page</h2>

    </div>
}export default User;