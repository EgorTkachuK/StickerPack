
import React from "react";
import stickers from "../data/stickers.json";
import {
  StickerCard,
  StickerImage,
  StickerLabel ,
  Button
} from "./../styles/styles"; 

export const Stickers = ({ toChoose }) => {
  return (
    <>
      {stickers.map((sticker, idx) => (
        <StickerCard key={idx}>
          <Button onClick={() => toChoose(sticker.label)}>
            <StickerImage src={sticker.img} alt={sticker.label} />
            <StickerLabel>{sticker.label}</StickerLabel>
          </Button>
        </StickerCard>
      ))}
    </>
  );
};
