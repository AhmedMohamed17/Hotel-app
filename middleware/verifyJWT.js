const jwt = require("jsonwebtoken");

const verifyJWT = (req, res, next) => {
  const authHeaders = req.headers;
  // console.log(authHeaders);

  const authHeader = req.headers.authorization || req.headers.Authorization; //"Bearer token"
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Unauthorized" });
  }
  const token = authHeader.split(" ")[1]; // ["Bearer","token"]
  jwt.verify(token, "ronaldo", (err, decoded) => {
    if (err) {
       console.log("err =",err);
      res.status(403).json({ message: "Forbidden" });
     
    }
    console.log("decoded =",decoded);
     
    
    req.user = decoded.UserInfo.id;
    req.j = "ahmed"
    next();
  });
};

module.exports = verifyJWT;
