import React from "react";

import bg from "./assets/bg.png"; // your forest background
import fg from "./assets/fg.png"; // transparent PNG

export default function HeroJungle() {
  return (
    <section style={styles.hero}>
      {/* Background plate */}
      <div style={{ ...styles.bg, backgroundImage: `url(${bg})` }} />

      {/* Company name (behind bushes) */}
      <h1 style={styles.title}>STAFFARI</h1>

      {/* Foreground foliage overlay */}
      <img src={fg} alt="" style={styles.fg} draggable={true} />
    </section>
  );
}

const styles = {
  hero: {
    position: "relative",
    width: "100%",
    height: "100vh",
    overflow: "hidden",
  },

  bg: {
    position: "absolute",
    inset: 0,
    backgroundSize: "cover",
    backgroundPosition: "center",
    zIndex: 0,
    transform: "scale(1.02)", // avoids tiny edge gaps
  },

  title: {
    position: "absolute",
    left: "50%",
    bottom: "200px",
    transform: "translateX(-50%)",
    margin: 0,
    padding: "0 24px",
    zIndex: 1, // below foreground bushes
    fontSize: "clamp(102px, 12vw, 186px)",
    letterSpacing: "0.02em",
    color: "#F7FFE9",
    textShadow: "0 10px 35px rgba(0,0,0,0.45)",
    whiteSpace: "nowrap",
    userSelect: "none",
  },

  fg: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    zIndex: 2, // above text
    pointerEvents: "none",
  },
};
