import React from 'react'
import styled from "styled-components"
import loginImage from '../assets/login.jpg'



const Container = styled.div`
height: 100vh;
width: 100vh;

img {
height: 100vh;
width: 100vw;
}

`;

function Background() {
  return (
    <Container>
     <img src={loginImage} alt=""/>
    </Container>
  )
}

export default Background
