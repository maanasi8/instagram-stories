import React from "react";
import styled from "styled-components";
import { HeartStraight, Plus } from "phosphor-react";

const NavBarWrapper = styled.div`
  background-color: #ffffff;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  height: 34px;
`;

const NavBar = () => {
  return (
    <NavBarWrapper>
      <Plus size={20} />
      <h1>Instagram</h1>
      <HeartStraight size={20} />
    </NavBarWrapper>
  );
};

export default NavBar;
