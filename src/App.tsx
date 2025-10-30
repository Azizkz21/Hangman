import { useCallback, useEffect, useState } from "react";
import HangmanDrawing from "./components/HangmanDrawing/HangmanDrawing";
import HangmanWord from "./components/HangmanWord/HangmanWord";
import Keyboard from "./components/Keyboard/Keyboard";
import Layout from "./components/Layout/Layout";
import words from "./wordList.json";

function getWord() {
  return words[Math.floor(Math.random() * words.length)];
}

export default function App() {
  const [randomWord, setRandomWord] = useState(getWord);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const inCorrectLetters = guessedLetters.filter(
    (letter) => !randomWord.includes(letter)
  );

  const isLoser = inCorrectLetters.length >= 6;
  const isWinner = randomWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));

  const addGuessedLetter = useCallback(
    (letter: string) => {
      if (guessedLetters.includes(letter) || isLoser || isWinner) return;
      setGuessedLetters((current) => [...current, letter]);
    },
    [guessedLetters, isLoser, isWinner]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key;
      if (!key.match(/^[a-z]/)) return;
      e.preventDefault();
      addGuessedLetter(key);
    };

    document.addEventListener("keypress", handler);
    return () => {
      document.removeEventListener("keydown", handler);
    };
  }, [addGuessedLetter]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key;
      if (key !== "Enter") return;
      e.preventDefault();
      setGuessedLetters([]);
      setRandomWord(getWord());
    };
    document.addEventListener("keypress", handler);
    return () => {
      document.removeEventListener("keydown", handler);
    };
  }, [addGuessedLetter]);

  console.log(randomWord);
  return (
    <>
      <Layout isLoser={isLoser} isWinner={isWinner}>
        <HangmanDrawing numLetters={inCorrectLetters.length} />
        <HangmanWord
          reveal={isLoser}
          getRandomWord={randomWord}
          guessedLetters={guessedLetters}
        />
        <Keyboard
          disabled={isWinner || isLoser}
          activeLetter={guessedLetters.filter((letter) =>
            randomWord.includes(letter)
          )}
          inActiveLetters={inCorrectLetters}
          addGuessedLetter={addGuessedLetter}
        />
      </Layout>
    </>
  );
}
