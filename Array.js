// ****** Array ********

var  marks = Array(6)
var marks = new Array(10, 20, 30, 40, 50, 60)

var markss = [10, 20, 30, 40, 50]
console.log(markss[2]) // o/p: 30  
markss[3] = 14
console.log(markss)
console.log(markss.length) // 6
console.log("----------------------------------------------------------------")

markss.push(55)  // it it add the data into array from end 
console.log(markss)
markss.pop()// THis will delete the last element of array 
console.log("----------------------------------------------------------------")


// will add the data from the front 
markss.unshift(12)
console.log(markss)
console.log("----------------------------------------------------------------")

// it will give th eindex of the array if the given data is present in array 
console.log(markss.indexOf(50))
console.log("----------------------------------------------------------------")

// if the data is present in array it will give the O/P in true or false 
console.log(markss.includes(50))
console.log("----------------------------------------------------------------")

// slice 

// markss.slice(2,5) // data b/w 2 and 5 will be given (EX o/p: 2,3,4)

var sum= 0
for (let i =0;i<markss.length; i++)
{
// console.log(marks[i])
sum =sum+markss[i]
}

console.log(sum)

console.log("---------------------------Reduce(-------------------------------------")

let total = markss.reduce((sum,marks)=>sum+marks,0)
console.log(total)

console.log("---------------------------Find the Even number-------------------------------------")

var Score = [20,30,5, 50]
var Even = []

for (let i=0; i<Score.length; i++)
{
    if(Score[i] %2 == 0)
    {
        Even.push(Score[i])
    }
}
console.log(Even)

console.log("---------------------------Find the Even number with filter() -------------------------------------")
let newevenarray = Score.filter(score=> score%2==0)
console.log(newevenarray)

console.log("---------------------------map() -------------------------------------")

let maparray= newevenarray.map(score => score*3)
console.log(maparray)
console.log("---------------------------Add all ... -------------------------------------")
let sumall = maparray.reduce((sum,val)=>sum+val,0)
console.log(sumall)
