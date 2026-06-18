import React from "react";
import styled from "styled-components";
import Header from "../components/Header";
import Backgroundimage from "../components/Backgroundimage";

const Container = styled.div`
  position: relative;

  .content {
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(0, 0, 0, 0.5);
    height: 100vh;
    width: 100vw;
    display: grid;
    grid-template-rows: 15vh 85vh;

   .body {
      display: flex; 
      flex-direction: column; 
      align-items: center; 
      justify-content: center; 
      gap: 1rem;
      .text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
  font-size: 2rem;

  h1 {
    padding: 0 25rem;
  }
}
      }
      .form {
        display: grid;
        grid-template-columns: 1fr 1fr;
        width: 100%;
        align-items: center;

        input {
          width: 100%;
       padding: 16px 20px;
          font-size: 16px;
          border: none;
        outline: none;
          background: white;
        color: black;

          &:focus {
            outline: none;
          }
        }

        button {
          padding: 0.5rem 1rem;
          background-color: #ff0000;
          border: none;
          cursor: pointer;
          color: white;
          border-radius: 0.2rem;
          font-weight: bolder;
          font-size: 1.05rem;
        }
      }
      button {
        padding: 0.5rem 1rem;
        background-color: #ff0000;
        border: none;
        cursor: pointer;
        color: #ffffff;
        border-radius: 0.2rem;
        font-weight: bolder;
        font-size: 1.05rem;
      }
    }
  } 
`;

export default function Signup() {
  return (
    <Container>
      <Backgroundimage />
      <Header login />
      <div className="content">
        <div className="body flex column a-center j-center">
          <div className="text flex column a-center j-center">
            <h1>Unlimited movies, TV shows and more.</h1>
            <h4>Watch anywhere. Cancel anytime.</h4>
            <h6>
              Ready to watch? Enter your email to create or restart your
               membership.
            </h6>
          </div>

          <div form className="flex a-center j-center">
            <input type="email" placeholder="Email Address" />
            <input type="password" placeholder="Password" />
            <button>Get Started</button>
          </div>
          <button>sign up</button>
        </div>
      </div>
    </Container>
  );
}
