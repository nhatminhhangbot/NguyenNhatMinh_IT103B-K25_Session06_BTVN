let n = 4;
let arr = ['c', '2', 'd', '3'];
let result = "";
let count = 0;
for(let i = 0; i < n; i++) {
    if(arr[i] >= '0' && arr[i] <= '9') {
        result += arr[i] + " ";
        count++;
    }
}
if(count > 0) {
    console.log(result.trim());
} else {
    console.log("Không có ký tự số");
}