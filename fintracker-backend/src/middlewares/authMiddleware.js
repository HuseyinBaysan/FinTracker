const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  // 1. İstek başlığında (Header) token var mı kontrol et
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1]; // "Bearer <token_kısmı>" şeklinden ayır
  }

  if (!token) {
    return res
      .status(401)
      .json({
        status: "error",
        message: "Erişim reddedildi. Lütfen giriş yapın.",
      });
  }

  try {
    // 2. Token'ı doğrula
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Token içindeki kullanıcı ID'sini isteğe (req.user) yerleştir
    req.user = decoded;

    // 4. Her şey yolundaysa bir sonraki aşamaya geçişe izin ver
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ status: "error", message: "Geçersiz veya süresi dolmuş token." });
  }
};

module.exports = protect;
