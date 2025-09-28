const{body} = require("express-validator");

exports.taskValidator=[
    body("status").optional().isIn(["pending", "completed", "in-progress","on-hold"]),
]