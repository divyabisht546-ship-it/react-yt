// yehh main logic haii jaha see ham sab shuru kar rahe haii hamare paas do section ->{SECTION1,SECTION2}
//AB {SECTION1}AB PAREENT HOGAA {NAVBAR,PAGE1CONTENT}
// NOW PAGE1 BHII PARENT HAII LEFTCONTENT,RIGHTCONTENT KAA
// LEFTCONTENT->{HEROTEXT,ARROW}
// rightcard-{RIGHTCARD }
// RIGHTCARD-{RIGHTCARDCONTENT}
// हाँ, बिल्कुल सही समझा आपने। React (JSX) में class की जगह className लिखते हैं, और उसके अंदर Tailwind की कोई भी class डाल सकती हैं:
// 1. class नहीं, className ही लिखना है। class JavaScript का reserved word है, इसलिए JSX में className चलता है।

// 2. हर HTML tag पर लगा सकती हैं, सिर्फ़ div पर नहीं: h1, p, button, img, span वगैरह सब पर।

// // App
//  └── Section1
//       └── Page1content
//            └── Rightcontent
//                 └── Rightcard
//                      └── Rightcardcontent  ----->>. flow dekhoooo carddd kaaa



// return se pehle: sochne aur taiyaari ka kaam (JavaScript).
// return ke andar: screen par kya dikhana hai (JSX, HTML jaisa).
import React from 'react'
import Section2 from './components/Section2/Section2'
import Section1 from './components/Section1/Section1'

const App = () => {

  const users = [
    {
      img:'https://plus.unsplash.com/premium_photo-1661594430156-6d5973b67131?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'',
      tag:'average'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?w=600&auto=format&fit=crop&q=60',
      intro: '',
      tag: 'Satisfied'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661641353075-f0eaf2d82aae?q=80&w=735&auto=format&fit=crop',
      intro: '',
      tag: 'Underserved'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?q=80&w=735&auto=format&fit=crop',
      intro: '',
      tag: 'Underbanked'
    }
  ]

  return (
    <div className="h-screen w-full ">
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App
