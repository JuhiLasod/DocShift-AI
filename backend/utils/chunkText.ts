const chunkText=(text:any,size=3000)=>{
    const chunks:any=[];
    for(let i=0;i<text.length;i=i+size)
    {
        chunks.push(text.slice(i, i+size))
    }
    return chunks;
}
export default chunkText;