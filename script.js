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
        moTa: "Phát triển phần mềm, website, ứng dụng và các hệ thống máy tính nhằm giải quyết nhu cầu trong học tập, công việc và đời sống.",
        congViec: "Viết mã nguồn, xây dựng website và ứng dụng, kiểm thử phần mềm, sửa lỗi và cập nhật tính năng.",
        kyNang: "Tư duy logic, giải quyết vấn đề, khả năng tự học, tính kiên trì và kỹ năng lập trình.",
        kienThuc: "Tin học, thuật toán, cấu trúc dữ liệu, cơ sở dữ liệu, ngôn ngữ lập trình và phát triển phần mềm.",
        moiTruong: "Công ty công nghệ, doanh nghiệp, ngân hàng, cơ quan nhà nước hoặc làm việc tự do.",
        huongPhatTrien: "Lập trình web, lập trình ứng dụng di động, phát triển phần mềm, trí tuệ nhân tạo hoặc phát triển trò chơi.",
        thachThuc: "Công nghệ thay đổi nhanh, thường xuyên phải cập nhật kiến thức và xử lý lỗi phức tạp.",
        coHoi: "Có thể làm việc trong nhiều lĩnh vực vì phần mềm và hệ thống số được sử dụng rộng rãi."
    },
    {
        ten: "Chuyên viên phân tích dữ liệu",
        maRIASEC: "IC",
        moTa: "Thu thập, xử lý và phân tích dữ liệu để tìm ra thông tin hữu ích, hỗ trợ tổ chức và doanh nghiệp đưa ra quyết định.",
        congViec: "Thu thập dữ liệu, làm sạch dữ liệu, phân tích số liệu, xây dựng biểu đồ, lập báo cáo và trình bày kết quả.",
        kyNang: "Tư duy phân tích, toán học, thống kê, sự cẩn thận, khả năng giải thích số liệu và sử dụng công cụ dữ liệu.",
        kienThuc: "Toán học, xác suất thống kê, cơ sở dữ liệu, Excel, SQL, trực quan hóa dữ liệu và kiến thức cơ bản về lập trình.",
        moiTruong: "Doanh nghiệp, ngân hàng, công ty công nghệ, tổ chức nghiên cứu, cơ quan quản lý và các đơn vị kinh doanh.",
        huongPhatTrien: "Chuyên viên phân tích dữ liệu, phân tích kinh doanh, kỹ sư dữ liệu hoặc chuyên gia khoa học dữ liệu.",
        thachThuc: "Dữ liệu có thể thiếu, sai lệch hoặc rất lớn; cần kiểm tra kỹ để tránh đưa ra kết luận không chính xác.",
        coHoi: "Nhu cầu phân tích dữ liệu xuất hiện trong nhiều lĩnh vực như tài chính, giáo dục, thương mại và công nghệ."
    },
    {
        ten: "Kỹ sư phần mềm",
        maRIASEC: "IRC",
        moTa: "Áp dụng các nguyên tắc kỹ thuật để phân tích, thiết kế, xây dựng, kiểm thử và bảo trì những hệ thống phần mềm.",
        congViec: "Phân tích yêu cầu, thiết kế hệ thống, viết mã, kiểm thử, phối hợp với nhóm phát triển và cải tiến sản phẩm.",
        kyNang: "Tư duy logic, lập trình, thiết kế hệ thống, giải quyết vấn đề, giao tiếp và làm việc nhóm.",
        kienThuc: "Khoa học máy tính, thuật toán, cấu trúc dữ liệu, kiến trúc phần mềm, cơ sở dữ liệu và quy trình phát triển phần mềm.",
        moiTruong: "Công ty phần mềm, doanh nghiệp công nghệ, ngân hàng, tổ chức tài chính và các đơn vị có bộ phận công nghệ thông tin.",
        huongPhatTrien: "Kỹ sư phần mềm cấp cao, kiến trúc sư phần mềm, trưởng nhóm kỹ thuật hoặc quản lý dự án công nghệ.",
        thachThuc: "Dự án có thể phức tạp, yêu cầu thay đổi và cần phối hợp nhiều thành viên để đảm bảo chất lượng sản phẩm.",
        coHoi: "Có thể tham gia phát triển phần mềm, hệ thống doanh nghiệp, ứng dụng di động, nền tảng trực tuyến và sản phẩm công nghệ."
    },
    {
        ten: "Kỹ sư cơ khí",
        maRIASEC: "RIE",
        moTa: "Nghiên cứu, thiết kế, chế tạo, vận hành và cải tiến máy móc, thiết bị तथा hệ thống cơ khí phục vụ sản xuất và đời sống.",
        congViec: "Thiết kế bản vẽ kỹ thuật, lựa chọn vật liệu, hỗ trợ chế tạo, kiểm tra thiết bị, bảo trì máy móc và cải tiến quy trình sản xuất.",
        kyNang: "Tư duy kỹ thuật, khả năng tính toán, đọc bản vẽ, giải quyết vấn đề, sự cẩn thận và làm việc nhóm.",
        kienThuc: "Toán, vật lý, cơ học, sức bền vật liệu, nguyên lý máy, công nghệ chế tạo và phần mềm thiết kế kỹ thuật.",
        moiTruong: "Nhà máy, xưởng sản xuất, doanh nghiệp chế tạo máy, công ty kỹ thuật, trung tâm nghiên cứu và phòng thiết kế.",
        huongPhatTrien: "Thiết kế máy, kỹ thuật sản xuất, tự động hóa, cơ điện tử, bảo trì công nghiệp hoặc quản lý kỹ thuật.",
        thachThuc: "Cần độ chính xác cao, thường xuyên cập nhật công nghệ và tuân thủ nghiêm ngặt các yêu cầu kỹ thuật, an toàn.",
        coHoi: "Có thể làm việc trong các ngành chế tạo máy, ô tô, sản xuất công nghiệp, năng lượng và tự động hóa."
    },
    {
        ten: "Nhà thiết kế đồ họa",
        maRIASEC: "AIE",
        moTa: "Sử dụng hình ảnh, màu sắc, kiểu chữ và bố cục để truyền tải thông điệp, tạo ra sản phẩm truyền thông trực quan.",
        congViec: "Thiết kế poster, logo, bộ nhận diện thương hiệu, ấn phẩm quảng cáo, hình ảnh mạng xã hội và tài liệu truyền thông.",
        kyNang: "Tư duy sáng tạo, cảm nhận hình ảnh, phối màu, sắp xếp bố cục, giao tiếp và tiếp nhận góp ý.",
        kienThuc: "Mỹ thuật cơ bản, nguyên lý thiết kế, màu sắc, kiểu chữ, bố cục, truyền thông thị giác và phần mềm thiết kế.",
        moiTruong: "Công ty truyền thông, studio thiết kế, doanh nghiệp quảng cáo, bộ phận marketing hoặc làm việc tự do.",
        huongPhatTrien: "Thiết kế thương hiệu, thiết kế giao diện, minh họa, thiết kế chuyển động hoặc giám đốc sáng tạo.",
        thachThuc: "Cần liên tục sáng tạo, đáp ứng yêu cầu khách hàng, điều chỉnh sản phẩm và theo kịp xu hướng thiết kế.",
        coHoi: "Có thể làm việc trong quảng cáo, truyền thông, xuất bản, thương mại điện tử, giải trí và thiết kế sản phẩm số."
    },
    {
        ten: "Giáo viên",
        maRIASEC: "SAI",
        moTa: "Tổ chức hoạt động dạy học, truyền đạt kiến thức và hỗ trợ học sinh phát triển năng lực, phẩm chất.",
        congViec: "Soạn giáo án, giảng dạy, thiết kế hoạt động học tập, kiểm tra đánh giá, theo dõi tiến bộ và trao đổi với phụ huynh.",
        kyNang: "Giao tiếp, thuyết trình, truyền đạt kiến thức, kiên nhẫn, tổ chức lớp học và xử lý tình huống sư phạm.",
        kienThuc: "Kiến thức chuyên môn của môn học, tâm lý học giáo dục, phương pháp giảng dạy và công nghệ giáo dục.",
        moiTruong: "Trường học, trung tâm giáo dục, cơ sở đào tạo hoặc các tổ chức giáo dục trực tuyến.",
        huongPhatTrien: "Giáo viên chủ nhiệm, giáo viên cốt cán, tổ trưởng chuyên môn, chuyên viên giáo dục hoặc cán bộ quản lý.",
        thachThuc: "Cần chuẩn bị bài giảng thường xuyên, thích nghi với sự khác biệt của học sinh và cập nhật phương pháp giáo dục.",
        coHoi: "Có thể giảng dạy ở các cấp học hoặc tham gia xây dựng chương trình, học liệu và hoạt động giáo dục."
    },
    {
        ten: "Chuyên viên marketing",
        maRIASEC: "EAS",
        moTa: "Nghiên cứu thị trường, xây dựng chiến lược truyền thông và triển khai hoạt động quảng bá sản phẩm, dịch vụ, thương hiệu.",
        congViec: "Nghiên cứu khách hàng, lập kế hoạch quảng cáo, sáng tạo nội dung, quản lý kênh truyền thông và đánh giá hiệu quả chiến dịch.",
        kyNang: "Sáng tạo, giao tiếp, thuyết phục, phân tích thị trường, lập kế hoạch và làm việc nhóm.",
        kienThuc: "Marketing căn bản, hành vi người tiêu dùng, nghiên cứu thị trường, truyền thông, thương hiệu và marketing số.",
        moiTruong: "Doanh nghiệp, công ty quảng cáo, công ty truyền thông, tổ chức thương mại và bộ phận phát triển thương hiệu.",
        huongPhatTrien: "Marketing số, quản lý thương hiệu, nghiên cứu thị trường, truyền thông, quản lý chiến dịch hoặc giám đốc marketing.",
        thachThuc: "Xu hướng và nhu cầu khách hàng thay đổi liên tục; hiệu quả chiến dịch cần được theo dõi và đánh giá bằng dữ liệu.",
        coHoi: "Có thể làm việc trong hầu hết lĩnh vực kinh doanh, từ bán lẻ, giáo dục đến công nghệ và dịch vụ."
    },
    {
        ten: "Kế toán",
        maRIASEC: "CIE",
        moTa: "Ghi nhận, kiểm tra, tổng hợp và cung cấp thông tin về các hoạt động tài chính của tổ chức, doanh nghiệp.",
        congViec: "Kiểm tra chứng từ, ghi sổ kế toán, lập báo cáo tài chính, theo dõi thu chi và hỗ trợ công tác quyết toán.",
        kyNang: "Tính toán, tư duy logic, cẩn thận, trung thực, quản lý thời gian và sử dụng phần mềm kế toán.",
        kienThuc: "Nguyên lý kế toán, kế toán tài chính, kế toán quản trị, thuế, kiểm toán và pháp luật liên quan.",
        moiTruong: "Doanh nghiệp, ngân hàng, công ty dịch vụ kế toán, cơ quan nhà nước và tổ chức phi lợi nhuận.",
        huongPhatTrien: "Kế toán tổng hợp, kế toán trưởng, kiểm toán viên, chuyên viên thuế hoặc chuyên viên phân tích tài chính.",
        thachThuc: "Công việc đòi hỏi độ chính xác cao, tuân thủ quy định và thường có áp lực vào các kỳ báo cáo, quyết toán.",
        coHoi: "Hầu hết tổ chức và doanh nghiệp đều cần công tác kế toán, tạo ra nhiều vị trí việc làm ở các quy mô khác nhau."
    },
    {
        ten: "Chuyên viên nhân sự",
        maRIASEC: "SEI",
        moTa: "Thực hiện các hoạt động tuyển dụng, đào tạo, phát triển và hỗ trợ quản lý nguồn nhân lực trong tổ chức.",
        congViec: "Đăng tin tuyển dụng, sàng lọc hồ sơ, hỗ trợ phỏng vấn, quản lý hồ sơ nhân viên, tổ chức đào tạo và thực hiện chính sách nhân sự.",
        kyNang: "Giao tiếp, lắng nghe, tổ chức công việc, giải quyết vấn đề, bảo mật thông tin và xử lý tình huống.",
        kienThuc: "Quản trị nhân lực, tâm lý học lao động, luật lao động, tuyển dụng, đào tạo và quản lý tiền lương.",
        moiTruong: "Doanh nghiệp, cơ quan nhà nước, tổ chức giáo dục, công ty dịch vụ nhân sự và tổ chức phi lợi nhuận.",
        huongPhatTrien: "Chuyên viên tuyển dụng, chuyên viên đào tạo, chuyên viên tiền lương, quản lý nhân sự hoặc giám đốc nhân sự.",
        thachThuc: "Cần cân bằng nhu cầu của người lao động và tổ chức, xử lý thông tin nhạy cảm và giải quyết các tình huống nhân sự.",
        coHoi: "Có thể làm việc tại nhiều loại hình tổ chức vì hoạt động quản lý con người là nhu cầu phổ biến."
    },
    {
        ten: "Nhà nghiên cứu khoa học",
        maRIASEC: "IRA",
        moTa: "Đặt câu hỏi, xây dựng giả thuyết, tiến hành nghiên cứu và phân tích kết quả nhằm tạo ra tri thức hoặc giải pháp mới.",
        congViec: "Tìm hiểu tài liệu, thiết kế nghiên cứu, thực hiện thí nghiệm hoặc khảo sát, phân tích kết quả và trình bày công bố khoa học.",
        kyNang: "Tư duy phản biện, quan sát, phân tích, tính kiên trì, phương pháp nghiên cứu và kỹ năng viết báo cáo.",
        kienThuc: "Kiến thức chuyên sâu trong lĩnh vực nghiên cứu, phương pháp khoa học, thống kê, xử lý dữ liệu và đạo đức nghiên cứu.",
        moiTruong: "Trường đại học, viện nghiên cứu, phòng thí nghiệm, trung tâm khoa học và bộ phận nghiên cứu phát triển của doanh nghiệp.",
        huongPhatTrien: "Trợ lý nghiên cứu, nghiên cứu viên, chuyên gia nghiên cứu, giảng viên hoặc trưởng nhóm nghiên cứu.",
        thachThuc: "Nghiên cứu thường cần nhiều thời gian, kết quả không phải lúc nào cũng như dự đoán và đòi hỏi tính chính xác cao.",
        coHoi: "Có thể tham gia các lĩnh vực khoa học tự nhiên, kỹ thuật, công nghệ, xã hội, giáo dục và y sinh."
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
            "Kỹ sư phần mềm",
            "Nhà nghiên cứu khoa học"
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

    },
   {
    ten: "Đại học Tôn Đức Thắng",
    diaChi: "19 Nguyễn Hữu Thọ, phường Tân Hưng, TP. Hồ Chí Minh",
    gioiThieu: "Trường đại học đa ngành với các chương trình đào tạo về kỹ thuật, kinh tế, quản trị, thiết kế và khoa học.",
    viDo: 10.731909,
    kinhDo: 106.698476,
    nganh: [
        "Thiết kế đồ họa",
        "Marketing",
        "Kế toán",
        "Quản trị nhân lực",
        "Công nghệ sinh học",
        "Toán ứng dụng",
        "Thống kê"
    ],
    nghePhuHop: [
        "Nhà thiết kế đồ họa",
        "Chuyên viên marketing",
        "Kế toán",
        "Chuyên viên nhân sự",
        "Nhà nghiên cứu khoa học"
    ],
    website: "https://tdtu.edu.vn",
    namTuyenSinh: 2026,
    phuongThucXetTuyen: [
        "Tra cứu phương thức xét tuyển theo đề án tuyển sinh chính thức năm 2026"
    ],
    diemSan: "Tra cứu ngưỡng đầu vào theo từng ngành và phương thức tại trang tuyển sinh chính thức.",
    linkTuyenSinh: "https://admission.tdtu.edu.vn"
},
{
    ten: "Đại học Công nghệ Kỹ thuật Vĩnh Long",
    diaChi: "73 Nguyễn Huệ, phường Long Châu, tỉnh Vĩnh Long",
    gioiThieu: "Trường đại học công lập định hướng đào tạo công nghệ, kỹ thuật, ứng dụng và nghiên cứu.",
    viDo: 10.250069,
    kinhDo: 105.962169,
    nganh: [
        "Công nghệ kỹ thuật cơ khí",
        "Cơ điện tử",
        "Công nghệ kỹ thuật ô tô"
    ],
    nghePhuHop: [
        "Kỹ sư cơ khí"
    ],
    website: "https://vlute.edu.vn",
    namTuyenSinh: 2026,
    phuongThucXetTuyen: [
        "Tra cứu phương thức xét tuyển theo đề án tuyển sinh chính thức năm 2026"
    ],
    diemSan: "Tra cứu ngưỡng đầu vào theo từng ngành và phương thức tại trang tuyển sinh chính thức.",
    linkTuyenSinh: "https://vlute.edu.vn"
},
{
    ten: "Đại học Công Thương TP.HCM",
    diaChi: "140 Lê Trọng Tấn, phường Tây Thạnh, TP. Hồ Chí Minh",
    gioiThieu: "Trường đại học đào tạo đa ngành, trong đó có các lĩnh vực kỹ thuật, cơ khí, kinh tế và quản trị.",
    viDo: 10.80692,
    kinhDo: 106.62868,
    nganh: [
        "Kỹ thuật cơ khí",
        "Công nghệ chế tạo máy",
        "Kỹ thuật cơ điện tử",
        "Kế toán",
        "Marketing"
    ],
    nghePhuHop: [
        "Kỹ sư cơ khí",
        "Kế toán",
        "Chuyên viên marketing"
    ],
    website: "https://huit.edu.vn",
    namTuyenSinh: 2026,
    phuongThucXetTuyen: [
        "Tra cứu phương thức xét tuyển theo đề án tuyển sinh chính thức năm 2026"
    ],
    diemSan: "Tra cứu ngưỡng đầu vào theo từng ngành và phương thức tại trang tuyển sinh chính thức.",
    linkTuyenSinh: "https://ts.huit.edu.vn"
},
{
    ten: "Đại học FPT - Campus Cần Thơ",
    diaChi: "600 Nguyễn Văn Cừ nối dài, phường An Bình, TP. Cần Thơ",
    gioiThieu: "Cơ sở đào tạo của Đại học FPT tại Cần Thơ, tập trung vào công nghệ, kinh doanh và truyền thông.",
    viDo: 10.01378,
    kinhDo: 105.732,
    nganh: [
        "Công nghệ thông tin",
        "Kỹ thuật phần mềm",
        "Khoa học dữ liệu ứng dụng",
        "Thiết kế đồ họa và nghệ thuật số",
        "Marketing",
        "Trí tuệ nhân tạo"
    ],
    nghePhuHop: [
        "Lập trình viên",
        "Chuyên viên phân tích dữ liệu",
        "Kỹ sư phần mềm",
        "Nhà thiết kế đồ họa",
        "Chuyên viên marketing"
    ],
    website: "https://cantho.fpt.edu.vn",
    namTuyenSinh: 2026,
    phuongThucXetTuyen: [
        "Tra cứu phương thức xét tuyển theo quy chế tuyển sinh chính thức năm 2026"
    ],
    diemSan: "Tra cứu điều kiện tuyển sinh và ngưỡng đầu vào theo quy chế chính thức năm 2026.",
    linkTuyenSinh: "https://cantho.fpt.edu.vn/tuyen-sinh/"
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

    // Đặt lại điểm và tiến trình
    diemCareerQuest = 0;
    buocCareerQuest = 0;

    // Đặt lại hồ sơ nhân vật
    nhanVatCareerQuest = {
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

    // Mở giao diện trò chơi
    document.querySelector(".careerquest-entry").style.display = "none";
    document.getElementById("careerquest-game").style.display = "block";

    hienThiManCareerQuest();
    capNhatGiaoDienNhanVat();
}


function hienThiKetQuaCareerQuest() {
    amThanhHoanThanh();

    const nhanVat = nhanVatCareerQuest;

    // Xác định danh hiệu theo thuộc tính cao nhất
    const tenDanhHieu = {
        logic: "Nhà phân tích tài ba",
        sangTao: "Người kiến tạo ý tưởng",
        giaoTiep: "Bậc thầy kết nối",
        kyLuat: "Người thực thi xuất sắc",
        thichNghi: "Nhà thích nghi linh hoạt"
    };

    let diemCaoNhat = Math.max(
        ...Object.values(nhanVat.thuocTinh)
    );

    nhanVat.danhHieu = Object.keys(nhanVat.thuocTinh)
        .filter(ma => nhanVat.thuocTinh[ma] === diemCaoNhat)
        .map(ma => tenDanhHieu[ma]);

    // Tìm thuộc tính nổi bật và thuộc tính cần phát triển
    const danhSachThuocTinh = Object.entries(nhanVat.thuocTinh)
        .sort((a, b) => b[1] - a[1]);

    const tenThuocTinh = {
        logic: "Logic",
        sangTao: "Sáng tạo",
        giaoTiep: "Giao tiếp",
        kyLuat: "Kỷ luật",
        thichNghi: "Thích nghi"
    };

    const noiBat = danhSachThuocTinh[0];
    const canPhatTrien = danhSachThuocTinh[danhSachThuocTinh.length - 1];

    let nhanXet = "";

    if (diemCaoNhat === 20) {
        nhanXet = "Bạn đã hoàn thành hành trình đầu tiên. Hãy tiếp tục thử sức với nhiều lựa chọn khác để khám phá thêm thế mạnh của mình!";
    } else {
        nhanXet = "Thế mạnh nổi bật của bạn là " +
            tenThuocTinh[noiBat[0]] +
            ". Bạn có thể tiếp tục phát huy thế mạnh này trong học tập và công việc.";

        if (noiBat[1] > canPhatTrien[1]) {
            nhanXet += " Bạn cũng có thể rèn luyện thêm kỹ năng " +
                tenThuocTinh[canPhatTrien[0]] + ".";
        }
    }

    // Nội dung tổng kết
    document.getElementById("game-story").textContent =
        "CHÚC MỪNG! Bạn đã hoàn thành hành trình CareerQuest với đủ 8 tình huống!";

    let noiDung = `
        <h3>🏆 TỔNG KẾT HÀNH TRÌNH</h3>

        <p><strong>Tiến độ:</strong> 8/8 tình huống hoàn thành</p>

        <p><strong>Cấp độ đạt được:</strong> ${nhanVat.capDo}</p>

        <p><strong>XP hiện tại:</strong> ${nhanVat.xp} / ${nhanVat.xpCanDeLenCap}</p>

        <h3>⭐ DANH HIỆU CỦA BẠN</h3>
        <p>${nhanVat.danhHieu.join(" + ")}</p>

        <h3>📊 HỒ SƠ NĂNG LỰC</h3>
    `;

   for (let ma in nhanVat.thuocTinh) {
    let diem = nhanVat.thuocTinh[ma];

    noiDung += `
        <div class="result-stat">
            <div class="result-stat-info">
                <span>${tenThuocTinh[ma]}</span>
                <strong>${diem}/100</strong>
            </div>

            <div class="result-stat-bar">
                <div style="width: ${diem}%"></div>
            </div>
        </div>
    `;
}


    noiDung += `
        <h3>💡 NHẬN XÉT</h3>
        <p>${nhanXet}</p>

        <button onclick="moCareerQuest()">Chơi lại</button>
    `;

    document.getElementById("game-options").innerHTML = noiDung;

    // Cập nhật danh hiệu trên hồ sơ nhân vật
    capNhatGiaoDienNhanVat();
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
function thoatCareerQuest() {
    document.getElementById("careerquest-game").style.display = "none";
    document.querySelector(".careerquest-entry").style.display = "block";
}






