import React, {useState} from "react";
import Button from "./ButtonComponent";
import Basket from "./BasketComponent";
import styles from "../css/AppleCounter.module.css";

const LeftArrow = new URL("../assets/left-arrow.png", import.meta.url).href;
const RightArrow = new URL("../assets/right-arrow.png", import.meta.url).href;


 const AppleCounterComponent = () => {
    const [leftApples, setLeftApples] = useState(10);
    const [rightApples, setRightApples] = useState(0);
    const [error, setError] = useState("");

    const rightBtnClick = () => {
       if(leftApples>0){
        setLeftApples((leftApples)=> leftApples-1);
        setRightApples((rightApples)=>rightApples+1);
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
        setRightApples((rightApples) => rightApples-1);
        setLeftApples((leftApples)=>leftApples+1);
        // setRightApples((rightApples) => rightApples-1);
        // setLeftApples((leftApples)=>leftApples+1);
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
    <Basket basketClass={"basket1 " + styles.redBasket} basketText={leftApples === 0 ? "Basket 1 is empty" : leftApples === 10 ? "Basket 1 is full" : leftApples > 5 ?"Basket 1 is half full": "Basket 1"} appleCount={leftApples + " apples" }/>
    <Button style={{textAlign:'center', display:'inline-grid', background:'#09876467', borderRadius:8}}
      btnClass={`leftBtn ${rightApples === 0 ? "disabled": ""}`}
      clickHandler={leftBtnClick}
      children={<>
      <img src={LeftArrow} alt=""  loading="lazy" ></img>
      Left arrow
      </>}
      />
    
    <Button style={{textAlign:'center', display:'inline-grid', background:'#34567890', borderRadius:8}}
      btnClass={`rightBtn ${leftApples === 0 ? "disabled" : ""}`}
      clickHandler={rightBtnClick}
    >{<img src={RightArrow} alt=""  loading="lazy" ></img>} Right arrow</Button>
    <Basket basketClass={"basket2 " + styles.greenBasket} basketText={rightApples===0 ? "Basket 2 is empty": rightApples>5 ? "Basket 2 is half full" : "Basket 2"} appleCount={rightApples + " apples"} />
  </div>
  <div className={`error ${error ?"show": ""}`}>{error}</div>
</>)
}

export default AppleCounterComponent;