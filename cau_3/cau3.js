function solve() {
    let n = parseInt(prompt("Nhập số lượng phần tử n (n <= 50):"));
    if (isNaN(n) || n <= 0 || n > 50) {
        alert("Giá trị n không hợp lệ. Vui lòng nhập n trong khoảng (0, 50].");
        return;
    }

    let arr = [];
    for (let i = 0; i < n; i++) {
        let val = parseInt(prompt(`Nhập phần tử thứ ${i + 1}:`));
        if (isNaN(val)) {
            console.log("Giá trị không hợp lệ. Kết thúc.");
            return;
        }
        arr.push(val);
    }

    let k = parseInt(prompt("Nhập số nguyên dương k:"));
    if (isNaN(k) || k <= 0) {
        console.log("k phải là số nguyên dương.");
        return;
    }

    let pairs = [];
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if ((arr[i] + arr[j]) % k === 0) {
                count++;
                pairs.push(`(${arr[i]}, ${arr[j]})`);
            }
        }
    }

    console.log("Mảng đã nhập:", arr);
    console.log("Số k đã nhập:", k);
    console.log(`Số lượng cặp thỏa mãn yêu cầu: ${count}`);
    if (count > 0) {
        console.log("Các cặp đó là:", pairs.join(", "));
    }
}

solve();