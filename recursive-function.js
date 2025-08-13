function reverseString(str) {
    if (str.length <= 1) {
        return str;
        // Base Case:
    }
    return str[str.length - 1] + reverseString(str.slice(0, -1));
    // Recursive Case:
}

console.log(reverseString("a"));              
// Expected: "a"

console.log(reverseString("LaunchCode"));     
// Expected: "edoChcnuaL"

console.log(reverseString("RecursionTester"));
// Expected: "retseTnoisruceR"
