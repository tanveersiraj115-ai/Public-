import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
dotenv.config();
const app=express();
const __dirname=path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({limit:"12mb"}));
app.use(express.static(path.join(__dirname,"public")));
app.get("/health",(_req,res)=>res.json({ok:true,app:"Kisan AI"}));
app.post("/api/diagnose",async(req,res)=>{
  try{
    const {image,crop,symptoms,language}=req.body||{};
    if(!image||!/^data:image\/(png|jpeg|webp);base64,/.test(image)) return res.status(400).json({error:"Valid crop image required."});
    if(!process.env.OPENAI_API_KEY) return res.status(503).json({error:"AI key not configured. Add OPENAI_API_KEY on server."});
    const langName={ur:"Urdu",pa:"Punjabi (Shahmukhi)",en:"English"}[language]||"Urdu";
    const prompt=`You are a cautious agricultural assistant for farmers in Pakistan. Crop: ${crop}. Farmer observations: ${symptoms||"Not provided"}. Examine the image. Reply in ${langName}. Give: (1) likely issue and confidence, clearly say if image is insufficient, (2) visible evidence, (3) safe immediate steps, (4) what extra photo/details are needed, (5) when to consult local agriculture extension. Do not invent pesticide brand, dose, or chemical schedule. Never present uncertain visual diagnosis as certain. Ask farmer to confirm before spraying.`;
    const api=await fetch("https://api.openai.com/v1/responses",{method:"POST",headers:{"Authorization":`Bearer ${process.env.OPENAI_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({model:process.env.OPENAI_MODEL||"gpt-5.4",input:[{role:"user",content:[{type:"input_text",text:prompt},{type:"input_image",image_url:image,detail:"high"}]}],max_output_tokens:900})});
    const data=await api.json();
    if(!api.ok) return res.status(api.status).json({error:data.error?.message||"AI request failed"});
    const answer=(data.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==="output_text").map(x=>x.text).join("\n");
    res.json({answer:answer||"No text response returned."});
  }catch(e){res.status(500).json({error:e.message||"Server error"});}
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`Kisan AI running on ${port}`));
