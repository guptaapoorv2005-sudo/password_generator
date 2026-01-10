import { useCallback, useEffect, useRef, useState } from 'react'

function App() {
  const [length,setLength]=useState(6);
  const [numAllowed,setNumAllowed]=useState(false);
  const [scharAllowed,setScharAllowed]=useState(false);
  const [password,setPassword]=useState("");
  const passwordRef= useRef(null);

  const generatePassword= useCallback(()=>{
    let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(numAllowed)str+="0123456789";
    if(scharAllowed)str+="~!@#$%^&*?<>";
    let pass="";
    for(let i=0;i<length;i++){
      let ind= Math.floor(Math.random()*str.length);
      pass+=str[ind];
    }
    setPassword(pass);
  },[length,numAllowed,scharAllowed])

  const copyToClipboard= useCallback(()=>{
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
  },[password])

  useEffect(generatePassword,[length,numAllowed,scharAllowed]);
  //The entire component renders first, DOM updates are committed, and then useEffect is executed.

  return (
    <div className='flex justify-center'>
      <div className='w-full md:w-3xl  bg-gray-700 shadow min-h-44 mt-28 rounded-2xl flex flex-col items-center m-5'>
        <h1 className='m-5 text-xl md:text-3xl text-white text-center'>Password Generator</h1>
        <div className='flex'>
          <button onClick={generatePassword} className='h-10 w-12 rounded-l-full overflow-hidden cursor-pointer border-r'><img src="https://www.pngfind.com/pngs/m/271-2712268_arrow-png-transparent-icon-square-refresh-button-icon.png" alt="" /></button>
          <input type="text" placeholder='Password' value={password} ref={passwordRef} className='bg-white  md:w-96 w-40 h-10 text-[15px] md:text-xl text-orange-400 pl-2'/>
          <button onClick={copyToClipboard} className='h-10 w-14 text-white cursor-pointer bg-blue-500 rounded-r-full hover:border-3 hover:border-orange-500'>Copy</button>
        </div>
        <div className='flex text-orange-400 mt-5 mb-5 flex-col md:flex-row '>
          <div className='flex items-center'>
            <input type="range" name='passLength' className='bg-blue-500 cursor-pointer mr-2.5' value={length} min={6} max={50} onChange={(e)=>setLength(e.target.value)}/>
            <label htmlFor="passLength" className='mr-5'>Length: {length}</label>
          </div>
          <div className='flex mt-4 md:mt-0  items-center'>
            <input type="checkbox" name="num" className='mr-1 cursor-pointer' defaultChecked={numAllowed} onChange={()=>{setNumAllowed((prev)=>!prev)}}/>
            <label htmlFor="num" className='mr-5'>Numbers</label>
          </div>
          <div className='flex mt-4 md:mt-0'>
            <input type="checkbox" name='schar' className='mr-1 cursor-pointer' defaultChecked={scharAllowed} onChange={()=>{setScharAllowed((prev)=>!prev)}}/>
            <label htmlFor="schar">Special characters</label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
