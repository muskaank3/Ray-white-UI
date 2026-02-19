import React from "react";
import "./App.css";
import resort1Img from "./assets/Images/resort1.jpg"
import resort2Img from "./assets/Images/resort2.jpg"
import resort3Img from "./assets/Images/resort3.jpg"
import resort4Img from "./assets/Images/resort4.jpg"
import resort5Img from "./assets/Images/resort5.jpg"
import resort6Img from "./assets/Images/resort6.jpg"
import resort7Img from "./assets/Images/resort6.jpg"

export default function App() {
  return (
   <div className="main">
     <div className="app">
      <div className="card">

        {/* Roof Shape */}
        <div className="roof">
        </div>

        {/* Brand */}
        <div className="header">
          <span className="brand">Mauli Villa</span>
        </div>

        {/* Hero Image Placeholder */}
        <div className="hero placeholder">
          <img src={resort2Img} className="hero-img"/>
          <span className="star">★</span>
          <p className="views">Most viewed villa this month</p>
        </div>

        {/* Address */}
        <div className="address">Villa Address, City, Country</div>

        {/* Title */}
        <h2 className="title">Mauli Villa<br />Profile</h2>

        {/* Stats */}
        <div className="stats">
          <div className="stat">77<br /><span>Bookings</span></div>
          <div className="stat">50<br /><span>Interested Buyers</span></div>
        </div>

        <div className="stats">
          <div className="stat">2%<br /><span>Annual Growth</span></div>
          <div className="stat">₹1.2Cr<br /><span>Median Price</span></div>
        </div>

       <div className="button-main">
         <button className="primary">Discover more</button>
       </div>

       <div className="know">
        <div>
          <div className="main3">
           <h1 className="heading-know"> DID YOU KNOW?</h1>
           <p className="know-para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur unde, ipsa nesciunt culpa veniam distinctio quis amet temporibus optio, obcaecati maiores id eius saepe, illum ipsam ab numquam doloribus repellat? </p>
        </div>
        <button className="button-know">Explore Further</button>
        </div>

        <div className="know-img">
<img src={resort1Img} className="know-img1"></img>
        </div>
       </div>

       <div className="weekend-main">
        <div className="weekend-para">Your Weekend of Inspection</div>

        <div className="weekend-calender">
          <div className="back-box">
            <div className="front-box">SAT</div>
          </div>
          <div className="back-box">
            <div className="front-box">SUN</div>
          </div>
        </div>
       </div>

       <div className="normal-box">
        <div className="normal-para">
          <h1> Mauli Villa
            <br></br>
            lonavla , pune express highway
          </h1>
        </div>
        <img src={resort7Img} className="normal-img"/>
       </div>

       <div>
        <h1 className="below-head">Have you inspected the below</h1>

 <div className="grid-box">
  <div className="box">
    <img src={resort3Img}className="box" />
  </div>
  <div className="box">
    <img src={resort4Img}className="box" />
  </div>
  <div className="box">
    <img src={resort5Img}className="box" />
  </div>
  <div className="box">
     <img src={resort6Img}className="box" />
  </div>
</div>

       </div>

      


       

       

        
      </div>
    </div>
   </div>
  );
}
