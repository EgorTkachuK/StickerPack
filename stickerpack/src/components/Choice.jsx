
import React, { Component } from "react";
import {
  ChoiceContainer
} from "./../styles/styles"; 
export class Choosing extends Component {
  render() {
    const { chosenLabel } = this.props;
    return (
      <ChoiceContainer>
        {chosenLabel
          ? `Your Sitcker: ${chosenLabel}`
          : "Click a sticker to make your choice"}
      </ChoiceContainer>
    );
  }
}
