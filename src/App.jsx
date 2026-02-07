import { useState } from "react";
import "./App.css";
import insideImage from "./assets/flowers.png";
import confetti from "canvas-confetti";

function App() {
  const positions = [
    { x: 10, y: 10 },
    { x: 75, y: 15 },
    { x: 15, y: 75 },
    { x: 70, y: 80 },
    { x: 45, y: 5 },
    { x: 40, y: 85 },
    { x: 5, y: 45 },
    { x: 80, y: 40 },
    { x: 50, y: 50 },
    { x: 25, y: 30 },
    { x: 60, y: 65 },
    { x: 5, y: 5 },
  ];

  const [posIndex, setPosIndex] = useState(0);
  const [isMoved, setIsMoved] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  const rotatePosition = () => {
    setPosIndex((prev) => (prev + 1) % positions.length);
    setIsMoved(true);
  };

  const triggerFireworks = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = {
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      zIndex: 1000,
    };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  const handleYesClick = async () => {
    const confirmed = window.confirm("Are you sure? 💖");
    if (confirmed) {
      // 1. Trigger visual changes immediately
      setIsAccepted(true);
      triggerFireworks();

      // 2. Send the email notification
      try {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: "8c78a7a7-8b02-4414-9e69-7339df9e5df0",
            subject: "New Valentine Response!",
            message: "She said YES! 💖",
          }),
        });
        alert("Confirmation sent! 🥰");
      } catch (error) {
        console.error("Email failed to send", error);
      }
    }
  };

  return (
    <div className="mainDiv">
      <div className="insideDiv">
        <img src={insideImage} className="flowerImg" alt="flowers" />
        <h1>
          {isAccepted
            ? "Yay! See you on the 14th! ❤️"
            : "Will you be my Valentine?"}
        </h1>

        <div className="buttonArea">
          <div className="buttonWrapper">
            {!isAccepted && (
              <button className="yesBtn" onClick={handleYesClick}>
                Yes 💖
              </button>
            )}
          </div>

          <div className="buttonWrapper">
            {!isAccepted && (
              <button
                className="noBtn"
                style={
                  isMoved
                    ? {
                        position: "absolute",
                        left: `${positions[posIndex].x}%`,
                        top: `${positions[posIndex].y}%`,
                      }
                    : {
                        position: "relative",
                      }
                }
                onMouseEnter={rotatePosition}
                onTouchStart={rotatePosition}
              >
                No 😼
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
