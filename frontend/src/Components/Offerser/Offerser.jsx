
import React from "react";
import "../middle.css";
import Consti from '../../assets/vastu-23.png';

const VastuPlan = () => {
  return (
    <div className="vastu-container">
      <div className="vastu-left animate-fade">
        <img src={Consti} alt="Vastu design" className="vastu-image" />
      </div>
      <div className="vastu-right animate-slide">
        <h2>Vastu house plan</h2>
        <p>
          <strong>
            ( Necessary skills / Knowledge required to create a vastu house plan.
            Accurate direction and measurement are the primary requirements for a perfect house map)
          </strong>
        </p>

        <p>
        To create the house design per vastu shastra, it is necessary to have adequate skills in Indian vastu vidya and engineering geometry. 
       It is not that you must be an architect or civil engineer to make vastu house plans. If you have the proper knowledge of engineering geometry, 
       then you can create a home plan as per vastu.
        </p>

        <ol>
          <li><strong>Scale</strong> (True scale and reduced scale)</li>
          <li><strong>Linear measurement</strong> (By metric tape)</li>
          <li><strong>Angular measurement</strong> (By magnetic compass)</li>
          <li><strong>Geometry for drafting</strong></li>
          <li><strong>Unit of drawing and measurement</strong></li>
        </ol>

        <h3>Vastu shastra principles for house design (Vastu for house plan)</h3>
        <p>
        Indian vastu shastra has detailed descriptions of design principles, layout, measurements, ground preparation, space arrangement and planning, and spatial geometry. It can be decoded to steps of vastu for house plan. Now, how do we apply this Ancient science of architecture to design a modern house? Before creating a vastu house plan, 
                  it helps to understand the principles of vastu vidya.
        </p>
      </div>
    </div>
  );
};

export default VastuPlan;
