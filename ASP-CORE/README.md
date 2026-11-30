# 🎬 Phi Cinema – Website đặt vé phim (ASP.NET Core MVC)

**Sinh viên:** Nguyễn Nhật Phi · **MSSV:** 31241025042 · **Lớp học phần:** 26C1INF50902701
**Bài thực hành:** Phát triển ứng dụng Web – ASP.NET Core MVC (.NET 10)
**Website triển khai:** chưa triển khai hosting, chạy local tại `https://localhost:7253` (xem báo cáo, Phần 4)

## 1. Mục tiêu
Xây dựng cửa hàng trực tuyến bán vé đặt trước cho các bộ phim sắp khởi chiếu: quản lý phim và thể loại, upload poster, giỏ hàng lưu trong Session, đặt hàng (Checkout) lưu vào SQL Server (LocalDB) và gửi email xác nhận.

## 2. Công nghệ
| Thành phần | Công nghệ |
|---|---|
| Framework | ASP.NET Core MVC trên .NET 10 (LTS), C# |
| Giao diện | Razor Views, Bootstrap 5 (template), CSS riêng |
| Dữ liệu | Entity Framework Core 10 + SQL Server Express LocalDB |
| Đăng nhập | ASP.NET Core Identity (`--auth Individual`) |
| Giỏ hàng | Session + Newtonsoft.Json |
| Email | SMTP Gmail với App Password |
| Công cụ | VS Code + C# Dev Kit, dotnet-ef, dotnet-aspnet-codegenerator, SSMS |

## 3. Chức năng
- **Quản lý phim (Movies):** thêm, xem, sửa, xoá; kiểm tra dữ liệu (tiêu đề 3–200 ký tự, ngày phát hành phải ở tương lai, giá ≥ 5.000, xếp hạng 1–5, thể loại phải tồn tại).
- **Quản lý thể loại (Genres):** thêm, xem, sửa, xoá; quan hệ 1 thể loại – nhiều phim.
- **Upload hình ảnh:** lưu file vào `wwwroot/images` với tên ngẫu nhiên, chỉ nhận ảnh; không upload thì dùng `no-image.jpg`; khi sửa mà không chọn ảnh mới thì giữ ảnh cũ.
- **Trang chủ dạng lưới:** poster, thể loại, xếp hạng sao, ngày khởi chiếu, giá, nút Mua; tìm theo tên và lọc theo thể loại.
- **Giỏ hàng:** thêm, cộng dồn số lượng, xoá, tính thành tiền và tổng tiền; thanh menu luôn hiện số sản phẩm và tổng tiền.
- **Checkout:** nhập tên, email, địa chỉ, số điện thoại, ngày giao (có kiểm tra dữ liệu); lưu hoá đơn, chi tiết hoá đơn, thông tin giao hàng vào CSDL; gửi email xác nhận.

## 4. Thiết kế dữ liệu
```mermaid
erDiagram
  Genres ||--o{ Movies : "có"
  Movies ||--o{ ChiTietHoaDons : "được mua trong"
  HoaDons ||--|{ ChiTietHoaDons : "gồm"
  Genres { int ID PK
           string Name }
  Movies { int ID PK
           string Title
           string Summary
           datetime ReleaseDate
           string Genre
           int GenreID FK
           decimal Price
           float Rated
           string PicturePath }
  HoaDons { int MaHoaDon PK
            decimal TongTien
            datetime NgayLap
            int MaKhachHang }
  ChiTietHoaDons { int MaChiTietHoaDon PK
                   int MaHoaDon FK
                   int MaMovie FK
                   int SoLuong }
  ShippingDetails { int ID PK
                    string Name
                    string Address
                    string Email
                    string Mobile
                    datetime ReleaseDate }
```
Ngoài ra là các bảng `AspNet*` của Identity. Các bảng được tạo bằng 4 migration: `InitialCreate`, `Movie`, `HoaDon`, `Shipping`.

## 5. Cấu trúc thư mục
```
ASP-CORE/
├── README.md
├── SourceCode.zip                   Mã nguồn ASP.NET Core MVC (giải nén để xem/chạy)
│   └── 31241025042_NguyenNhatPhi/
│       ├── 31241025042_NguyenNhatPhi.csproj
│   ├── Program.cs                   Cấu hình dịch vụ, SQL Server, Session, route mặc định Movies
│   ├── appsettings.example.json     Cấu hình mẫu (đã ẩn mật khẩu)
│   ├── Controllers/                 MoviesController (CRUD, giỏ hàng, checkout), GenresController
│   ├── Models/                      Movie, Genre, HoaDon, ChiTietHoaDon, ShippingDetail
│   ├── Validation/                  CheckDateGreaterThanTodayAttribute, GenreAttribute
│   ├── Extension/                   SessionExtensions, EmailServiceNew
│   ├── Data/                        ApplicationDbContext, Migrations/
│   ├── Views/Movies, Views/Genres   Giao diện
│   └── wwwroot/                     CSS, JS, images/no-image.jpg
├── appsettings.example.json        Cấu hình mẫu
└── BaiTap_CaNhan_ASP_CORE_LMS.docx  Báo cáo kèm ảnh minh chứng
```

## 6. Cấu hình cơ sở dữ liệu
1. Cài SQL Server Express LocalDB (bộ cài SQL Server Express → Download Media → LocalDB), kiểm tra bằng `sqllocaldb info`.
2. Trong `appsettings.json`, `DefaultConnection` là:
   `Server=(localdb)\\MSSQLLocalDB;Database=PTUDW_31241025042;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True`
3. (Tuỳ chọn) điền Gmail và App Password vào mục `Email` để gửi email xác nhận đơn hàng.
4. Tạo bảng: `dotnet ef database update`

## 7. Cách chạy
Yêu cầu: .NET 10 SDK, công cụ `dotnet-ef` 10.0.*
```bash
# giải nén SourceCode.zip, rồi:
cd 31241025042_NguyenNhatPhi
dotnet restore                       # khôi phục package
dotnet ef database update            # tạo/cập nhật bảng trên SQL Server
dotnet run --launch-profile https    # mở địa chỉ ở dòng "Now listening on"
```
Lần đầu: vào **Thể loại** tạo ít nhất 1 thể loại, sau đó mới thêm phim.

## 8. Triển khai
Chưa triển khai lên hosting do không đăng ký được gói Free của Somee trong thời gian làm bài và CSDL dùng LocalDB. Khi có hosting: `dotnet publish -c Release -o ./publish`, nén nội dung thư mục `publish`, upload lên hosting và đổi connection string sang CSDL của nhà cung cấp.

