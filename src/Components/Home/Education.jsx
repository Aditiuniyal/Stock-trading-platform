import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function Education() {
  return (
    <div className="section container">
      <div className="row">
        <div className="col-6">
          <img src="/images/education.svg" alt="/" style={{width:"70%"}}/>
        </div>
       
        <div className="col-6">
          <h1 className="mb-2">Free and open market Education</h1>
          <p>
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="/"  style={{ textDecoration: "none" }}>
            Varsity <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            <FontAwesomeIcon icon={faArrowRight} />
          </a>
          <p className="mt-2">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="/" className="mb-5" style={{ textDecoration: "none" }}>
            Trading Q&A <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
