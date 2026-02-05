let numbers = [];
for(let i = 0; i < 10; i++) {
    let input = prompt(`Nhập phần tử thứ ${i + 1}:`);
    numbers.push(parseInt(input));
}
let resultString = ""; 
let count = 0;
for(let i = 0; i < numbers.length; i++) {
    if(numbers[i] >= 10) {
        resultString += numbers[i] + " ";
        count++; 
    }
}
console.log("Mảng đã nhập:", numbers);
if(count > 0) {
    console.log(resultString.trim());
    console.log(`Có ${count} số nguyên lớn hơn hoặc bằng 10.`);
} else {
    console.log("Không có số nào lớn hơn hoặc bằng 10");
}