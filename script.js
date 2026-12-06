function batDau() {

    // Lấy khu vực người dùng đã chọn
    let khuVuc = document.getElementById("region").value;

    // Tìm vị trí hiển thị thông báo
    let thongBao = document.getElementById("message");

    // Kiểm tra người dùng đã chọn khu vực chưa
    if (khuVuc === "") {

        thongBao.innerText =
            "Bạn vui lòng chọn khu vực trước nhé!";

        thongBao.style.color = "red";

    } else {

        thongBao.innerText =
            "Tuyệt vời! Bạn đã chọn Đồng Tháp. Hãy chuẩn bị khám phá bản thân nhé!";

        thongBao.style.color = "green";

    }

}
// NGÀY 4 - XỬ LÝ CÂU HỎI TRẮC NGHIỆM

// Lưu câu trả lời của người dùng
// Danh sách câu hỏi thử nghiệm
const danhSachCauHoi = [
    // R - Nhóm Thực tế
    { nhom: "R", cauHoi: "Bạn có thích tìm hiểu cách máy móc hoạt động không?" },
    { nhom: "R", cauHoi: "Bạn có thích sửa chữa các thiết bị khi chúng bị hỏng không?" },
    { nhom: "R", cauHoi: "Bạn có thích làm việc với công cụ và máy móc không?" },
    { nhom: "R", cauHoi: "Bạn có thích tham gia các hoạt động thực hành hơn chỉ đọc lý thuyết không?" },
    { nhom: "R", cauHoi: "Bạn có thích làm các sản phẩm bằng tay hoặc lắp ráp mô hình không?" },

    // I - Nhóm Nghiên cứu
    { nhom: "I", cauHoi: "Bạn có thích nghiên cứu và tìm lời giải cho những vấn đề khó không?" },
    { nhom: "I", cauHoi: "Bạn có thích tìm hiểu nguyên nhân của các hiện tượng khoa học không?" },
    { nhom: "I", cauHoi: "Bạn có thích phân tích số liệu và tìm ra quy luật không?" },
    { nhom: "I", cauHoi: "Bạn có thích đọc sách hoặc tài liệu để mở rộng kiến thức không?" },
    { nhom: "I", cauHoi: "Bạn có thích thử nghiệm nhiều cách để giải quyết một vấn đề không?" },

    // A - Nhóm Nghệ thuật
    { nhom: "A", cauHoi: "Bạn có thích sáng tạo những ý tưởng hoặc sản phẩm mới không?" },
    { nhom: "A", cauHoi: "Bạn có thích vẽ, thiết kế hoặc trang trí không?" },
    { nhom: "A", cauHoi: "Bạn có thích viết truyện, làm thơ hoặc sáng tác nội dung không?" },
    { nhom: "A", cauHoi: "Bạn có thích thể hiện bản thân qua âm nhạc, hình ảnh hoặc video không?" },
    { nhom: "A", cauHoi: "Bạn có thích những công việc cho phép mình tự do sáng tạo không?" },

    // S - Nhóm Xã hội
    { nhom: "S", cauHoi: "Bạn có thích giúp đỡ và hướng dẫn người khác không?" },
    { nhom: "S", cauHoi: "Bạn có thích lắng nghe khi người khác chia sẻ khó khăn không?" },
    { nhom: "S", cauHoi: "Bạn có thích tham gia hoạt động tình nguyện hoặc cộng đồng không?" },
    { nhom: "S", cauHoi: "Bạn có thích làm việc nhóm và trao đổi với mọi người không?" },
    { nhom: "S", cauHoi: "Bạn có thích giải thích kiến thức để người khác hiểu hơn không?" },

    // E - Nhóm Quản lý
    { nhom: "E", cauHoi: "Bạn có thích đứng ra tổ chức và lãnh đạo một nhóm không?" },
    { nhom: "E", cauHoi: "Bạn có thích thuyết phục người khác đồng ý với ý tưởng của mình không?" },
    { nhom: "E", cauHoi: "Bạn có thích lập kế hoạch để đạt được mục tiêu không?" },
    { nhom: "E", cauHoi: "Bạn có thích kinh doanh hoặc giới thiệu sản phẩm không?" },
    { nhom: "E", cauHoi: "Bạn có thích chủ động đưa ra quyết định trong công việc không?" },

    // C - Nhóm Nghiệp vụ
    { nhom: "C", cauHoi: "Bạn có thích sắp xếp tài liệu và quản lý dữ liệu ngăn nắp không?" },
    { nhom: "C", cauHoi: "Bạn có thích làm việc với bảng biểu và con số không?" },
    { nhom: "C", cauHoi: "Bạn có thích kiểm tra thông tin để phát hiện lỗi sai không?" },
    { nhom: "C", cauHoi: "Bạn có thích làm việc theo quy trình và hướng dẫn rõ ràng không?" },
    { nhom: "C", cauHoi: "Bạn có thích lập danh sách và sắp xếp công việc theo thứ tự không?" }
];
const thongTinRIASEC = {
    R: {
        ten: "Nhóm Thực tế",
        moTa: "Thích hoạt động thực hành, máy móc, công cụ và tạo ra sản phẩm cụ thể.",
        nghe: "Kỹ thuật cơ khí, kỹ thuật điện, công nghệ ô tô, kỹ thuật xây dựng."
    },

    I: {
        ten: "Nhóm Nghiên cứu",
        moTa: "Thích tìm hiểu, phân tích, khám phá và giải quyết vấn đề.",
        nghe: "Công nghệ thông tin, khoa học dữ liệu, nghiên cứu khoa học, công nghệ sinh học."
    },

    A: {
        ten: "Nhóm Nghệ thuật",
        moTa: "Thích sáng tạo, thể hiện ý tưởng và làm việc với hình ảnh, âm thanh hoặc ngôn từ.",
        nghe: "Thiết kế đồ họa, truyền thông, kiến trúc, sáng tạo nội dung."
    },

    S: {
        ten: "Nhóm Xã hội",
        moTa: "Thích giao tiếp, hỗ trợ, giảng dạy và làm việc với con người.",
        nghe: "Sư phạm, tâm lý học, công tác xã hội, điều dưỡng."
    },

    E: {
        ten: "Nhóm Quản lý",
        moTa: "Thích tổ chức, thuyết phục, lãnh đạo và thực hiện mục tiêu.",
        nghe: "Quản trị kinh doanh, marketing, quản trị nhân lực, kinh doanh quốc tế."
    },

    C: {
        ten: "Nhóm Nghiệp vụ",
        moTa: "Thích sắp xếp, quản lý thông tin, làm việc với số liệu và quy trình.",
        nghe: "Kế toán, kiểm toán, tài chính, quản lý văn phòng."
    }
};
const danhSachNgheNghiep = [
    {
    ten: "Lập trình viên",
    maRIASEC: "ICR",
    moTa: "Phát triển phần mềm, ứng dụng và hệ thống máy tính.",
    kyNang: "Tư duy logic, giải quyết vấn đề, khả năng tự học và kiến thức lập trình.",
    congViec: "Viết mã nguồn, xây dựng website và ứng dụng, kiểm thử phần mềm và sửa lỗi.",
    moiTruong: "Công ty công nghệ, doanh nghiệp, tổ chức hoặc làm việc tự do.",
    huongPhatTrien: "Lập trình web, lập trình ứng dụng di động, phát triển phần mềm hoặc trí tuệ nhân tạo."
},

{
    ten: "Chuyên viên phân tích dữ liệu",
    maRIASEC: "IC",
    moTa: "Thu thập, xử lý và phân tích dữ liệu để tìm ra thông tin hữu ích, hỗ trợ việc ra quyết định.",
    kyNang: "Tư duy phân tích, toán học cơ bản, thống kê, sự cẩn thận và khả năng sử dụng công cụ xử lý dữ liệu.",
    congViec: "Thu thập dữ liệu, làm sạch dữ liệu, phân tích số liệu, tạo biểu đồ và lập báo cáo.",
    moiTruong: "Doanh nghiệp, ngân hàng, công ty công nghệ, tổ chức nghiên cứu và các cơ quan khác.",
    huongPhatTrien: "Chuyên viên phân tích dữ liệu, chuyên viên phân tích kinh doanh hoặc chuyên gia khoa học dữ liệu."
},

{
    ten: "Kỹ sư phần mềm",
    maRIASEC: "IRC",
    moTa: "Thiết kế, xây dựng, kiểm thử và bảo trì các hệ thống phần mềm.",
    kyNang: "Tư duy logic, lập trình, thiết kế hệ thống, làm việc nhóm và giải quyết vấn đề.",
    congViec: "Phân tích yêu cầu, thiết kế phần mềm, viết mã, kiểm thử và cải tiến sản phẩm.",
    moiTruong: "Công ty phần mềm, doanh nghiệp công nghệ, ngân hàng và các tổ chức có bộ phận công nghệ thông tin.",
    huongPhatTrien: "Kỹ sư phần mềm cấp cao, kiến trúc sư phần mềm, trưởng nhóm kỹ thuật hoặc quản lý dự án công nghệ."
},

    {
        ten: "Kỹ sư cơ khí",
        maRIASEC: "RIE",
        moTa: "Thiết kế, chế tạo và cải tiến máy móc."
    },
    {
        ten: "Nhà thiết kế đồ họa",
        maRIASEC: "AIE",
        moTa: "Sáng tạo hình ảnh, bố cục và sản phẩm truyền thông."
    },
    {
        ten: "Giáo viên",
        maRIASEC: "SAI",
        moTa: "Giảng dạy, hướng dẫn và hỗ trợ học sinh."
    },
    {
        ten: "Chuyên viên marketing",
        maRIASEC: "EAS",
        moTa: "Xây dựng chiến lược quảng bá và phát triển thương hiệu."
    },
    {
        ten: "Kế toán",
        maRIASEC: "CIE",
        moTa: "Quản lý sổ sách, chứng từ và thông tin tài chính."
    },
    {
        ten: "Chuyên viên nhân sự",
        maRIASEC: "SEI",
        moTa: "Hỗ trợ tuyển dụng, đào tạo và quản lý nhân lực."
    },
    {
        ten: "Nhà nghiên cứu khoa học",
        maRIASEC: "IRA",
        moTa: "Nghiên cứu, thực hiện thí nghiệm và giải quyết vấn đề khoa học."
    }
];





