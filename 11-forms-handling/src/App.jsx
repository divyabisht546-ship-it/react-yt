import React from 'react'

const App = () => {
 function submithandler(e){
  // 2 way data binding use hotaa haiii taaking waha inputt kooo hamm kar sakkee
   // iskee through hamm form ko handlle kar sakte haiii
  e.preventDefault();
    console.log('form submitted');
  }
  return (
    <div>
      {/* formm kaa ekk behaviour haii wohh jabb bhii hamm submitt kartee haii woh ho jaata haii reloadd
      and we want to prevent ittt */}
      <form onSubmit={(e)=>{
        submithandler(e)
      }}>
        <input type="text" placeholder='ENTER YOUR NAME'/>
        <button>Submitt</button>
      </form>
    </div>
  )
}

export default App
