const countFrequency = (value) => {
    const frequency = {};
    for (const v of value) {
        if (v in frequency) frequency[v] += 1;
        else frequency[v] = 1;
    }
    return frequency;
};

const isAdjSame = (value) => {
    const frequency = countFrequency(value);
    for (const key in frequency) {
        if (frequency[key] === 2) return true;
    }
    return false;
};

const isNotDecreasing = (value) => {
    for (let i = 1; i < value.length; i++) {
        if (value[i] < value[i - 1]) return false;
    }
    return true;
};

const secureContainer = (start, end) => {
    let count = 0;
    for (let i = start; i < end; i++) {
        if (isAdjSame(String(i)) && isNotDecreasing(String(i))) count++;
    }
    return count;
};

console.log(secureContainer(235741, 706948));

//console.log(isAdjSame("111"));
//console.log(isDecreasing("122345"));