// Vị trí câu hỏi hiện tại
let viTriCauHoi = 0;

// Mỗi vị trí trong mảng tương ứng với một câu hỏi.
// null nghĩa là người dùng chưa trả lời câu đó.
let cacCauTraLoi = new Array(danhSachCauHoi.length).fill(null);

// Chọn đáp án
function chonDapAn(diem, nutDuocChon) {
    cacCauTraLoi[viTriCauHoi] = diem;

    const cacNut = document.querySelectorAll(".answer-button");

    cacNut.forEach(function(nut) {
        nut.classList.remove("selected");
    });

    nutDuocChon.classList.add("selected");

    document.getElementById("quiz-message").innerText = "";
}

// Hiển thị câu hỏi hiện tại
function hienThiCauHoi() {
    const cauHoiHienTai = danhSachCauHoi[viTriCauHoi];

    document.getElementById("question-number").innerText =
        "Câu hỏi " + (viTriCauHoi + 1) + "/" + danhSachCauHoi.length;

    document.getElementById("question-text").innerText =
        cauHoiHienTai.cauHoi;

    // Cập nhật thanh tiến trình
    const tienDo = ((viTriCauHoi + 1) / danhSachCauHoi.length) * 100;

    document.getElementById("progress-bar").style.width =
        tienDo + "%";

    // Xóa trạng thái được chọn trước đó
    const cacNut = document.querySelectorAll(".answer-button");

    cacNut.forEach(function(nut) {
        nut.classList.remove("selected");
    });

    // Nếu câu này đã được trả lời, khôi phục đáp án cũ
    const dapAnCu = cacCauTraLoi[viTriCauHoi];

    if (dapAnCu !== null) {
        cacNut[dapAnCu - 1].classList.add("selected");
    }

    // Ẩn thông báo cũ
    document.getElementById("quiz-message").innerText = "";

    // Ở câu đầu tiên thì không cần nút quay lại
    document.getElementById("previous-button").style.display =
        viTriCauHoi === 0 ? "none" : "inline-block";

    // Đổi tên nút ở câu cuối
    const nutTiepTheo = document.querySelector(".start-button");

    nutTiepTheo.innerText =
        viTriCauHoi === danhSachCauHoi.length - 1
            ? "Hoàn thành"
            : "Câu tiếp theo";
}

