
import { Component } from "react";
import { Stickers } from "./Sticker";
import { Choosing } from "./Choice";

export class StickerList extends Component {
  state = {
    chosenLabel: ""
  };

  theChoosenOne = (label) => {
      console.log("Clicked label:", label);
    this.setState({ chosenLabel: label });
  };

  render() {
    return (
      <>
        <Stickers toChoose={this.theChoosenOne} />
        <Choosing chosenLabel={this.state.chosenLabel} />
      </>
    );
  }
}