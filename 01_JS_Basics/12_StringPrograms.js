// //Program to count the number of vowels and consonants in a string
// let str = "proramming"
// let v = 0
// let c= 0
// for (let i = 0; i < str.length; i++)
// {
//     let ch=str[i].toLowerCase()
//     if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u')
//         v++
//     else if(ch >= 'a' && ch <= 'z') // Check if the character is a consonant
//     c++
// }
// console.log(`Vowels: ${v}`)
// console.log(`Consonants: ${c}`)

const str = "madam"
// Write your solution here
let rev = ""

for (let i = 0; i < str.length; i++)
{
  rev = str.charAt(i)+rev
}
if (str === rev)
    console.log("yes")
else
console.log("No")