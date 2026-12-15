const elementAt = (program, instruction) => {
    return program[program[instruction]];
};

const getValue = (program, instruction, mode) => {
    return mode === 1 ? program[instruction] : elementAt(program, instruction);
};

const multiply = (program, instruction, mode1, mode2) => {
    program[program[instruction + 3]] =
        getValue(program, instruction + 1, mode1) *
        getValue(program, instruction + 2, mode2);
    instruction += 4;
    return instruction;
};

const add = (program, instruction, mode1, mode2) => {
    program[program[instruction + 3]] =
        getValue(program, instruction + 1, mode1) +
        getValue(program, instruction + 2, mode2);
    instruction += 4;
    return instruction;
};

const jump_if_true = (program, instruction, mode1, mode2) => {
    const value1 = getValue(program, instruction + 1, mode1);
    const value2 = getValue(program, instruction + 2, mode2);

    if (value1 !== 0) return value2;
    return instruction + 3;
};
const jump_if_False = (program, instruction, mode1, mode2) => {
    const value1 = getValue(program, instruction + 1, mode1);
    const value2 = getValue(program, instruction + 2, mode2);

    if (value1 === 0) return value2;
    return instruction + 3;
};

const less_than = (program, instruction, mode1, mode2) => {
    const value1 = getValue(program, instruction + 1, mode1);
    const value2 = getValue(program, instruction + 2, mode2);

    program[program[instruction + 3]] = value1 < value2 ? 1 : 0;
    return instruction + 4;
};

const equal = (program, instruction, mode1, mode2) => {
    const value1 = getValue(program, instruction + 1, mode1);
    const value2 = getValue(program, instruction + 2, mode2);

    program[program[instruction + 3]] = value1 === value2 ? 1 : 0;
    return instruction + 4;
};
const computer = ([...program]) => {
    let instruction = 0;
    let halt = false;

    const instructions = {
        1: add,
        2: multiply,
        3: store,
        4: display,
        5: jump_if_true,
        6: jump_if_False,
        7: less_than,
        8: equal,
        99: haltComputer,
    };

    while (!halt) {
        const opcode = Number(
            String(program[instruction]).split("").slice(-2).join(""),
        );
        const mode1 = Number(
            String(program[instruction]).split("").slice(-3, -2).join(""),
        );
        const mode2 = Number(
            String(program[instruction]).split("").slice(-4, -3).join(""),
        );

        instruction = instructions[opcode](
            program,
            instruction,
            mode1,
            mode2,
            halt,
        );

        // switch (opcode) {
        //     case 1:
        //         instruction = add(program, instruction, mode1, mode2);
        //         break;
        //     case 2:
        //         instruction = multiply(program, instruction, mode1, mode2);
        //         break;
        //     case 3:
        //         instruction = store(program, instruction);
        //         break;
        //     case 4:
        //         instruction = display(program, instruction, mode1);
        //         break;
        //     case 5:
        //         instruction = jump_if_true(program, instruction, mode1, mode2);
        //         break;
        //     case 6:
        //         instruction = jump_if_False(program, instruction, mode1, mode2);
        //         break;
        //     case 7:
        //         instruction = less_than(program, instruction, mode1, mode2);
        //         break;
        //     case 8:
        //         instruction = equal(program, instruction, mode1, mode2);
        //         break;

        //     case 99:
        //         halt = haltComputer(halt);
        //     default:
        //         halt = true;
        // }
    }
    return program;
};

//console.log(computer([1105, 1, 3, 4, 0]));

