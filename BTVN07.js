let n = parseInt(prompt("Nhập số lượng phần tử n:"));
if(n < 0) {
    console.log("Số lượng phần tử không được nhỏ hơn 0");
} else if (n == 0) {
    console.log("Mảng không có phần tử nào");
} else {
    let arr = [];
    for(let i = 0; i < n; i++) {
        arr[i] = parseInt(prompt(`Nhập phần tử thứ ${i + 1}:`));
    }
    let max = arr[0];
    let secondMax = null;
    for(let i = 1; i < n; i++) {
        if(arr[i] > max) {
            secondMax = max;
            max = arr[i];
        } else if (arr[i] < max) {
            if(secondMax === null || arr[i] > secondMax) {
                secondMax = arr[i];
            }
        }
    }
    if(secondMax === null) {
        console.log("Không có số lớn thứ hai");
    } else {
        console.log(secondMax);
    }
}