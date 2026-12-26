# Core Platform Admin

Trang quản trị của phân hệ **Core Platform** trong bộ ERP. Người quản trị dùng trang này để quản lý danh mục dùng chung (địa lý, tiền tệ, ngân hàng, thuế) và bản dịch giao diện.

Viết bằng Angular 21 và NG-ZORRO, gọi API của [coreplatform-api](https://github.com/HoangHoan04/coreplatform-api).

## Màn hình đã có

| Nhóm      | Màn hình                                                                                     |
| --------- | -------------------------------------------------------------------------------------------- |
| Tài khoản | Đăng nhập, đổi mật khẩu                                                                      |
| Trang chủ | Số liệu chung, biểu đồ đăng nhập 7, 14 hoặc 30 ngày, lần đăng nhập gần đây, danh sách module |
| Địa lý    | Quốc gia, đơn vị hành chính, ánh xạ đơn vị hành chính (sáp nhập, tách, đổi tên)              |
| Tài chính | Tiền tệ, tỷ giá, ngân hàng, loại thuế, thuế suất                                             |
| Cấu hình  | Ngôn ngữ, bản dịch                                                                           |

Tính năng chung:

- Nhập Excel có bước xem trước và xuất Excel ở các danh mục có hỗ trợ.
- Menu và đường dẫn ẩn hiện theo quyền của tài khoản.
- Tự làm mới token khi hết hạn, các yêu cầu đang chờ dùng chung một lần làm mới.
- Giao diện sáng, tối hoặc theo hệ thống; chỉnh được màu, thanh bên và thẻ trang.

### Chưa có

Menu đã khai báo thêm nhiều mục nhưng **chưa có màn hình**, bấm vào sẽ ra trang không tìm thấy: đơn vị tính, lịch làm việc, đánh số chứng từ, tổ chức, người dùng và vai trò, lưu trữ, thông báo, quy trình duyệt, tích hợp, AI, tác vụ nền, gateway, nhật ký, giám sát, thông tin hệ thống và cơ sở dữ liệu. API cho đơn vị tính, lịch làm việc và đánh số chứng từ đã sẵn sàng ở máy chủ.

## Chạy trên máy

Cần Node.js, Yarn 1.22 và `coreplatform-api` đang chạy ở `http://localhost:5036`.

```bash
yarn install
yarn start
```

Trang mở ở <http://localhost:4200>. Tài khoản đầu tiên do máy chủ tạo, xem README của [coreplatform-api](https://github.com/HoangHoan04/coreplatform-api).

| Lệnh                                | Việc                                                           |
| ----------------------------------- | -------------------------------------------------------------- |
| `yarn build`                        | Đóng gói vào `dist`                                            |
| `yarn i18n:extract`                 | Quét khóa dịch trong mã nguồn (tự chạy trước `start`, `build`) |
| `yarn format` / `yarn format:check` | Sửa hoặc kiểm tra định dạng                                    |

## Đưa lên máy chủ

Địa chỉ API nằm trong `src/environments`. Tệp `environment.production.ts` hiện vẫn trỏ về `http://localhost:5036/api`, **phải đổi trước khi chạy `yarn build`**. Máy chủ web cần trả `index.html` cho mọi đường dẫn không phải tệp tĩnh, và `coreplatform-api` phải cho phép tên miền của trang trong cấu hình CORS.

## Đa ngôn ngữ

Bản dịch lấy từ API, không nằm trong tệp tĩnh. Khóa mới viết trong mã nguồn được `extract-i18n-keys.mjs` gom vào `i18n-keys.generated.ts`. Sau đó vào **Cấu hình › Bản dịch**, bấm **Đồng bộ khóa** để đưa lên máy chủ rồi dịch.

## Cấu trúc

```
src/app/
├── core/     # gọi API, đăng nhập, quyền, đa ngôn ngữ, khai báo menu (routes.config.ts)
├── layout/   # khung trang quản trị và trang đăng nhập
├── pages/    # auth, main (home, mdm, config), other (trang lỗi)
└── shared/   # bảng, bộ lọc, hộp nhập Excel dùng chung
scripts/      # công cụ quét khóa dịch
```

Thêm màn hình: tạo component trong `pages/main`, khai báo route trong module, thêm mục menu cùng mã quyền trong `routes.config.ts`.

## Các phân hệ khác

- CRM: [crm-api](https://github.com/HoangHoan04/crm-api), [crm-admin](https://github.com/HoangHoan04/crm-admin), [crm-mobile](https://github.com/HoangHoan04/crm-mobile)
- HRM: [hrm-api](https://github.com/HoangHoan04/hrm-api), [hrm-admin](https://github.com/HoangHoan04/hrm-admin), [hrm-mobile](https://github.com/HoangHoan04/hrm-mobile)
- WMS: [wms-api](https://github.com/HoangHoan04/wms-api), [wms-admin](https://github.com/HoangHoan04/wms-admin)
