import pdfDocument from "pdfkit";

const pdfGenerate=async(text: any,res: any)=>{
    const doc= new pdfDocument();;
    res.setHeader({"Content-Type": "application/pdf"});
    res.setHeader("Content-Disposition", "attachment; filename=result.pdf");

    doc.pipe(res);
    doc.text(text);
    doc.end();
}
export default pdfGenerate;