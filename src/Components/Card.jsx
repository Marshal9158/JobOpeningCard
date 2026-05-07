import { Bookmark } from "lucide-react";
import React from "react";

const Card = (props) => {


  return (
      <div className="card">
        
        {/* Top Section */}
        <div className="top">
          <img src={props.brandLogo} alt={`${props.company} logo`} />
          <button className="save-btn">
            Save <Bookmark size={14} />
          </button>
        </div>

        {/* Center Section */}
        <div className="center">
          <h3>
            {props.company} <span>{props.datePosted}</span>
          </h3>
          <h2>{props.post}</h2>
        </div>

        {/* Job Info */}
        <div className="tags">
          <h4>{props.tag1}</h4>
          <h4>{props.tag2}</h4>
        </div>

        {/* Bottom Section */}
        <div className="bottom">
          <div>
            <h3>{props.salary}</h3>
            <p>{props.location}</p>
          </div>
          <button className="apply-btn">Apply Now</button>
        </div>

      </div>
  );
};

export default Card;