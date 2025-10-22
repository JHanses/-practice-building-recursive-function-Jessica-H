function reverseString(str) {
    //Base case: if the string has 0 or 1 character, return it as is
    if (str.length <= 1) {
        return str;
    }

    //Recursive case: take the last character and add it to the reversed remainder
    return str[str.length -1] + reverseString(str.slice(0, -1));
}

console.log(reverseString("hello"));
console.log(reverseString("recursive"));
console.log(reverseString("JavaScript"));   
