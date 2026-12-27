# TH02 — DANH SÁCH HỌC LIỆU REST API

## 1. Giới thiệu
Ứng dụng React Native sử dụng REST API để tải và hiển thị danh sách học liệu.

## 2. Chức năng
- Tải danh sách dữ liệu từ REST API.
- Hiển thị trạng thái Loading.
- Thông báo khi xảy ra lỗi kết nối.
- Tìm kiếm học liệu theo tiêu đề.
- Tải lại dữ liệu từ API.

## 3. Công nghệ và dữ liệu
- React Native
- Expo
- JavaScript
- Fetch API
- useState, useEffect, FlatList

**API sử dụng:**

https://jsonplaceholder.typicode.com/posts

Phương thức: GET

## 4. Cấu trúc thư mục

```text
TH02/
└── CourseApp/
    ├── App.js
    ├── components/
    │   ├── Header.js
    │   ├── CourseCard.js
    │   └── Loading.js
    └── README.md
```

## 5. Cài đặt và chạy chương trình

```bash
npm install
npx expo start
```

## 6. Hướng dẫn kiểm thử

| Trường hợp | Kết quả |
|---|---|
| Có mạng | Tải và hiển thị dữ liệu |
| Mất mạng | Hiển thị thông báo lỗi |
| Khôi phục mạng | Nhấn tải lại để lấy dữ liệu |
| Tìm kiếm | Lọc theo tiêu đề |
| Không có kết quả | Hiển thị thông báo phù hợp |

## 7. Kết quả tự kiểm thử

- Có mạng: CHƯA THỬ
- Mất mạng và tải lại: CHƯA THỬ
- Tìm kiếm không có kết quả: CHƯA THỬ

*Sau khi kiểm tra thực tế, cập nhật CHƯA THỬ thành PASS hoặc FAIL.*

## 8. Hình ảnh minh chứng

- Giao diện tải dữ liệu thành công: <img width="1007" height="452" alt="image" src="https://github.com/user-attachments/assets/3ebc7b89-5c18-4079-bb56-59857d7f1ea1" />

- Giao diện lỗi kết nối: <img width="1001" height="523" alt="image" src="https://github.com/user-attachments/assets/11fd6279-a6b3-46b9-a55f-f79e3c567bd9" />

- Giao diện tìm kiếm: <img width="994" height="530" alt="image" src="https://github.com/user-attachments/assets/e89d0434-f2b5-41c9-8e20-4ce269270e01" />

                      <img width="1003" height="518" alt="image" src="https://github.com/user-attachments/assets/2c444299-3d35-43c1-b886-e389be0a1ffa" />
    
## 9. Ghi chú thực hành với AI (PLAI)
- Đã tìm hiểu cách sử dụng trạng thái Loading.
- Đã tìm hiểu cách xử lý lỗi khi gọi REST API.
- Đã tự chỉnh sửa phần xử lý lỗi và kiểm tra lại chương trình.