// Chuyển đến câu tiếp theo
function cauTiepTheo() {
    if (cacCauTraLoi[viTriCauHoi] === null) {
        document.getElementById("quiz-message").innerText =
            "Bạn hãy chọn một đáp án nhé!";
        return;
    }

    if (viTriCauHoi < danhSachCauHoi.length - 1) {
        viTriCauHoi++;
        hienThiCauHoi();
    } else {
        hienThiKetQua();
    }
}

// Quay lại câu trước
function cauTruocDo() {
    if (viTriCauHoi > 0) {
        viTriCauHoi--;
        hienThiCauHoi();
    }
}
function hienThiKetQua() {
    const diemRIASEC = {
        R: 0,
        I: 0,
        A: 0,
        S: 0,
        E: 0,
        C: 0
    };

    // Tính điểm cho từng nhóm
    danhSachCauHoi.forEach(function(cauHoi, index) {
        diemRIASEC[cauHoi.nhom] += cacCauTraLoi[index];
    });

    // Chuyển điểm thành danh sách và sắp xếp từ cao xuống thấp
    const ketQua = Object.keys(diemRIASEC).map(function(maNhom) {
        return {
            ma: maNhom,
            diem: diemRIASEC[maNhom],
            phanTram: (diemRIASEC[maNhom] / 25) * 100
        };
    });

    ketQua.sort(function(a, b) {
        return b.diem - a.diem;
    });

    // Ẩn phần câu hỏi
    document.getElementById("question-text").style.display = "none";
    document.getElementById("answer-options").style.display = "none";
    document.getElementById("previous-button").style.display = "none";
    document.querySelector(".start-button").style.display = "none";

    document.getElementById("question-number").innerText =
        "Bạn đã hoàn thành 30/30 câu hỏi!";

    // Hiện khu vực kết quả
    document.getElementById("result-panel").style.display = "block";

    // Tạo biểu đồ thanh
    let noiDung = "";

    ketQua.forEach(function(item) {
        const thongTin = thongTinRIASEC[item.ma];

        noiDung += `
            <div class="result-item">
                <div class="result-heading">
                    <strong>${item.ma} - ${thongTin.ten}</strong>
                    <span>${item.diem}/25 (${item.phanTram.toFixed(0)}%)</span>
                </div>

                <div class="result-bar-background">
                    <div class="result-bar"
                         style="width: ${item.phanTram}%">
                    </div>
                </div>

                <p>${thongTin.moTa}</p>
                <p><strong>Ngành nghề tham khảo:</strong> ${thongTin.nghe}</p>
            </div>
        `;
    });

    document.getElementById("result-list").innerHTML = noiDung;

    // Hiển thị nhóm có điểm cao nhất
    const nhomNoiBat = ketQua[0];
    const thongTinNoiBat = thongTinRIASEC[nhomNoiBat.ma];

    document.getElementById("top-career-group").innerHTML = `
        <h3>Nhóm sở thích nổi bật nhất</h3>
        <h2>${nhomNoiBat.ma} - ${thongTinNoiBat.ten}</h2>
        <p>${thongTinNoiBat.moTa}</p>
        <p><strong>Ngành nghề có thể tìm hiểu:</strong>
        ${thongTinNoiBat.nghe}</p>
    `;

    console.log("Kết quả RIASEC:", diemRIASEC);
    hienThiGoiYNgheNghiep(diemRIASEC);
}

