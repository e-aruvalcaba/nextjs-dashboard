import Image from "next/image";

export default function Home() {
  console.log("Funcional")
  return (
    <div 
    style={{
      display: 'flex', 
      flexDirection: 'row', 
      padding: '20px',
      backgroundColor: '#cfcfcfff'}}>
         <h1 style={{color: 'black'}}>Hola mundo</h1>
    </div>
  );
}
