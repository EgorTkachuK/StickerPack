
import styled from 'styled-components'


const Button = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;`

const StickerCard = styled.div`
margin: 20px;
  border: 5px solid black;
  width: 250px;
  height: 250px;
   border-radius: 150px;
  `

const StickerImage = styled.img`
  width: 200px;
  height: 200px;
  border-radius: 50px;
  `
const StickerLabel = styled.p`
  font-size: 16px;
  font-weight: bold;`

  const ChoiceContainer = styled.div`
  position: fixed;
  top: 50vh;
  width: 100%;
  font-size: 38px;
  font-weight: bold;`

export { Button , StickerCard , StickerImage , StickerLabel , ChoiceContainer }