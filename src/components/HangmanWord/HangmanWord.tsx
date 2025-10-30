import React from "react";

interface HangmanWordProps {
  getRandomWord: string;
  guessedLetters: string[];
  reveal: boolean;
}

export default function HangmanWord({
  getRandomWord,
  guessedLetters,
  reveal = false,
}: HangmanWordProps) {
  return (
    <div className="flex gap-10 mb-16 font-mono font-bold uppercase text-8xl">
      {getRandomWord.split("").map((letter, i) => (
        <span className="border-b-4 border-black" key={i}>
          <span
            className={`${
              guessedLetters.includes(letter) || reveal ? "visible" : "invisible"
            } ${
              !guessedLetters.includes(letter) && reveal
                ? "text-red-600"
                : "text-black"
            }`}
          >
            {letter}
          </span>
        </span>
      ))}
    </div>
  );
}
