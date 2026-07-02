// const fs = require('fs');
const fsPromises = require('fs').promises;

// fs.readFile("./input.txt", "utf-8", (err, data) => {
//     if (err) return console.log("שגיאה בקריאה:", err)
//     console.log("תוכן הקובץ:", data)
// })


// fs.writeFile("./output.txt", "נכתב בהצלחה על ידי Node.js!", (err) => {
//     if (err) return console.log("שגיאה בכתיבה:", (err));
//     console.log("הקובץ נכתב בהצלחה")
// })


// fs.readFile("./input.txt", "utf-8", (err, data) => {
//     if (err) return console.log("שגיאה בקריאה:", err)
//     const newData = data.toUpperCase()
//     fs.writeFile("./output-upper.txt", newData, (err) => {
//         if (err) return console.log("שגיאה בכתיבה:", (err));
//         console.log("הכל הסתיים בהצלחה!")
//     })
// })



// fsPromises.readFile("input.txt", "utf-8")
//     .then((data) => {
//         console.log("קראתי עם Promise:", (data))
//     })
//     .catch((err) => {
//         console.log("שגיאה:", (err))
//     })


// fsPromises.readFile('inbput.txt', 'utf8')
//     .then((data) => {
//         const newData = data.toUpperCase()
//         return fsPromises.writeFile("output-upper2.txt", newData)
//             .then(() => {
//                 console.log("הכל הסתיים בהצלחה!")
//             })
//             .catch((err) => {
//                 console.log(err)
//             })
//     })
//     .catch((err) => {
//         console.log(err)
//     })





