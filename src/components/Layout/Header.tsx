import React from "react";
interface HeaderProps {
  isLoser: boolean;
  isWinner: boolean;
}
export default function Header({ isLoser, isWinner }: HeaderProps) {
  return (
    <div className="relative flex justify-center mx-auto my-0 mb-10 w-desk">
      {isLoser && "Nice try - Refresh to try again"}
      {isWinner && "Winner! - Refresh to try again"}
    </div>
  );
}
