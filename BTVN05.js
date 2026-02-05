let n = parseInt(prompt("Nhập số lượng phần tử n:"));
if(n < 0) {
    console.log("Số lượng phần tử không được âm");
} else if (n == 0) {
    console.log("Mảng không có phần tử");
} else {
    let arr = [];
    let sum = 0;
    let hasNumber = false;
    for(let i = 0; i < n; i++) {
        let character = prompt(`Nhập phần tử thứ ${i + 1}:`);
        arr.push(character);
        let number = parseFloat(character);
        if(!isNaN(number)) {
            sum += number;
            hasNumber = true;
        }
    }
    if(!hasNumber) {
        console.log("Không có phần tử nào là số");
    } else {
        console.log(sum);
    }
}