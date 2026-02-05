let n = parseInt(prompt("Nhập số lượng phần tử n:"));
if(n < 0) {
    console.log("Số lượng phần tử không hợp lệ");
} else if (n == 0) {
    console.log("Mảng không có phần tử");
} else {
    let arr = [];
    let count = 0;
    for(let i = 0; i < n; i++) {
        let value = parseFloat(prompt(`Nhập phần tử thứ ${i + 1}:`));
        arr.push(value);
        if(value < 0 && Number.isInteger(value)) {
            count++;
        }
    }
    console.log("Mảng đã nhập:", arr);
    console.log(`Có ${count} số nguyên âm`);
}