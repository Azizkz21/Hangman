import React from "react";
const KEYS = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];

interface KeyboardProps {
  activeLetter: string[];
  inActiveLetters: string[];
  addGuessedLetter: (letter: string) => void;
  disabled: boolean;
}

export default function Keyboard({
  activeLetter,
  inActiveLetters,
  addGuessedLetter,
  disabled,
}: KeyboardProps) {
  return (
    <div className="grid grid-cols-12">
      {KEYS.map((key) => {
        const isActive = activeLetter.includes(key);
        const isInactive = inActiveLetters.includes(key);
        return (
          <button
            onClick={() => addGuessedLetter(key)}
            className={`btn ${isActive ? "active" : ""} ${
              isInactive ? "inactive" : ""
            }`}
            key={key}
            disabled={isActive || isInactive || disabled}
          >
            {key}
          </button>
        );
      })}
    </div>
  );
}
