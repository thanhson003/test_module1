let customerList = [
    new Client("KH001", "Nguyễn Văn A", "0901234567", "Hà Nội", "a@gmail.com"),
    new Client("KH002", "Trần Thị B", "0987654321", "TP.HCM", "b@gmail.com")
];

function displayCustomers() {
    const tbody = document.getElementById('list');
    let bangKetQua = "";

    for (let i = 0; i < customerList.length; i++) {
        let kh = customerList[i];
        bangKetQua += `<tr>
            <td>${kh.id}</td>
            <td><strong>${kh.name}</strong></td>
            <td>${kh.phone}</td>
            <td>${kh.address}</td>
            <td>${kh.email}</td>
        </tr>`;
    }
    tbody.innerHTML = bangKetQua;
}

function AddNew() {
    let id = document.getElementById('ID').value;
    let name = document.getElementById('name').value;
    let sdt = document.getElementById('number').value;
    let address = document.getElementById('address').value;
    let email = document.getElementById('email').value;

    if (!id || !name) {
        alert("Vui lòng nhập ít nhất Mã và Tên khách hàng!");
        return;
    }

    const newKH = new Client(id, name, sdt, address, email);
    customerList.push(newKH);

    displayCustomers();
    clear();
}

function clear() {
    document.getElementById('ID').value = "";
    document.getElementById('name').value = "";
    document.getElementById('number').value = "";
    document.getElementById('address').value = "";
    document.getElementById('email').value = "";
}

displayCustomers();

