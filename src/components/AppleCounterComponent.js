import React, {useState} from "react";
import Button from "./ButtonComponent";
import Basket from "./BasketComponent";

const LeftArrow = new URL("../assets/left-arrow.png", import.meta.url).href;
const RightArrow = new URL("../assets/right-arrow.png", import.meta.url).href;


 const AppleCounterComponent = () => {
    const [leftApples, setLeftApples] = useState(10);
    const [rightApples, setRightApples] = useState(0);
    const [error, setError] = useState("");

    const rightBtnClick = () => {
       if(leftApples>0){
        setLeftApples(leftApples-1);
        setRightApples(rightApples+1);
           setError(""); // clear error
       } 
       else{
        console.log("leftApples ", leftApples);
        setError("No more apples on left side to share");
        setTimeout(()=>setError(""), 3000);
       }
    }

const leftBtnClick = () => {
       if(rightApples>0){
        setRightApples(rightApples-1);
        setLeftApples(leftApples+1);
        setError("");
       } 
       else{
        console.log("rightApples ", rightApples);
         setError("No more apples on right side to share");
         setTimeout(()=>setError(""), 3000);
       }
    }

 return (
    <>
 <div className="basketContainer">
    <Basket basketClass="basket1" basketText="Basket 1" appleCount={leftApples} />
    <Button style={{textAlign:'center', display:'inline-grid', background:'#09876467'}}
      btnClass={`leftBtn ${rightApples === 0 ? "disabled": ""}`}
      clickHandler={leftBtnClick}
      children={<>
      <img src={LeftArrow} alt=""  loading="lazy" ></img>
      Left arrow
      </>}
      />
    
    <Button style={{textAlign:'center', display:'inline-grid', background:'#34567890'}}
      btnClass={`rightBtn ${leftApples === 0 ? "disabled" : ""}`}
      clickHandler={rightBtnClick}
    >{<img src={RightArrow} alt=""  loading="lazy" ></img>} Right arrow</Button>
    <Basket basketClass="basket2" basketText="Basket 2" appleCount={rightApples} />
  </div>
  <div className={`error ${error ?"show": ""}`}>{error}</div>
</>)
}

export default AppleCounterComponent;