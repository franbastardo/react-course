import { WINNER_COMBOS } from "../components/constants";

export const checkWinner = (boardTocheck: (string | null)[]) => {
    for (const combo of WINNER_COMBOS) {
        const [a, b, c] = combo;
        if (
            boardTocheck[a] &&
            boardTocheck[a] === boardTocheck[b] &&
            boardTocheck[a] === boardTocheck[c]
        ) {
            return boardTocheck[a];
        }
    }
    return null;
};

export const checkEndGame = (newBoard: (string | null)[]) => {
    return !newBoard.includes(null)
}