let dom = (sel) => {
    return document.querySelector(sel)
}
//Hàm xử lý input
let xuLyInput = (id) => {
    let string = dom(id).value.trim();
    if (string === '') {
        dom('.kiemTraArr').textContent = 'Vui lòng nhập vào các số!';
        clearForm('#arrInt','Nhập mảng không thành công!');
        return null;
    }
    // split(/[\s,]+/) Tách theo DẤU PHẨY HOẶC KHOẢNG TRẮNG 
    let arrInt = string.split(/[\s,]+/).map(Number);

    let hasNaN = arrInt.some((item) => isNaN(item));
    if (hasNaN) {
        dom('.kiemTraArr').textContent = 'Hãy kiểm tra lại giá trị đã nhập!';
        clearForm('#arrInt','Nhập mảng không thành công!');
        return null;
    } else {
        return arrInt;
    }
}
//Hàm thay đổi Placeholder
let clearForm = (sel,text) => {
    dom(sel).value ='';
    dom(sel).placeholder = text;
};

// tạo biến chứa mảng global
let arrInt = [];

//thêm giá trị cho mảng global
dom('#sendIntBtn').addEventListener('click', () => {
    let result = xuLyInput('#arrInt');
    if (result !== null) {
        arrInt = result;
        dom('.kiemTraArr').textContent = 'Mảng ban đầu: ' + arrInt.join(', ');
        clearForm('#arrInt','Đã nhập mảng thành công!');
    }
});

//sự kiện thêm mảng cho chức năng thứ 9
dom('#addIntBtn').addEventListener('click', () => {
    let newAdd = xuLyInput('#addInt');
    if (newAdd !== null && Array.isArray(arrInt)) {
        arrInt.push(...newAdd);
        dom('.kiemTraArr').textContent = 'Mảng mới cập nhật là: ' + arrInt.join(', ');
    } else {
        dom('.kiemTraArr').textContent = 'Chưa có mảng ban đầu hoặc dữ liệu nhập thêm vào không hợp lệ!';
    }
});

//kiểm tra mảng đã được nhập hay chưa 
let kiemTra = (sel) => {
    if (!arrInt || arrInt.length === 0) {
        dom(sel).textContent = 'Vui lòng nhập mảng và nhấn kiểm tra mảng số trước!';
        return false;
    }
    return true;
}

// Reset mảng - nhập lại
dom('#resetBtn').addEventListener('click',() => {
    arrInt = [];
    dom('.kiemTraArr').textContent = 'Đã reset mảng, vui lòng nhập lại!';
})

// Bài 1 : Tính tổng số dương
dom('#chucNang1').addEventListener('click', () => {
    if (!kiemTra('.txtKq1')) return;
    let tong = arrInt.filter((item) => item > 0).reduce((acc, item) => acc + item, 0)
    dom('.txtKq1').textContent = tong;
});

//Bài 2 : Đếm lượng số dương
dom('#chucNang2').addEventListener('click', () => {
    if (!kiemTra('.txtKq2')) return;
    let dem = arrInt.filter((item) => item > 0).length
    dom('.txtKq2').textContent = dem;
});

//Bài 3: Tìm số nhỏ nhất trong mảng
dom('#chucNang3').addEventListener('click', () => {
    if (!kiemTra('.txtKq3')) return;
    let Min = arrInt.reduce((min, item) => min < item ? min : item, arrInt[0])
    dom('.txtKq3').textContent = Min;
});

//Bài 4: Tìm số lượng số dương nhỏ nhất trong mảng
dom('#chucNang4').addEventListener('click', () => {
    if (!kiemTra('.txtKq4')) return;
    let Min = arrInt.filter((num) => num > 0).reduce((min, item) => min < item ? min : item, arrInt[0])
    dom('.txtKq4').textContent = Min;
});

//Baif5: In ra số chẵn cuối trong mảng
dom('#chucNang5').addEventListener('click', () => {
    if (!kiemTra('.txtKq5')) return;
    let lastEven = arrInt.filter((num) => num % 2 == 0);
    dom('.txtKq5').textContent = lastEven[lastEven.length - 1];
});

// Bài 6: Đổi vị trí 2 số trong mảng
dom('#chucNang6').addEventListener('click', () => {
    if (!kiemTra('.txtKq6')) return;

    let indexOne = Number(dom('#index1').value) - 1;
    let indexTwo = Number(dom('#index2').value) - 1;

    if (isNaN(indexOne) || isNaN(indexTwo)) {
        dom('.txtKq6').textContent = 'Vui lòng nhập đầy đủ 2 vị trí!';
        return;
    }

    if (indexOne < 0 || indexOne >= arrInt.length || indexTwo < 0 || indexTwo >= arrInt.length) {
        dom('.txtKq6').textContent = `Vị trí phải nằm trong khoảng 0 đến ${arrInt.length - 1}!`;
        return;
    }

    if (indexOne === indexTwo) {
        dom('.txtKq6').textContent = 'Hai vị trí giống nhau, không cần đổi!';
        return;
    }

    let [temp] = arrInt.splice(indexOne, 1, arrInt[indexTwo]);
    arrInt.splice(indexTwo, 1, temp);

    dom('.txtKq6').textContent = `Sau khi đổi vị trí ${indexOne+1} và ${indexTwo+1} cho nhau ta được mảng mới là ` + arrInt.join(', ');
});

//Bài 7: Sắp xếp chuỗi - mảng từ nhỏ đến lớn
dom('#chucNang7').addEventListener('click', () => {
    if (!kiemTra('.txtKq7')) return;
    let xapSep = arrInt.toSorted((a, b) => a - b);

    dom('.txtKq7').textContent = xapSep;
});
 
// Hàm kiểm tra số NT
let isNguyenTo = (n) => {
    if (n < 2) return false;
    if (n === 2) return true;
    for (let i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

//bÀI 8: iN RA số NT đầu tiên trong mảng
dom('#chucNang8').addEventListener('click', () => {
    if (!kiemTra('.txtKq8')) return;
    let result = -1;
    for (let i = 0; i <= arrInt.length - 1; i++) {
        if (isNguyenTo(arrInt[i])) {
           result = arrInt[i];
            break;
        }
    };
     dom('.txtKq8').textContent = result ;
});

//Bài 9 - Thêm mảng số thực - đếm số nguyên
dom('#chucNang9').addEventListener('click', () => {
    if (!kiemTra('.txtKq8')) return;
    let newAdd = xuLyInput('#addInt');
    if (newAdd == null) {
        dom('.kiemTraArr').textContent = 'Bạn có muốn thêm mảng số thực không?';
    }
    let dem = arrInt.filter((n) => Number.isInteger(n)).reduce((acc,n) => ++acc, 0)
     dom('.txtKq9').textContent = dem ;
     clearForm('#addInt','Đã thêm mảng thành công!');
});

//Bài 10 : so sánh số lượng số dương và số âm.
dom('#chucNang10').addEventListener('click', () => {
    if (!kiemTra('.txtKq10')) return;
    let soAm = arrInt.filter((n) => n < 0).length
    let soDuong = arrInt.filter((n) => n > 0).length
    let ketQua ='';
    if (soAm < soDuong) { ketQua =`Số âm có ${soAm} số , ít hơn số dương ${soDuong - soAm} số`} 
    else if(soAm > soDuong) {ketQua =`Số âm có ${soAm} số nhiều hơn số dương ${soAm - soDuong} số `} 
    else { ketQua =`số âm và số dương có số lượng bằng nhau! là ${soAm} số`}
     dom('.txtKq10').textContent = ketQua ;
});

