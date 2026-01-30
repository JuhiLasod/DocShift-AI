import OpenAI from "openai";

const openai= new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const TranslateText=async(text:any,language:any)=>{
    const res= await openai.chat.completions.create({
        model:"chatgpt-4o-mini",
        messages:[
            {role:"system", content:"you are a professional translator"},
            {role:"user", content: `translate this to ${language}: \n ${text}`},
        ]
    });
    return res.choices[0].message.content;

}
export default TranslateText;