function tinhDiemNgheNghiep(nghe, diemRIASEC) {
    const trongSo = [3, 2, 1];

    let tongDiem = 0;

    // Lấy tối đa 3 nhóm RIASEC của nghề
    for (let i = 0; i < nghe.maRIASEC.length; i++) {
        const maNhom = nghe.maRIASEC[i];

        // Đổi điểm nhóm thành thang 100
        const diemPhanTram = (diemRIASEC[maNhom] / 25) * 100;

        // Nhóm đứng đầu có trọng số lớn nhất
        tongDiem += diemPhanTram * trongSo[i];
    }

    // Tổng trọng số tối đa là 6
    return tongDiem / 6;
}
function hienThiGoiYNgheNghiep(diemRIASEC) {

    // Tính điểm cho từng nghề
    const ketQuaNghe = danhSachNgheNghiep.map(function(nghe) {

        return {
            ...nghe,
            diem: tinhDiemNgheNghiep(nghe, diemRIASEC)
        };

    });

    // Sắp xếp nghề có điểm cao nhất lên đầu
    ketQuaNghe.sort(function(a, b) {
        return b.diem - a.diem;
    });

    // Chọn 5 nghề đầu tiên
    const top5 = ketQuaNghe.slice(0, 5);

    let noiDung = `
        <h2>5 nghề nghiệp bạn có thể tìm hiểu</h2>
        <p>
            Danh sách được sắp xếp theo mức độ tương đồng
            giữa sở thích RIASEC và mã nghề minh họa.
        </p>
    `;

    top5.forEach(function(nghe, index) {
        noiDung += `
    <div class="career-card">
        <h3>${index + 1}. ${nghe.ten}</h3>

        <p>${nghe.moTa}</p>

        <p>Mức độ phù hợp tham khảo: ${nghe.diem.toFixed(1)}%</p>

        <button onclick="moChiTietNghe('${nghe.ten}')">
            Tìm hiểu nghề này
        </button>
    </div>
`;

    });

    document.getElementById("career-recommendations").innerHTML =
        noiDung;
}
function moChiTietNghe(tenNghe) {
    const nghe = danhSachNgheNghiep.find(function(item) {
        return item.ten === tenNghe;
    });

    if (!nghe) return;
    ngheDangChon = nghe.ten;

document.getElementById("university-results").style.display = "none";


    document.getElementById("career-recommendations").style.display = "none";
    document.getElementById("career-detail").style.display = "block";

    document.getElementById("detail-name").textContent = nghe.ten;
    document.getElementById("detail-description").textContent = nghe.moTa;
    document.getElementById("detail-skills").textContent = nghe.kyNang;
    document.getElementById("detail-jobs").textContent = nghe.congViec;
    document.getElementById("detail-environment").textContent = nghe.moiTruong;
    document.getElementById("detail-development").textContent = nghe.huongPhatTrien;
}

function dongChiTietNghe() {
    document.getElementById("career-detail").style.display = "none";
    document.getElementById("career-recommendations").style.display = "block";
}
function hienThiTruongPhuHop() {
    const danhSachPhuHop = danhSachTruong.filter(function(truong) {
        return truong.nghePhuHop.includes(ngheDangChon);
    });

    const khungHienThi = document.getElementById("university-list");

    if (danhSachPhuHop.length === 0) {
        khungHienThi.innerHTML = "<p>Chưa có dữ liệu trường phù hợp với nghề này.</p>";
    } else {
        let noiDung = "";

        danhSachPhuHop.forEach(function(truong) {
           

noiDung += `
    <div class="university-card">

        <h4>${truong.ten}</h4>

        <p>
            <strong>Địa chỉ:</strong>
            ${truong.diaChi}
            <p><strong>Giới thiệu:</strong> ${truong.gioiThieu}</p>

        </p>

        <p>
            <strong>Ngành đào tạo:</strong>
            ${truong.nganh.join(", ")}
        </p>

        <hr>

        <h4>Thông tin tuyển sinh ${truong.namTuyenSinh}</h4>

        <p><strong>Phương thức xét tuyển:</strong></p>

        <ul>
            ${truong.phuongThucXetTuyen.map(function(phuongThuc) {
                return `<li>${phuongThuc}</li>`;
            }).join("")}
        </ul>

        <p>
            <strong>Điểm sàn / ngưỡng đầu vào:</strong>
            ${truong.diemSan}
        </p>

        <p>
            <a href="${truong.linkTuyenSinh}"
               target="_blank"
               rel="noopener noreferrer">
                Xem thông tin tuyển sinh chính thức
            </a>
        </p>

        <button onclick="diChuyenDenTruong('${truong.ten}')">
            Xem vị trí trên bản đồ
        </button>

    </div>
`;




        });

        khungHienThi.innerHTML = noiDung;
    }

    document.getElementById("university-results").style.display = "block";
    // Khởi tạo hoặc cập nhật kích thước bản đồ
khoiTaoBanDo();

setTimeout(function() {
    banDoTruong.invalidateSize();

    capNhatGhimTruong(danhSachPhuHop);

}, 100);


}


