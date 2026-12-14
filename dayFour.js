const isAdjSame = (value) => {
    for (let i = 1; i < value.length; i++) {
        if (value[i] === value[i - 1]) return true;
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

//console.log(isAdjSame("122345"));
//console.log(isDecreasing("122345"));
