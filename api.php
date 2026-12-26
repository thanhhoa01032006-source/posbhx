<?php
declare(strict_types=1);
require_once __DIR__ . '/config.php';

mb_internal_encoding('UTF-8');

$raw = file_get_contents('php://input');
$json = $raw ? json_decode($raw, true) : [];
$input = is_array($json) ? array_merge($_GET, $_POST, $json) : array_merge($_GET, $_POST);
$action = (string)($input['action'] ?? '');

function role_name(PDO $pdo, string $username): array
{
    $sql = 'SELECT nv.MaNV,nv.TenNV,nv.SDT,nv.FK_MaTrangThaiNV,
                   tk.TenDangNhap,nhom.TenNhom
            FROM TAI_KHOAN tk
            JOIN NHAN_VIEN nv ON nv.MaNV=tk.FK_MaNV
            LEFT JOIN CHI_TIET_NHOM_USER cnu ON cnu.FK_MaTK=tk.MaTK
            LEFT JOIN NHOM_NGUOI_DUNG nhom ON nhom.MaNhom=cnu.FK_MaNhom
            WHERE tk.TenDangNhap=?';
    $stmt=$pdo->prepare($sql);
    $stmt->execute([$username]);
    $rows=$stmt->fetchAll();
    if(!$rows)return [];
    $first=$rows[0];
    $allowedStatuses=[1,2];
    if(!in_array((int)$first['FK_MaTrangThaiNV'],$allowedStatuses,true))return [];
    $roleStmt=$pdo->prepare('SELECT nhom.TenNhom
                             FROM CHI_TIET_NHOM_USER cnu
                             JOIN NHOM_NGUOI_DUNG nhom ON nhom.MaNhom=cnu.FK_MaNhom
                             JOIN TAI_KHOAN tk ON tk.MaTK=cnu.FK_MaTK
                             WHERE tk.TenDangNhap=? ORDER BY nhom.MaNhom DESC LIMIT 1');
    $roleStmt->execute([$username]);
    $roleRow=$roleStmt->fetch();
    $role=$roleRow?$roleRow['TenNhom']:'Nhân viên bán hàng';
    if($username==='quantri')$role='Quản trị';
    elseif($username==='quanly')$role='Quản lý';
    elseif($username==='nhanvien')$role='Nhân viên bán hàng';
    return ['id'=>(int)$first['MaNV'],'username'=>$username,'name'=>$first['TenNV'],'role'=>$role];
}

function require_role(array $allowed): array
{
    $user=require_login();
    if(!in_array($user['role'],$allowed,true)){
        json_response(['success'=>false,'message'=>'Bạn không có quyền thực hiện thao tác này.'],403);
    }
    return $user;
}

if($action==='login'){
    $pdo=db();
    if(!$pdo)json_response(['success'=>false,'message'=>'Không thể kết nối cơ sở dữ liệu MySQL.'],500);
    $username=trim((string)($input['username']??''));
    $password=(string)($input['password']??'');
    if(!preg_match('/^[a-zA-Z0-9_]{4,50}$/',$username)||strlen($password)<6||strlen($password)>50||trim($password)!==$password||str_contains($password,' ')){
        json_response(['success'=>false,'message'=>'Tên đăng nhập hoặc mật khẩu không đúng.'],401);
    }
    $stmt=$pdo->prepare('SELECT MatKhau FROM TAI_KHOAN WHERE TenDangNhap=?');
    $stmt->execute([$username]);
    $account=$stmt->fetch();
    if(!$account||!password_verify($password,$account['MatKhau'])){
        json_response(['success'=>false,'message'=>'Tên đăng nhập hoặc mật khẩu không đúng.'],401);
    }
    $user=role_name($pdo,$username);
    if(!$user)json_response(['success'=>false,'message'=>'Tài khoản không có trạng thái được phép đăng nhập.'],403);
    $_SESSION['user']=$user;
    json_response(['success'=>true,'user'=>$user]);
}

if($action==='logout'){
    session_destroy();
    json_response(['success'=>true]);
}

$pdo=db();
if(!$pdo)json_response(['success'=>false,'message'=>'Không thể kết nối cơ sở dữ liệu MySQL.'],500);
$user=require_login();

if($action==='session')json_response(['success'=>true,'user'=>$user]);

if($action==='categories'){
    require_role(['Quản lý','Quản trị']);
    $stmt=$pdo->query('SELECT MaDanhMuc,TenDanhMuc FROM DANH_MUC_SP ORDER BY MaDanhMuc');
    json_response(['success'=>true,'items'=>$stmt->fetchAll()]);
}

if($action==='category_save'){
    require_role(['Quản lý','Quản trị']);
    $id=(int)($input['id']??0);
    $name=trim((string)($input['name']??''));
    if(mb_strlen($name)<1||mb_strlen($name)>100)json_response(['success'=>false,'message'=>'Tên danh mục phải từ 1 đến 100 ký tự.'],422);
    try{
        if($id>0){$stmt=$pdo->prepare('UPDATE DANH_MUC_SP SET TenDanhMuc=? WHERE MaDanhMuc=?');$stmt->execute([$name,$id]);}
        else{$stmt=$pdo->prepare('INSERT INTO DANH_MUC_SP(TenDanhMuc) VALUES (?)');$stmt->execute([$name]);$id=(int)$pdo->lastInsertId();}
        json_response(['success'=>true,'id'=>$id]);
    }catch(Throwable $e){json_response(['success'=>false,'message'=>'Tên danh mục đã tồn tại hoặc dữ liệu không hợp lệ.'],422);}
}

if($action==='product_image'){
    require_role(['Quản lý','Quản trị']);
    $productId=(int)($input['product_id']??0);
    if($productId<=0)json_response(['success'=>false,'message'=>'Mã sản phẩm không hợp lệ.'],422);
    if(!isset($_FILES['image'])||$_FILES['image']['error']!==UPLOAD_ERR_OK){
        json_response(['success'=>false,'message'=>'Vui lòng chọn file hình ảnh hợp lệ.'],422);
    }
    $file=$_FILES['image'];
    if($file['size']>5*1024*1024)json_response(['success'=>false,'message'=>'Hình ảnh không được lớn hơn 5 MB.'],422);
    $allowedTypes=[
        'image/jpeg'=>'jpg',
        'image/png'=>'png',
        'image/webp'=>'webp',
    ];
    $finfo=new finfo(FILEINFO_MIME_TYPE);
    $mime=$finfo->file($file['tmp_name']);
    if(!isset($allowedTypes[$mime]))json_response(['success'=>false,'message'=>'Chỉ hỗ trợ hình ảnh JPG, PNG hoặc WebP.'],422);

    $stmt=$pdo->prepare('SELECT HinhAnh,Barcode FROM SAN_PHAM WHERE MaSP=?');
    $stmt->execute([$productId]);
    $product=$stmt->fetch();
    if(!$product)json_response(['success'=>false,'message'=>'Không tìm thấy sản phẩm.'],404);

    $blob=file_get_contents($file['tmp_name']);
    if($blob===false)json_response(['success'=>false,'message'=>'Không thể đọc dữ liệu hình ảnh.'],500);
    $stmt=$pdo->prepare('UPDATE SAN_PHAM SET HinhAnh=?,LoaiHinhAnh=?,NgayCapNhatTon=NOW() WHERE MaSP=?');
    $stmt->bindParam(1,$blob,PDO::PARAM_LOB);
    $stmt->bindValue(2,$mime);
    $stmt->bindValue(3,$productId,PDO::PARAM_INT);
    $stmt->execute();
    json_response(['success'=>true,'image'=>'data:image updated in database']);
}

if($action==='products'){
    $stmt=$pdo->query('SELECT sp.MaSP,sp.TenSP,sp.Barcode,sp.FK_MaDanhMuc,dm.TenDanhMuc,
                              sp.FK_MaTrangThaiSP,tt.TenTrangThaiSP,sp.GiaBan,sp.DonViTinh,
                              sp.HinhAnh,sp.LoaiHinhAnh,sp.SoLuongTon,sp.MucTonToiThieu,sp.HanSuDung,sp.NgayCapNhatTon
                       FROM SAN_PHAM sp
                       JOIN DANH_MUC_SP dm ON dm.MaDanhMuc=sp.FK_MaDanhMuc
                       JOIN TRANG_THAI_SP tt ON tt.MaTrangThaiSP=sp.FK_MaTrangThaiSP
                       ORDER BY sp.MaSP');
    $items=$stmt->fetchAll();
    foreach($items as &$item){
        if(!empty($item['HinhAnh'])){
            $mime=$item['LoaiHinhAnh']?:'image/jpeg';
            $item['HinhAnh']='data:'.$mime.';base64,'.base64_encode($item['HinhAnh']);
        }
    }
    unset($item);
    json_response(['success'=>true,'items'=>$items]);
}

if($action==='product_save'){
    require_role(['Quản lý','Quản trị']);
    $id=(int)($input['id']??0);
    $name=trim((string)($input['name']??''));
    $barcode=trim((string)($input['barcode']??''));
    $category=(int)($input['category']??0);
    $price=(int)($input['price']??-1);
    $unit=trim((string)($input['unit']??''));
    $status=(int)($input['status']??1);
    $image=trim((string)($input['image']??''));
    $minStock=(int)($input['min_stock']??0);
    $expiry=trim((string)($input['expiry']??''));
    if(mb_strlen($name)<1||mb_strlen($name)>200)json_response(['success'=>false,'message'=>'Tên sản phẩm phải từ 1 đến 200 ký tự.'],422);
    if(!preg_match('/^[0-9]{13}$/',$barcode))json_response(['success'=>false,'message'=>'Mã vạch phải đúng 13 chữ số.'],422);
    if($price<0||$price>999999999)json_response(['success'=>false,'message'=>'Giá bán không hợp lệ.'],422);
    if(mb_strlen($unit)<1||mb_strlen($unit)>20)json_response(['success'=>false,'message'=>'Đơn vị tính không hợp lệ.'],422);
    if($minStock<0||$minStock>99999)json_response(['success'=>false,'message'=>'Mức tồn tối thiểu phải từ 0 đến 99.999.'],422);
    if($expiry!==''&&!preg_match('/^\d{4}-\d{2}-\d{2}$/',$expiry))json_response(['success'=>false,'message'=>'Hạn sử dụng không hợp lệ.'],422);
    if($id===0&&$expiry!==''&&$expiry<=date('Y-m-d'))json_response(['success'=>false,'message'=>'Hạn sử dụng phải sau ngày hiện tại.'],422);
    try{
        if($id>0){
            $stmt=$pdo->prepare('UPDATE SAN_PHAM SET TenSP=?,Barcode=?,FK_MaDanhMuc=?,FK_MaTrangThaiSP=?,GiaBan=?,DonViTinh=?,MucTonToiThieu=?,HanSuDung=?,NgayCapNhatTon=NOW() WHERE MaSP=?');
            $stmt->execute([$name,$barcode,$category,$status,$price,$unit,$minStock,$expiry?:null,$id]);
        }else{
            $stmt=$pdo->prepare('INSERT INTO SAN_PHAM(TenSP,Barcode,FK_MaDanhMuc,FK_MaTrangThaiSP,GiaBan,DonViTinh,HinhAnh,LoaiHinhAnh,SoLuongTon,NgayCapNhatTon,MucTonToiThieu,HanSuDung) VALUES(?,?,?,?,?,?,NULL,NULL,0,NOW(),?,?)');
            $stmt->execute([$name,$barcode,$category,$status,$price,$unit,$minStock,$expiry?:null]);
            $id=(int)$pdo->lastInsertId();
        }
        json_response(['success'=>true,'id'=>$id]);
    }catch(Throwable $e){json_response(['success'=>false,'message'=>'Mã vạch đã tồn tại hoặc danh mục không hợp lệ.'],422);}
}

if($action==='receipt'){
    require_role(['Nhân viên bán hàng','Quản lý','Quản trị']);
    $productId=(int)($input['product_id']??0);
    $qty=(int)($input['quantity']??0);
    $expiry=$input['expiry']?trim((string)$input['expiry']):null;
    $note=trim((string)($input['note']??''));
    if($qty<=0||$qty>99999)json_response(['success'=>false,'message'=>'Số lượng nhập phải là số nguyên dương không quá 99.999.'],422);
    if($expiry&&!preg_match('/^\d{4}-\d{2}-\d{2}$/',$expiry))json_response(['success'=>false,'message'=>'Hạn sử dụng không hợp lệ.'],422);
    if($expiry&&$expiry<=date('Y-m-d'))json_response(['success'=>false,'message'=>'Hạn sử dụng phải sau ngày hiện tại.'],422);
    $pdo->beginTransaction();
    try{
        $stmt=$pdo->prepare('SELECT MaSP,FK_MaTrangThaiSP FROM SAN_PHAM WHERE MaSP=? FOR UPDATE');
        $stmt->execute([$productId]);
        $product=$stmt->fetch();
        if(!$product||(int)$product['FK_MaTrangThaiSP']!==1)throw new RuntimeException('Sản phẩm không tồn tại hoặc đang ngừng bán.');
        $stmt=$pdo->prepare('INSERT INTO NHAP_HANG(NgayNhap,FK_MaNV,FK_MaSP,SoLuong,HanSuDung,GhiChu) VALUES(NOW(),?,?,?,?,?)');
        $stmt->execute([$user['id'],$productId,$qty,$expiry,$note]);
        $stmt=$pdo->prepare('UPDATE SAN_PHAM SET SoLuongTon=SoLuongTon+?,NgayCapNhatTon=NOW()'.($expiry?',HanSuDung=?':'').' WHERE MaSP=?');
        if($expiry)$stmt->execute([$qty,$expiry,$productId]);else$stmt->execute([$qty,$productId]);
        $pdo->commit();
        json_response(['success'=>true,'message'=>'Đã lưu phiếu nhập hàng.']);
    }catch(Throwable $e){if($pdo->inTransaction())$pdo->rollBack();json_response(['success'=>false,'message'=>$e->getMessage()],422);}
}

if($action==='permissions'){
    $user=require_role(['Nhân viên bán hàng','Quản lý','Quản trị']);
    $roleIds=$user['role']==='Nhân viên bán hàng'?[1]:[1,2];
    $placeholders=implode(',',array_fill(0,count($roleIds),'?'));
    $stmt=$pdo->prepare('SELECT nhom.MaNhom,nhom.TenNhom,chuc.MaChucNang,chuc.TenChucNang
                         FROM NHOM_NGUOI_DUNG nhom
                         LEFT JOIN CHI_TIET_NHOM_CHUC_NANG ct ON ct.FK_MaNhom=nhom.MaNhom
                         LEFT JOIN CHUC_NANG chuc ON chuc.MaChucNang=ct.FK_MaChucNang
                         WHERE nhom.MaNhom IN ('.$placeholders.')
                         ORDER BY nhom.MaNhom,chuc.MaChucNang');
    $stmt->execute($roleIds);
    json_response(['success'=>true,'items'=>$stmt->fetchAll()]);
}

if($action==='permission_save'){
    require_role(['Quản lý','Quản trị']);
    $role=(int)($input['role']??0);
    $functionsRaw=$input['functions']??[];
    $functions=is_array($functionsRaw)?$functionsRaw:(is_string($functionsRaw)?explode(',',$functionsRaw):[]);
    if(!in_array($role,[1,2],true))json_response(['success'=>false,'message'=>'Nhóm quyền không hợp lệ.'],422);
    $validFunctionIds=[1,2,3,4,5,6,7,9];
    $functionIds=[];
    foreach($functions as $functionId){
        $validatedId=filter_var($functionId,FILTER_VALIDATE_INT);
        if($validatedId===false||!in_array($validatedId,$validFunctionIds,true)){
            json_response(['success'=>false,'message'=>'Danh sách chức năng không hợp lệ.'],422);
        }
        $functionIds[]=$validatedId;
    }
    $functionIds=array_values(array_unique($functionIds));
    if($role===2&&!in_array(5,$functionIds,true)){
        json_response(['success'=>false,'message'=>'Nhóm Quản lý cần giữ quyền truy cập Nhân viên để quản lý phân quyền.'],422);
    }
    $pdo->beginTransaction();
    try{
        $stmt=$pdo->prepare('DELETE FROM CHI_TIET_NHOM_CHUC_NANG WHERE FK_MaNhom=?');
        $stmt->execute([$role]);
        $stmt=$pdo->prepare('INSERT IGNORE INTO CHI_TIET_NHOM_CHUC_NANG(FK_MaNhom,FK_MaChucNang) VALUES(?,?)');
        foreach($functionIds as $functionId)$stmt->execute([$role,$functionId]);
        $pdo->commit();
        json_response(['success'=>true]);
    }catch(Throwable $e){if($pdo->inTransaction())$pdo->rollBack();json_response(['success'=>false,'message'=>'Không thể lưu phân quyền.'],500);}
}

if($action==='employees'){
    require_role(['Quản lý','Quản trị']);
    $stmt=$pdo->query('SELECT nv.MaNV,nv.TenNV,nv.SDT,nv.DiaChi,nv.NgayVaoLam,nv.FK_MaTrangThaiNV,
                              tt.TenTrangThaiNV,nhom.TenNhom,tkt.MaTK,tkt.TenDangNhap
                       FROM NHAN_VIEN nv
                       JOIN TRANG_THAI_NV tt ON tt.MaTrangThaiNV=nv.FK_MaTrangThaiNV
                       LEFT JOIN TAI_KHOAN tkt ON tkt.FK_MaNV=nv.MaNV
                       LEFT JOIN CHI_TIET_NHOM_USER cnu ON cnu.FK_MaTK=tkt.MaTK
                       LEFT JOIN NHOM_NGUOI_DUNG nhom ON nhom.MaNhom=cnu.FK_MaNhom
                       ORDER BY nv.MaNV');
    json_response(['success'=>true,'items'=>$stmt->fetchAll()]);
}

if($action==='employee_save'){
    require_role(['Quản lý','Quản trị']);
    $name=trim((string)($input['name']??''));
    $phone=trim((string)($input['phone']??''));
    $username=trim((string)($input['username']??''));
    $password=(string)($input['password']??'');
    $role=(string)($input['role']??'Nhân viên bán hàng');
    $status=(int)($input['status']??1);
    $address=trim((string)($input['address']??''));
    if(mb_strlen($name)<2||mb_strlen($name)>100)json_response(['success'=>false,'message'=>'Họ tên nhân viên phải từ 2 đến 100 ký tự.'],422);
    if(mb_strlen($address)>200)json_response(['success'=>false,'message'=>'Địa chỉ nhân viên không được quá 200 ký tự.'],422);
    if(!preg_match('/^0[35789][0-9]{8}$/',$phone))json_response(['success'=>false,'message'=>'Số điện thoại phải có 10 chữ số di động Việt Nam, bắt đầu bằng 03, 05, 07, 08 hoặc 09.'],422);
    if(!preg_match('/^[a-zA-Z0-9_]{4,50}$/',$username))json_response(['success'=>false,'message'=>'Tên đăng nhập không hợp lệ.'],422);
    if(strlen($password)<6||strlen($password)>50||trim($password)!==$password||str_contains($password,' '))json_response(['success'=>false,'message'=>'Mật khẩu phải từ 6 đến 50 ký tự, không khoảng trắng đầu/cuối và không chứa khoảng trắng.'],422);
    $phoneCheck=$pdo->prepare('SELECT MaNV FROM NHAN_VIEN WHERE SDT=?');
    $phoneCheck->execute([$phone]);
    if($phoneCheck->fetch())json_response(['success'=>false,'message'=>'Số điện thoại đã được sử dụng bởi nhân viên khác.'],422);
    $roleId=$role==='Quản lý'?2:($role==='Quản trị'?3:1);
    $pdo->beginTransaction();
    try{
        $stmt=$pdo->prepare('INSERT INTO NHAN_VIEN(TenNV,SDT,DiaChi,NgayVaoLam,FK_MaDonVi,FK_MaTrangThaiNV) VALUES(?, ?, ?, CURDATE(), 1, ?)');
        $stmt->execute([$name,$phone,$address,$status]);
        $employeeId=(int)$pdo->lastInsertId();
        $stmt=$pdo->prepare('INSERT INTO TAI_KHOAN(TenDangNhap,MatKhau,FK_MaNV) VALUES(?,?,?)');
        $stmt->execute([$username,password_hash($password,PASSWORD_DEFAULT),$employeeId]);
        $accountId=(int)$pdo->lastInsertId();
        $stmt=$pdo->prepare('INSERT IGNORE INTO CHI_TIET_NHOM_USER(FK_MaTK,FK_MaNhom) VALUES(?,?)');
        $stmt->execute([$accountId,$roleId]);
        $pdo->commit();
        json_response(['success'=>true,'id'=>$employeeId]);
    }catch(Throwable $e){if($pdo->inTransaction())$pdo->rollBack();json_response(['success'=>false,'message'=>'Tên đăng nhập hoặc số điện thoại đã tồn tại.'],422);}
}

if($action==='employee_update'){
    require_role(['Quản lý','Quản trị']);
    $id=(int)($input['id']??0);
    $name=trim((string)($input['name']??''));
    $phone=trim((string)($input['phone']??''));
    $address=trim((string)($input['address']??''));
    $username=trim((string)($input['username']??''));
    $password=(string)($input['password']??'');
    $status=(int)($input['status']??1);
    if($id<=0)json_response(['success'=>false,'message'=>'Nhân viên không hợp lệ.'],422);
    if(mb_strlen($name)<2||mb_strlen($name)>100)json_response(['success'=>false,'message'=>'Họ tên nhân viên phải từ 2 đến 100 ký tự.'],422);
    if(!preg_match('/^0[35789][0-9]{8}$/',$phone))json_response(['success'=>false,'message'=>'Số điện thoại di động Việt Nam không hợp lệ.'],422);
    if(mb_strlen($address)>200)json_response(['success'=>false,'message'=>'Địa chỉ nhân viên không được quá 200 ký tự.'],422);
    if(!preg_match('/^[a-zA-Z0-9_]{4,50}$/',$username))json_response(['success'=>false,'message'=>'Tên đăng nhập phải từ 4 đến 50 ký tự, không dấu và không khoảng trắng.'],422);
    if($password!==''&&(strlen($password)<6||strlen($password)>50||trim($password)!==$password||preg_match('/\s/',$password)))json_response(['success'=>false,'message'=>'Mật khẩu phải từ 6 đến 50 ký tự, không khoảng trắng đầu/cuối và không chứa khoảng trắng.'],422);
    if(!in_array($status,[1,2,3,4],true))json_response(['success'=>false,'message'=>'Trạng thái nhân viên không hợp lệ.'],422);
    $passwordHash=$password!==''?password_hash($password,PASSWORD_DEFAULT):null;
    $pdo->beginTransaction();
    try{
        $phoneCheck=$pdo->prepare('SELECT MaNV FROM NHAN_VIEN WHERE SDT=? AND MaNV<>?');
        $phoneCheck->execute([$phone,$id]);
        if($phoneCheck->fetch()){
            $pdo->rollBack();
            json_response(['success'=>false,'message'=>'Số điện thoại đã được sử dụng bởi nhân viên khác.'],422);
        }
        $accountStmt=$pdo->prepare('SELECT MaTK FROM TAI_KHOAN WHERE FK_MaNV=? FOR UPDATE');
        $accountStmt->execute([$id]);
        $account=$accountStmt->fetch();
        if(!$account){
            $pdo->rollBack();
            json_response(['success'=>false,'message'=>'Nhân viên chưa có tài khoản đăng nhập.'],422);
        }
        $usernameCheck=$pdo->prepare('SELECT MaTK FROM TAI_KHOAN WHERE TenDangNhap=? AND MaTK<>?');
        $usernameCheck->execute([$username,$account['MaTK']]);
        if($usernameCheck->fetch()){
            $pdo->rollBack();
            json_response(['success'=>false,'message'=>'Tên đăng nhập đã được sử dụng.'],422);
        }
        $stmt=$pdo->prepare('UPDATE NHAN_VIEN SET TenNV=?,SDT=?,DiaChi=?,FK_MaTrangThaiNV=? WHERE MaNV=?');
        $stmt->execute([$name,$phone,$address,$status,$id]);
        if($passwordHash){
            $stmt=$pdo->prepare('UPDATE TAI_KHOAN SET TenDangNhap=?,MatKhau=? WHERE MaTK=?');
            $stmt->execute([$username,$passwordHash,$account['MaTK']]);
        }else{
            $stmt=$pdo->prepare('UPDATE TAI_KHOAN SET TenDangNhap=? WHERE MaTK=?');
            $stmt->execute([$username,$account['MaTK']]);
        }
        $pdo->commit();
        json_response(['success'=>true]);
    }catch(Throwable $e){
        if($pdo->inTransaction())$pdo->rollBack();
        if($e instanceof PDOException&&$e->getCode()==='23000'){
            json_response(['success'=>false,'message'=>'Tên đăng nhập hoặc số điện thoại đã tồn tại.'],422);
        }
        throw $e;
    }
}

if($action==='promotions'){
    require_role(['Nhân viên bán hàng','Quản lý','Quản trị']);
    $stmt=$pdo->query('SELECT km.MaKM,km.TenKM,lk.TenLoaiKM,km.PhanTramGiam,km.GiaTriDonToiThieu,km.NgayBD,km.NgayKT
                       FROM KHUYEN_MAI km JOIN LOAI_KHUYEN_MAI lk ON lk.MaLoaiKM=km.FK_MaLoaiKM
                       ORDER BY km.MaKM');
    $items=$stmt->fetchAll();
    $productStmt=$pdo->query('SELECT c.FK_MaKM,p.MaSP,p.TenSP,p.Barcode
                              FROM CHI_TIET_KM_SAN_PHAM c
                              JOIN SAN_PHAM p ON p.MaSP=c.FK_MaSP
                              ORDER BY c.FK_MaKM,p.MaSP');
    $productsByPromotion=[];
    foreach($productStmt->fetchAll() as $row){
        $productsByPromotion[(int)$row['FK_MaKM']][]=[
            'MaSP'=>(int)$row['MaSP'],
            'TenSP'=>$row['TenSP'],
            'Barcode'=>$row['Barcode']
        ];
    }
    foreach($items as &$item)$item['SanPham']=$productsByPromotion[(int)$item['MaKM']]??[];
    unset($item);
    json_response(['success'=>true,'items'=>$items]);
}

if(in_array($action,['promotion_save','promotion_update'],true)){
    require_role(['Quản lý','Quản trị']);
    $id=(int)($input['id']??0);
    $name=trim((string)($input['name']??''));
    $type=(int)($input['type']??0);
    $percent=(float)($input['percent']??0);
    $minimum=(int)($input['minimum']??0);
    $from=(string)($input['from']??'');
    $to=(string)($input['to']??'');
    $productIds=json_decode((string)($input['product_ids']??'[]'),true);
    if(!is_array($productIds))json_response(['success'=>false,'message'=>'Sản phẩm áp dụng không hợp lệ.'],422);
    $productIds=array_values(array_unique(array_map('intval',$productIds)));
    if($name===''||mb_strlen($name)>100)json_response(['success'=>false,'message'=>'Tên chương trình phải từ 1 đến 100 ký tự.'],422);
    if($percent<=0||$percent>100)json_response(['success'=>false,'message'=>'Phần trăm giảm phải lớn hơn 0 và không quá 100.'],422);
    if(!$from||!$to||$from>$to)json_response(['success'=>false,'message'=>'Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.'],422);
    if(!in_array($type,[1,2],true))json_response(['success'=>false,'message'=>'Loại khuyến mãi không hợp lệ.'],422);
    if($type===1&&$minimum<=0)json_response(['success'=>false,'message'=>'Khuyến mãi theo hóa đơn phải có giá trị đơn tối thiểu.'],422);
    if($minimum<0)json_response(['success'=>false,'message'=>'Giá trị đơn tối thiểu không hợp lệ.'],422);
    if($type===2&&!$productIds)json_response(['success'=>false,'message'=>'Vui lòng chọn ít nhất một sản phẩm áp dụng.'],422);
    if(array_filter($productIds,function($productId){return $productId<=0;}))json_response(['success'=>false,'message'=>'Sản phẩm áp dụng không hợp lệ.'],422);
    $pdo->beginTransaction();
    try{
        if($productIds){
            $placeholders=implode(',',array_fill(0,count($productIds),'?'));
            $stmt=$pdo->prepare("SELECT MaSP FROM SAN_PHAM WHERE MaSP IN ($placeholders)");
            $stmt->execute($productIds);
            if(count($stmt->fetchAll())!==count($productIds))throw new RuntimeException('Sản phẩm áp dụng không tồn tại.');
        }
        if($action==='promotion_save'){
            $stmt=$pdo->prepare('INSERT INTO KHUYEN_MAI(TenKM,FK_MaLoaiKM,PhanTramGiam,GiaTriDonToiThieu,NgayBD,NgayKT) VALUES(?,?,?,?,?,?)');
            $stmt->execute([$name,$type,$percent,$minimum?:null,$from,$to]);
            $id=(int)$pdo->lastInsertId();
        }else{
            if($id<=0)throw new RuntimeException('Mã khuyến mãi không hợp lệ.');
            $stmt=$pdo->prepare('SELECT MaKM FROM KHUYEN_MAI WHERE MaKM=? FOR UPDATE');
            $stmt->execute([$id]);
            if(!$stmt->fetch())throw new RuntimeException('Không tìm thấy khuyến mãi cần sửa.');
            $stmt=$pdo->prepare('UPDATE KHUYEN_MAI SET TenKM=?,FK_MaLoaiKM=?,PhanTramGiam=?,GiaTriDonToiThieu=?,NgayBD=?,NgayKT=? WHERE MaKM=?');
            $stmt->execute([$name,$type,$percent,$minimum?:null,$from,$to,$id]);
            $stmt=$pdo->prepare('DELETE FROM CHI_TIET_KM_SAN_PHAM WHERE FK_MaKM=?');
            $stmt->execute([$id]);
        }
        if($productIds){
            $stmt=$pdo->prepare('INSERT INTO CHI_TIET_KM_SAN_PHAM(FK_MaKM,FK_MaSP) VALUES(?,?)');
            foreach($productIds as $productId)$stmt->execute([$id,$productId]);
        }
        $pdo->commit();
        json_response(['success'=>true,'id'=>$id]);
    }catch(Throwable $e){
        if($pdo->inTransaction())$pdo->rollBack();
        json_response(['success'=>false,'message'=>$e->getMessage()],422);
    }
}

if($action==='customer_search'){
    $phone=trim((string)($input['phone']??''));
    if(!preg_match('/^0[35789][0-9]{8}$/',$phone))json_response(['success'=>false,'message'=>'Số điện thoại phải có 10 chữ số di động Việt Nam, bắt đầu bằng 03, 05, 07, 08 hoặc 09.'],422);
    $stmt=$pdo->prepare('SELECT kh.MaKH,kh.TenKH,kh.SDT,kh.DiemTichLuy,hang.TenHang FROM KHACH_HANG kh JOIN HANG_THANH_VIEN hang ON hang.MaHang=kh.FK_MaHang WHERE kh.SDT=?');
    $stmt->execute([$phone]);
    $customers=$stmt->fetchAll();
    json_response(['success'=>true,'found'=>count($customers)>0,'customer'=>count($customers)===1?$customers[0]:null,'customers'=>$customers]);
}

if($action==='customers'){
    $stmt=$pdo->query('SELECT kh.MaKH,kh.TenKH,kh.SDT,kh.DiemTichLuy,hang.TenHang
                       FROM KHACH_HANG kh
                       JOIN HANG_THANH_VIEN hang ON hang.MaHang=kh.FK_MaHang
                       ORDER BY kh.MaKH');
    json_response(['success'=>true,'items'=>$stmt->fetchAll()]);
}

if($action==='customer_save'){
    $name=trim((string)($input['name']??''));
    $phone=trim((string)($input['phone']??''));
    if(mb_strlen($name)<2||mb_strlen($name)>100)json_response(['success'=>false,'message'=>'Họ tên khách hàng phải từ 2 đến 100 ký tự.'],422);
    if(!preg_match('/^0[35789][0-9]{8}$/',$phone))json_response(['success'=>false,'message'=>'Số điện thoại phải có 10 chữ số di động Việt Nam, bắt đầu bằng 03, 05, 07, 08 hoặc 09.'],422);
    $employeePhone=$pdo->prepare('SELECT MaNV FROM NHAN_VIEN WHERE SDT=?');
    $employeePhone->execute([$phone]);
    if($employeePhone->fetch())json_response(['success'=>false,'message'=>'Số điện thoại đã được sử dụng bởi nhân viên.'],422);
    try{$stmt=$pdo->prepare('INSERT INTO KHACH_HANG(TenKH,SDT,DiemTichLuy,FK_MaHang) VALUES(?,?,0,1)');$stmt->execute([$name,$phone]);json_response(['success'=>true,'id'=>(int)$pdo->lastInsertId()]);}
    catch(Throwable $e){json_response(['success'=>false,'message'=>'Số điện thoại khách hàng đã tồn tại.'],422);}
}

if($action==='checkout'){
    require_role(['Nhân viên bán hàng','Quản lý','Quản trị']);
    $payment=(int)($input['payment']??0);
    $customerId=(int)($input['customer_id']??0);
    $cartRaw=$input['cart']??[];
    $cartData=is_array($cartRaw)?$cartRaw:(is_string($cartRaw)?json_decode($cartRaw,true):[]);
    if(!$cartData)json_response(['success'=>false,'message'=>'Hóa đơn không thể thanh toán khi giỏ hàng trống.'],422);
    if(!in_array($payment,[1,2,3],true))json_response(['success'=>false,'message'=>'Vui lòng chọn phương thức thanh toán.'],422);
    $pdo->beginTransaction();
    try{
        $subtotal=0;$details=[];
        $stmt=$pdo->query('SELECT MaKM,TenKM,FK_MaLoaiKM,PhanTramGiam,GiaTriDonToiThieu,NgayBD,NgayKT
                           FROM KHUYEN_MAI
                           WHERE CURDATE() BETWEEN NgayBD AND NgayKT
                           ORDER BY PhanTramGiam DESC,MaKM ASC
                           FOR UPDATE');
        $activePromotions=$stmt->fetchAll();
        $activeProductPromotionIds=array_map(
            static fn($promotion)=>(int)$promotion['MaKM'],
            array_filter($activePromotions,static fn($promotion)=>(int)$promotion['FK_MaLoaiKM']===2)
        );
        $promotionProducts=[];
        if($activeProductPromotionIds){
            $placeholders=implode(',',array_fill(0,count($activeProductPromotionIds),'?'));
            $productStmt=$pdo->prepare("SELECT FK_MaKM,FK_MaSP FROM CHI_TIET_KM_SAN_PHAM WHERE FK_MaKM IN ($placeholders)");
            $productStmt->execute($activeProductPromotionIds);
            foreach($productStmt->fetchAll() as $row){
                $promotionProducts[(int)$row['FK_MaKM']][]=(int)$row['FK_MaSP'];
            }
        }
        foreach($cartData as $line){
            $productId=(int)($line['id']??0);$qty=(int)($line['qty']??0);
            if($qty<=0)throw new RuntimeException('Số lượng mua không hợp lệ.');
            $stmt=$pdo->prepare('SELECT MaSP,TenSP,GiaBan,SoLuongTon,HanSuDung,FK_MaTrangThaiSP
                                 FROM SAN_PHAM WHERE MaSP=? FOR UPDATE');
            $stmt->execute([$productId]);$p=$stmt->fetch();
            if(!$p)throw new RuntimeException('Sản phẩm không tồn tại.');
            if((int)$p['FK_MaTrangThaiSP']!==1)throw new RuntimeException('Sản phẩm đang ngừng bán.');
            if($p['HanSuDung']&&$p['HanSuDung']<date('Y-m-d'))throw new RuntimeException('Sản phẩm đã quá hạn sử dụng.');
            if($qty>(int)$p['SoLuongTon'])throw new RuntimeException('Số lượng mua vượt tồn kho.');
            $lineTotal=(int)$p['GiaBan']*$qty;
            $details[]=[
                'id'=>$productId,
                'qty'=>$qty,'price'=>(int)$p['GiaBan'],'discount'=>0,
                'line_total'=>$lineTotal,'promotion_id'=>null
            ];
        }
        $productPromotionValues=[];
        foreach($activePromotions as $promotion){
            if((int)$promotion['FK_MaLoaiKM']!==2)continue;
            $promotionId=(int)$promotion['MaKM'];
            $eligibleValue=0;
            foreach($details as $detail){
                if(in_array($detail['id'],$promotionProducts[$promotionId]??[],true)){
                    $eligibleValue+=$detail['line_total'];
                }
            }
            $productPromotionValues[$promotionId]=$eligibleValue;
        }
        foreach($details as &$detail){
            $bestProductPromotion=null;
            foreach($activePromotions as $candidate){
                $promotionId=(int)$candidate['MaKM'];
                if((int)$candidate['FK_MaLoaiKM']!==2||
                    !in_array($detail['id'],$promotionProducts[$promotionId]??[],true)||
                    ($productPromotionValues[$promotionId]??0)<(int)($candidate['GiaTriDonToiThieu']??0)){
                    continue;
                }
                if($bestProductPromotion===null||
                    (float)$candidate['PhanTramGiam']>(float)$bestProductPromotion['PhanTramGiam']){
                    $bestProductPromotion=$candidate;
                }
            }
            if($bestProductPromotion!==null){
                $detail['discount']=(int)floor($detail['line_total']*(float)$bestProductPromotion['PhanTramGiam']/100);
                $detail['line_total']-=$detail['discount'];
                $detail['promotion_id']=(int)$bestProductPromotion['MaKM'];
            }
        }
        unset($detail);
        foreach($details as $detail)$subtotal+=$detail['line_total'];
        $bestInvoicePromotion=null;
        foreach($activePromotions as $candidate){
            if((int)$candidate['FK_MaLoaiKM']!==1||
                $subtotal<(int)($candidate['GiaTriDonToiThieu']??0)){
                continue;
            }
            if($bestInvoicePromotion===null||
                (float)$candidate['PhanTramGiam']>(float)$bestInvoicePromotion['PhanTramGiam']){
                $bestInvoicePromotion=$candidate;
            }
        }
        $invoiceDiscount=$bestInvoicePromotion===null
            ?0:(int)floor($subtotal*(float)$bestInvoicePromotion['PhanTramGiam']/100);
        $total=$subtotal-$invoiceDiscount;
        $invoicePromotionId=$bestInvoicePromotion===null?null:(int)$bestInvoicePromotion['MaKM'];
        $stmt=$pdo->prepare('INSERT INTO HOA_DON(NgayLap,FK_MaKH,FK_MaNV,FK_MaPhuongThuc,FK_MaTrangThaiHD,FK_MaKM,TongTienHang,TienGiamHoaDon,TongThanhToan) VALUES(NOW(),?,?,?,?,?,?,?,?)');
        $stmt->execute([$customerId>0?$customerId:null,$user['id'],$payment,1,$invoicePromotionId,$subtotal,$invoiceDiscount,$total]);
        $invoiceId=(int)$pdo->lastInsertId();
        foreach($details as $d){
            $stmt=$pdo->prepare('INSERT INTO CHI_TIET_HOA_DON(FK_SoHD,FK_MaSP,FK_MaKM,SoLuong,DonGia,TienGiam,ThanhTien) VALUES(?,?,?,?,?,?,?)');
            $stmt->execute([$invoiceId,$d['id'],$d['promotion_id'],$d['qty'],$d['price'],$d['discount'],$d['line_total']]);
            $stmt=$pdo->prepare('UPDATE SAN_PHAM SET SoLuongTon=SoLuongTon-?,NgayCapNhatTon=NOW() WHERE MaSP=?');
            $stmt->execute([$d['qty'],$d['id']]);
        }
        if($customerId>0){
            $points=intdiv($total,100);
            $stmt=$pdo->prepare('UPDATE KHACH_HANG SET DiemTichLuy=DiemTichLuy+? WHERE MaKH=?');
            $stmt->execute([$points,$customerId]);
        }
        $pdo->commit();
        json_response(['success'=>true,'invoice_id'=>$invoiceId,'total'=>$total,'points'=>$customerId>0?intdiv($total,100):0]);
    }catch(Throwable $e){if($pdo->inTransaction())$pdo->rollBack();json_response(['success'=>false,'message'=>$e->getMessage()],422);}
}

if($action==='invoices'){
    require_role(['Nhân viên bán hàng','Quản lý','Quản trị']);
    $number=trim((string)($input['number']??''));$phone=trim((string)($input['phone']??''));$from=trim((string)($input['from']??''));$to=trim((string)($input['to']??''));
    $sql='SELECT hd.SoHD,hd.NgayLap,COALESCE(kh.TenKH,\'Khách vãng lai\') TenKH,COALESCE(kh.SDT,\'\') SDT,nv.TenNV,pt.TenPhuongThuc,tt.TenTrangThaiHD,hd.TongTienHang,hd.TienGiamHoaDon,hd.TongThanhToan,
                 FLOOR(hd.TongThanhToan/100) AS DiemTichLuy
          FROM HOA_DON hd JOIN NHAN_VIEN nv ON nv.MaNV=hd.FK_MaNV
          JOIN PHUONG_THUC_THANH_TOAN pt ON pt.MaPhuongThuc=hd.FK_MaPhuongThuc
          JOIN TRANG_THAI_HOA_DON tt ON tt.MaTrangThaiHD=hd.FK_MaTrangThaiHD
          LEFT JOIN KHACH_HANG kh ON kh.MaKH=hd.FK_MaKH WHERE 1=1';
    $params=[];
    if($number!==''&&ctype_digit($number)){$sql.=' AND hd.SoHD=?';$params[]=(int)$number;}
    if($phone!==''){$sql.=' AND kh.SDT LIKE ?';$params[]='%'.$phone.'%';}
    if($from!==''&&$to!==''){$sql.=' AND DATE(hd.NgayLap)>=? AND DATE(hd.NgayLap)<=?';$params[]=$from;$params[]=$to;}
    $sql.=' ORDER BY hd.NgayLap DESC';
    $stmt=$pdo->prepare($sql);$stmt->execute($params);
    $items=$stmt->fetchAll();
    $detailStmt=$pdo->prepare('SELECT sp.TenSP,ct.SoLuong,ct.DonGia,(ct.SoLuong*ct.DonGia) AS TienHang,ct.TienGiam,ct.ThanhTien
        FROM CHI_TIET_HOA_DON ct JOIN SAN_PHAM sp ON sp.MaSP=ct.FK_MaSP
        WHERE ct.FK_SoHD=? ORDER BY sp.TenSP');
    foreach($items as &$item){
        $detailStmt->execute([(int)$item['SoHD']]);
        $item['ChiTiet']=$detailStmt->fetchAll();
        $item['DiemTichLuy']=intdiv((int)$item['TongThanhToan'],100);
    }
    unset($item);
    json_response(['success'=>true,'items'=>$items]);
}

if($action==='report'){
    require_role(['Quản lý','Quản trị']);
    $from=trim((string)($input['from']??''));$to=trim((string)($input['to']??''));
    if(!$from||!$to||$from>$to)json_response(['success'=>false,'message'=>'Khoảng ngày báo cáo không hợp lệ.'],422);
    $stmt=$pdo->prepare('SELECT COUNT(*) invoiceCount,COALESCE(SUM(hd.TongThanhToan),0) revenue
                         FROM HOA_DON hd JOIN TRANG_THAI_HOA_DON tt ON tt.MaTrangThaiHD=hd.FK_MaTrangThaiHD
                         WHERE hd.FK_MaTrangThaiHD=1 AND DATE(hd.NgayLap)>=? AND DATE(hd.NgayLap)<=?');
    $stmt->execute([$from,$to]);$summary=$stmt->fetch();
    $stmt=$pdo->prepare('SELECT pt.MaPhuongThuc,pt.TenPhuongThuc,COUNT(*) invoiceCount,COALESCE(SUM(hd.TongThanhToan),0) revenue
                         FROM HOA_DON hd JOIN PHUONG_THUC_THANH_TOAN pt ON pt.MaPhuongThuc=hd.FK_MaPhuongThuc
                         JOIN TRANG_THAI_HOA_DON tt ON tt.MaTrangThaiHD=hd.FK_MaTrangThaiHD
                         WHERE hd.FK_MaTrangThaiHD=1 AND DATE(hd.NgayLap)>=? AND DATE(hd.NgayLap)<=?
                         GROUP BY pt.MaPhuongThuc,pt.TenPhuongThuc ORDER BY pt.MaPhuongThuc');
    $stmt->execute([$from,$to]);$payments=$stmt->fetchAll();
    $stmt=$pdo->prepare('SELECT DATE_FORMAT(hd.NgayLap,\'%Y-%m-%d\') AS date,COUNT(*) invoiceCount,
                                COALESCE(SUM(hd.TongThanhToan),0) revenue
                         FROM HOA_DON hd
                         WHERE hd.FK_MaTrangThaiHD=1 AND DATE(hd.NgayLap)>=? AND DATE(hd.NgayLap)<=?
                         GROUP BY DATE(hd.NgayLap) ORDER BY DATE(hd.NgayLap)');
    $stmt->execute([$from,$to]);$daily=$stmt->fetchAll();
    json_response(['success'=>true,'summary'=>$summary,'payments'=>$payments,'daily'=>$daily]);
}

if($action==='shift'){
    $date=trim((string)($input['date']??''));$from=trim((string)($input['from']??''));$to=trim((string)($input['to']??''));$employee=(int)($input['employee']??0);
    if(!$date||!$from||!$to||$to<= $from)json_response(['success'=>false,'message'=>'Ngày hoặc khoảng giờ ca không hợp lệ.'],422);
    $roleUser=require_login();
    if($roleUser['role']==='Nhân viên bán hàng')$employee=(int)$roleUser['id'];
    $sql='SELECT nv.MaNV,nv.TenNV,COUNT(*) invoiceCount,
                 COALESCE(SUM(CASE WHEN pt.MaPhuongThuc=1 THEN hd.TongThanhToan ELSE 0 END),0) cash,
                 COALESCE(SUM(CASE WHEN pt.MaPhuongThuc=2 THEN hd.TongThanhToan ELSE 0 END),0) eWallet,
                 COALESCE(SUM(CASE WHEN pt.MaPhuongThuc=3 THEN hd.TongThanhToan ELSE 0 END),0) card,
                 COALESCE(SUM(hd.TongThanhToan),0) total
          FROM HOA_DON hd JOIN NHAN_VIEN nv ON nv.MaNV=hd.FK_MaNV
          JOIN PHUONG_THUC_THANH_TOAN pt ON pt.MaPhuongThuc=hd.FK_MaPhuongThuc
          JOIN TRANG_THAI_HOA_DON tt ON tt.MaTrangThaiHD=hd.FK_MaTrangThaiHD
          WHERE hd.FK_MaTrangThaiHD=1 AND DATE(hd.NgayLap)=?
            AND TIME(hd.NgayLap)>=? AND TIME(hd.NgayLap)<=?';
    $params=[$date,$from.':00',$to.':00'];
    if($employee>0){$sql.=' AND nv.MaNV=?';$params[]=$employee;}
    $sql.=' GROUP BY nv.MaNV,nv.TenNV ORDER BY nv.TenNV';
    $stmt=$pdo->prepare($sql);$stmt->execute($params);
    json_response(['success'=>true,'items'=>$stmt->fetchAll()]);
}

json_response(['success'=>false,'message'=>'Thao tác không được hỗ trợ.'],404);