const danhSachTruong = [
    {
        ten: "Trường Đại học Đồng Tháp",
        diaChi: "783 Phạm Hữu Lầu, phường Cao Lãnh, tỉnh Đồng Tháp",
        gioiThieu: "Trường đại học đào tạo đa ngành, chú trọng đào tạo giáo viên và phát triển nguồn nhân lực cho khu vực Đồng bằng sông Cửu Long.",
        viDo: 10.42058,
        kinhDo: 105.64295,
        nganh: [
            "Sư phạm Tin học",
            "Công nghệ thông tin"
        ],
        nghePhuHop: [
            "Lập trình viên",
            "Giáo viên",
            "Kỹ sư phần mềm"
        ],
        website: "https://www.dthu.edu.vn",
        namTuyenSinh: 2026,

phuongThucXetTuyen: [
    "Xét kết quả thi tốt nghiệp THPT",
    "Xét học bạ THPT",
    "Xét tuyển thẳng",
    "Xét kết quả kỳ thi V-SAT",
    "Xét kết quả kỳ thi ĐGNL ĐHQG TP.HCM"
],

diemSan: "Tra cứu ngưỡng đầu vào theo từng ngành và phương thức tại trang tuyển sinh chính thức.",

linkTuyenSinh: "https://tuyensinh.dthu.edu.vn"

    },

    {
        ten: "Đại học Cần Thơ",
        diaChi: "Khu II, đường 3/2, P. Ninh Kiếu, thành phố Cần Thơ",
        gioiThieu: "Trường đại học trọng điểm vùng Đồng bằng sông Cửu Long, đào tạo và nghiên cứu trong nhiều lĩnh vực khoa học, kỹ thuật và công nghệ.",
        viDo: 10.03214,
        kinhDo: 105.76763,
        nganh: [
            "Công nghệ thông tin",
            "Kỹ thuật phần mềm",
            "Hệ thống thông tin"
        ],
        nghePhuHop: [
            "Lập trình viên",
            "Chuyên viên phân tích dữ liệu",
            "Kỹ sư phần mềm"
        ],
        website: "https://www.ctu.edu.vn",
        namTuyenSinh: 2026,

phuongThucXetTuyen: [
    "Xét tuyển thẳng, ưu tiên xét tuyển",
    "Xét điểm thi tốt nghiệp THPT",
    "Xét điểm học bạ THPT",
    "Xét điểm thi V-SAT",
    "Tuyển chọn chương trình tiên tiến và chất lượng cao"
],

diemSan: "Điểm sàn được xác định theo từng mã xét tuyển. Cần xem bảng ngưỡng đầu vào chính thức của trường.",

linkTuyenSinh: "https://tuyensinh.ctu.edu.vn"



    },

    {
        ten: "Trường Đại học Tiền Giang",
        diaChi: "Ấp Thân Bình, Xã Châu Thành, tỉnh Đồng Tháp",
        gioiThieu: "Trường đại học đào tạo nguồn nhân lực cho tỉnh Đồng Tháp và khu vực Đồng bằng sông Cửu Long, với nhiều ngành học ứng dụng.",
        viDo: 10.42556,
        kinhDo: 106.33083,
        nganh: [
            "Công nghệ thông tin"
        ],
        nghePhuHop: [
            "Lập trình viên",
            "Chuyên viên phân tích dữ liệu"
        ],
        website: "https://tgu.edu.vn",
        namTuyenSinh: 2026,

phuongThucXetTuyen: [
    "Xét kết quả thi tốt nghiệp THPT",
    "Xét học bạ THPT",
    "Xét kết quả kỳ thi V-SAT",
    "Xét kết quả kỳ thi ĐGNL ĐHQG TP.HCM và ĐH Sư phạm Hà Nội",
    "Xét tuyển thẳng"
],

diemSan: "Với phương thức thi THPT, các ngành khác có ngưỡng đầu vào từ 15 điểm; phương thức học bạ có ngưỡng riêng từ 18 điểm đối với các ngành khác. Cần kiểm tra điều kiện cụ thể của từng ngành.",

linkTuyenSinh: "https://tgu.edu.vn/topics/?0.497.0.0"

    }
];






// Khởi tạo câu hỏi đầu tiên
hienThiCauHoi();

// ===== CAREERQUEST =====

let diemCareerQuest = 0;
let buocCareerQuest = 0;

// HỆ THỐNG NHÂN VẬT CAREERQUEST

let nhanVatCareerQuest = {
    ten: "Thực tập sinh",
    capDo: 1,
    xp: 0,
    xpCanDeLenCap: 100,

    thuocTinh: {
        logic: 20,
        sangTao: 20,
        giaoTiep: 20,
        kyLuat: 20,
        thichNghi: 20
    },

    danhHieu: []
};
function nhanKinhNghiemCareerQuest(soXP) {
    nhanVatCareerQuest.xp += soXP;

    while (
        nhanVatCareerQuest.xp >=
        nhanVatCareerQuest.xpCanDeLenCap
    ) {
        nhanVatCareerQuest.xp -=
            nhanVatCareerQuest.xpCanDeLenCap;

        nhanVatCareerQuest.capDo++;

        nhanVatCareerQuest.xpCanDeLenCap += 50;

        alert(
            "Chúc mừng! Bạn đã lên cấp " +
            nhanVatCareerQuest.capDo
        );
    }

    capNhatGiaoDienNhanVat();
}



