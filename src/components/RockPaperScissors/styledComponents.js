import styled from 'styled-components'

export const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #223a5f;
  min-height: 100vh;
`

export const ResultContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border: 2px solid #ffffff;
  border-radius: 10px;
  width: 65%;
  margin-top: 60px;
`
export const Option = styled.h1`
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: 700;
  color: #ffffff;
`

export const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
`
export const ScoreContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-left: 30px;
  padding-right: 30px;
  border-radius: 10px;
  background-color: #ffffff;
`
export const ScorePhrase = styled.p`
  color: #223a5f;
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: 700;
`
export const ScoreNumber = styled.p`
  color: #223a5f;
  font-size: 28px;
  font-family: 'Roboto';
  font-weight: 700;
`
export const GameViewContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 65%;
  height: 60vh;
`

export const GameOptionsList = styled.ul`
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  max-width: 480px;
  padding-left: 0px;
  margin-left: 0px;
  flex-wrap: wrap;
`
export const TriggerButton = styled.button`
  background-color: #ffffff;
  font-size: 15px;
  font-weight: 400;
  font-family: 'Roboto';
  color: #223a5f;
  outline: none;
  cursor: pointer;
  padding: 8px 15px 8px 15px;
  margin: 8px;
  border: none;
  border-radius: 4px;
`
export const PopupContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`
export const CloseButton = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  outline: none;
`
export const PopUpImage = styled.img`
  width: 90%;
  align-self: center;
`
export const PopUpBody = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px;
`
export const GameResultViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 560px;
`
export const SelectedOptionsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 80%;
  max-width: 600px;
`
export const GameUserOptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
export const GameParticipantText = styled.p`
  color: #ffffff;
  font-size: 20px;
  font-weight: 700;
  font-family: 'Roboto';
`

export const GameParticipantChoiceImage = styled.img`
  width: 170px;
  height: 170px;
`
export const ResultText = styled.p`
  color: #ffffff;
  font-size: 24px;
  font-family: 'Roboto';
  text-align: center;
  font-weight: 700;
`

export const PlayAgainButton = styled.button`
  align-self: center;
  background-color: #ffffff;
  color: #223a5f;
  font-size: 15px;
  font-family: 'Roboto';
  font-weight: 400;
  padding: 8px 15px 8px 15px;
  margin: 8px;
  border: none;
  border-radius: 4px;
  outline: none;
  cursor: pointer;
`
