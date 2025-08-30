function Page() {
    const [username, setusername] = userState(""); 
    return (  
      <>
      <input type="text" value={username} placeholder="enter your name" 
      required onChange={(e)=> {setusername(e.target.value)}}></input>
      </>
    );
}

export default Page;