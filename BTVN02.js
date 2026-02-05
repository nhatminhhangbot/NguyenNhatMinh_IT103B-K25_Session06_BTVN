let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let max = numbers[0];
let index = 0;
for(let i = 1; i < numbers.length; i++) {
    if(numbers[i] > max) {
        max = numbers[i]; 
        index = i;
    }
}
if(numbers.length === 0) {
    console.log("Không có số lớn nhất");
} else {
    console.log("Số lớn nhất:", max);
    console.log("Vị trí:", index);
}