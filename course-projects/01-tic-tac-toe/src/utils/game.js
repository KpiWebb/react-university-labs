export const WINNING_COMBINATIONS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

export function getActivePlayer(turns) {
    return turns.length % 2 === 0 ? 'X' : 'O';
}

export function getGameBoard(turns) {
    const board = Array(9).fill(null);

    for (const turn of turns) {
        board[turn.square] = turn.player;
    }

    return board;
}

export function getWinner(board) {
    for (const combination of WINNING_COMBINATIONS) {
        const [a, b, c] = combination;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            return {
                player: board[a],
                combination,
            };
        }
    }

    return null;
}