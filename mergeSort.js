function mergeSort(arr) {
    // Base case
    if (arr.length <= 1) {
        return arr;
    }

    // Sort the left half
    const left = mergeSort(arr.slice(0, Math.floor(arr.length / 2)));

    // Sort the right half
    const right = mergeSort(arr.slice(Math.floor(arr.length / 2)));

    return merge(left, right);
}

function merge(left, right) {
    const result = []
    let i = 0, j =0;
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    // If any arr is not empty
    if (i < left.length) {
        result.push(...left.slice(i));
    }

    if (j < right.length) {
        result.push(...right.slice(j));
    }

    return result;
}