const input = [
    3, 225, 1, 225, 6, 6, 1100, 1, 238, 225, 104, 0, 1101, 90, 64, 225, 1101,
    15, 56, 225, 1, 14, 153, 224, 101, -147, 224, 224, 4, 224, 1002, 223, 8,
    223, 1001, 224, 3, 224, 1, 224, 223, 223, 2, 162, 188, 224, 101, -2014, 224,
    224, 4, 224, 1002, 223, 8, 223, 101, 6, 224, 224, 1, 223, 224, 223, 1001,
    18, 81, 224, 1001, 224, -137, 224, 4, 224, 1002, 223, 8, 223, 1001, 224, 3,
    224, 1, 223, 224, 223, 1102, 16, 16, 224, 101, -256, 224, 224, 4, 224, 1002,
    223, 8, 223, 1001, 224, 6, 224, 1, 223, 224, 223, 101, 48, 217, 224, 1001,
    224, -125, 224, 4, 224, 1002, 223, 8, 223, 1001, 224, 3, 224, 1, 224, 223,
    223, 1002, 158, 22, 224, 1001, 224, -1540, 224, 4, 224, 1002, 223, 8, 223,
    101, 2, 224, 224, 1, 223, 224, 223, 1101, 83, 31, 225, 1101, 56, 70, 225,
    1101, 13, 38, 225, 102, 36, 192, 224, 1001, 224, -3312, 224, 4, 224, 1002,
    223, 8, 223, 1001, 224, 4, 224, 1, 224, 223, 223, 1102, 75, 53, 225, 1101,
    14, 92, 225, 1101, 7, 66, 224, 101, -73, 224, 224, 4, 224, 102, 8, 223, 223,
    101, 3, 224, 224, 1, 224, 223, 223, 1101, 77, 60, 225, 4, 223, 99, 0, 0, 0,
    677, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1105, 0, 99999, 1105, 227, 247, 1105,
    1, 99999, 1005, 227, 99999, 1005, 0, 256, 1105, 1, 99999, 1106, 227, 99999,
    1106, 0, 265, 1105, 1, 99999, 1006, 0, 99999, 1006, 227, 274, 1105, 1,
    99999, 1105, 1, 280, 1105, 1, 99999, 1, 225, 225, 225, 1101, 294, 0, 0, 105,
    1, 0, 1105, 1, 99999, 1106, 0, 300, 1105, 1, 99999, 1, 225, 225, 225, 1101,
    314, 0, 0, 106, 0, 0, 1105, 1, 99999, 7, 226, 677, 224, 1002, 223, 2, 223,
    1005, 224, 329, 1001, 223, 1, 223, 1007, 226, 677, 224, 1002, 223, 2, 223,
    1005, 224, 344, 101, 1, 223, 223, 108, 226, 226, 224, 1002, 223, 2, 223,
    1006, 224, 359, 101, 1, 223, 223, 7, 226, 226, 224, 102, 2, 223, 223, 1005,
    224, 374, 101, 1, 223, 223, 8, 677, 677, 224, 1002, 223, 2, 223, 1005, 224,
    389, 1001, 223, 1, 223, 107, 677, 677, 224, 102, 2, 223, 223, 1006, 224,
    404, 101, 1, 223, 223, 1107, 677, 226, 224, 102, 2, 223, 223, 1006, 224,
    419, 1001, 223, 1, 223, 1008, 226, 226, 224, 1002, 223, 2, 223, 1005, 224,
    434, 1001, 223, 1, 223, 7, 677, 226, 224, 102, 2, 223, 223, 1006, 224, 449,
    1001, 223, 1, 223, 1107, 226, 226, 224, 1002, 223, 2, 223, 1005, 224, 464,
    101, 1, 223, 223, 1108, 226, 677, 224, 102, 2, 223, 223, 1005, 224, 479,
    101, 1, 223, 223, 1007, 677, 677, 224, 102, 2, 223, 223, 1006, 224, 494,
    1001, 223, 1, 223, 1107, 226, 677, 224, 1002, 223, 2, 223, 1005, 224, 509,
    101, 1, 223, 223, 1007, 226, 226, 224, 1002, 223, 2, 223, 1006, 224, 524,
    101, 1, 223, 223, 107, 226, 226, 224, 1002, 223, 2, 223, 1005, 224, 539,
    1001, 223, 1, 223, 1108, 677, 677, 224, 1002, 223, 2, 223, 1005, 224, 554,
    101, 1, 223, 223, 1008, 677, 226, 224, 102, 2, 223, 223, 1006, 224, 569,
    1001, 223, 1, 223, 8, 226, 677, 224, 102, 2, 223, 223, 1005, 224, 584, 1001,
    223, 1, 223, 1008, 677, 677, 224, 1002, 223, 2, 223, 1006, 224, 599, 1001,
    223, 1, 223, 108, 677, 677, 224, 102, 2, 223, 223, 1006, 224, 614, 1001,
    223, 1, 223, 108, 226, 677, 224, 102, 2, 223, 223, 1005, 224, 629, 101, 1,
    223, 223, 8, 677, 226, 224, 102, 2, 223, 223, 1005, 224, 644, 101, 1, 223,
    223, 107, 677, 226, 224, 1002, 223, 2, 223, 1005, 224, 659, 101, 1, 223,
    223, 1108, 677, 226, 224, 102, 2, 223, 223, 1005, 224, 674, 1001, 223, 1,
    223, 4, 223, 99, 226,
];
const output = computer(input);
// console.log(output);

const inputEx = [
    3, 21, 1008, 21, 8, 20, 1005, 20, 22, 107, 8, 21, 20, 1006, 20, 31, 1106, 0,
    36, 98, 0, 0, 1002, 21, 125, 20, 4, 20, 1105, 1, 46, 104, 999, 1105, 1, 46,
    1101, 1000, 1, 20, 4, 20, 1105, 1, 46, 98, 99,
];

function haltComputer(halt) {
    halt = true;
    return halt;
}

function display(program, instruction, mode1) {
    console.log(getValue(program, instruction + 1, mode1));
    instruction += 2;
    return instruction;
}

function store(program, instruction) {
    program[program[instruction + 1]] = 5;
    instruction += 2;
    return instruction;
}
//const output = computer(inputEx);
//console.log(output);
