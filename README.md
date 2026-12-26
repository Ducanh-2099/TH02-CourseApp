# TH02 – COURSE APP

## 1. Giới thiệu
Ứng dụng danh sách khóa học sử dụng React Native và Expo, lấy dữ liệu từ REST API.

## 2. Chức năng
- Tải danh sách khóa học từ API.
- Hiển thị dữ liệu bằng FlatList.
- Tìm kiếm khóa học theo tên.
- Hiển thị trạng thái đang tải.
- Xử lý lỗi kết nối Internet.
- Hỗ trợ tải lại dữ liệu.

## 3. Công nghệ
- React Native
- Expo
- JavaScript
- REST API
- Fetch API
- useState và useEffect

## 4. API sử dụng
https://api.sampleapis.com/courses/cs

Phương thức: GET

## 5. Cấu trúc thư mục
```text
CourseApp/
├── App.js
└── components/
    ├── Header.js
    ├── CourseCard.js
    └── Loading.js
```

## 6. Cài đặt và chạy

```bash
npm install
npx expo start
```

## 7. Hướng dẫn kiểm thử

### Trường hợp 1: Bình thường
- Bật Internet.
- Mở ứng dụng.
- Kiểm tra danh sách khóa học.
- Thử tìm kiếm khóa học.

### Trường hợp 2: Mất mạng
- Tắt Wi-Fi và dữ liệu di động.
- Mở lại ứng dụng.
- Kiểm tra thông báo lỗi.
- Kiểm tra nút TRY AGAIN.

### Trường hợp 3: Khôi phục mạng
- Bật lại Internet.
- Nhấn TRY AGAIN.
- Kiểm tra danh sách khóa học được tải lại.

## 8. Hình ảnh minh chứng

### Giao diện tải dữ liệu
![Loading](screenshots/loading.png)

### Giao diện danh sách khóa học
![Success](screenshots/success.png)

### Giao diện lỗi kết nối
![Error](screenshots/error.png)
