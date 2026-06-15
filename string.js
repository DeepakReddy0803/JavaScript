console.log("---------------------------Stings -------------------------------------")

let day= 'tuesday '
console.log(day.length)

console.log(day.slice(0,4))


console.log("---------------------------Split String  -------------------------------------")

let splitday= day.split("s")
console.log(splitday[1])


console.log("--------------------------- convert into int  -------------------------------------")

let num1= '30'
let num2 = '20'

let diff = parseInt(num1) - parseInt(num2)
console.log(diff)
diff.toString()


console.log("--------------------------- chekc where days is present -------------------------------------")
let newday = day + "is funday"
console.log(newday)

let val= newday.indexOf("day", 2)
console.log(val)


let count = o
let val1= newday.indexOf("day")
while(val1!== -1)
{
    count++
    val1= newday.indexOf("day", val1+1)
}

console.log(count)




