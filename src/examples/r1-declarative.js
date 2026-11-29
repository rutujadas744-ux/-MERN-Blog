const input = ['a', 'b', 'c']

// Imperative: say HOW, step by step
let result1 = []
for (let i = 0; i < input.length; i++) {
  result1.push(input[i] + input[i])
}

// Declarative: say WHAT you want
const result2 = input.map((str) => str + str)

console.log(result1)
console.log(result2)
