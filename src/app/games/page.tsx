import type { Metadata } from "next";
import Prose from "@/components/Prose";
import GamePreview from "@/components/GamePreview";

export const metadata: Metadata = {
  title: "The Game Parlor",
};

const games = [
  { title: "Epic TicTacToe", href: "https://epic-tic-tac-toe.linda-thelen.de/" },
  { title: "Numerical TicTacToe", href: "https://num-tic-tac-toe.linda-thelen.de/" },
  { title: "The Ball Pit", href: "https://corner.linda-thelen.de/" },
  { title: "SubsetSum", href: "https://subsetsum.linda-thelen.de/" },
  { title: "HexChess", href: "https://hex-chess.linda-thelen.de/", width: 400, height: 600 },
  { title: "Battleship", href: "https://battleship.linda-thelen.de/", width: 800, height: 500 },
];

export default function Games() {
  return (
    <Prose>
      <h1>Game Parlor</h1>
      {games.map((game) => (
        <GamePreview key={game.href} {...game} />
      ))}
    </Prose>
  );
}
