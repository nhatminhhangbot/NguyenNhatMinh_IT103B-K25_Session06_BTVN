let choice;
let arr = [];
do {
    choice = +prompt(`
    ================== MENU ===================
    1. Nhập số phần tử cần nhập và giá trị các phần tử
    2. In ra giá trị các phần tử đang quản lý
    3. In ra các phần tử chẵn, tính tổng và sắp xếp giảm dần
    4. In ra giá trị lớn nhất, nhỏ nhất và vị trí của chúng 
    5. In ra các số nguyên tố trong mảng và tính tổng
    6. Nhập một số và đếm số lần xuất hiện trong mảng
    7. Thêm một phần tử vào vị trí chỉ định
    8. Xóa một phần tử theo giá trị
    9. Sắp xếp mảng theo thứ tự tăng dần hoặc giảm dần
    0. Thoát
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
            for(let i = 0; i < evenNumber.length - 1; i++) {
                for(let j = 0; j < evenNumber.length - 1 - i; j++) {
                    if(evenNumber[j] < evenNumber[j + 1]) {
                        let temp = evenNumber[j];
                        evenNumber[j] = evenNumber[j + 1];
                        evenNumber[j + 1] = temp;
                    }
                }
            }
            console.log(`Các phần tử chẵn theo thứ tự giảm dần là: ${evenNumber}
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
                posMax = ""; 
                posMin = "";
                for(let i = 0; i < arr.length; i++) {
                    if (arr[i] === max) {
                       posMax += i + " "; 
                    } 
                    if (arr[i] === min) {
                        posMin += i + " ";
                    } 
                }
                console.log(`Giá trị lớn nhất là: ${max} (vị trí: ${posMax})
                Giá trị nhỏ nhất là: ${min} (vị trí: ${posMin})`);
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
            console.log(`Các số nguyên tố là: ${prime}
            Tổng: ${sumPrime}`);
            break;
        case 6:
            let searchNum = parseInt(prompt("Nhập một số:"));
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
            let deleteValue = parseInt(prompt("Nhập giá trị muốn xóa:"));
            let newArr = [];
            for(let i = 0; i < arr.length; i++) {
                if(arr[i] !== deleteValue) {
                    newArr.push(arr[i]);
                }
            }
            if(newArr.length === arr.length) {
                alert(`Không tìm thấy giá trị ${deleteValue} để xóa!`);
            } else {
                arr = newArr;
                alert(`Đã xóa tất cả giá trị ${deleteValue}`);
            }
            break;
        case 9: 
            let sortChoice = +prompt(`
                1. Sắp xếp tăng dần
                2. Sắp xếp giảm dần
                Lựa chọn của bạn:`);
            if(sortChoice == 1) {
                for(let i = 0; i < arr.length - 1; i++) {
                    for(let j = 0; j < arr.length - 1 - i; j++) {
                        if (arr[j] > arr[j + 1]) {
                            let temp = arr[j];
                            arr[j] = arr[j + 1];
                            arr[j + 1] = temp;
                        }
                    }
                }
                alert("Đã sắp xếp tăng dần thành công!");
            } else if (sortChoice == 2) {
                for (let i = 0; i < arr.length - 1; i++) {
                    for (let j = 0; j < arr.length - 1 - i; j++) {
                        if (arr[j] < arr[j + 1]) {
                            let temp = arr[j];
                            arr[j] = arr[j + 1];
                            arr[j + 1] = temp;
                        }
                    }
                }
                alert("Đã sắp xếp giảm dần thành công!");
            } else {
                alert("Vui lòng chỉ chọn 1 hoặc 2");
            }
            break;
        case 0:
            alert("Đã thoát chương trình");
            break;
        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập lại");
            break;
    }
} while (choice != 0);