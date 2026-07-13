import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5>📱 MobiShop</h5>
            <p className="small">Your trusted online destination for the latest mobile phones at the best prices.</p>
          </div>
          <div className="col-md-4 mb-3">
            <h6>Quick Links</h6>
            <ul className="list-unstyled small">
              <li>Home</li>
              <li>Products</li>
              <li>My Orders</li>
              <li>Profile</li>
            </ul>
          </div>
          <div className="col-md-4 mb-3">
            <h6>Contact</h6>
            <p className="small mb-0">Email: support@mobishop.com</p>
            <p className="small">Phone: +91 98765 43210</p>
          </div>
        </div>
        <hr className="border-light" />
        <p className="text-center small mb-0">
          &copy; {new Date().getFullYear()} MobiShop. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
