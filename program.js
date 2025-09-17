const fs = require("fs");
const raw = fs.readFileSync("roots.json");
const data = JSON.parse(raw);

const need = data.keys.k;

let rootList = [];

for (let i = 1; i <= need; i++) {
    let base = BigInt(parseInt(data[i].base));
    let value = data[i].value;

    let num = BigInt(0);
    for (let j = 0; j < value.length; j++) {
        let digit = value[j];
        let digitNum = parseInt(digit, 36);
        num = num * base + BigInt(digitNum);
    }

    rootList.push(num);
}

let constantTerm = BigInt(1);
for (let i = 0; i < rootList.length; i++) {
    constantTerm *= rootList[i];
}

if (rootList.length % 2 !== 0) constantTerm = -constantTerm;

console.log(constantTerm.toString());
