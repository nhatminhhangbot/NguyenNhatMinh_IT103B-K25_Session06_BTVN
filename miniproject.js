let libraries = ["Toán", "Văn", "Anh"];
let loginSuccess = false;
let attempts = 0;
while(attempts < 3) {
    let username = prompt("Tên đăng nhập:");
    let password = prompt("Mật khẩu:");
    if(username === "admin" && password === "12345") {
        alert("Đăng nhập thành công!");
        loginSuccess = true;
        break;
    } else {
        attempts++;
        let remaining = 3 - attempts;
        if(username !== "admin") {
            alert(`Sai tài khoản! Bạn còn ${remaining} lần thử.`);
        } else {
            alert(`Sai mật khẩu! Bạn còn ${remaining} lần thử.`);
        }
    }
}
if(!loginSuccess) {
    alert("Tài khoản đã bị khóa!");
} else {
    let choice;
    do {
        choice = +prompt(
            "--- HỆ THỐNG QUẢN TRỊ THƯ VIỆN 4.0 ---\n" +
            "1. Nhập thêm lô sách mới\n" +
            "2. Hiển thị danh sách sách\n" +
            "3. Tìm kiếm sách\n" +
            "4. Cập nhật tên sách\n" +
            "5. Đảo ngược thứ tự kệ sách\n" +
            "6. Nhập kho từ nguồn khác\n" +
            "7. Thoát chương trình\n" +
            "Vui lòng chọn (1-7):"
        );
        switch (choice) {
            case 1:
                let inputString = prompt("Nhập danh sách tên sách (cách nhau bởi dấu phẩy):");
                if(inputString) {
                    let tempBooks = inputString.split(",");
                    for(let i = 0; i < tempBooks.length; i++) {
                        libraries.push(tempBooks[i].trim());
                    }
                    alert(`Đã thêm thành công ${tempBooks.length} cuốn sách mới.`);
                }
                break;
            case 2:
                console.log("--- DANH SÁCH SÁCH ---");
                for(let i = 0; i < libraries.length; i++) {
                    console.log((i + 1) + ". " + libraries[i]);
                }
                alert("Danh sách đã được in ra console (F12).");
                break;
            case 3:
                let searchName = prompt("Nhập tên cuốn sách cần tìm:");
                let foundIndex = libraries.indexOf(searchName);
                if(foundIndex !== -1) {
                    alert(`Sách "${searchName}" được tìm thấy tại vị trí số ${foundIndex} trong mảng.`);
                } else {
                    alert(`Không tìm thấy sách "${searchName}" trong kho.`);
                }
                break;
            case 4:
                let oldName = prompt("Nhập tên sách cần sửa:");
                let updateIndex = libraries.indexOf(oldName);
                if(updateIndex !== -1) {
                    let newName = prompt(`Tìm thấy sách "${oldName}". Nhập tên mới:`);
                    libraries[updateIndex] = newName;
                    alert("Cập nhật thành công!");
                } else {
                    alert("Sách không tồn tại để sửa.");
                }
                break;
            case 5:
                libraries.reverse(); 
                console.log("--- DANH SÁCH SÁCH ĐÃ ĐẢO NGƯỢC ---");
                for(let i = 0; i < libraries.length; i++) {
                    console.log(`Chỉ số (index) ${i}: ${libraries[i]}`);
                }
                alert("Thứ tự trên kệ đã thay đổi. Kiểm tra console.");
                break;
            case 6:
                let externalBranch = ["Sách Kỹ Năng", "Truyện Tranh"];
                libraries = libraries.concat(externalBranch);
                alert("Đã gộp kho sách từ chi nhánh khác thành công.");
                break;
            case 7:
                alert("Hẹn gặp lại!");
                break;
            default:
                alert("Lựa chọn không hợp lệ!");
                break;
        }
    } while (choice != 7);
}