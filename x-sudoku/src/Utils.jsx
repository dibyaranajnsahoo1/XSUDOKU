export function validateRows(board, res) {
    for (let i = 0; i < 9; i++) {
        const map = new Map();
        for (let j = 0; j < 10; j++) {
            map.set(j, []);
        }

        //console.log(map);
        for (let j = 0; j < 9; j++) {
            if (parseInt(board[i][j]))
                map.get(parseInt(board[i][j])).push([i, j]);
        }

        for (let j = 1; j < 10; j++) {
            if (map.get(j).length > 1) {
                map.get(j).forEach(([x, y]) => {
                    res.add(JSON.stringify([x, y]));
                });
            }
        }
    }
}

export function validateCols(board, res) {
    for (let i = 0; i < 9; i++) {
        const map = new Map();
        for (let j = 0; j < 10; j++) {
            map.set(j, []);
        }

        for (let j = 0; j < 9; j++) {
            if (parseInt(board[j][i]))
                map.get(parseInt(board[j][i])).push([j, i]);
        }

        for (let j = 1; j < 10; j++) {
            if (map.get(j).length > 1) {
                map.get(j).forEach(([x, y]) => {
                    res.add(JSON.stringify([x, y]));
                });
            }
        }
    }
}

export function validateSubGrids(board, res) {

    for (let i = 0; i < 9; i += 3) {
        for (let j = 0; j < 9; j += 3) {
            const map = new Map();
            for (let k = 0; k < 10; k++) {
                map.set(k, []);
            }

            for (let l = i; l < i + 3; l++) {
                for (let m = j; m < j + 3; m++) {
                    if (parseInt(board[l][m]))
                        map.get(parseInt(board[l][m])).push([l, m]);
                }
            }

            for (let j = 1; j < 10; j++) {
                if (map.get(j).length > 1) {
                    map.get(j).forEach(([x, y]) => {
                        res.add(JSON.stringify([x, y]));
                    });
                }
            }

        }
    }
}