function handleArray() {
    let n = parseInt(prompt("Nhập số lượng phần tử của mảng (n <= 20):"));

    if (isNaN(n) || n <= 0 || n > 20) {
        alert("Số lượng phần tử không hợp lệ! Vui lòng nhập số từ 1 đến 20.");
        return;
    }

    let arr = [];
    for (let i = 0; i < n; i++) {
        let value = parseInt(prompt(`Nhập phần tử thứ ${i + 1}:`));
        arr.push(isNaN(value) ? 0 : value);
    }

    document.writeln("Mảng vừa nhập là: " + arr.join(", ") + "<br>");

    let sum = 0;
    let commonMultiples = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 3 === 0 && arr[i] % 5 === 0) {
            commonMultiples.push(arr[i]);
            sum += arr[i];
        }
    }

    if (commonMultiples.length > 0) {
        document.writeln("Các số là bội chung của 3 và 5: " + commonMultiples.join(", ") + "<br>");
        document.writeln("<strong>Tổng của các số này là: " + sum + "</strong>");
    } else {
        document.writeln("Không có số nào là bội chung của 3 và 5 trong mảng.");
    }
}

handleArray();