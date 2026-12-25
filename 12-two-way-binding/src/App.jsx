import React, { useState } from 'react'
// twoo way bindingg maii yeh hiii hota haii kii hamnee joo bhii title maii dala thaa woh hamaree inputt maii display hogaa
//abb agar mujhe kuch change karnaa haii tohh wohh hamm onchangee see settitlee koo call karengee woh phir titlee maii aayegaa
//phirr hamme display hogaa 
//देखो, इसमें हमारा मतलब इनपुट का है, जैसे इनपुट टैग है तो हमें उसमें एक वैल्यू डालनी है, तो हम सीधे टाइटल पे लिखते हैं, वो हमारी वैल्यू उस पर डिस्प्ले होती है। अब मुझे यहाँ पे खुद से काम नहीं करना, जैसे मैं खुद से भी चेंज कर सकती हूँ इनपुट में, कुछ भी फॉर्म सबमिट कर सकती हूँ, लेकिन मैं चाहती हूँ मैं रिएक्ट के थ्रू इसको चेंज करूँ। तो मेरे पास जो भी वैल्यू होगी उस पर जो भी इनपुट होगा उस पर मैंने ऑन चेंज फंक्शन चलाया। ऑन चेंज फंक्शन बेसिकली यहाँ पे इसका चलेगा सेट टाइटल, और सेट टाइटल हमारा टाइटल सेट कर देगा, वो टाइटल सेट हमारे टाइटल पे डिस्प्ले होगा और फिर वो हम लोग उसे सीधे देख सकते हैं।
const App = () => {
 function submithandler(e){
  // 2 way data binding use hotaa haiii taaking waha inputt kooo hamm kar sakkee
   // iskee through hamm form ko handlle kar sakte haiii
  //   <input type="text" placeholder='ENTER YOUR NAME' value='sarthak'/> jabb maina yehhh likhaa 
  // too my suprisee yehhh value hi change nahiiii horiii bhaiiii
  //title see hammee milaa 
  e.preventDefault();
    console.log('form submitted by',title);
    //isse jaisaa submitt karogee wapass sab hatt jaayegaa
    settitle('');
  }
  const[title,settitle]=useState('');
  return (
    <div>
      {/* formm kaa ekk behaviour haii wohh jabb bhii hamm submitt kartee haii woh ho jaata haii reloadd
      and we want to prevent ittt */}

      <form onSubmit={(e)=>{
        submithandler(e)
      }}>
        {/* value={title} yehh batata haiii kii hamme kyaa show karna haii  */}
        <input type="text" placeholder='ENTER YOUR NAME' value={title} onChange={(e)=>{
          settitle(e.target.value);
        }}/>
        <button>Submitt</button>
      </form>
    </div>
  )
}

export default App
