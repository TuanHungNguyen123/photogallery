/* Hàm kích hoạt khi di chuột vào hình ảnh */
function upDate(previewPic) {
    /* Kiểm tra sự kiện và thông tin biến previewPic qua Console */
    console.log("Sự kiện onmouseover đã kích hoạt!");
    console.log("Alt:", previewPic.alt);
    console.log("Source:", previewPic.src);

    /* Lấy phần tử div có id là 'image' */
    var imageDiv = document.getElementById("image");

    /* Thay đổi ảnh nền của div#image thành đường dẫn src của ảnh đang di chuột vào */
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";

    /* Thay đổi văn bản bên trong div#image thành thuộc tính alt của ảnh đó */
    imageDiv.innerHTML = previewPic.alt;
}

/* Hàm kích hoạt khi di chuột rời khỏi hình ảnh */
function unDo() {
    /* Lấy phần tử div có id là 'image' */
    var imageDiv = document.getElementById("image");

    /* Cập nhật lại url hình nền về giá trị rỗng ban đầu */
    imageDiv.style.backgroundImage = "url('')";

    /* Cập nhật lại văn bản về trạng thái gốc */
    imageDiv.innerHTML = "Hover over an image below to display here.";
}