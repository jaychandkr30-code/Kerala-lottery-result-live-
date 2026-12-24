const express = require("express");
const session = require("express-session");
const Database = require("better-sqlite3");
const path = require("path");

const app = express();
const db = new Database("portal.db");
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
if (!ADMIN_PASSWORD) throw new Error("Set ADMIN_PASSWORD before starting.");

db.exec(`CREATE TABLE IF NOT EXISTS results (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 title TEXT NOT NULL,
 result_date TEXT NOT NULL,
 details TEXT NOT NULL,
 created_at TEXT DEFAULT CURRENT_TIMESTAMP
)`);

app.use(express.json({limit:"20kb"}));
app.use(session({
 secret: process.env.SESSION_SECRET || "replace-this-secret",
 resave:false, saveUninitialized:false,
 cookie:{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",maxAge:28800000}
}));
app.use(express.static(path.join(__dirname,"public")));

const admin=(req,res,next)=>req.session.admin?next():res.status(401).json({error:"Admin login required"});
app.get("/api/results",(req,res)=>res.json(db.prepare("SELECT id,title,result_date,details FROM results ORDER BY result_date DESC,id DESC").all()));
app.get("/api/me",(req,res)=>res.json({admin:!!req.session.admin}));
app.post("/api/login",(req,res)=>{
 if(req.body.password!==ADMIN_PASSWORD)return res.status(401).json({error:"Incorrect password"});
 req.session.admin=true; res.json({ok:true});
});
app.post("/api/logout",(req,res)=>req.session.destroy(()=>res.json({ok:true})));
app.post("/api/results",admin,(req,res)=>{
 const title=String(req.body.title||"").trim().slice(0,100);
 const date=String(req.body.result_date||"").trim();
 const details=String(req.body.details||"").trim().slice(0,2500);
 if(!title||!/^\\d{4}-\\d{2}-\\d{2}$/.test(date)||!details)return res.status(400).json({error:"Enter all fields correctly."});
 const info=db.prepare("INSERT INTO results(title,result_date,details) VALUES(?,?,?)").run(title,date,details);
 res.json({ok:true,id:info.lastInsertRowid});
});
app.delete("/api/results/:id",admin,(req,res)=>{
 db.prepare("DELETE FROM results WHERE id=?").run(Number(req.params.id));res.json({ok:true});
});
app.listen(PORT,()=>console.log("Independent Result Portal running on "+PORT));
