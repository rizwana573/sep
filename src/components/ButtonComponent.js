import React from "react";

const Button = (props) =>{
return (<button className={props.btnClass} onClick={props.clickHandler} style={props.style}>
    {props.children}
</button>);
};


export default Button;