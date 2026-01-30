import pdf from "pdf-parse"

const extractTextService=async(buffer:any)=>{
    const data= await pdf(buffer);
}

export default extractTextService;