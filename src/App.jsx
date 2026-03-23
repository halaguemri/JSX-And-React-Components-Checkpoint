import React from "react";
import { Card, Container } from "react-bootstrap";
import Name from "./Name.jsx";
import Price from "./Price.jsx";
import Description from "./Description.jsx";
import Image from "./Image.jsx";

const firstName = "John"; // Change to empty string to test default message

function App() {
  return (
    <Container className="mt-5" style={{ maxWidth: "400px" }}>
      <Card>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="mt-3 text-center">
        {firstName ? (
          <>
            <p>Hello, {firstName}!</p>
            <img
              src="/assets/images/avatar.png" // Place in public/assets/images
              alt="avatar"
              style={{ width: "50px", borderRadius: "50%" }}
            />
          </>
        ) : (
          <p>Hello, there!</p>
        )}
      </div>
    </Container>
  );
}

export default App;