import type { JSX } from "react";
import Confetti from "react-confetti";

/*
CHALLENGE: Explictly type the ConfettiContainer component's return value
*/

type ConfettiContainerProps = {
  isGameWon: boolean;
  width: number;
  height: number;
};

export default function ConfettiContainer({
  isGameWon,
  width,
  height,
}: ConfettiContainerProps): JSX.Element | null {
  if (!isGameWon) {
    return null;
  } else {
    return (
      <Confetti
        width={width}
        height={height}
        recycle={false}
        numberOfPieces={1000}
      />
    );
  }
}
