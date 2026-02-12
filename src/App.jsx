import {useState, useCallback,useEffect, useRef } from 'react'

function App() {

  const [length, setlength] = useState(6);
  const [numallow, setnumalloww] = useState(false);
  const [char, setchar] = useState(false);
  const [password, setpassword] = useState("");

  //useRef Hook
  const passwordRef = useRef(null)

  const passwordgenrator = useCallback(() => {          //we can directly use a simple function instead of useCallback as it provides concept of memorisation
    let pass =""
    let str="QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm"

    if (numallow) str += "0123456789"
    if(char) str+="!@#$%^&*~"

    for(let i=1; i <= length; i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setpassword(pass)
  } ,[length,numallow,char,setpassword])

  const copypasswordtoclipboard = useCallback(()=>{
      passwordRef.current?.select()
      // passwordRef.current?.setSelectionRange(0,3) //it selects only three value from starting
      window.navigator.clipboard.writeText(password)
  },[password])
  
  useEffect(() => {
    passwordgenrator()
  },[length,numallow,char,passwordgenrator])

  return (
    <>
      <div className='w-full py-4 max-w-md mx-auto shadow-md rounded-lg px-4 my-8 bg-gray-500 text-orange-700'>
          <h1 className='font-bold text-white text-center mb-3 text-[20px]'>Password Generator</h1>
          <div className='flex shadow rounded-lg overflow-hidden mb-4'>
              <input 
              type="text"
              value={password}
              className='outline-none w-full py-1 px-3 bg-amber-50'
              placeholder="Password"
              readOnly
              ref={passwordRef}
              />
              <button
              onClick={copypasswordtoclipboard}
              className='bg-blue text-white px-3 py-0.5 shrink-0'>Copy</button>
          </div>

          <div className='flex gap-x-2 text-sm'>
              <div>
                  <input 
                  type="range"
                  min={6}
                  max={50}
                  value={length}
                  className='cursor-pointer'
                  onChange={(event)=>{
                    setlength(event.target.value)
                  }}
                  />
                  <label className='mx-2'>Length={length}</label>
              </div>
              <div>
                <input 
                id='a'
                type="checkbox"
                defaultChecked={numallow}
                onChange={()=>{
                  setnumalloww((prev)=> !prev)
                }}
                />
                <label for='a' className='mx-2'>Numbers</label>
              </div>
              <div>
                <input
                id='b' 
                type="checkbox"
                defaultChecked={char}
                onChange={()=>{
                    setchar((prev)=> !prev)
                }}
                />
                <label for='b' className='mx-2'>Characters</label>
              </div>
          </div>
      </div>
    </>
  )
}   
export default App