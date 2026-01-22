const jwt = require('jsonwebtoken');

const authenticate = (req,res,next)=>{//middleware
    const token = req.header('Authorization')?.replace("Bearer ", "");//obj
    //Reads the Authorization header from the incoming request.
    //Removes "Bearer " text so only the token remains.
    //jwt token from req headers
    try{

        if(!token) return res.json({msg : "No token Found"});
    
        const decoded = jwt.verify(token, process.env.secret_key)//verify valid secret key
//  jwt.verify() checks:
// ✔ Is token valid?
// ✔ Is token not expired?
// ✔ Was token created using the same secret key?
        req.user = decoded//if valid
        next()//continue to next route
    }catch(err){
        console.log(err);
        return res.json({msg : "invalid token"});
    }


}

module.exports = authenticate