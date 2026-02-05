let choice;
let arr = [];
do {
    choice = +prompt(`
    ================== MENU ===================
    1. Nhập số phần tử cần nhập và giá trị các phần tử
    2. In ra giá trị các phần tử đang quản lý
    3. In ra giá trị các phần tử chẵn và tính tổng
    4. In ra giá trị lớn nhất và nhỏ nhất trong mảng
    5. In ra các phần tử là số nguyên tố trong mảng và tính tổng
    6. Nhập vào một số và thống kê trong mảng có bao nhiêu phần tử đó
    7. Thêm một phần tử vào vị trí chỉ định
    8. Thoát
    ===========================================
    Lựa chọn của bạn:`);
    switch (choice) {
        case 1:
            let n = parseInt(prompt("Nhập số lượng phần tử:"));
            for(let i = 0; i < n; i++) {
                arr[i] = parseInt(prompt(`Nhập phần tử thứ ${i + 1}:`));
            }
            break;
        case 2:
            let result = "";
            for(let i = 0; i < arr.length; i++) {
                result += arr[i];
                if(i < arr.length - 1) {
                    result += ", ";
                }
            }
            console.log(`Giá trị các phần tử trong mảng là: ${result}`);
            break;
        case 3:
            let evenNumber = [];
            let sumEvenNumber = 0;
            for(let i = 0; i < arr.length; i++) {
                if(arr[i] % 2 === 0) {
                    evenNumber.push(arr[i]);
                    sumEvenNumber += arr[i];
                }
            }
            console.log(`Các phần tử chẵn là: ${evenNumber}
            Tổng: ${sumEvenNumber}`);
            break;
        case 4:
            if(arr.length === 0) {
                alert("Mảng không có phần tử nào");
            } else {
                let max = arr[0];
                let min = arr[0];
                for(let i = 1; i < arr.length; i++) {
                    if(arr[i] > max) {
                        max = arr[i]; 
                    } 
                    if(arr[i] < min) {
                        min = arr[i];
                    } 
                }
                console.log(`Giá trị lớn nhất là: ${max}
                Giá trị nhỏ nhất là: ${min}`);
            }
            break;
        case 5:
            let prime = [];
            let sumPrime = 0;
            for(let i = 0; i < arr.length; i++) {
                let check = true;
                if(arr[i] < 2) {
                    check = false;
                } else {
                    for(let j = 2; j <= Math.sqrt(arr[i]); j++) {
                        if(arr[i] % j === 0) {
                            check = false;
                            break;
                        }
                    }
                }
                if(check) {
                    prime.push(arr[i]);
                    sumPrime += arr[i];
                }
            }
            console.log(`Các phần tử là số nguyên tố là: ${prime}
            Tổng: ${sumPrime}`);
            break;
        case 6:
            let searchNum = parseInt(prompt("Nhập số cần thống kê:"));
            let count = 0;
            for(let i = 0; i < arr.length; i++) {
                if(arr[i] === searchNum) {
                    count++;
                } 
            }
            console.log(`Số ${searchNum} xuất hiện ${count} lần.`);
            break;
        case 7:
            let value = parseInt(prompt("Nhập giá trị cần thêm:"));
            let index = parseInt(prompt(`Nhập vị trí cần thêm (0 đến ${arr.length}):`));
            if(index >= 0 && index <= arr.length) {
                for(let i = arr.length; i > index; i--) {
                    arr[i] = arr[i - 1];
                }
                arr[index] = value;
                alert("Đã thêm thành công!");
            } else {
                alert("Vị trí không hợp lệ!");
            }
            break;
        case 8:
            alert("Đã thoát chương trình");
            break;
        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập lại");
            break;
    }
} while (choice != 8);