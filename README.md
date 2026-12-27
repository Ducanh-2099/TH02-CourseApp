# TH02 – DANH SÁCH HỌC LIỆU REST API

## 1. Giới thiệu

Ứng dụng danh sách học liệu được xây dựng bằng React Native và Expo. Ứng dụng sử dụng REST API để lấy dữ liệu JSON và hiển thị danh sách bài viết trên giao diện điện thoại.

## 2. Chức năng chính

- Tải danh sách dữ liệu từ REST API.
- Hiển thị danh sách bài viết.
- Hiển thị trạng thái đang tải (Loading).
- Thông báo khi tải dữ liệu thành công.
- Xử lý lỗi khi mất kết nối Internet.
- Tìm kiếm học liệu theo tiêu đề.
- Tải lại dữ liệu khi có kết nối Internet trở lại.
- Sử dụng component tái sử dụng để hiển thị dữ liệu.

## 3. Công nghệ sử dụng

- React Native
- Expo
- TypeScript
- REST API
- Fetch API
- React Hooks: useState, useEffect
- FlatList

## 4. API sử dụng

**Địa chỉ API:**

https://jsonplaceholder.typicode.com/posts

- Phương thức: GET
- Định dạng dữ liệu: JSON
- Dữ liệu trả về: Danh sách 100 bài viết.
- Không yêu cầu API Key.

Mỗi bài viết gồm các thông tin:
- id: Mã bài viết.
- userId: Mã người dùng.
- title: Tiêu đề bài viết.
- body: Nội dung bài viết.

## 5. Cấu trúc thư mục

```text
CourseApp/
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── explore.tsx
│   ├── components/
│   │   └── CourseCard.tsx
│   ├── constants/
│   ├── hooks/
│   └── global.css
├── assets/
├── screenshots/
│   ├── success.png
│   ├── error.png
│   └── search.png
├── app.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 6. Hướng dẫn cài đặt và chạy chương trình

### Bước 1: Tải mã nguồn

Clone repository từ GitHub:

```bash
git clone LINK_GITHUB
```

### Bước 2: Mở thư mục dự án

```bash
cd CourseApp
```

### Bước 3: Cài đặt thư viện

```bash
npm install
```

### Bước 4: Khởi chạy ứng dụng

```bash
npx expo start
```

Quét mã QR bằng ứng dụng Expo Go để chạy trên điện thoại.

## 7. Hướng dẫn kiểm thử

### Trường hợp 1: Có kết nối Internet

1. Bật Wi-Fi hoặc dữ liệu di động.
2. Mở ứng dụng.
3. Quan sát trạng thái Loading.
4. Kiểm tra danh sách bài viết được tải từ API.

Kết quả mong đợi: Danh sách bài viết được hiển thị đầy đủ.

### Trường hợp 2: Mất kết nối Internet

1. Tắt Wi-Fi và dữ liệu di động.
2. Mở lại ứng dụng.
3. Quan sát thông báo lỗi.

Kết quả mong đợi: Ứng dụng hiển thị thông báo không thể tải dữ liệu và nút thử lại.

### Trường hợp 3: Khôi phục kết nối Internet

1. Bật lại Wi-Fi hoặc dữ liệu di động.
2. Nhấn nút THỬ LẠI.
3. Kiểm tra dữ liệu được tải lại.

Kết quả mong đợi: Danh sách bài viết xuất hiện trở lại.

### Trường hợp 4: Tìm kiếm học liệu

1. Nhập từ khóa vào ô tìm kiếm.
2. Kiểm tra danh sách kết quả.
3. Nhập từ khóa không tồn tại.

Kết quả mong đợi: Ứng dụng lọc bài viết theo tiêu đề hoặc thông báo không tìm thấy học liệu.

## 8. Kết quả tự kiểm thử

- Có mạng: CHƯA THỬ
- Mất mạng và tải lại: CHƯA THỬ
- Tìm kiếm không có kết quả: CHƯA THỬ

Sau khi kiểm thử thực tế, cập nhật trạng thái tương ứng thành PASS hoặc FAIL.

## 9. Hình ảnh minh chứng

Các hình ảnh kiểm thử được lưu trong thư mục `screenshots`.

| Tên ảnh | Nội dung |
|---|---|
| <img width="1007" height="452" alt="image" src="https://github.com/user-attachments/assets/3ebc7b89-5c18-4079-bb56-59857d7f1ea1" /> | Giao diện tải dữ liệu thành công |
| <img width="1001" height="523" alt="image" src="https://github.com/user-attachments/assets/11fd6279-a6b3-46b9-a55f-f79e3c567bd9" /> | Giao diện khi mất kết nối Internet |
| <img width="994" height="530" alt="image" src="https://github.com/user-attachments/assets/e89d0434-f2b5-41c9-8e20-4ce269270e01" />
<img width="1003" height="518" alt="image" src="https://github.com/user-attachments/assets/2c444299-3d35-43c1-b886-e389be0a1ffa" />| Giao diện tìm kiếm học liệu |

## 10. Ghi chú thực hành với PLAI

- Đã tìm hiểu cách gọi REST API bằng Fetch API.
- Đã tìm hiểu cách sử dụng useState và useEffect.
- Đã thực hành xử lý trạng thái Loading.
- Đã tìm hiểu cách xử lý lỗi khi mất kết nối Internet.
- Đã tự chỉnh sửa phần xử lý lỗi và kiểm tra lại chương trình.

## 11. Kết luận

Ứng dụng hoàn thành các chức năng cơ bản của bài thực hành TH02: đọc dữ liệu JSON từ REST API, hiển thị danh sách, tìm kiếm học liệu, xử lý trạng thái tải dữ liệu và hỗ trợ tải lại khi xảy ra lỗi kết nối.

## 12. Thông tin GitHub

Repository: LINK_GITHUB
