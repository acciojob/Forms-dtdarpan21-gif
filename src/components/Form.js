import React from "react";
import Card from "./card";

function Form() {
    return (
        <Card>
            <form id ="info-form">
                <h2> Basic Form</h2>
                <input 
                type = "text"
                id = "full_name"
                placeholder = "Full Name"   
                />

                <input 
                type = "email"
                id = "email"
                placeholder = "Email"   
                />

                <input 
                type = "password"
                id = "password"
                placeholder = "Password"   
                />

                <button type = "submit">Submit</button>
            </form>
        </Card>
    );
}
export default Form;