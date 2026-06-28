import React from "react";
import { motion } from "framer-motion";
import styles from "./Header.module.css";
import logo from "../../assests/logo.png";
import { FaSearch } from "react-icons/fa";
import Zinger from "../../assests/Zinger.jpg";
import Roll from "../../assests/Roll.jpg";
import Pizza from "../../assests/Pizza.jpg";
const Header = () => {
  const NavLinks = [
    "Home",
    "About",
    "Newspaper",
    "Partners",
    "Contact",
    "Career",
  ];

  return (
    <div>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
      >
        <div className={styles.container}>
          <motion.div
            className={styles.logo}
            whileHover={{ scale: 1.05, rotate: -2 }}
          >
            <img src={logo} alt="" />
          </motion.div>

          <nav>
            {NavLinks.map((links, ind) => (
              
              <motion.a
              key={ind}
                className={styles.navlink}
                whileHover={{ scale: 1.1, color: "#6c63ff" }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: ind * 0.1 }}
              >
                {links}
              </motion.a>
            ))}
          </nav>

          <div className={styles.search}>
            <button>Search</button>
            <FaSearch className={styles.searchicon} />
          </div>
        </div>
      </motion.header>

      <section className={styles.midtxt}>
        <h1>Hot Deals & Offers</h1>
        <p>Limited time discounts-don't miss out!</p>
      </section>

      <div className={styles.deals}>
        <div className={styles.deal1}>
          <div style={{ borderRadius: "50%" }}>
            <img src={Zinger} alt="" />
          </div>

          <div className={styles.offer}>
            <span
              style={{ color: "white", fontWeight: "bolder", fontSize: "18px" }}
            >
              {" "}
              Deal 1
            </span>

            <span>
              {" "}
              <del style={{ color: "white" }}>Rs 1200</del>{" "}
              <span style={{ color: "#ff5252", fontSize: "30px" }}>
                Rs 999
              </span>{" "}
            </span>
          </div>

          <div className={styles.items}>
            <span style={{ color: "white" , marginTop : "10px" }}>📦 WHAT'S INCLUDED</span>

            <ul>
              <li>➤ 1 Jumbo Zinger Burger</li>
              <li>➤ 1 Mayo Role</li>
              <li>➤ 1 Fries Box</li>
              <li>➤ 1 Coleslaw</li>
            </ul>
          </div>
        </div>

        <div className={styles.deal1}>
          <div style={{ borderRadius: "50%" }}>
            <img src={Pizza} alt="" />
          </div>

          <div className={styles.offer}>
            <span
              style={{ color: "white", fontWeight: "bolder", fontSize: "18px" }}
            >
              {" "}
              Deal 2
            </span>

            <span>
              {" "}
              <del style={{ color: "white" }}>Rs 2400</del>{" "}
              <span style={{ color: "#ff5252", fontSize: "1.6rem" }}>
                Rs 1999
              </span>{" "}
            </span>
          </div>

          <div className={styles.items}>
            <span style={{ color: "white" , marginTop : "10px" }}>📦 WHAT'S INCLUDED</span>

            <ul>
              <li>➤ 1 Jumbo Zinger Burger</li>
              <li>➤ 1 Mayo Role</li>
              <li>➤ 1 Fries Box</li>
              <li>➤ 1 Coleslaw</li>
            </ul>
          </div>
        </div>

        <div className={styles.deal1}>
          <div style={{ borderRadius: "50%" }}>
            <img src={Roll} alt="" />
          </div>

          <div className={styles.offer}>
            <span
              style={{ color: "white", fontWeight: "bolder", fontSize: "18px" }}
            >
              {" "}
              Deal 3
            </span>

            <span>
              {" "}
              <del style={{ color: "white" }}>Rs 1800</del>{" "}
              <span style={{ color: "#ff5252", fontSize: "1.6rem" }}>
                Rs 1599
              </span>{" "}
            </span>
          </div>

          <div className={styles.items}>
            <span style={{ color: "white" , marginTop : "10px" }}>📦 WHAT'S INCLUDED</span>

            <ul>
              <li>➤ 1 Jumbo Zinger Burger</li>
              <li>➤ 1 Mayo Role</li>
              <li>➤ 1 Fries Box</li>
              <li>➤ 1 Coleslaw</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