function tangThuocTinhCareerQuest(thuocTinh, soDiem) {
    if (
        nhanVatCareerQuest.thuocTinh[thuocTinh] === undefined
    ) {
        return;
    }

    nhanVatCareerQuest.thuocTinh[thuocTinh] = Math.min(
        100,
        nhanVatCareerQuest.thuocTinh[thuocTinh] + soDiem
    );

    capNhatGiaoDienNhanVat();
}
function capNhatGiaoDienNhanVat() {
    const nhanVat = nhanVatCareerQuest;

    document.getElementById("character-level").textContent =
        "Cấp độ: " + nhanVat.capDo;

    document.getElementById("character-xp").textContent =
        "XP: " + nhanVat.xp +
        " / " + nhanVat.xpCanDeLenCap;

    document.getElementById("xp-bar").style.width =
        (nhanVat.xp / nhanVat.xpCanDeLenCap * 100) + "%";

    const tenThuocTinh = {
        logic: "Logic",
        sangTao: "Sáng tạo",
        giaoTiep: "Giao tiếp",
        kyLuat: "Kỷ luật",
        thichNghi: "Thích nghi"
    };

    let noiDung = "";

    for (let ma in nhanVat.thuocTinh) {
        let diem = nhanVat.thuocTinh[ma];

        noiDung += `
            <div class="stat-item">
                <p>${tenThuocTinh[ma]}: ${diem}/100</p>
                <div class="stat-bar">
                    <div style="width:${diem}%"></div>
                </div>
            </div>
        `;
    }

    document.getElementById("character-stats").innerHTML =
        noiDung;

    document.getElementById("character-title").textContent =
        "Danh hiệu: " +
        (nhanVat.danhHieu.length
            ? nhanVat.danhHieu.join(", ")
            : "Chưa có");
}

const kichBanCareerQuest = [
    // TÌNH HUỐNG 1
    {
        cauChuyen: "Ngày đầu tiên tại công ty công nghệ! Bạn là thực tập sinh lập trình viên. Người hướng dẫn giao cho bạn nhiệm vụ kiểm tra một ứng dụng đang gặp lỗi. Bạn sẽ làm gì?",

        luaChon: [
            {
                noiDung: "Đọc yêu cầu và tìm hiểu lỗi trước.",
                diem: 1,
                xp: 25,
                thuocTinh: "logic",
                giaTri: 4
            },
            {
                noiDung: "Thử ngay một cách sửa mới.",
                diem: 1,
                xp: 20,
                thuocTinh: "sangTao",
                giaTri: 4
            }
        ]
    },

    // TÌNH HUỐNG 2
    {
        cauChuyen: "Bạn đã tìm thấy vị trí có thể gây ra lỗi nhưng chưa chắc chắn nguyên nhân. Bạn sẽ làm gì?",

        luaChon: [
            {
                noiDung: "Kiểm tra từng phần để tìm nguyên nhân.",
                diem: 1,
                xp: 25,
                thuocTinh: "logic",
                giaTri: 4
            },
            {
                noiDung: "Thử một hướng tiếp cận hoàn toàn mới.",
                diem: 1,
                xp: 20,
                thuocTinh: "sangTao",
                giaTri: 4
            }
        ]
    },

    // TÌNH HUỐNG 3
    {
        cauChuyen: "Bạn chưa biết cách sửa lỗi tốt nhất. Đồng đội đang sẵn sàng hỗ trợ bạn.",

        luaChon: [
            {
                noiDung: "Trao đổi với đồng đội để cùng tìm giải pháp.",
                diem: 1,
                xp: 25,
                thuocTinh: "giaoTiep",
                giaTri: 4
            },
            {
                noiDung: "Tự nghiên cứu và thử nghiệm giải pháp.",
                diem: 1,
                xp: 20,
                thuocTinh: "kyLuat",
                giaTri: 4
            }
        ]
    },

    // TÌNH HUỐNG 4
    {
        cauChuyen: "Dự án của nhóm có nguy cơ trễ hạn. Bạn nhận ra một số công việc vẫn chưa hoàn thành.",

        luaChon: [
            {
                noiDung: "Lập lại kế hoạch và ưu tiên công việc quan trọng.",
                diem: 1,
                xp: 25,
                thuocTinh: "kyLuat",
                giaTri: 5
            },
            {
                noiDung: "Đề xuất một phương án mới để rút ngắn quy trình.",
                diem: 1,
                xp: 25,
                thuocTinh: "sangTao",
                giaTri: 5
            }
        ]
    },

    // TÌNH HUỐNG 5
    {
        cauChuyen: "Bạn đưa ra một ý tưởng mới cho sản phẩm nhưng một số thành viên trong nhóm không đồng tình.",

        luaChon: [
            {
                noiDung: "Giải thích ý tưởng bằng lập luận và dữ liệu.",
                diem: 1,
                xp: 25,
                thuocTinh: "giaoTiep",
                giaTri: 5
            },
            {
                noiDung: "Tiếp thu góp ý và điều chỉnh ý tưởng.",
                diem: 1,
                xp: 25,
                thuocTinh: "thichNghi",
                giaTri: 5
            }
        ]
    },

    // TÌNH HUỐNG 6
    {
        cauChuyen: "Khách hàng bất ngờ thay đổi yêu cầu khi sản phẩm gần hoàn thành. Nhóm của bạn phải điều chỉnh kế hoạch.",

        luaChon: [
            {
                noiDung: "Phân tích yêu cầu mới và đánh giá ảnh hưởng.",
                diem: 1,
                xp: 25,
                thuocTinh: "logic",
                giaTri: 5
            },
            {
                noiDung: "Nhanh chóng đề xuất phương án thay thế.",
                diem: 1,
                xp: 25,
                thuocTinh: "thichNghi",
                giaTri: 5
            }
        ]
    },

    // TÌNH HUỐNG 7
    {
        cauChuyen: "Bạn được giao phụ trách một phần quan trọng của dự án. Thời gian không còn nhiều và trách nhiệm của bạn lớn hơn trước.",

        luaChon: [
            {
                noiDung: "Chia nhỏ nhiệm vụ và theo dõi tiến độ cẩn thận.",
                diem: 1,
                xp: 30,
                thuocTinh: "kyLuat",
                giaTri: 6
            },
            {
                noiDung: "Thử nghiệm một giải pháp sáng tạo để hoàn thành tốt hơn.",
                diem: 1,
                xp: 30,
                thuocTinh: "sangTao",
                giaTri: 6
            }
        ]
    },

    // TÌNH HUỐNG 8
    {
        cauChuyen: "Dự án đã hoàn thành. Bạn được mời trình bày thành quả trước ban lãnh đạo. Đây là cơ hội để chứng minh năng lực của mình.",

        luaChon: [
            {
                noiDung: "Tự tin trình bày kết quả và trả lời câu hỏi.",
                diem: 1,
                xp: 35,
                thuocTinh: "giaoTiep",
                giaTri: 6
            },
            {
                noiDung: "Đánh giá lại quá trình làm việc và đề xuất cải tiến.",
                diem: 1,
                xp: 35,
                thuocTinh: "logic",
                giaTri: 6
            }
        ]
    }
];
function moCareerQuest() {
    khoiTaoAmThanhCareerQuest();
amThanhBatDauGame();

    diemCareerQuest = 0;
    buocCareerQuest = 0;

    document.querySelector(".careerquest-entry").style.display = "none";
    document.getElementById("careerquest-game").style.display = "block";

    hienThiManCareerQuest();
    capNhatGiaoDienNhanVat();

}

