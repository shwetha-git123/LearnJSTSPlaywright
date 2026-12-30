//MultiDimentional Array
let Score = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log(Score[0][1]); // Output: 2

//program to print the pattern using multidimensional array

// for(let i=0; i<n; i++){
//     for(let j=0; j<=i; j++){
//         process.stdout.write("* ");
//     }
//     console.log();
// }

let n=3;

for(let i=n; i>=1; i--){
    for(let j=1; j<=i; j++){
        process.stdout.write("* ");
    }
    console.log();
}   