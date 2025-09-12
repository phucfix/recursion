// Return n numbers from fibonacci sequences
function fibs(n) {
    const result = [];
    for (let i = 0; i < n; i++) {
        if (i < 2) {
            result.push(i);
        } else {
            result.push(result[i - 1] + result[i - 2]);
        }
    }

    return result;
}

console.log(fibs(8));

function fibsRec(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const prv_seq = fibsRec(n - 1);
    return [...prv_seq, prv_seq.at(-1) + prv_seq.at(-2)];
}

console.log(fibs(8));