function hienThiKetQuaCareerQuest() {
    amThanhHoanThanh();

    document.getElementById("game-story").textContent =
        "Chúc mừng! Bạn đã hoàn thành hành trình thực tập tại công ty công nghệ!";

    let tongThuocTinh = nhanVatCareerQuest.thuocTinh;

    let danhGia = "";

    if (diemCareerQuest >= 8) {
        danhGia = "Bạn đã thể hiện tinh thần học hỏi và khả năng xử lý công việc rất tốt!";
    } else {
        danhGia = "Bạn đã hoàn thành hành trình đầu tiên. Hãy tiếp tục rèn luyện các kỹ năng của mình!";
    }

    let noiDung = `
        <h3>🏆 TỔNG KẾT HÀNH TRÌNH</h3>

        <p>Cấp độ đạt được: ${nhanVatCareerQuest.capDo}</p>

        <p>Kinh nghiệm hiện tại:
        ${nhanVatCareerQuest.xp} /
        ${nhanVatCareerQuest.xpCanDeLenCap} XP</p>

        <p>Tổng điểm lựa chọn: ${diemCareerQuest}/8</p>

        <h4>Đánh giá nhân vật</h4>
        <p>${danhGia}</p>

        <h4>Thuộc tính hiện tại</h4>
    `;

    for (let ma in tongThuocTinh) {
        noiDung += `
            <p>${ma}: ${tongThuocTinh[ma]}/100</p>
        `;
    }

    noiDung += `
        <button onclick="moCareerQuest()">
            Chơi lại
        </button>
    `;

    document.getElementById("game-options").innerHTML = noiDung;
}


function hienThiManCareerQuest() {
    const manChoi = kichBanCareerQuest[buocCareerQuest];

    if (!manChoi) {
        hienThiKetQuaCareerQuest();
        return;
    }

    // Hiển thị nội dung tình huống
    document.getElementById("game-story").textContent =
        "TÌNH HUỐNG " + (buocCareerQuest + 1) + "/8\n\n" +
        manChoi.cauChuyen;

    // Hiển thị hai lựa chọn
    let noiDung = "";

    manChoi.luaChon.forEach((luaChon, index) => {
        noiDung += `
            <button onclick="chonLuaChonCareerQuest(${index})">
                ${luaChon.noiDung}
            </button>
        `;
    });

    document.getElementById("game-options").innerHTML = noiDung;
}

function chonLuaChonCareerQuest(luaChonIndex) {
    const manChoi = kichBanCareerQuest[buocCareerQuest];
    const luaChon = manChoi.luaChon[luaChonIndex];

    if (!luaChon) return;

    amThanhChonLuaChon();

    diemCareerQuest += luaChon.diem;

    // Nhận kinh nghiệm
    nhanKinhNghiemCareerQuest(luaChon.xp);

    // Tăng thuộc tính tương ứng
    tangThuocTinhCareerQuest(
        luaChon.thuocTinh,
        luaChon.giaTri
    );

    buocCareerQuest++;

    if (buocCareerQuest < kichBanCareerQuest.length) {
        hienThiManCareerQuest();
    } else {
        hienThiKetQuaCareerQuest();
    }
}

