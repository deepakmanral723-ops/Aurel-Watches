import { useEffect, useState } from 'react'
import { Context } from './components/context.jsx'

import { Rout } from './components/Routes.jsx'
import { User } from './components/userheader.jsx'
import { Admin } from './components/adminheader.jsx'


function App() {
  const [userid, setuserid] = useState("")
  const [email, setemail] = useState("")
  const [utype, setutype] = useState("")


  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("keyname"))
    if (data) {
      const parts = data.split(".")
      if (parts.length === 3) {
        const payload = parts[1]
        const enc = payload.replace(/-/g, '+').replace(/_/g, '/')
        const str = atob(enc)
        const decode = JSON.parse(str)
        setuserid(decode.id)
        setemail(decode.email)
        setutype(decode.utype)


      }
    }
  }, [])



  return <>
    <div>
      <Context.Provider value={{ userid, setuserid, email, setemail, utype, setutype }}>
        {
          utype === "Admin" ? <Admin></Admin> : <User></User>
        }
        <Rout></Rout>
        
      </Context.Provider>
    </div>

  </>

}

export default App
