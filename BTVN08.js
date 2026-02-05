let n = parseInt(prompt("Nhập số lượng phần tử n:"));
if(n < 0) {
    console.log("Số lượng phần tử không được nhỏ hơn 0");
} else if (n == 0) {
    console.log("Không phải dãy số fibonacci");
} else {
    let arr = [];
    for(let i = 0; i < n; i++) {
        arr[i] = parseInt(prompt(`Nhập phần tử thứ ${i + 1}:`));
    }
    let isFibonacci = true;
    if(n === 1) {
        if(arr[0] !== 0) {
            isFibonacci = false;
        } 
    } else if (n >= 2) {
        if(arr[0] !== 0 || arr[1] !== 1) {
            isFibonacci = false;
        } else {
            for(let i = 2; i < n; i++) {
                if(arr[i] !== arr[i - 1] + arr[i - 2]) {
                    isFibonacci = false;
                    break;
                }
            }
        }
    }
    if(isFibonacci) {
        console.log("Là dãy số fibonacci");
    } else {
        console.log("Không phải dãy số fibonacci");
    }
}