function hienThiKetQuaCareerQuest() {
    amThanhHoanThanh();

    document.getElementById("game-story").textContent =
        "Bạn đã hoàn thành nhiệm vụ đầu tiên tại công ty công nghệ!";

    let ketQua = "";

    if (diemCareerQuest === 3) {
        ketQua = "Xuất sắc! Bạn có tư duy tìm hiểu vấn đề, kiểm tra cẩn thận và biết phối hợp với đồng đội.";
    } else if (diemCareerQuest === 2) {
        ketQua = "Khá tốt! Bạn đã có một số cách xử lý hợp lý. Hãy tiếp tục rèn luyện kỹ năng giải quyết vấn đề.";
    } else {
        ketQua = "Đây là trải nghiệm đầu tiên! Hãy học cách phân tích vấn đề, kiểm tra và hợp tác trước khi đưa ra quyết định.";
    }

    document.getElementById("game-options").innerHTML = `
        <h3>Kết quả nhiệm vụ</h3>
        <p>Điểm của bạn: ${diemCareerQuest}/3</p>
        <p>${ketQua}</p>
        <button onclick="moCareerQuest()">Chơi lại</button>
    `;
}

function thoatCareerQuest() {
    document.getElementById("careerquest-game").style.display = "none";
    document.querySelector(".careerquest-entry").style.display = "block";
}


let ngheDangChon = "";
// Biến lưu bản đồ
let banDoTruong = null;
let lopGhimTruong = null;


// Khởi tạo bản đồ trường đại học
function khoiTaoBanDo() {

    // Tránh tạo bản đồ nhiều lần
    if (banDoTruong !== null) {
        return;
    }

    // Tạo bản đồ, tâm tại Cao Lãnh, Đồng Tháp
    banDoTruong = L.map("university-map").setView(
        [10.4602, 105.6329],
        9
    );

    // Thêm lớp bản đồ OpenStreetMap
    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }
    ).addTo(banDoTruong);
}
function capNhatGhimTruong(danhSach) {

    if (!banDoTruong) return;

    // Tạo lớp chứa ghim nếu chưa có
    if (lopGhimTruong === null) {
        lopGhimTruong = L.layerGroup().addTo(banDoTruong);
    }

    // Xóa ghim cũ
    lopGhimTruong.clearLayers();

    const cacViTri = [];

    danhSach.forEach(function(truong) {

        const viTri = [truong.viDo, truong.kinhDo];

        cacViTri.push(viTri);

        L.marker(viTri)
            .addTo(lopGhimTruong)
            .bindPopup(
                "<b>" + truong.ten + "</b><br>" +
                truong.diaChi
            );
    });

    // Tự động điều chỉnh bản đồ theo các trường
    if (cacViTri.length > 0) {
        banDoTruong.fitBounds(cacViTri, {
            padding: [30, 30],
            maxZoom: 12
        });
    }
}

function diChuyenDenTruong(tenTruong) {

    // Tìm trường được chọn
    const truong = danhSachTruong.find(function(item) {
        return item.ten === tenTruong;
    });

    if (!truong || !banDoTruong) {
        return;
    }

    // Lấy tọa độ trường
    const viTri = [
        truong.viDo,
        truong.kinhDo
    ];

    // Di chuyển bản đồ đến trường
    banDoTruong.flyTo(viTri, 15, {
        duration: 1
    });

    // Mở thông tin ghim của trường
    if (lopGhimTruong !== null) {

        lopGhimTruong.eachLayer(function(ghim) {

            const toaDo = ghim.getLatLng();

            if (
                Math.abs(toaDo.lat - truong.viDo) < 0.00001 &&
                Math.abs(toaDo.lng - truong.kinhDo) < 0.00001
            ) {
                setTimeout(function() {
                    ghim.openPopup();
                }, 1000);
            }

        });
    }
}

/* ===== CAREERQUEST SOUND SYSTEM ===== */

let amThanhBat = true;
let boTaoAmThanh = null;

function khoiTaoAmThanhCareerQuest() {
    if (!boTaoAmThanh) {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return;

        boTaoAmThanh = new AudioContextClass();
    }

    if (boTaoAmThanh.state === "suspended") {
        boTaoAmThanh.resume();
    }
}

function phatHieuUngAmThanh(tanSo, thoiLuong, loai = "sine") {
    if (!amThanhBat) return;

    khoiTaoAmThanhCareerQuest();
    if (!boTaoAmThanh) return;

    const oscillator = boTaoAmThanh.createOscillator();
    const gain = boTaoAmThanh.createGain();

    oscillator.type = loai;
    oscillator.frequency.setValueAtTime(
        tanSo,
        boTaoAmThanh.currentTime
    );

    gain.gain.setValueAtTime(
        0.08,
        boTaoAmThanh.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        boTaoAmThanh.currentTime + thoiLuong
    );

    oscillator.connect(gain);
    gain.connect(boTaoAmThanh.destination);

    oscillator.start();
    oscillator.stop(
        boTaoAmThanh.currentTime + thoiLuong
    );
}

function batTatAmThanhCareerQuest() {
    amThanhBat = !amThanhBat;

    document.getElementById("sound-button").textContent =
        amThanhBat
        ? "🔊 Âm thanh: Bật"
        : "🔇 Âm thanh: Tắt";

    if (amThanhBat) {
        khoiTaoAmThanhCareerQuest();
        phatHieuUngAmThanh(660, 0.15);
    }
}

function amThanhBatDauGame() {
    phatHieuUngAmThanh(440, 0.15);
    setTimeout(() => phatHieuUngAmThanh(660, 0.2), 160);
}

function amThanhChonLuaChon() {
    phatHieuUngAmThanh(520, 0.12, "square");
}

function amThanhHoanThanh() {
    phatHieuUngAmThanh(523, 0.2);
    setTimeout(() => phatHieuUngAmThanh(659, 0.2), 180);
    setTimeout(() => phatHieuUngAmThanh(784, 0.35), 360);
}






