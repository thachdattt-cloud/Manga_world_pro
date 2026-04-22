const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect =(... allowedRoles)=>{

 
return async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Bạn chưa đăng nhập' });
    }

    const token=authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);



     // kiểm tra xem user có còn trog  hệ thống ko
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Token không hợp lệ' });
    }

    if(allowedRoles.length > 0 && !allowedRoles.includes(req.user.role)){
      return res.status(403).json({
        success:false,
        message:`quyeen ${req.user.role} không duoc phep truy cap`
      });
    } 

    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Token hết hạn hoặc không hợp lệ' });
  }
};
}

// const adminOnly = (req, res, next) => {
//   if (req.user.role !== 'admin') {
//     return res.status(403).json({ success: false, message: 'Bạn không có quyền admin' });
//   }
//   next();
// };

module.exports = { protect, adminOnly };
