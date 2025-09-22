import React from "react";

const Basket = ({basketClass, basketText, appleCount}) => <div className={basketClass}>{basketText}
<p className="applesCount">{appleCount}</p>
</div>

export default Basket;